// Endpoints for the post collection:
//   GET  /api/posts  -> list every post (public)
//   POST /api/posts  -> create a post (logged-in users only)
import connectMongoDB from "@/config/mongodb";
import Post from "@app/models/postSchema";
import { validatePost } from "@app/lib/postValidation";
import { lookUpPostVideo } from "@app/lib/postVideo";
import { serverError } from "@app/lib/apiErrors";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "../../lib/currentUser";
import { auth } from "@/src/auth";

const topicImages: Record<string, string> = {
    "Web Development": "/images/posts/web-programming.svg",
    "AI / ML": "/images/posts/movie-recommender.svg",
    "Math Help": "/images/posts/linear-algebra.svg",
};

const defaultImage = "/images/posts/web-programming.svg";

export async function GET() {
    try {
        await connectMongoDB();
        const posts = await Post.find().sort({ createdAt: -1 }); // newest first
        return NextResponse.json({ posts }, { status: 200 });
    } catch (error) {
        return serverError(error);
    }
}

export async function POST(request: NextRequest) {
    try {

        const user = await getCurrentUser();
        if (!user) {
            return NextResponse.json(
                { message: "You must be signed in to create a post" },
                { status: 401 }
            );
        }

        let body: unknown;
        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { message: "Request body must be valid JSON" },
                { status: 400 }
            );
        }

        const { data, errors } = validatePost(body);
        if (errors) {
            return NextResponse.json(
                { message: "Please fix the highlighted fields", errors },
                { status: 400 }
            );
        }

        const { videoId, ...fields } = data;
        const { video, errorResponse } = await lookUpPostVideo(videoId);
        if (errorResponse) {
            console.log("error occured assigning the video");
            return errorResponse;
        }

        await connectMongoDB();
        const post = await Post.create({ ...fields, video, author: user.username });

        return NextResponse.json(
            { message: "Post successfully created", post },
            { status: 201 }
        );
    } catch (error) {
        return serverError(error);
    }
}
