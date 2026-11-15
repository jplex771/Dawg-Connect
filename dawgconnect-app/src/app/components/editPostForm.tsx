// Form for creating a new post. Sends the post to POST /api/posts and shows
// any errors the API sends back.
"use client";

import { useState, useEffect, type ChangeEvent, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import type { PostErrors } from "@app/lib/postValidation";
import type { YouTubeVideo } from "@app/lib/youtube";
import VideoPicker from "@app/components/videoPicker";

// Field names match what the API expects
const emptyPost = {
  title: "",
  course: "",
  topic: "",
  description: "",
};

const topics = ["Web Development", "AI / ML", "Cybersecurity", "Math Help"];

const inputStyle =
  "w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f] focus:ring-2 focus:ring-[#ba0c2f]/20";

const errorStyle = "mt-1 text-sm text-red-700";

type EditPostFormProp = {
    id: string;
}

export default function EditPostForm({ id }: EditPostFormProp) {
    const router = useRouter();
    const [postUpdate, setPostUpdate] = useState(emptyPost);
    //const [currentPost, setCurrentPost] = useState(null);
    const [video, setVideo] = useState<YouTubeVideo | null>(null); // optional YouTube video
    const [fieldErrors, setFieldErrors] = useState<PostErrors>({}); // one message per invalid field
    const [formError, setFormError] = useState(""); // message for the whole form
    const [isSubmitting, setIsSubmitting] = useState(false);

    // One handler for every field: the input's name tells us which value to update
    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
        setPostUpdate({ ...postUpdate, [e.target.name]: e.target.value });
    }
    
    useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
        console.log("loadPost called");
        try {
        const response = await fetch(`/api/posts/${id}`, {
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error("Could not load the post");
        }

        const result: unknown = await response.json();

        if (
            typeof result !== "object" ||
            result === null ||
            !("post" in result)
        ) {
            throw new Error("Invalid API response");
        }

        const post = result.post;

        if (
            typeof post !== "object" ||
            post === null ||
            !("title" in post) || typeof post.title !== "string" ||
            !("course" in post) || typeof post.course !== "string" ||
            !("topic" in post) || typeof post.topic !== "string" ||
            !("description" in post) || typeof post.description !== "string"
        ) {
            throw new Error("The post is missing required fields");
        }

        setPostUpdate({
            title: post.title,
            course: post.course,
            topic: post.topic,
            description: post.description,
        });
        console.log(postUpdate); //
        } catch (error) {
        if (controller.signal.aborted) return;

        setFormError(
            error instanceof Error ? error.message : "Could not load the post"
        );
        }
    }

    void loadPost();

    return () => controller.abort();
    }, [id]);


    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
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
                videoId: video?.videoId ?? null
            }),
        });

        if (response.ok) {
            //setPostUpdate(emptyPost); // clear the form
            router.push(`/pages/postDetails/${id}`);
            return;
        }

        // The API answers errors with { message, errors? }
        const result = await response.json().catch(() => ({}));
        setFieldErrors(result.errors ?? {});
        setFormError(result.message ?? "Could not publish your post edit. Please try again.");
        } catch {
        setFormError("Could not reach the server. Check your connection and try again.");
        } finally {
        setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
            <label htmlFor="title" className="mb-2 block text-sm font-semibold">Title</label>
            <input
                id="title"
                name="title"
                type="text"
                value={postUpdate.title} // Show title from post (current post)
                onChange={handleChange}
                className={inputStyle}
                required
            />
            {fieldErrors.title && <p className={errorStyle}>{fieldErrors.title}</p>}
            </div>
    
            <div className="grid gap-5 sm:grid-cols-2">
            <div>
                <label htmlFor="course" className="mb-2 block text-sm font-semibold">Course</label>
                <input
                id="course"
                name="course"
                type="text"
                value={postUpdate.course} // Show course from post (current post)
                onChange={handleChange}
                placeholder="CSCI 4300"
                className={inputStyle}
                required
                />
                {fieldErrors.course && <p className={errorStyle}>{fieldErrors.course}</p>}
            </div>
            <div>
                <label htmlFor="topic" className="mb-2 block text-sm font-semibold">Topic</label>
                <select
                id="topic"
                name="topic"
                value={postUpdate.topic} // Show topic from post (current post)
                onChange={handleChange}
                className={inputStyle}
                required
                >
                <option value="" disabled>Choose a topic</option>
                {topics.map((topic) => (
                    <option key={topic} value={topic}>{topic}</option>
                ))}
                </select>
                {fieldErrors.topic && <p className={errorStyle}>{fieldErrors.topic}</p>}
            </div>
            </div>
    
            <div>
            <label htmlFor="description" className="mb-2 block text-sm font-semibold">Description</label>
            <textarea
                id="description"
                name="description"
                rows={5}
                value={postUpdate.description} // Show description from post (current post)
                onChange={handleChange}
                placeholder="What are you sharing, and how will it help other students?"
                className={inputStyle}
                required
            />
            {fieldErrors.description && <p className={errorStyle}>{fieldErrors.description}</p>}
            </div>
    
            <div>
                <label htmlFor="video-search" className="mb-2 block text-sm font-semibold">
                YouTube video <span className="font-normal text-stone-500">(optional)</span>
                </label>
                <VideoPicker selected={video} onSelect={setVideo} inputStyle={inputStyle} />
                {fieldErrors.videoId && <p className={errorStyle}>{fieldErrors.videoId}</p>}
            </div>
    
            {formError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {formError}
            </p>
            )}
    
            <button
            type="submit"
            disabled={isSubmitting}
            className="self-end rounded-lg bg-[#ba0c2f] px-6 py-3 font-semibold text-white shadow transition hover:bg-[#9a0a27] disabled:cursor-not-allowed disabled:opacity-60"
            >
            {isSubmitting ? "Saving…" : "Save →"}
            </button>
        </form>
    );
}
