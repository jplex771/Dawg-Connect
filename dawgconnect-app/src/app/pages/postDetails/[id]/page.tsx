
"use client"

import { Suspense, useState, useEffect } from "react"
import { notFound, redirect, useParams } from "next/navigation"
import { PostData, ApiPost, toPostData } from "@/src/app/lib/postUtilities"
import { getInitials } from "@/src/app/components/post"
import Button from "@/src/app/components/button"
import Card from "@/src/app/components/card"
import Nav from "@/src/app/components/nav"
import Image from "next/image"
import { useSession } from "next-auth/react"
import { SessionProvider } from "next-auth/react"
import PostVoting from "@/src/app/components/postVoting"
import Comments from "@/src/app/components/comments"

export default function PostDetailsPage() {
    return (
        <Suspense fallback={<div>Loading post...</div>}>
            <SessionProvider>
                <PostDetails />
            </SessionProvider>
        </Suspense>
    )
}

function PostDetails() {
    const [postInfo, setPostInfo] = useState<PostData | null>(null);
    const [status, setStatus] = useState<"loading" | "missing" | "error" | "ready">("loading");
    const { data: session } = useSession()
    const { id } = useParams();

    const handleDelete = async () => {
        if (!id) {
            return;
        }

        const response = await fetch(`/api/posts/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            console.error(result.message);
            return;
        }

        console.log(result.message);
        redirect("/pages/home");
    }

    const handleEdit = async () => {
        redirect(`/pages/postDetails/${id}/edit`)
    }

    useEffect(() => {
        async function fetchPostDetails() {
            console.log("fetching postData...");

            let response: Response;

            try {
                response = await fetch(`/api/posts/${id}`);
            } catch {
                setStatus("error");
                return;
            }

            if (response.status === 400 || response.status === 404) {
                setStatus("missing");
                return;
            }

            if (!response.ok) {
                setStatus("error");
                return;
            }

            const result: { post: ApiPost } = await response.json();

            console.log("API post:", result.post);
            console.log("API video:", result.post.video);

            setPostInfo(toPostData(result.post));
            setStatus("ready");
        }

        if (id) {
            fetchPostDetails();
        }
    }, [id])

    if (status === "missing") {
        notFound();
    }

    if (!postInfo) {
        return (
            <>
                <Nav />
                <p className="p-10 text-stone-500">
                    {status === "error"
                        ? "We couldn't load this post. Please try again later."
                        : "Loading post…"}
                </p>
            </>
        )
    }

    return (
        <>
            <Nav />

            <div className="bg-white min-h-screen flex flex-col items-center">
                <Card className="w-full md:w-screen">
                    <div className="relative">
                        <Image
                            src={postInfo.image}
                            alt={`${postInfo.course} cover`}
                            width={600}
                            height={300}
                            className="h-36 w-full object-cover"
                        />

                        <span className="absolute left-4 top-4 rounded-md bg-white px-2 py-1 text-xs font-semibold uppercase tracking-wide text-[#ba0c2f]">
                            {postInfo.course}
                        </span>

                        <Image
                            src={`/images/icons/${postInfo.topic}.svg`}
                            alt={postInfo.topic}
                            width={50}
                            height={50}
                            className="absolute right-4 top-4"
                        />
                    </div>

                    <div className="flex justify-between">
                        <section className="flex flex-1 justify-between flex-wrap">
                            <div className="flex flex-col gap-3 p-5">
                                <div className="flex items-center gap-2 text-sm text-stone-500">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9e2a3f] text-xs font-semibold text-white">
                                        {getInitials(postInfo.author)}
                                    </span>

                                    {postInfo.author}
                                </div>

                                <h2 className="font-serif text-xl leading-snug text-stone-900">
                                    {postInfo.title}
                                </h2>

                                <p className="text-sm text-stone-600">
                                    {postInfo.description}
                                </p>

                                <p className="text-xs text-stone-400">
                                    {postInfo.topic}
                                </p>

                                {/* Upvote and downvote */}
                                <PostVoting postId={postInfo.id} />
                            </div>

                            {postInfo.video && (
                                <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                                    <iframe
                                        className="aspect-video w-full max-w-2xl m-1 rounded-2xl border border-stone-200"
                                        src={`https://www.youtube.com/embed/${postInfo.video.videoId}`}
                                        title={postInfo.video.title}
                                        allowFullScreen
                                    />
                                </article>
                            )}
                        </section>

                        {/* If logged in, and user is the author, show buttons */}
                        {!!session?.user && session?.user.name === postInfo.author
                            ?
                            <div className="bg-stone-100 flex flex-col gap-1 p-2 min-w-35">
                                <Button
                                    handleClick={handleEdit}
                                    text="Edit Post"
                                />

                                <Button
                                    handleClick={handleDelete}
                                    text="Delete Post"
                                />
                            </div>
                            : null}
                    </div>

                    {/* Comments underneath the entire post */}
                    <Comments postId={postInfo.id} />

                </Card>
            </div>
        </>
    )
}
