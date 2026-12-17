import { NextResponse, type NextRequest } from "next/server";

// TITO-21: page URLs are case-sensitive, so /ourcompany returned an error.
// Send the lowercase versions to the real pages with a permanent redirect.
const CANONICAL: Record<string, string> = {
  "/ourcompany": "/ourCompany",
  "/ourproducts": "/ourProducts",
  "/ourprojects": "/ourProjects",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const target = CANONICAL[pathname.toLowerCase()];

  // Only redirect when the casing is wrong, so /ourCompany never loops
  if (target && pathname !== target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|img|favicon.ico).*)"],
};