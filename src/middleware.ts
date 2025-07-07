// src/middleware.ts

import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });

  const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
  const isProfileRoute = req.nextUrl.pathname.startsWith('/profile');

  // if not logged in
  if (!token && (isAdminRoute || isProfileRoute)) {
    return NextResponse.redirect(new URL('/unauthorized', req.url));
  }

  // if user is logged in but not an admin on /admin
  if (isAdminRoute && token?.role !== 'admin') {
    return NextResponse.redirect(new URL('/unauthorized', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/profile/:path*'],
};
