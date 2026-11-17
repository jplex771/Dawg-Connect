// This file is for any post-related methodes (excluding API calls) that are used in multiple files

import type { PostType } from "@app/models/postSchema";
import { YouTubeVideo } from "./youtube";



// A post as it comes back from GET /api/posts
export type ApiPost = PostType & { _id: string; createdAt: string };

// The topics a post can have (used by the create form and the home page filter)
export const topics = ["Web Development", "AI / ML", "Cybersecurity", "Math Help", "English", "Engineering", "Biological Sciences", "Social Studies", "Business", "World Languages", "Computer Science"];

// Posts with a YouTube video use its thumbnail; the rest get a picture for their topic
export const topicImages: Record<string, string> = {
  "Web Development": "/images/posts/web-programming.svg",
  "AI / ML": "/images/posts/movie-recommender.svg",
  "Math Help": "/images/posts/linear-algebra.svg",
};
const defaultImage = "/images/posts/web-programming.svg";

// Converts a post from the API into what the Post card displays
export function toPostData(post: ApiPost): PostData {
  return {
    id: post._id,
    title: post.title,
    author: post.author ?? "Unknown", // posts made before author was added have none
    course: post.course,
    description: post.description,
    topic: post.topic ?? "",
    image: post.video?.thumbnailUrl ?? topicImages[post.topic] ?? defaultImage,
    video: post.video
  };
}

export type PostData = {
  id: string; // the post's MongoDB _id
  title: string;
  author: string;
  course: string;
  description: string;
  topic: string;
  image: string;
  video?: YouTubeVideo;
};