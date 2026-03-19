import type { TypedDocumentNode } from '@graphql-typed-document-node/core';
import {
  useMutation,
  useQuery,
  type QueryKey,
  type UseMutationOptions,
  type UseQueryOptions,
} from '@tanstack/react-query';
import { type RequestOptions, type Variables, type RequestDocument } from 'graphql-request';
import type { GraphQLError, GraphQLFormattedError } from 'graphql';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { graphqlClient, subscriptionClient } from 'src/api/client';
import { RenewTokenDocument } from 'src/api/gql/graphql';
import { VARIABLES } from 'src/variables';

type CookieAttributes = {
  expires?: number | Date;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'strict' | 'lax' | 'none';
};

type GraphqlError = {
  response: {
    errors?: readonly GraphQLError[];
    data?: unknown;
    extensions?: unknown;
  };
};

declare module 'graphql' {
  interface GraphQLErrorExtensions {
    code?: 'TOKEN_EXPIRED' | 'UNAUTHENTICATED' | 'FORBIDDEN' | 'TOO_MANY_REQUESTS';
  }
}

/**
 * @example
 * const variables: SelectUsersByEveryoneQueryVariables = {...};
 * const { data, isLoading } = useQuery(
 *  queryKey.user.list(variables),
 *  { document: SelectUsersByEveryoneDocument, variables },
 *  { onError: err => console.log(err) }
 * );
 */
export function useGQLQuery<
  TQueryKey extends QueryKey = QueryKey,
  TData = unknown,
  TVariables extends Variables = Variables,
  TError extends GraphqlError = GraphqlError,
>(
  queryKey: TQueryKey,
  requestOptions: RequestOptions<TVariables, TData>,
  queryOptions?: Omit<UseQueryOptions<TData, TError, TData, TQueryKey>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({
    queryKey,
    queryFn: async ({ signal }) => {
      try {
        return await graphqlClient().request({ ...requestOptions, signal } as any);
      } catch (error) {
        if (isGraphqlError(error)) {
          if (error.response.errors?.find(err => err.extensions?.code === 'TOKEN_EXPIRED')) {
            try {
              const renewToken = await getRenewToken();
              if (renewToken) {
                const { accessToken, refreshToken } = renewToken;
                const cookieOptions: CookieAttributes = {
                  expires: VARIABLES.tokenExpires,
                };
                Cookies.set(VARIABLES.accessToken, accessToken, cookieOptions);
                Cookies.set(VARIABLES.refreshToken, refreshToken, cookieOptions);
                return graphqlClient({ token: accessToken }).request({
                  ...requestOptions,
                  signal,
                } as any);
              }
            } catch {}
          }
        }

        throw error;
      }
    },
    ...queryOptions,
  });
}

/**
 * @example
 * const variables: CudUserByAdminMutationVariables = {...};
 * const { mutateAsync, isLoading } = useGQLMutation(
 *  { document: CudUserByAdminDocument, variables }, // 이 때 variables는 선택사항
 *  { onError: err => console.log(err) }
 * );
 *
 * const onCreate = () => mutateAsync(variables);
 */
export function useGQLMutation<
  TData,
  TVariables extends Variables = Variables,
  TError extends GraphqlError = GraphqlError,
  TContext = unknown,
>(
  requestOptions: RequestOptions<TVariables, TData>,
  queryOptions?: Omit<
    UseMutationOptions<TData, TError, TVariables, TContext>,
    'mutationKey' | 'mutationFn'
  >,
) {
  return useMutation({
    mutationFn: async args => {
      const option: RequestOptions<TVariables, TData> = { ...requestOptions };
      if (args) option.variables = args;
      try {
        return await graphqlClient().request(option as any);
      } catch (error) {
        if (isGraphqlError(error)) {
          if (error.response.errors?.find(err => err.extensions?.code === 'TOKEN_EXPIRED')) {
            try {
              const renewToken = await getRenewToken();
              if (renewToken) {
                const { accessToken, refreshToken } = renewToken;
                const cookieOptions: CookieAttributes = {
                  expires: VARIABLES.tokenExpires,
                };
                Cookies.set(VARIABLES.accessToken, accessToken, cookieOptions);
                Cookies.set(VARIABLES.refreshToken, refreshToken, cookieOptions);
                return graphqlClient({ token: accessToken }).request(option as any);
              }
            } catch {}
          }
        }

        throw error;
      }
    },
    ...queryOptions,
  });
}

/**
 * @example
 * useSubscription(
 *  {
 *    document: SubscribeNotificationByUserDocument,
 *    variables: { userId }
 *  },
 *  {
 *    onSuccess: data => console.log(data),
 *    onError: err => console.log(err)
 *  },
 *  [userId]
 * );
 */
export function useGQLSubscription<T, V extends Variables = Variables>(
  { document, variables }: { document: RequestDocument | TypedDocumentNode<T, V>; variables: V },
  options?: {
    onSuccess?: (result: T | null) => void;
    onError?: (error?: readonly GraphQLFormattedError[]) => void;
  },
  dependencies?: unknown[],
) {
  useEffect(() => {
    const token = Cookies.get(VARIABLES.accessToken);
    if (typeof token !== 'string') return;

    const client = subscriptionClient(token);

    (async () => {
      const query =
        typeof document === 'string'
          ? document
          : 'loc' in document && document.loc
            ? document.loc.source.body
            : '';

      const subscription = client.iterate<T>({
        query,
        variables: variables as Record<string, unknown>,
      });

      for await (const result of subscription) {
        if (result.data) options?.onSuccess?.(result.data);
        if (result.errors) options?.onError?.(result.errors);
      }
    })();

    return () => {
      // Cleanup handled by async generator
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options?.onError, options?.onSuccess, ...(dependencies ?? [])]);
}

export function cleanToken() {
  Cookies.remove(VARIABLES.accessToken);
  Cookies.remove(VARIABLES.refreshToken);
  window.location.href = '/login';
}

async function getRenewToken() {
  const accessToken = Cookies.get(VARIABLES.accessToken);
  const refreshToken = Cookies.get(VARIABLES.refreshToken);
  if (accessToken && refreshToken) {
    try {
      const renewTokenResponse = await graphqlClient().request(RenewTokenDocument, {
        accessToken,
        refreshToken,
      });
      return renewTokenResponse.renewToken;
    } catch {
      cleanToken();
    }
  }
}

export function isGraphqlError(error: unknown): error is GraphqlError {
  return typeof error === 'object' && error !== null && 'response' in error;
}

export function useGraphqlError() {
  function handleError(error: GraphqlError) {
    for (const err of error.response.errors ?? []) {
      if (err.extensions?.code === 'UNAUTHENTICATED') return cleanToken();
      if (err.extensions?.code === 'FORBIDDEN') return cleanToken();
      if (err.extensions?.code === 'TOO_MANY_REQUESTS') return;
      alert(err.message); // TODO 커스텀 얼럿으로 변경할것
    }
  }

  return handleError;
}
