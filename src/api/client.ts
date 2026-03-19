import { GraphQLClient } from 'graphql-request';
import { createClient } from 'graphql-ws';
import Cookies from 'js-cookie';
import { VARIABLES } from 'src/variables';

export const graphqlClient = (args?: { token?: string }) => {
  const accessToken = Cookies.get(VARIABLES.accessToken);
  return new GraphQLClient(VARIABLES.endPoint, {
    fetch,
    headers: {
      authorization: `Bearer ${args?.token ?? accessToken}`,
    },
  });
};

export const subscriptionClient = (token: string) =>
  createClient({
    url: VARIABLES.socketUrl,
    lazy: true,
    connectionParams: () => ({
      Authorization: `Bearer ${token}`,
    }),
  });
