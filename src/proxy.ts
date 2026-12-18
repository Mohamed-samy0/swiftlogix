import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/session";

const PUBLIC_PATHS = ["/login"];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const userId = token ? await verifyToken(token) : null;
  const isLoggedIn = userId !== null;
  const isPublic = PUBLIC_PATHS.includes(pathname);

  if (!isLoggedIn && !isPublic) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  const isExpired = request.nextUrl.searchParams.has("expired");

  if (isLoggedIn && isPublic && !isExpired) {
    return NextResponse.redirect(new URL("/shipments", request.url));
  }

  if (isLoggedIn && isPublic) {
    return NextResponse.redirect(new URL("/shipments", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
