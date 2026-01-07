import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
    const { pathname } = req.nextUrl;

    const isLoggedIn = !!req.auth?.accessToken;

    const hasRefreshError = req.auth?.error === "RefreshAccessTokenError";

    const isLoginPage = pathname === "/login" || pathname === "/signup";
    const isPublicPage = pathname === "/" || isLoginPage;

    if ((!isLoggedIn || hasRefreshError) && !isLoginPage) {
        return NextResponse.redirect(new URL("/login", req.nextUrl));
    }
    if (isLoggedIn && isLoginPage) {
        return NextResponse.redirect(new URL("/", req.nextUrl));
    }

    return NextResponse.next();
});

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|gif|ico)).*)"],
};
