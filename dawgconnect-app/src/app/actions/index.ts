import { signOut } from "@/src/auth";
import { signIn } from "@/src/auth";
import { useSessionContext } from "../context/session-provider";
import { auth } from "@/src/auth";
import { getSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export async function doLogout() {
  await signOut({ redirectTo: "/pages/home" });
}

export async function doCredentialLogin(formData:FormData) {
  const email = formData.get("email") as string | null;
  const password = formData.get("password") as string | null;

 try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/pages/home", 
    });
    return { success: true };
  } catch (error) { // Return error message
    console.error(`Couldn't log in. Error: ${error}`)
    throw error;
    return { success: false };
  }
}