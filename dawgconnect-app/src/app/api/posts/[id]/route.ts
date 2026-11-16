// Endpoints for a single post:
//   GET    /api/posts/:id  -> read one post (public)
//   PUT    /api/posts/:id  -> update a post (its author only)
//   DELETE /api/posts/:id  -> delete a post (its author only)
import connectMongoDB from "@/config/mongodb";
import Post from "@app/models/postSchema";
import { YouTubeVideo } from "@/src/app/lib/youtube";
import { validatePost } from "@app/lib/postValidation";
import { lookUpPostVideo } from "@app/lib/postVideo";
import { serverError } from "@app/lib/apiErrors";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { auth } from "@/src/auth";

const topicImages: Record<string, string> = {
    "Web Development": "/images/posts/web-programming.svg",
    "AI / ML": "/images/posts/movie-recommender.svg",
    "Math Help": "/images/posts/linear-algebra.svg",
};

const defaultImage = "/images/posts/web-programming.svg";

type RouterParams = {
    params: Promise<{ id: string }>
}

const unauthorized = () =>
    NextResponse.json({ message: "You must be signed in to do that" }, { status: 401 });
const invalidId = () =>
    NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
const notFound = () =>
    NextResponse.json({ message: "Post not found" }, { status: 404 });
const forbidden = () =>
    NextResponse.json({ message: "You can only change your own posts" }, { status: 403 });

export async function GET(request: NextRequest, { params }: RouterParams) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return invalidId();
        }

        await connectMongoDB();
        const post = await Post.findById(id);
        if (!post) {
            return notFound();
        }

        return NextResponse.json({ post }, { status: 200 });
    } catch (error) {
        return serverError(error);
    }
}

export async function PUT(request: NextRequest, { params }: RouterParams) {
    try {
        const session = await auth()
        //const user = await getCurrentUser(request);
        if (!session?.user) {
            return unauthorized();
        }

        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return invalidId();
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

        await connectMongoDB();
        const post = await Post.findById(id);
        if (!post) {
            return notFound();
        }
        if (post.author !== session.user.name) {
            return forbidden();
        }

        

        post.set({
            title: data.title,
            course: data.course,
            topic: data.topic,
            description: data.description,
            image: post.video?.thumbnailUrl ?? topicImages[data.topic] ?? defaultImage,
        });
        // Keeping the same video skips asking YouTube again
        const { videoId, ...fields } = data;
        let video = post.video;
        if (videoId !== (post.video?.videoId ?? null)) {
            const lookup = await lookUpPostVideo(videoId);
            if (lookup.errorResponse) {
                return lookup.errorResponse;
            }
            video = lookup.video;
        }

        post.set({ ...fields, video });
        await post.save();

        return NextResponse.json({ message: "Post updated", post }, { status: 200 });
    } catch (error) {
        return serverError(error);
    }
}

export async function DELETE(request: NextRequest, { params }: RouterParams) {
    try {
        const session = await auth()
        if (!session?.user) {
            return unauthorized();
        }

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return invalidId();
        }

        await connectMongoDB();

        const post = await Post.findById(id);

        if (!post) {
            return notFound();
        }

        if (post.author !== session.user.name) {
            return forbidden();
        }

        await post.deleteOne();

        return NextResponse.json(
            { message: "Post deleted" },
            { status: 200 }
        );
    } catch (error) {
        return serverError(error);
    }
}