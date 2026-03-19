import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Suspense } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { isGraphqlError, useGraphqlError } from 'src/api/gql-handler';
import { Layout } from 'src/components/layout';
import { MainPage } from 'src/pages';
import NotFound from 'src/pages/404';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [{ index: true, element: <MainPage /> }],
  },
]);

export default function AppLayout() {
  const handleError = useGraphqlError();
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 0,
        retry: 1,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
      },
    },
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.meta?.disableGlobalErrorHandling) return;
        if (isGraphqlError(error)) handleError(error);
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _content, mutation) => {
        if (mutation.meta?.disableGlobalErrorHandling) return;
        if (isGraphqlError(error)) handleError(error);
      },
    }),
  });

  return (
    <QueryClientProvider client={queryClient}>
      {/* <ReactQueryDevtools initialIsOpen={false} position='top-left' /> */}
      <Suspense fallback={null}>
        <RouterProvider router={router} />
      </Suspense>
    </QueryClientProvider>
  );
}
