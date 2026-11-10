
import connectMongoDB from "@/config/mongodb";
import User from "@app/models/userSchema";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";

// POST: Create a new user
export async function POST(request: NextRequest) {
    const { firstName, lastName, username, password, email } = await request.json();

    if (
        !firstName || typeof firstName !== "string" || !firstName.trim() ||
        !lastName || typeof lastName !== "string" || !lastName.trim() ||
        !username || typeof username !== "string" || !username.trim() ||
        !email || typeof email !== "string" || !email.trim() ||
        !password || typeof password !== "string" || !password.trim()
    ) {
        return NextResponse.json(
            { message: "Username and password are required" },
            { status: 400 }
        );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await connectMongoDB();

    const createdUser = await User.create({
        first_name: firstName,
        last_name: lastName,
        username: username.trim(),
        email: email,
        password_hash: passwordHash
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

    const users = await User.find().select("-password_hash");

    return NextResponse.json(
        { users },
        { status: 200 }
    );
}
