import mongoose, { Schema, Model } from "mongoose";

export type ItemType = {
    owner: string;
    title: string;
    description?: string;
    url?: string;
}

export type ItemDoc = mongoose.HydratedDocument<ItemType>;

const itemSchema = new Schema<ItemType>(
    {
        owner: { type: String, required: true },
        title: { type: String, required: true },
        description: String,
        url: String
    },
    { timestamps: true }
);

export const Item: Model<ItemType> = 
    (mongoose.models.Item as Model<ItemType>) ||
    mongoose.model<ItemType>("Item", itemSchema);

export default Item;