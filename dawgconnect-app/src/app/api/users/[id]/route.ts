
import { NextResponse, NextRequest } from "next/server";
import mongoose from "mongoose";
import connectMongoDB from "@/config/mongodb";
import User from "@app/models/userSchema";
import bcrypt from "bcryptjs";

// GET: Retrieve a specific user
export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json(
            { message: "Invalid ID format" },
            { status: 400 }
        );
    }

    await connectMongoDB();

    const user = await User.findById(id).select("-password_hash");

    if (!user) {
        return NextResponse.json(
            { message: "User not found" },
            { status: 404 }
        );
    }

    return NextResponse.json(
        { user },
        { status: 200 }
    );
}

// PUT: Update a specific user 
// ----- NOTE: this modifies the password in a very insecure way ----- //
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const { firstName, lastName, username, email, password } = await request.json();

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json(
            { message: "Invalid ID format" },
            { status: 400 }
        );
    }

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

    const updatedUser = await User.findByIdAndUpdate(
        id,
        {
            first_name: firstName,
            last_name: lastName,
            username: username.trim(),
            email: email,
            password_hash: passwordHash 
        },
        { new: true, runValidators: true }
    ).select("-password_hash");

    if (!updatedUser) {
        return NextResponse.json(
            { message: "User not found" },
            { status: 404 }
        );
    }

    return NextResponse.json(
        {
            message: "User updated successfully",
            user: updatedUser
        },
        { status: 200 }
    );
}

// DELETE: Delete a specific user
export async function DELETE(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json(
            { message: "Invalid ID format" },
            { status: 400 }
        );
    }

    await connectMongoDB();

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
        return NextResponse.json(
            { message: "User not found" },
            { status: 404 }
        );
    }

    return NextResponse.json(
        { message: "User deleted successfully" },
        { status: 200 }
    );
}
