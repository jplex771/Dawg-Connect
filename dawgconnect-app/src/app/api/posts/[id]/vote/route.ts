
import connectMongoDB from "@/config/mongodb";
import Vote from "@app/models/voteSchema";
import { getCurrentUser } from "@app/lib/currentUser";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

type RouteContext = {
    params: Promise<{ id: string }>;
};

// GET /api/posts/[id]/vote
// Returns vote counts and the current user's vote.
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

        const [upvotes, downvotes, user] = await Promise.all([
            Vote.countDocuments({ postId, value: 1 }),
            Vote.countDocuments({ postId, value: -1 }),
            getCurrentUser(),
        ]);

        let userVote: number | null = null;

        if (user) {
            const existingVote = await Vote.findOne({
                postId,
                username: user.username,
            });

            userVote = existingVote?.value ?? null;
        }

        return NextResponse.json({
            upvotes,
            downvotes,
            userVote,
        });
    } catch (error) {
        console.error("Error retrieving votes:", error);

        return NextResponse.json(
            { message: "Unable to retrieve votes" },
            { status: 500 }
        );
    }
}

// POST /api/posts/[id]/vote
// Creates, switches, or removes the current user's vote.
export async function POST(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const user = await getCurrentUser();

        if (!user) {
            return NextResponse.json(
                { message: "You must be signed in to vote" },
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

        let body: { value?: number };

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { message: "Invalid request body" },
                { status: 400 }
            );
        }

        const value = body.value;

        if (value !== 1 && value !== -1) {
            return NextResponse.json(
                { message: "Vote must be 1 or -1" },
                { status: 400 }
            );
        }

        await connectMongoDB();

        const existingVote = await Vote.findOne({
            postId,
            username: user.username,
        });

        if (existingVote) {
            if (existingVote.value === value) {
                // Clicking the same button removes the vote.
                await Vote.deleteOne({ _id: existingVote._id });
            } else {
                // Clicking the opposite button switches the vote.
                existingVote.value = value;
                await existingVote.save();
            }
        } else {
            // Create a new vote.
            await Vote.create({
                postId,
                username: user.username,
                value,
            });
        }

        const [upvotes, downvotes, updatedVote] = await Promise.all([
            Vote.countDocuments({ postId, value: 1 }),
            Vote.countDocuments({ postId, value: -1 }),
            Vote.findOne({ postId, username: user.username }),
        ]);

        return NextResponse.json({
            upvotes,
            downvotes,
            userVote: updatedVote?.value ?? null,
        });
    } catch (error) {
        console.error("Error submitting vote:", error);

        return NextResponse.json(
            { message: "Unable to submit vote" },
            { status: 500 }
        );
    }
}
