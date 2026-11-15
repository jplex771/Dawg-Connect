// Defines what each post is rendered as: cover image, course tag, author, title, and content
import Image from "next/image";
import Link from "next/link";

export type PostData = {
  id: string; // the post's MongoDB _id
  title: string;
  author: string;
  course: string;
  content: string;
  topic: string;
  image: string;
};

// "Maya Thompson" -> "MT"
export function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function Post({ post }: { post: PostData }) {
  const postDetailsUrl = `/pages/postDetails/${post.id}`;

  return (
    <Link href={postDetailsUrl}>
      <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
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
        </div>

        <div className="flex flex-col gap-3 p-5">
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9e2a3f] text-xs font-semibold text-white">
              {post.author !== undefined ? getInitials(post.author) : ''}
            </span>
            {post.author}
          </div>
          <h2 className="font-serif text-xl leading-snug text-stone-900">{post.title}</h2>
          <p className="text-sm text-stone-600">{post.content}</p>
          <p className="text-xs text-stone-400">{post.topic}</p>
        </div>
      </article>
    </Link>
  );
}
