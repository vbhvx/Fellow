import { NextRequest, NextResponse } from 'next/server';
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const REQUEST_ID_HEADER = 'x-request-id';
const VALID_REQUEST_ID = /^[A-Za-z0-9_-]{8,128}$/;

// Pages that need a signed-in user. API routes answer 401 themselves so non-browser clients
// using a Bearer token keep working.
const isProtectedPage = createRouteMatcher(['/dashboard(.*)', '/organizations(.*)', '/projects(.*)']);

// Assigns every API request a correlation id (honouring a sane upstream one) and exposes it on
// both the request seen by route handlers and the response returned to the client.
export default clerkMiddleware(async (auth, req: NextRequest) => {
  if (isProtectedPage(req)) {
    await auth.protect();
  }

  if (!req.nextUrl.pathname.startsWith('/api/')) return NextResponse.next();

  const incoming = req.headers.get(REQUEST_ID_HEADER);
  const requestId = incoming && VALID_REQUEST_ID.test(incoming) ? incoming : `req_${crypto.randomUUID()}`;

  const headers = new Headers(req.headers);
  headers.set(REQUEST_ID_HEADER, requestId);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set(REQUEST_ID_HEADER, requestId);
  return response;
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
