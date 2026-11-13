// Lets the poster search YouTube and attach one video to their post.
// Searches go through our /api/youtube/search route, which holds the API key.
"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import type { YouTubeVideo } from "@app/lib/youtube";

type Props = {
  selected: YouTubeVideo | null;
  onSelect: (video: YouTubeVideo | null) => void;
  inputStyle: string;
};

export default function VideoPicker({ selected, onSelect, inputStyle }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<YouTubeVideo[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [message, setMessage] = useState("");

  // Only searches when asked (button or Enter): each search uses YouTube quota
  async function search() {
    if (!query.trim() || isSearching) return;
    setIsSearching(true);
    setMessage("");

    try {
      const response = await fetch(`/api/youtube/search?q=${encodeURIComponent(query.trim())}`);
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setResults([]);
        setMessage(result.message ?? "Search failed. Please try again.");
        return;
      }
      setResults(result.videos);
      if (result.videos.length === 0) setMessage("No videos found. Try different words.");
    } catch {
      setMessage("Could not reach the server. Check your connection and try again.");
    } finally {
      setIsSearching(false);
    }
  }

  // Enter in the search box searches instead of submitting the whole post
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      search();
    }
  }

  function pick(video: YouTubeVideo) {
    onSelect(video);
    setResults([]);
    setQuery("");
  }

  if (selected) {
    return (
      <div className="flex items-center gap-4 rounded-lg border border-stone-200 bg-stone-50 p-3">
        <Image src={selected.thumbnailUrl} alt="" width={120} height={68} className="rounded" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-stone-900">{selected.title}</p>
          <p className="text-sm text-stone-500">{selected.channelTitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="rounded-lg border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:bg-stone-100"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          id="video-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search YouTube, e.g. React hooks tutorial"
          maxLength={100}
          className={inputStyle}
        />
        <button
          type="button"
          onClick={search}
          disabled={isSearching || !query.trim()}
          className="rounded-lg bg-stone-700 px-4 font-semibold text-white hover:bg-stone-800 disabled:opacity-60"
        >
          {isSearching ? "Searching…" : "Search"}
        </button>
      </div>

      {message && <p className="text-sm text-stone-600">{message}</p>}

      {results.length > 0 && (
        <ul className="flex flex-col gap-2">
          {results.map((video) => (
            <li key={video.videoId}>
              <button
                type="button"
                onClick={() => pick(video)}
                className="flex w-full items-center gap-3 rounded-lg border border-stone-200 p-2 text-left hover:border-[#ba0c2f] hover:bg-red-50"
              >
                <Image src={video.thumbnailUrl} alt="" width={120} height={68} className="rounded" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-stone-900">{video.title}</span>
                  <span className="block text-sm text-stone-500">{video.channelTitle}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
