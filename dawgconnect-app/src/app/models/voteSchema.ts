
import mongoose, { Schema, Model } from "mongoose";

export type VoteType = {
    postId: mongoose.Types.ObjectId;
    username: string;
    value: 1 | -1;
};

const VoteSchema = new Schema<VoteType>(
    {
        postId: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Post",
        },
        username: {
            type: String,
            required: true,
        },
        value: {
            type: Number,
            required: true,
            enum: [1, -1],
        },
    },
    { timestamps: true }
);

// One vote per user per post.
VoteSchema.index(
    { postId: 1, username: 1 },
    { unique: true }
);

const Vote: Model<VoteType> =
    (mongoose.models.Vote as Model<VoteType>) ||
    mongoose.model<VoteType>("Vote", VoteSchema);

export default Vote;
