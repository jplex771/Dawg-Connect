// The one place the posts API finds out who is making a request.
// Reads the NextAuth session cookie and looks up the user's username, which is
// what posts store as their author.
import { auth } from "@/src/auth";
import connectMongoDB from "@/config/mongodb";
import User from "@app/models/userSchema";

export type CurrentUser = {
  username: string;
};

// Returns the logged-in user, or null if the request is not signed in.
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return null;
  }

  await connectMongoDB();
  const user = await User.findOne({ email }).select("username");
  return user ? { username: user.username } : null;
}
