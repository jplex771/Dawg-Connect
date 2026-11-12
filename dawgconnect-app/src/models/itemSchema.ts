
import mongoose, { Schema, Document } from "mongoose";

export interface IItem extends Document {
    title: string;
}

const itemSchema: Schema<IItem> = new Schema(
    {
        title: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Item =
    mongoose.models.Item || mongoose.model<IItem>("Item", itemSchema);

export default Item;
