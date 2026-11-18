
import mongoose, { Schema, Model } from "mongoose";

export type CommentType = {
    postId: mongoose.Types.ObjectId;
    username: string;
    content: string;
};

const CommentSchema = new Schema<CommentType>(
    {
        postId: {
            type: Schema.Types.ObjectId,
            ref: "Post",
            required: true
        },
        username: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000
        }
    },
    { timestamps: true }
);

CommentSchema.index({ postId: 1, createdAt: 1 });

const Comment: Model<CommentType> =
    (mongoose.models.Comment as Model<CommentType>) ||
    mongoose.model<CommentType>("Comment", CommentSchema);

export default Comment;
