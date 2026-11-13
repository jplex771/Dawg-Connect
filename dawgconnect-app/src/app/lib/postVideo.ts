// Turns the video id a user picked into the video details saved on a post.
// The details come from YouTube, not the request, so they can't be faked.
import { getVideo, YouTubeError, type YouTubeVideo } from "@app/lib/youtube";
import { NextResponse } from "next/server";

type Result =
  | { video: YouTubeVideo | undefined; errorResponse: null }
  | { video: null; errorResponse: NextResponse };

export async function lookUpPostVideo(videoId: string | null): Promise<Result> {
  if (!videoId) {
    return { video: undefined, errorResponse: null };
  }

  try {
    const video = await getVideo(videoId);
    if (!video) {
      return {
        video: null,
        errorResponse: NextResponse.json(
          { message: "Please fix the highlighted fields", errors: { videoId: "That video doesn't exist or isn't public" } },
          { status: 400 }
        ),
      };
    }
    return { video, errorResponse: null };
  } catch (error) {
    if (!(error instanceof YouTubeError)) throw error;
    console.error(error.message);
    return {
      video: null,
      errorResponse: NextResponse.json(
        { message: "We couldn't check that video with YouTube right now. Try again, or remove the video." },
        { status: 502 }
      ),
    };
  }
}
