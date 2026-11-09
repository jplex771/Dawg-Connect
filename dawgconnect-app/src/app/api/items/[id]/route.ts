import connectMongoDB from "@/config/mongodb";
import Item from "@app/models/itemSchema";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

type RouterParams = {
    params: Promise<{id: string}>
}

export async function GET(request: Request, { params }: RouterParams) {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json(
            { message: "Invalid ID format" },
            { status: 400 }
        );
    }
    await connectMongoDB();
    const item = await Item.findOne({_id: new mongoose.Types.ObjectId(id)});
    if (!item) {
        return NextResponse.json({ message: "Item not found" }, { status: 404 })
    }
    return NextResponse.json({ item }, { status: 200 });
}

export async function PUT(request: NextRequest, { params }: RouterParams) {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json(
            { message: "Invalid ID format" },
            { status: 400 }
        );
    }
    const { owner, title, description, url } = await request.json();

    connectMongoDB();
    await Item.findByIdAndUpdate(id, { owner, title, description, url });

    return NextResponse.json({ message: "Item updated" }, { status: 200 });
}

export async function DELETE(request: NextRequest, { params }: RouterParams) {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json({message: "Invalid ID format"}, {status: 400});
    }
    await connectMongoDB();
    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
        return NextResponse.json({message: "Item not found"}, {status: 404});
    }
    return NextResponse.json({message: "Item deleted"}, {status: 200});
}