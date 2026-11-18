// Form for creating a new post. Sends the post to POST /api/posts and shows
// any errors the API sends back.
"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import type { PostDraft, PostErrors } from "@app/lib/postValidation";
import type { YouTubeVideo } from "@app/lib/youtube";
import VideoPicker from "@app/components/videoPicker";
import AIPostAssistant from "@app/components/aiPostAssistant";

// Field names match what the API expects
const emptyPost: PostDraft = {
  title: "",
  course: "",
  topic: "",
  description: "",
};

import { topics } from "@app/lib/postUtilities";

const inputStyle =
  "w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f] focus:ring-2 focus:ring-[#ba0c2f]/20";

const errorStyle = "mt-1 text-sm text-red-700";

export default function AddPostForm() {
  const router = useRouter();
  const [newPost, setNewPost] = useState(emptyPost);
  const [video, setVideo] = useState<YouTubeVideo | null>(null); // optional YouTube video
  const [fieldErrors, setFieldErrors] = useState<PostErrors>({}); // one message per invalid field
  const [formError, setFormError] = useState(""); // message for the whole form
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPublished, setIsPublished] = useState<boolean>(false);

  // One handler for every field: the input's name tells us which value to update
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  }

  function applyAIDraft(draft: PostDraft) {
    setNewPost(draft);
    setFieldErrors({});
    setFormError("");
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setFormError("");
    setIsSubmitting(true);

    try {
      // The session cookie goes along automatically, so the API knows who is posting
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newPost, videoId: video?.videoId ?? null }),
      });

      if (response.ok) {
        setNewPost(emptyPost); // clear the form
        setVideo(null);
        setIsPublished(true); // clear AI drafter
        router.push("/pages/home");
        return;
      }

      // The API answers errors with { message, errors? }
      const result = await response.json().catch(() => ({}));
      setFieldErrors(result.errors ?? {});
      setFormError(result.message ?? "Could not publish your post. Please try again.");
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
          value={newPost.title}
          onChange={handleChange}
          placeholder="Frontend interview checklist for CS students"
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
            value={newPost.course}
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
            value={newPost.topic}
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
          value={newPost.description}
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
        {isSubmitting ? "Publishing…" : "Publish post →"}
      </button>

      <AIPostAssistant 
        onDraft={applyAIDraft}
        published={isPublished}
         />
    </form>
  );
}
