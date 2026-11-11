
import connectMongoDB from "@/config/mongodb";
import User from "@app/models/userSchema";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";

// POST: Create a new user
export async function POST(request: NextRequest) {
    try {
        const {
            firstName,
            lastName,
            username,
            password,
            email
        } = await request.json();

        // Validate required fields
        if (
            !username || typeof username !== "string" || !username.trim() ||
            !email || typeof email !== "string" || !email.trim() ||
            typeof password !== "string" || !password
        ) {
            return NextResponse.json(
                { message: "Username, email, and password are required." },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return NextResponse.json(
                { message: "Please enter a valid email address." },
                { status: 400 }
            );
        }

        if (password.length < 8) {
            return NextResponse.json(
                { message: "Password must be at least 8 characters." },
                { status: 400 }
            );
        }

        await connectMongoDB();

        // Check for existing username or email
        const existingUser = await User.findOne({
            $or: [
                { username: username.trim() },
                { email: email.trim().toLowerCase() }
            ]
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "Username or email already exists." },
                { status: 409 }
            );
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create new user
        const createdUser = await User.create({
            first_name: firstName?.trim() || undefined,
            last_name: lastName?.trim() || undefined,
            username: username.trim(),
            email: email.trim().toLowerCase(),
            password_hash: passwordHash
        });

        return NextResponse.json(
            {
                message: "User created successfully",
                user: {
                    _id: createdUser._id,
                    username: createdUser.username,
                    email: createdUser.email
                }
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Create user error:", error);

        return NextResponse.json(
            { message: "Unable to create user." },
            { status: 500 }
        );
    }
}

// GET: Retrieve all users
export async function GET() {
    try {
        await connectMongoDB();

        const users = await User.find().select("-password_hash");

        return NextResponse.json(
            { users },
            { status: 200 }
        );

    } catch (error) {
        console.error("Get users error:", error);

        return NextResponse.json(
            { message: "Unable to retrieve users." },
            { status: 500 }
        );
    }
}
