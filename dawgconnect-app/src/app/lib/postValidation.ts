// Validates the body of a create/update post request.
// Only the fields listed here are ever saved, so a request cannot sneak in
// extra fields like user_id.

export type PostInput = {
  title: string;
  course: string;
  topic: string;
  description: string;
  resource_url: string;
};

// One message per invalid field, e.g. { title: "Title is required" }
export type PostErrors = Partial<Record<keyof PostInput, string>>;

type ValidationResult =
  | { data: PostInput; errors: null }
  | { data: null; errors: PostErrors };

// Label (for error messages) and max length of each field
const fields: Record<keyof PostInput, { label: string; maxLength: number }> = {
  title: { label: "Title", maxLength: 150 },
  course: { label: "Course", maxLength: 50 },
  topic: { label: "Topic", maxLength: 50 },
  description: { label: "Description", maxLength: 5000 },
  resource_url: { label: "Resource link", maxLength: 2000 },
};

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validatePost(body: unknown): ValidationResult {
  const input = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const data = {} as PostInput;
  const errors: PostErrors = {};

  for (const name of Object.keys(fields) as (keyof PostInput)[]) {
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


  if (!errors.resource_url && !isHttpUrl(data.resource_url)) {
    errors.resource_url = "Resource link must be a valid http or https URL";
  }

  if (Object.keys(errors).length > 0) {
    return { data: null, errors };
  }
  return { data, errors: null };
}
