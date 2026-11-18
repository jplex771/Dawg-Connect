
import { NextRequest, NextResponse } from "next/server";
import connectMongoDB from "@/config/mongodb";
import Comment from "@app/models/commentSchema";
import { getCurrentUser } from "@app/lib/currentUser";
import mongoose from "mongoose";

type RouteContext = {
    params: Promise<{
        id: string;
        commentID: string;
    }>;
};

export async function DELETE(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const user = await getCurrentUser();

        if (!user) {
            return NextResponse.json(
                { message: "You must be logged in to delete a comment" },
                { status: 401 }
            );
        }

        const { id, commentID } = await params;

        if (
            !mongoose.Types.ObjectId.isValid(id) ||
            !mongoose.Types.ObjectId.isValid(commentID)
        ) {
            return NextResponse.json(
                { message: "Invalid post or comment ID" },
                { status: 400 }
            );
        }

        await connectMongoDB();

        const comment = await Comment.findOne({
            _id: commentID,
            postId: id
        });

        if (!comment) {
            return NextResponse.json(
                { message: "Comment not found" },
                { status: 404 }
            );
        }

        if (comment.username !== user.username) {
            return NextResponse.json(
                { message: "You can only delete your own comments" },
                { status: 403 }
            );
        }

        await Comment.deleteOne({ _id: commentID });

        return NextResponse.json(
            { message: "Comment deleted successfully" },
            { status: 200 }
        );

    } catch (error) {
        console.error("Error deleting comment:", error);

        return NextResponse.json(
            { message: "Unable to delete comment" },
            { status: 500 }
        );
    }
}
