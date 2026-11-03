"use client"

import Link from "next/link";
import Nav from "@components/nav";
import Post, { type PostData } from "@components/post";
import posts from "@app/data/posts.json";
import { isLoggedIn } from "@app/lib/auth";
import PostButton from "../components/postButton";
import { useSession } from "../context/session-provider";

export default function HomePage() {
  const { isLoggedIn } = useSession();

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

        <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(posts as PostData[]).map((post) => (
            <Post key={post.id} post={post} />
          ))}
        </section>
      </main>
    </div>
  );
}
