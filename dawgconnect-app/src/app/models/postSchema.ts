import mongoose, { Schema, Model } from "mongoose";
import type { YouTubeVideo } from "@app/lib/youtube";

export type PostType = {
    author: string; // username of the poster (usernames are unique)
    title: string;
    course: string;
    topic: string;
    description: string;
    video?: YouTubeVideo; // optional YouTube video attached to the post
}

export type PostDoc = mongoose.HydratedDocument<PostType>;

const VideoSchema = new Schema<YouTubeVideo>(
    {
        videoId: { type: String, required: true },
        title: { type: String, required: true },
        channelTitle: { type: String, required: true },
        thumbnailUrl: { type: String, required: true },
    },
    { _id: false }
);

const PostSchema = new Schema<PostType>(
    {
        author: { type: String, required: true },
        title: { type: String, required: true },
        course: { type: String, required: true },
        topic: { type: String, required: true },
        description: { type: String, required: true },
        video: { type: VideoSchema, required: false }
    },
    { timestamps: true }
);

export const Post: Model<PostType> = 
    (mongoose.models.Post as Model<PostType>) ||
    mongoose.model<PostType>("Post", PostSchema);

export default Post;
