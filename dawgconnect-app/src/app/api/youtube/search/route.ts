// GET /api/youtube/search?q=react+hooks -> { videos } (signed-in users only)
// Lets the create post form search YouTube without exposing our API key.
// Signed-in only because every search uses up part of the daily YouTube quota.
import { auth } from "@/src/auth";
import { searchVideos, YouTubeError } from "@app/lib/youtube";
import { serverError } from "@app/lib/apiErrors";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ message: "You must be signed in to search videos" }, { status: 401 });
        }

        const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
        if (!query) {
            return NextResponse.json({ message: "Type something to search for" }, { status: 400 });
        }
        if (query.length > 100) {
            return NextResponse.json({ message: "Search must be 100 characters or fewer" }, { status: 400 });
        }

        const videos = await searchVideos(query);
        return NextResponse.json({ videos }, { status: 200 });
    } catch (error) {
        if (error instanceof YouTubeError) {
            console.error(error.message);
            return NextResponse.json({ message: "YouTube search isn't working right now. Try again later." }, { status: 502 });
        }
        return serverError(error);
    }
}
