
import connectMongoDB from "@/config/mongodb";
import User from "@app/models/userSchema";
import { NextResponse, NextRequest } from "next/server";

// GET: Retrieve all users
export async function GET() {
    await connectMongoDB();

    const users = await User.find().select("-password_hash");

    return NextResponse.json(
        { users },
        { status: 200 }
    );
}
