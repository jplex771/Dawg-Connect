// Middleware: only logged-in users can open the create and edit post pages.
// Anyone else is sent to the sign-in page. (The API routes also check the session.)
import { NextResponse } from "next/server";
import { auth } from "@/src/auth";

export const proxy = auth((request) => {
  const isAuthenticated = !!request.auth?.user;
  if (!isAuthenticated) {
    return NextResponse.redirect(
      new URL("/pages/authorize/login", request.url)
    );
  }
  return NextResponse.next();
});

export const config = {
  matcher: [
    "/pages/home/create",
    "/pages/postDetails/:id/edit",
  ],
};
