import { NextResponse } from "next/server";

// Turns an unexpected failure (e.g. the database being unreachable) into a
// JSON 500 response instead of letting the route crash.
export function serverError(error: unknown) {
  console.error(error);
  return NextResponse.json(
    { message: "Something went wrong on our end. Please try again." },
    { status: 500 }
  );
}
