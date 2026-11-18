
// Defines what each post is rendered as: cover image, course tag, author, title, and content.

import Image from "next/image";
import Link from "next/link";
import { PostData } from "../lib/postUtilities";
import Card from "./card";
import PostVoting from "./postVoting";

export function getInitials(name: string) {
    return name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase();
}

export default function Post({
    post,
    commentCount = 0
}: {
    post: PostData;
    commentCount?: number;
}) {
    const postDetailsUrl = `/pages/postDetails/${post.id}`;

    return (
        <Card className="flex h-full flex-col transition hover:-translate-y-1 hover:shadow-md">
            <Link href={postDetailsUrl} className="flex flex-1 flex-col">
                <div className="relative">
                    <Image
                        src={post.image}
                        alt={`${post.course} cover`}
                        width={600}
                        height={300}
                        className="h-36 w-full object-cover"
                    />

                    <span className="absolute left-4 top-4 rounded-md bg-white px-2 py-1 text-xs font-semibold uppercase tracking-wide text-[#ba0c2f]">
                        {post.course}
                    </span>

                    <Image
                        src={`/images/icons/${post.topic}.svg`}
                        alt={post.topic}
                        width={50}
                        height={50}
                        className="absolute right-4 top-4"
                    />
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-center gap-2 text-sm text-stone-500">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9e2a3f] text-xs font-semibold text-white">
                            {post.author !== undefined
                                ? getInitials(post.author)
                                : ""}
                        </span>

                        {post.author}
                    </div>

                    <h2 className="line-clamp-2 font-serif text-xl leading-snug text-stone-900">
                        {post.title}
                    </h2>

                    <p className="line-clamp-3 text-sm text-stone-600">
                        {post.description}
                    </p>

                    <p className="mt-auto text-xs text-stone-400">
                        {post.topic}
                    </p>
                </div>
            </Link>

            {/* Voting stays outside the Link so it does not open the post */}
            <PostVoting postId={post.id} />

            {/* Comment count */}
            <div className="flex items-center gap-2 px-5 pb-4 text-sm text-stone-500">
                <span>
                    {commentCount} {commentCount === 1 ? "comment" : "comments"}
                </span>
            </div>
        </Card>
    );
}
