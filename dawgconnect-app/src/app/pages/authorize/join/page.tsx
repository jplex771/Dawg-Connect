
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@components/nav";

export default function CreateUser() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/users/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Unable to create account.");
                return;
            }

            router.push("/pages/authorize/login");

        } catch (error) {
            console.error(error);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Nav />

            <main className="min-h-screen flex items-center justify-center bg-[#f6f3ee] px-4">
                <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">

                    <h1 className="mb-6 text-center font-serif text-4xl text-stone-900">
                        Create an account
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label
                                htmlFor="username"
                                className="block text-sm text-gray-700 mb-2"
                            >
                                Username
                            </label>

                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f]"
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm text-gray-700 mb-2"
                            >
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f]"
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm text-gray-700 mb-2"
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"

                                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-[#ba0c2f]"
                                minLength={8}
                                required
                            />
                        </div>

                        {error && (
                            <p className="text-red-600 text-sm" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#ba0c2f] hover:bg-[#9a0a27] text-white font-semibold rounded-md py-2.5 disabled:opacity-60"
                        >
                            {loading ? "Creating Account..." : "Create an account"}
                        </button>

                    </form>
                </div>
            </main>
        </>
    );
}
