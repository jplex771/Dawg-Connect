'use client'

import Link from "next/link";
import { useSessionContext } from "../context/session-provider";

export default function PostButton() {
    const { isLoggedIn } = useSessionContext();

    return (
        <div className="flex w-full shrink-0 justify-start md:w-auto md:justify-end">
          {isLoggedIn ? (
            <Link
              href="/pages/home/create"
              className="inline-flex w-fit items-center justify-center whitespace-nowrap rounded-lg bg-[#ba0c2f] px-5 py-3 font-semibold text-white shadow transition hover:bg-[#9a0a27]"
            >
              + New post
            </Link>
          ) : (
            <p className="max-w-sm text-sm text-stone-500">
              Browse public discussions and resources. Sign in to ask questions and share your own.
            </p>
          )}
        </div>
    );
}