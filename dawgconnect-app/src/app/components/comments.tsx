
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

type CommentData = {
    _id: string;
    username: string;
    content: string;
    createdAt: string;
};

type CommentsProps = {
    postId: string;
};

export default function Comments({ postId }: CommentsProps) {
    const { data: session } = useSession();

    const [comments, setComments] = useState<CommentData[]>([]);
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function fetchComments() {
        try {
            const response = await fetch(`/api/posts/${postId}/comments`);
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setComments(result.comments);
        } catch {
            setError("Unable to load comments.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchComments();
    }, [postId]);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!content.trim()) return;

        setSubmitting(true);
        setError("");

        try {
            const response = await fetch(`/api/posts/${postId}/comments`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ content })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setComments((previous) => [...previous, result.comment]);
            setContent("");
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to submit comment."
            );
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(commentId: string) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this comment?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `/api/posts/${postId}/comments/${commentId}`,
                { method: "DELETE" }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setComments((previous) =>
                previous.filter((comment) => comment._id !== commentId)
            );
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to delete comment."
            );
        }
    }

    return (
        <section className="w-full border-t border-stone-200 p-5">
            <h3 className="mb-4 text-lg font-semibold text-stone-900">
                Comments ({comments.length})
            </h3>

            {loading ? (
                <p className="text-sm text-stone-500">
                    Loading comments...
                </p>
            ) : comments.length === 0 ? (
                <p className="text-sm text-stone-500">
                    No comments yet. Be the first to comment!
                </p>
            ) : (
                <div className="mb-6 space-y-4">
                    {comments.map((comment) => (
                        <div
                            key={comment._id}
                            className="rounded-lg bg-stone-50 p-4"
                        >
                            <div className="mb-2 flex items-center justify-between">
                                <span className="text-sm font-semibold text-stone-800">
                                    {comment.username}
                                </span>

                                <span className="text-xs text-stone-400">
                                    {new Date(comment.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <p className="whitespace-pre-wrap text-sm text-stone-700">
                                {comment.content}
                            </p>

                            {session?.user?.name === comment.username && (
                                <button
                                    onClick={() => handleDelete(comment._id)}
                                    className="mt-2 text-xs text-red-600 hover:underline"
                                >
                                    Delete
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {session?.user ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                    <textarea
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        placeholder="Write a comment..."
                        maxLength={1000}
                        rows={3}
                        className="w-full rounded-lg border border-stone-300 p-3 text-sm focus:border-[#ba0c2f] focus:outline-none"
                    />

                    <div className="flex items-center justify-between">
                        <span className="text-xs text-stone-400">
                            {content.length}/1000
                        </span>

                        <button
                            type="submit"
                            disabled={!content.trim() || submitting}
                            className="rounded-lg bg-[#ba0c2f] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9e2a3f] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {submitting ? "Posting..." : "Post Comment"}
                        </button>
                    </div>
                </form>
            ) : (
                <p className="text-sm text-stone-500">
                    Sign in to leave a comment.
                </p>
            )}

            {error && (
                <p className="mt-3 text-sm text-red-600">
                    {error}
                </p>
            )}
        </section>
    );
}
