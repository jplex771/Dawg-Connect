
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/src/auth";
import Nav from "@components/nav";
import AddPostForm from "@components/addPostForm";

export default function CreatePostPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CreatePostContent />
    </Suspense>
  );
}

async function CreatePostContent() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  if (!isLoggedIn) {
    redirect("/pages/authorize/login");
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Nav />

      <div className="grid md:grid-cols-[2fr_3fr]">
        <aside className="bg-[#221d1b] px-8 py-12 text-stone-100 md:px-12 md:py-20">
          <Link
            href="/pages/home"
            className="text-sm text-stone-300 hover:text-white"
          >
            ← Back to home
          </Link>

          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-[#e0738a]">
            New post
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            Share something worth learning.
          </h1>

          <p className="mt-6 text-stone-300">
            Post a course discussion, a helpful resource, or a peer-led
            mini-course for other Dawgs.
          </p>
        </aside>

        <main className="px-8 py-12 md:px-16 md:py-20">
          <AddPostForm />
        </main>
      </div>
    </div>
  );
}
