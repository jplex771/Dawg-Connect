import connectMongoDB from "@/config/mongodb";
import Item from "@app/models/itemSchema";
import { useParams } from "next/navigation";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";

type RouterParams = {
    params: Promise<{id: string}>
}

export async function GET(request: Request, { params }: RouterParams) {
    const { id } = await params;
    await connectMongoDB();
    const item = await Item.findOne({_id: id});
    if (!item) {
        return NextResponse.json({ message: "Item not found" }, { status: 404 })
    }
    return NextResponse.json({ item }, { status: 200 });
}