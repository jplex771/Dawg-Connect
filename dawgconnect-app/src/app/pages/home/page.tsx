"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@components/nav";
import Post, { type PostData } from "@components/post";
import type { PostType } from "@app/models/postSchema";
import PostButton from "../../components/postButton";
import { useSessionContext } from "../../context/session-provider";
import { auth } from "@/src/auth";

// A post as it comes back from GET /api/posts
type ApiPost = PostType & { _id: string; createdAt: string };

// Posts with a YouTube video use its thumbnail; the rest get a picture for their topic
const topicImages: Record<string, string> = {
  "Web Development": "/images/posts/web-programming.svg",
  "AI / ML": "/images/posts/movie-recommender.svg",
  "Math Help": "/images/posts/linear-algebra.svg",
};
const defaultImage = "/images/posts/web-programming.svg";

// Converts a post from the API into what the Post card displays
function toPostData(post: ApiPost): PostData {
  return {
    id: post._id,
    title: post.title,
    author: post.author ?? "Unknown", // posts made before author was added have none
    course: post.course,
    content: post.description,
    //meta: `${post.topic} · ${date}`,
    image: post.video?.thumbnailUrl ?? topicImages[post.topic] ?? defaultImage,
  };
}

export default function HomePage() {
  const { isLoggedIn, currentPage, updateCurrentPage } = useSessionContext();
  const [posts, setPosts] = useState<PostData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  
  
  // Load the posts from the API when the page is shown
  useEffect(() => {
    updateCurrentPage("home");

    let ignore = false; // stops a finished request from updating a page that was left

    async function loadPosts() {
      try {
        const response = await fetch("/api/posts");
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const result: { posts: ApiPost[] } = await response.json();
        console.log("Test table:");
        console.table(
          result.posts.map((post) => ({
            id: post._id,
            author: post.author,
            content: post.description,
            //meta: post.meta
          }))
        );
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
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f3ee] text-stone-900">
      <Nav />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ba0c2f]">
              {isLoggedIn ? "Welcome back" : "The UGA learning community"}
            </p>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl">
              {isLoggedIn ? "See what fellow Dawgs are sharing." : "Discover what Dawgs are learning."}
            </h1>
          </div>

          <PostButton />
        </header>

        {isLoading && <p className="mt-10 text-stone-500">Loading posts…</p>}

        {error && (
          <p role="alert" className="mt-10 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        )}

        {!isLoading && !error && posts.length === 0 && (
          <p className="mt-10 text-stone-500">No posts yet. Be the first to share something.</p>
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
