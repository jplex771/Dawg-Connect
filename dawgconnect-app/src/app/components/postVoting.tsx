
"use client";

import { useEffect, useState } from "react";

type VoteData = {
    upvotes: number;
    downvotes: number;
    userVote: number | null;
};

export default function PostVoting({ postId }: { postId: string }) {
    const [votes, setVotes] = useState<VoteData>({
        upvotes: 0,
        downvotes: 0,
        userVote: null,
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchVotes() {
            try {
                const response = await fetch(
                    `/api/posts/${postId}/vote`
                );

                const data = await response.json();

                if (!response.ok) {
                    console.error("Vote API error:", data.message);
                    return;
                }

                setVotes(data);
            } catch (error) {
                console.error("Error fetching votes:", error);
            }
        }

        fetchVotes();
    }, [postId]);

    async function handleVote(value: 1 | -1) {
        if (loading) return;

        setLoading(true);

        try {
            const response = await fetch(
                `/api/posts/${postId}/vote`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ value }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Unable to vote");
                return;
            }

            setVotes(data);
        } catch (error) {
            console.error("Error submitting vote:", error);
            alert("Something went wrong while voting.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex items-center gap-4 border-t border-stone-200 px-5 py-3">
            <button
                type="button"
                onClick={() => handleVote(1)}
                disabled={loading}
                aria-label="Upvote post"
                aria-pressed={votes.userVote === 1}
                className={`flex items-center gap-1 rounded-md px-2 py-1 text-sm transition ${
                    votes.userVote === 1
                        ? "bg-green-100 text-green-700"
                        : "text-stone-500 hover:bg-stone-100"
                }`}
            >
                <span>▲</span>
                <span>{votes.upvotes}</span>
            </button>

            <button
                type="button"
                onClick={() => handleVote(-1)}
                disabled={loading}
                aria-label="Downvote post"
                aria-pressed={votes.userVote === -1}
                className={`flex items-center gap-1 rounded-md px-2 py-1 text-sm transition ${
                    votes.userVote === -1
                        ? "bg-red-100 text-red-700"
                        : "text-stone-500 hover:bg-stone-100"
                }`}
            >
                <span>▼</span>
                <span>{votes.downvotes}</span>
            </button>
        </div>
    );
}
