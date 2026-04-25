import { NextResponse, type NextRequest } from "next/server";

const AUTH_COOKIE_NAME = "is_authenticated";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAuthed = request.cookies.get(AUTH_COOKIE_NAME)?.value === "true";

  if (pathname === "/") {
    if (!isAuthed) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  if (pathname === "/login" && isAuthed) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login"],
};

