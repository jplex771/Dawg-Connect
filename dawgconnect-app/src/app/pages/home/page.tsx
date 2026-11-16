"use client";

import { useEffect, useState } from "react";
import Nav from "@components/nav";
import Post from "../../components/post";
import { PostData } from "../../lib/postUtilities";
import type { PostType } from "@app/models/postSchema";
import PostButton from "../../components/postButton";
import { useSessionContext } from "../../context/session-provider";
import { ApiPost, toPostData } from "../../lib/postUtilities";

export default function HomePage() {
    const { isLoggedIn, updateCurrentPage, user } = useSessionContext();

    const [posts, setPosts] = useState<PostData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        updateCurrentPage("home");
        let ignore = false;

        async function loadPosts() {
            try {
                const response = await fetch("/api/posts");

                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                const result: { posts: ApiPost[] } = await response.json();

                if (!ignore) {
                    setPosts(result.posts.map(toPostData));
                    setError("");
                }
            } catch {
                if (!ignore) {
                    setError("We couldn't load posts right now. Please try again later.");
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadPosts();

        return () => {
            ignore = true;
        };
    }, [updateCurrentPage]);

    return (
        <div className="min-h-screen bg-[#f6f3ee] text-stone-900">
            <Nav />

            <main className="mx-auto max-w-6xl px-6 py-12">
                <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ba0c2f]">
                            {isLoggedIn
                                ? `Welcome, ${user?.username ?? "Dawg"}`
                                : "The UGA learning community"}
                        </p>

                        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
                            {isLoggedIn
                                ? "See what fellow Dawgs are sharing."
                                : "Discover what Dawgs are learning."}
                        </h1>
                    </div>

                    <PostButton />
                </header>

                {isLoading && (
                    <p className="mt-10 text-stone-500">Loading posts...</p>
                )}

                {error && (
                    <p
                        role="alert"
                        className="mt-10 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                        {error}
                    </p>
                )}

                {!isLoading && !error && posts.length === 0 && (
                    <p className="mt-10 text-stone-500">
                        No posts yet. Be the first to share something.
                    </p>
                )}

                <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <Post key={post.id} post={post} />
                    ))}
                </section>
            </main>
        </div>
    );
}