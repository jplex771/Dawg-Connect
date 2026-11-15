
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, getSession } from "next-auth/react";
import { useSessionContext } from "@app/context/session-provider";
import { doCredentialLogin } from "@/src/app/actions";
import Nav from "@components/nav";


// ***** Replace first and last name fields with username *****


export default function LoginPage() {
    const router = useRouter();
    const { login, currentPage, updateCurrentPage } = useSessionContext();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // saves page name in sessionContext
    useEffect(() => {
        updateCurrentPage("login");
    })

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try { 
            // This entire try/catch needs to be replaced with a doCredentialLogin()
            // Any Error handling functionality should be put in doCredentialLogin()

            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (!result || result.error) {
                setError("Invalid email or password.");
                setLoading(false);
                return;
            }

            const session = await getSession();

            if (!session?.user) {
                setError("Unable to retrieve user session.");
                setLoading(false);
                return;
            }   

            const fullName = session.user.name || "";
            const nameParts = fullName.split(" ");

            login({ // replace with doCredentialLogin(formData)
                firstName: nameParts[0] || "",
                lastName: nameParts.slice(1).join(" "),
                email: session.user.email || email,
            });

            router.push("/pages/home");

        } catch (error) {
            console.error("Login error:", error);
            setError("Something went wrong. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f6f3ee] text-stone-900">
            <Nav />

            <main className="flex min-h-screen items-center justify-center px-4 py-12">
                <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">

                    <h1 className="mb-2 text-3xl font-bold text-center">
                        Sign In
                    </h1>

                    <p className="mb-8 text-center text-stone-600">
                        Welcome back to DawgConnect!
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="mb-2 block font-medium">
                                Email
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-red-700"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-medium">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-red-700"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-red-600">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-red-700 py-3 font-semibold text-white hover:bg-red-800 disabled:opacity-50"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>
                </section>
            </main>
        </div>
    );
}
