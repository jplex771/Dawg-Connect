import connectMongoDB from "@/config/mongodb";
import Item from "@app/models/itemSchema";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "@/src/auth";

// Adding, editing and deleting items needs a logged-in user
async function notSignedIn() {
    const session = await auth();
    return session?.user ? null : NextResponse.json({ message: "You must be signed in to do that" }, { status: 401 });
}

export async function POST(request: NextRequest) {
    const denied = await notSignedIn();
    if (denied) {
        return denied;
    }
    const { owner, title, description, url } = await request.json();
    await connectMongoDB();
    const created = await Item.create({ owner, title, description, url });

    return NextResponse.json(
        { message: "Item successfully created", item: created},
        { status: 201 }
    )
}

export async function GET() {
    await connectMongoDB();
    const items = await Item.find();
    return NextResponse.json(
        JSON.stringify({ items }), {
            status: 200,
            headers: {
                "content-type": "application/json"
            }
        }
    )
}