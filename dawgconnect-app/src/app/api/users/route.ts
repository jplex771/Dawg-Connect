
import connectMongoDB from "../../../../config/mongodb";
import User from "../../../models/userSchema";
import { NextResponse, NextRequest } from "next/server";

// POST: Create a new user
export async function POST(request: NextRequest) {
    const { username, password } = await request.json();

    if (
        !username || typeof username !== "string" || !username.trim() ||
        !password || typeof password !== "string" || !password.trim()
    ) {
        return NextResponse.json(
            { message: "Username and password are required" },
            { status: 400 }
        );
    }

    await connectMongoDB();

    const createdUser = await User.create({
        username: username.trim(),
        password: password
    });

    return NextResponse.json(
        {
            message: "User created successfully",
            user: {
                _id: createdUser._id,
                username: createdUser.username
            }
        },
        { status: 201 }
    );
}

// GET: Retrieve all users
export async function GET() {
    await connectMongoDB();

    const users = await User.find().select("-password");

    return NextResponse.json(
        { users },
        { status: 200 }
    );
}
