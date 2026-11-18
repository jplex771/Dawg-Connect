// Validates the body of a create/update post request.
// Only the fields listed here are ever saved, so a request cannot sneak in
// extra fields like author.
import { isVideoId } from "@app/lib/youtube";

// Required text fields
type TextFields = {
  title: string;
  course: string;
  topic: string;
  description: string;
};

// The text fields that can be generated for a new post before a video is picked.
export type PostDraft = TextFields;

export type PostInput = TextFields & {
  videoId: string | null; // YouTube video id, or null for no video
};

// One message per invalid field, e.g. { title: "Title is required" }
export type PostErrors = Partial<Record<keyof PostInput, string>>;

type ValidationResult =
  | { data: PostInput; errors: null }
  | { data: null; errors: PostErrors };

// Label (for error messages) and max length of each text field
const fields: Record<keyof TextFields, { label: string; maxLength: number }> = {
  title: { label: "Title", maxLength: 150 },
  course: { label: "Course", maxLength: 50 },
  topic: { label: "Topic", maxLength: 50 },
  description: { label: "Description", maxLength: 5000 },
};

export function validatePost(body: unknown): ValidationResult {
  const input = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const data = { videoId: null } as PostInput;
  const errors: PostErrors = {};

  for (const name of Object.keys(fields) as (keyof TextFields)[]) {
    const { label, maxLength } = fields[name];
    const value = input[name];

    if (typeof value !== "string" || !value.trim()) {
      errors[name] = `${label} is required`;
    } else if (value.trim().length > maxLength) {
      errors[name] = `${label} must be ${maxLength} characters or fewer`;
    } else {
      data[name] = value.trim();
    }
  }

  // The video is optional: leave it out (or send null) for a post without one
  if (input.videoId !== undefined && input.videoId !== null && input.videoId !== "") {
    if (isVideoId(input.videoId)) {
      data.videoId = input.videoId;
    } else {
      errors.videoId = "That doesn't look like a YouTube video";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { data: null, errors };
  }
  return { data, errors: null };
}
