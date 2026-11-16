
import { NextResponse, NextRequest } from "next/server";
import mongoose from "mongoose";
import connectMongoDB from "@/config/mongodb";
import User from "@app/models/userSchema";
import bcrypt from "bcryptjs";
import { auth } from "@/src/auth";

// Only the logged-in user can change or delete their own account.
// Returns an error response to send back, or null if the request is allowed.
async function checkOwnAccount(id: string) {
    const session = await auth();
    if (!session?.user?.email) {
        return NextResponse.json({ message: "You must be signed in to do that" }, { status: 401 });
    }
    await connectMongoDB();
    const target = await User.findById(id).select("email");
    if (!target) {
        return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    if (target.email !== session.user.email) {
        return NextResponse.json({ message: "You can only change your own account" }, { status: 403 });
    }
    return null;
}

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
    const { username, email, password } = await request.json();

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json(
            { message: "Invalid ID format" },
            { status: 400 }
        );
    }

    const denied = await checkOwnAccount(id);
    if (denied) {
        return denied;
    }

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

    const updatedUser = await User.findByIdAndUpdate(
        id,
        {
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

    const denied = await checkOwnAccount(id);
    if (denied) {
        return denied;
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
