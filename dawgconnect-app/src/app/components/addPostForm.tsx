// Form for creating a new post. For now it only logs the post to the console;
// sending it to the backend comes later.
"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";

const emptyPost = {
  title: "",
  course: "",
  topic: "",
  description: "",
  link: "",
};

const topics = ["Web Development", "AI / ML", "Cybersecurity", "Math Help"];

const inputStyle =
  "w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f] focus:ring-2 focus:ring-[#ba0c2f]/20";

export default function AddPostForm() {
  const [newPost, setNewPost] = useState(emptyPost);

  // One handler for every field: the input's name tells us which value to update
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("New post:", newPost);
    setNewPost(emptyPost); // clear the form
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-semibold">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={newPost.title}
          onChange={handleChange}
          placeholder="Frontend interview checklist for CS students"
          className={inputStyle}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="course" className="mb-2 block text-sm font-semibold">Course</label>
          <input
            id="course"
            name="course"
            type="text"
            value={newPost.course}
            onChange={handleChange}
            placeholder="CSCI 4300"
            className={inputStyle}
            required
          />
        </div>
        <div>
          <label htmlFor="topic" className="mb-2 block text-sm font-semibold">Topic</label>
          <select
            id="topic"
            name="topic"
            value={newPost.topic}
            onChange={handleChange}
            className={inputStyle}
            required
          >
            <option value="" disabled>Choose a topic</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-semibold">Description</label>
        <textarea
          id="description"
          name="description"
          rows={5}
          value={newPost.description}
          onChange={handleChange}
          placeholder="What are you sharing, and how will it help other students?"
          className={inputStyle}
          required
        />
      </div>

      <div>
        <label htmlFor="link" className="mb-2 block text-sm font-semibold">
          Resource link <span className="font-normal text-stone-400">(optional)</span>
        </label>
        <input
          id="link"
          name="link"
          type="url"
          value={newPost.link}
          onChange={handleChange}
          placeholder="https://github.com/your-name/project"
          className={inputStyle}
        />
      </div>

      <button
        type="submit"
        className="self-end rounded-lg bg-[#ba0c2f] px-6 py-3 font-semibold text-white shadow transition hover:bg-[#9a0a27]"
      >
        Publish post →
      </button>
    </form>
  );
}
