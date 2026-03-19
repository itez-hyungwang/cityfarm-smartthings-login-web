import Cookies from 'js-cookie';
import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { VARIABLES } from 'src/variables';

export async function loader() {
  const accessToken = Cookies.get(VARIABLES.accessToken);
  const refreshToken = Cookies.get(VARIABLES.refreshToken);
  if (!accessToken || !refreshToken) {
    throw new Response('Unauthorized', { status: 401 });
  }
  return {};
}

export function Layout() {
  return (
    <>
      <header className='sticky top-0'>헤더</header>
      <main className='flex flex-1 flex-col'>
        <Suspense>
          <Outlet />
        </Suspense>
      </main>
      <footer>푸터</footer>
      <ScrollRestoration />
    </>
  );
}
