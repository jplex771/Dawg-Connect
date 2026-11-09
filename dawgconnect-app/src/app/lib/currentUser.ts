// The one place the API finds out who is making a request.
//
// Real authentication is not built yet, so for now the client says who it is by
// sending its user id in the "x-user-id" header. Once login sets a session
// cookie, only the body of getCurrentUser() needs to change (read and verify
// the cookie instead of the header) and every route that calls it stays the same.

export const USER_ID_HEADER = "x-user-id";

// Stand-in id the client sends while "logged in", until the session context
// knows the real user. Remove once real auth lands.
export const PLACEHOLDER_USER_ID = 1;

export type CurrentUser = {
  id: number; // matches the numeric user_id on the post schema
};

// Returns the logged-in user, or null if the request is not authenticated.
export async function getCurrentUser(request: Request): Promise<CurrentUser | null> {
  const rawId = request.headers.get(USER_ID_HEADER);
  if (!rawId || !/^\d+$/.test(rawId)) {
    return null;
  }

  const id = Number(rawId);
  if (!Number.isSafeInteger(id)) {
    return null;
  }

  return { id };
}
