import mongoose, { Schema, Model } from "mongoose";

export type PostType = {
    title: string;
    author: string;
    course: string;
    meta: string;
    content: string;
    image: string;
}

export type PostDoc = mongoose.HydratedDocument<PostType>;

const PostSchema = new Schema<PostType>(
    {
        title: { type: String, required: true },
        author: { type: String, required: true },
        course: { type: String, required: true },
        meta: { type: String, required: true },
        content: { type: String, required: true },
        image: { type: String, required: true }
    },
    { timestamps: true }
);

export const Post: Model<PostType> = 
    (mongoose.models.Post as Model<PostType>) ||
    mongoose.model<PostType>("Post", PostSchema);

export default Post;
