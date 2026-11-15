"use client";

import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { PostErrors } from "@app/lib/postValidation";
import type { YouTubeVideo } from "@app/lib/youtube";
import VideoPicker from "@app/components/videoPicker";
import { ApiPost, PostData, toPostData } from "../lib/postUtilities";

// Field names match what the API expects
const emptyPost: PostData = {
    id: "",
    title: "",
    author: "",
    course: "",
    description: "",
    topic: "",
    image: "",
    video: undefined
};

const topics = ["Web Development", "AI / ML", "Cybersecurity", "Math Help"];

const inputStyle =
    "w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f] focus:ring-2 focus:ring-[#ba0c2f]/20";

const errorStyle = "mt-1 text-sm text-red-700";

type EditPostFormProp = {
    id: string;
};

export default function EditPostForm({ id }: EditPostFormProp) {
    const router = useRouter();
    const [postUpdate, setPostUpdate] = useState<PostData>(emptyPost);
    const [video, setVideo] = useState<YouTubeVideo | null>(null);
    const [fieldErrors, setFieldErrors] = useState<PostErrors>({});
    const [formError, setFormError] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
        setPostUpdate({ ...postUpdate, [e.target.name]: e.target.value });
    }

    useEffect(() => {
        const controller = new AbortController();

        async function loadPost() {
            try {
                const response = await fetch(`/api/posts/${id}`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error("Could not load the post");
                }

                const result: { post: ApiPost } = await response.json();
                const mappedPost = await toPostData(result.post);

                setPostUpdate(mappedPost);
                setVideo(result.post.video ?? null);
            } catch (error) {
                if (controller.signal.aborted) return;

                setFormError(
                    error instanceof Error
                        ? error.message
                        : "Could not load the post"
                );
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        void loadPost();

        return () => controller.abort();
    }, [id]);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setFieldErrors({});
        setFormError("");
        setIsSubmitting(true);

        try {
            const response = await fetch(`/api/posts/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...postUpdate,
                    videoId: video?.videoId ?? null,
                }),
            });

            if (response.ok) {
                router.push(`/pages/postDetails/${id}`);
                router.refresh();
                return;
            }

            const result = await response.json().catch(() => ({}));
            setFieldErrors(result.errors ?? {});
            setFormError(
                result.message ??
                    "Could not publish your post edit. Please try again."
            );
        } catch {
            setFormError(
                "Could not reach the server. Check your connection and try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    if (isLoading) {
        return <p className="text-stone-600">Loading post...</p>;
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
                <label htmlFor="title" className="mb-2 block text-sm font-semibold">
                    Title
                </label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    value={postUpdate.title}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                />
                {fieldErrors.title && (
                    <p className={errorStyle}>{fieldErrors.title}</p>
                )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="course" className="mb-2 block text-sm font-semibold">
                        Course
                    </label>
                    <input
                        id="course"
                        name="course"
                        type="text"
                        value={postUpdate.course}
                        onChange={handleChange}
                        placeholder="CSCI 4300"
                        className={inputStyle}
                        required
                    />
                    {fieldErrors.course && (
                        <p className={errorStyle}>{fieldErrors.course}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="topic" className="mb-2 block text-sm font-semibold">
                        Topic
                    </label>
                    <select
                        id="topic"
                        name="topic"
                        value={postUpdate.topic}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                    >
                        <option value="" disabled>Choose a topic</option>
                        {topics.map((topic) => (
                            <option key={topic} value={topic}>
                                {topic}
                            </option>
                        ))}
                    </select>
                    {fieldErrors.topic && (
                        <p className={errorStyle}>{fieldErrors.topic}</p>
                    )}
                </div>
            </div>

            <div>
                <label htmlFor="description" className="mb-2 block text-sm font-semibold">
                    Description
                </label>
                <textarea
                    id="description"
                    name="description"
                    rows={5}
                    value={postUpdate.description}
                    onChange={handleChange}
                    placeholder="What are you sharing, and how will it help other students?"
                    className={inputStyle}
                    required
                />
                {fieldErrors.description && (
                    <p className={errorStyle}>{fieldErrors.description}</p>
                )}
            </div>

            <div>
                <label htmlFor="video-search" className="mb-2 block text-sm font-semibold">
                    YouTube video <span className="font-normal text-stone-500">(optional)</span>
                </label>
                <VideoPicker
                    selected={video}
                    onSelect={setVideo}
                    inputStyle={inputStyle}
                />
                {fieldErrors.videoId && (
                    <p className={errorStyle}>{fieldErrors.videoId}</p>
                )}
            </div>

            {formError && (
                <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                    {formError}
                </p>
            )}

            <button
                type="submit"
                disabled={isSubmitting || isLoading}
                className="self-end rounded-lg bg-[#ba0c2f] px-6 py-3 font-semibold text-white shadow transition hover:bg-[#9a0a27] disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? "Saving..." : "Save Changes →"}
            </button>
        </form>
    );
}