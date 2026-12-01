// Vercel Routing Middleware: serves the Actum page at the root of actum.senecai.eu.
//
// A `rewrites` rule in vercel.json cannot do this for "/": Vercel serves a matching static file
// (index.html, the SenecAI homepage) before it looks at rewrites. Middleware runs first.
// Only "/" and "/ro" on actum.senecai.eu are touched; every other host and path passes through.

export const config = { matcher: ["/", "/ro"] };

const ACTUM_HOST = "actum.senecai.eu";

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname !== ACTUM_HOST) {
    return new Response(null, { headers: { "x-middleware-next": "1" } });
  }
  url.pathname = url.pathname === "/ro" ? "/ro/governance-hub" : "/governance-hub";
  return new Response(null, { headers: { "x-middleware-rewrite": url.toString() } });
}
