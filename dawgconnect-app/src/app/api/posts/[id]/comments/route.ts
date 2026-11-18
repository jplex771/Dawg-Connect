
import connectMongoDB from "@/config/mongodb";
import Comment from "@app/models/commentSchema";
import Post from "@app/models/postSchema";
import { getCurrentUser } from "@app/lib/currentUser";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

type RouteContext = {
    params: Promise<{ id: string }>;
};

// GET /api/posts/[id]/comments
// Retrieve all comments for a post.
export async function GET(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const { id: postId } = await params;

        if (!mongoose.Types.ObjectId.isValid(postId)) {
            return NextResponse.json(
                { message: "Invalid post ID" },
                { status: 400 }
            );
        }

        await connectMongoDB();

        const post = await Post.findById(postId);

        if (!post) {
            return NextResponse.json(
                { message: "Post not found" },
                { status: 404 }
            );
        }

        const comments = await Comment.find({ postId })
            .sort({ createdAt: 1 })
            .lean();

        return NextResponse.json({ comments }, { status: 200 });

    } catch (error) {
        console.error("Error retrieving comments:", error);

        return NextResponse.json(
            { message: "Unable to retrieve comments" },
            { status: 500 }
        );
    }
}

// POST /api/posts/[id]/comments
// Create a comment for the logged-in user.
export async function POST(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const user = await getCurrentUser();

        if (!user) {
            return NextResponse.json(
                { message: "You must be signed in to comment" },
                { status: 401 }
            );
        }

        const { id: postId } = await params;

        if (!mongoose.Types.ObjectId.isValid(postId)) {
            return NextResponse.json(
                { message: "Invalid post ID" },
                { status: 400 }
            );
        }

        let body: { content?: string };

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { message: "Invalid request body" },
                { status: 400 }
            );
        }

        const content = body.content?.trim();

        if (!content || content.length > 1000) {
            return NextResponse.json(
                { message: "Comment must contain 1–1000 characters" },
                { status: 400 }
            );
        }

        await connectMongoDB();

        const post = await Post.findById(postId);

        if (!post) {
            return NextResponse.json(
                { message: "Post not found" },
                { status: 404 }
            );
        }

        const comment = await Comment.create({
            postId,
            username: user.username,
            content
        });

        return NextResponse.json(
            { message: "Comment created", comment },
            { status: 201 }
        );

    } catch (error) {
        console.error("Error creating comment:", error);

        return NextResponse.json(
            { message: "Unable to create comment" },
            { status: 500 }
        );
    }
}
