import Link from "next/link";
import Nav from "@components/nav";
import Post, { type PostData } from "@components/post";
import posts from "@app/data/posts.json";
import { isLoggedIn, setLoggedIn } from "@app/lib/auth";

export default function HomePage() {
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

          {/* Only logged-in users can create posts */}
          {isLoggedIn ? (
            <Link
              href="/home/create"
              className="self-start rounded-lg bg-[#ba0c2f] px-5 py-3 font-semibold text-white shadow transition hover:bg-[#9a0a27] md:self-auto"
            >
              + New post
            </Link>
          ) : (
            <p className="max-w-sm text-sm text-stone-500">
              Browse public discussions and resources. Sign in to ask questions and share your own.
            </p>
          )}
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
