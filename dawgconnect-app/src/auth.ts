
import { authConfig } from "./auth.config";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import User from "@app/models/userSchema";
import connectMongoDB from "@/config/mongodb";

export const {
    handlers,
    auth,
    signIn,
    signOut,
} = NextAuth({
    ...authConfig,

    providers: [
        CredentialsProvider({
            async authorize(credentials) {
                if (!credentials) return null;

                const email = (credentials.email as string).trim().toLowerCase();
                const password = credentials.password as string;

                if (!email || !password) return null;

                try {
                    await connectMongoDB();

                    const user = await User.findOne({ email });

                    if (!user) return null;

                    const isMatch = await bcrypt.compare(
                        password,
                        user.password_hash
                    );

                    if (!isMatch) return null;

                    const fullName = [
                        user.first_name,
                        user.last_name
                    ]
                        .filter(Boolean)
                        .join(" ");

                    return {
                        id: user._id.toString(),
                        name: fullName || user.username,
                        username: user.username,
                        email: user.email,
                    };
                } catch (error) {
                    console.error("Authentication error:", error);
                    return null;
                }
            },
        }),
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.username = (user as typeof user & {
                    username?: string;
                }).username;
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                (session.user as typeof session.user & {
                    username?: string;
                }).username = token.username as string | undefined;
            }

            return session;
        },
    },
});
