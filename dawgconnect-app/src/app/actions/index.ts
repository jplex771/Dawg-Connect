
"use server";

import { signIn, signOut } from "@/src/auth";
import { AuthError } from "next-auth";

export async function doLogout() {
    await signOut({
        redirectTo: "/pages/home",
    });
}

export async function doCredentialLogin(formData: FormData) {
    const email = formData.get("email") as string | null;
    const password = formData.get("password") as string | null;

    try {
        await signIn("credentials", {
            email,
            password,
            redirectTo: "/pages/home",
        });

        return { success: true };

    } catch (error) {
        if (error instanceof AuthError) {
            console.error("Login failed:", error.type);
            return { success: false };
        }

        throw error;
    }
}
