import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

// Define protected routes that require authentication
const protectedRoutes = ["/dashboard", "/profile", "/settings"]

// Define auth routes that should redirect to dashboard if already logged in
const authRoutes = ["/auth/login", "/auth/signup"]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // // Check if user has authentication token (in a real app, verify JWT)
  // const hasAuth = request.cookies.get("user-session")?.value

  // // For protected routes
  // if (protectedRoutes.some((route) => pathname.startsWith(route))) {
  //   if (!hasAuth) {
  //     // Redirect to login if not authenticated
  //     const loginUrl = new URL("/auth/login", request.url)
  //     loginUrl.searchParams.set("redirect", pathname)
  //     return NextResponse.redirect(loginUrl)
  //   }
  // }

  // // For auth routes (login/signup)
  // if (authRoutes.some((route) => pathname.startsWith(route))) {
  //   if (hasAuth) {
  //     // Redirect to dashboard if already authenticated
  //     return NextResponse.redirect(new URL("/dashboard", request.url))
  //   }
  // }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
}
