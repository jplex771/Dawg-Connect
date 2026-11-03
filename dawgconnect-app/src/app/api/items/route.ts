import connectMongoDB from "@/config/mongodb";
import Item from "@app/models/itemSchema";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function POST(request: NextRequest) {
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