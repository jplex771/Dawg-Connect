// Talks to the YouTube Data API v3. Server-only: it uses the secret API key,
// so the browser goes through /api/youtube/search instead of calling Google.
//
// Quota: a search costs 100 units and a video lookup costs 1, out of 10,000 a day.

const API_URL = "https://www.googleapis.com/youtube/v3";

// What we keep about a video, both in search results and on a post
export type YouTubeVideo = {
  videoId: string;
  title: string;
  channelTitle: string;
  thumbnailUrl: string;
};

// Thrown when YouTube can't be reached or rejects the request (bad key, quota used up, ...)
export class YouTubeError extends Error {}

// YouTube video ids are always 11 letters, digits, "-" or "_"
export function isVideoId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{11}$/.test(value);
}

type Snippet = {
  title: string;
  channelTitle: string;
};

// Search results come back HTML-escaped ("Don&#39;t"), so turn them back into text
function decodeEntities(text: string) {
  return text
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function toVideo(videoId: string, snippet: Snippet): YouTubeVideo {
  return {
    videoId,
    title: decodeEntities(snippet.title),
    channelTitle: decodeEntities(snippet.channelTitle),
    // Every video has this thumbnail, and it's the host next.config.ts allows
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
  };
}

async function callYouTube(path: string, params: Record<string, string>) {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    throw new YouTubeError("YOUTUBE_API_KEY is not set");
  }

  const url = `${API_URL}/${path}?${new URLSearchParams({ ...params, key })}`;
  let response: Response;
  try {
    response = await fetch(url, { cache: "no-store" });
  } catch (error) {
    throw new YouTubeError(`Could not reach YouTube: ${(error as Error).message}`);
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new YouTubeError(`YouTube returned ${response.status}: ${body?.error?.message ?? "unknown error"}`);
  }
  return body;
}

// Up to 6 embeddable videos matching the search text
export async function searchVideos(query: string): Promise<YouTubeVideo[]> {
  const body = await callYouTube("search", {
    part: "snippet",
    type: "video",
    videoEmbeddable: "true",
    safeSearch: "strict",
    maxResults: "6",
    q: query,
  });

  const items: { id?: { videoId?: string }; snippet?: Snippet }[] = body.items ?? [];
  return items
    .filter((item) => isVideoId(item.id?.videoId) && item.snippet)
    .map((item) => toVideo(item.id!.videoId!, item.snippet!));
}

// Looks up one video by id. Returns null if it doesn't exist.
export async function getVideo(videoId: string): Promise<YouTubeVideo | null> {
  const body = await callYouTube("videos", { part: "snippet", id: videoId });
  const item: { snippet?: Snippet } | undefined = body.items?.[0];
  return item?.snippet ? toVideo(videoId, item.snippet) : null;
}
