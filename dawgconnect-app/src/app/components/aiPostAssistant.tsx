"use client";

import { SetStateAction, useEffect, useState } from "react";
import type { PostDraft } from "@app/lib/postValidation";

type Props = {
  onDraft: (draft: PostDraft) => void;
  published: boolean
};

export default function AIPostAssistant({ onDraft, published }: Props) {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isPublished, setIsPublished] = useState<boolean>(published);

  useEffect(() => {// mine
    setMessage("");
    setPrompt("");
    published = false;
  },[isPublished])

  async function generateDraft() {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/ai/post-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(result.message ?? "Could not generate a draft. Please try again.");
        return;
      }
      
      onDraft(result.draft as PostDraft);
      setMessage("Draft added to the form. Review it before publishing.");
    } catch {
      setError("Could not reach the AI service. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <section className="rounded-xl border border-stone-200 bg-stone-100 p-4">
      <label htmlFor="ai-post-prompt" className="mb-2 block text-sm font-semibold">
        Need help writing your post?
      </label>
      <p className="mb-3 text-sm text-stone-600">
        Describe the post you want, including the course and what you want to teach.
      </p>
      <textarea
        id="ai-post-prompt"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        rows={3}
        maxLength={2000}
        placeholder="Create a post for CSCI 4300 about preparing for a frontend interview..."
        className="w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f] focus:ring-2 focus:ring-[#ba0c2f]/20"
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-stone-500">The generated text is a draft. Check it for accuracy.</p>
        <button
          type="button"
          onClick={generateDraft}
          disabled={isGenerating || !prompt.trim()}
          className="shrink-0 rounded-lg bg-stone-700 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? "Writing…" : "Fill form"}
        </button>
      </div>
      {message && <p className="mt-3 text-sm text-green-700">{message}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </section>
  );
}
