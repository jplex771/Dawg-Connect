import mongoose, { Schema, Model } from "mongoose";

export type UserType = {
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    password_hash: string;
}

export type UserDoc = mongoose.HydratedDocument<UserType>;

const userSchema = new Schema<UserType>(
    {
        first_name: { type: String, required: true },
        last_name: { type: String, required: true },
        username: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        password_hash: { type: String, required: true, unique: true }
    },
    { timestamps: true }
);

export const User: Model<UserType> = 
    (mongoose.models.User as Model<UserType>) ||
    mongoose.model<UserType>("User", userSchema);

export default User;