// trailingSlash: true is compiled ahead of vercel.json rewrites and 308s
// extensionless URLs such as /lp/free-gutter-inspection and
// /lp/free-gutter-inspection/api/zip. This middleware rewrites that prefix
// to the hosted landing page before that redirect can run.
const ORIGIN = 'https://bluebird-mile-high-gutter.vercel.app';

export const config = {
  matcher: ['/lp/free-gutter-inspection', '/lp/free-gutter-inspection/:path(.*)', '/lp/pay-in-2028', '/lp/pay-in-2028/:path(.*)', '/lp/50-off-gutter-guards', '/lp/50-off-gutter-guards/:path(.*)', '/lp/free-shingle-upgrade', '/lp/free-shingle-upgrade/:path(.*)'],
};

export default function middleware(request) {
  const incoming = new URL(request.url);
  const destination = new URL(incoming.pathname + incoming.search, ORIGIN);
  if (incoming.pathname === '/lp/free-gutter-inspection' || incoming.pathname === '/lp/pay-in-2028' || incoming.pathname === '/lp/50-off-gutter-guards' || incoming.pathname === '/lp/free-shingle-upgrade') { destination.pathname = incoming.pathname + '/'; }
  return new Response(null, {
    headers: {
      'x-middleware-rewrite': destination.toString(),
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}
