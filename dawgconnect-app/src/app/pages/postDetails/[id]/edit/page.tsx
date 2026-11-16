"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import Nav from "@components/nav";
import EditPostForm from "@/src/app/components/editPostForm";

export default function EditPostPage() {
  return (
    <Suspense fallback={<p>Loading edit page…</p>}>
      <EditPostContent />
    </Suspense>
  );
}

function EditPostContent() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="min-h-screen bg-stone-50">
      <Nav />

      <div className="grid md:grid-cols-[2fr_3fr]">
        <aside className="bg-[#221d1b] px-8 py-12 text-stone-100 md:px-12 md:py-20">
          <Link
            href={`/pages/postDetails/${id}`}
            className="text-sm text-stone-300 hover:text-white"
          >
            ← Back to post
          </Link>

          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-[#e0738a]">
            Edit post
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            Update your post.
          </h1>

          <p className="mt-6 text-stone-300">
            Make changes to your course discussion, helpful resource, or peer-led mini-course.
          </p>
        </aside>

        <main className="px-8 py-12 md:px-16 md:py-20">
          <EditPostForm id={id} />
        </main>
      </div>
    </div>
  );
}