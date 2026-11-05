import mongoose, { Schema, Model } from "mongoose";

export type PostType = {
    user_id: number;
    title: string;
    course: string;
    topic: string;
    description: string;
    resource_url?: string;
}

export type PostDoc = mongoose.HydratedDocument<PostType>;

const PostSchema = new Schema<PostType>(
    {
        user_id: { type: Number, required: true },
        title: { type: String, required: true },
        course: { type: String, required: true },
        topic: { type: String, required: true },
        description: { type: String, required: true },
        resource_url: { type: String, required: true }
    },
    { timestamps: true }
);

export const Post: Model<PostType> = 
    (mongoose.models.Post as Model<PostType>) ||
    mongoose.model<PostType>("Post", PostSchema);

export default Post;