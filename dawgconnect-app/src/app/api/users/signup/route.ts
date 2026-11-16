import connectMongoDB from "@/config/mongodb";
import User from "@app/models/userSchema";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";

// POST: Create a new user
export async function POST(request: NextRequest) {
    try {
        const { firstName, lastName, username, password, email } = await request.json();

        if (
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
    } catch (error) {
        // Mongo error 11000 = the unique username or email is already used
        if ((error as { code?: number }).code === 11000) {
            return NextResponse.json(
                { message: "That username or email is already taken" },
                { status: 409 }
            );
        }
        console.error("Create user error:", error);
        return NextResponse.json(
            { message: "Unable to create user" },
            { status: 500 }
        )
    }
    
}