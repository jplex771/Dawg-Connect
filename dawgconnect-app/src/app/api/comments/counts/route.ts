
import { NextResponse } from "next/server";
import connectMongoDB from "@/config/mongodb";
import Comment from "@app/models/commentSchema";

export async function GET() {
    try {
        await connectMongoDB();

        const results = await Comment.aggregate([
            {
                $group: {
                    _id: "$postId",
                    count: { $sum: 1 }
                }
            }
        ]);

        const counts: Record<string, number> = {};

        for (const result of results) {
            counts[result._id.toString()] = result.count;
        }

        return NextResponse.json({ counts }, { status: 200 });
    } catch (error) {
        console.error("Error retrieving comment counts:", error);

        return NextResponse.json(
            { message: "Unable to retrieve comment counts" },
            { status: 500 }
        );
    }
}
