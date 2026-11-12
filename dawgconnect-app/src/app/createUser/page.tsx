
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@app/components/nav";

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
            const response = await fetch("/api/users", {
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

            // Redirect to Sign In after successful registration
            router.push("/pages/authorize/login");

        } catch (error) {
            console.error("Registration error:", error);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Navigation Bar */}
            <Nav />

            {/* Create Account Form */}
            <main className="min-h-[calc(100vh-70px)] flex items-center justify-center bg-[#f5f4ef] px-4">

                <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">

                    <h1 className="text-2xl font-bold text-center text-gray-900 mb-6">
                        Create an account
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Username */}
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
                                className="w-full border border-gray-300 rounded-md p-2.5 text-gray-900"
                                required
                            />
                        </div>

                        {/* Email */}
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
                                className="w-full border border-gray-300 rounded-md p-2.5 text-gray-900"
                                required
                            />
                        </div>

                        {/* Password */}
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
                                minLength={8}
                                className="w-full border border-gray-300 rounded-md p-2.5 text-gray-900"
                                required
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <p className="text-red-600 text-sm" role="alert">
                                {error}
                            </p>
                        )}

                        {/* Create Account Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-800 hover:bg-red-900 text-white font-semibold rounded-md py-2.5 transition-colors duration-200 disabled:opacity-60"
                        >
                            {loading ? "Creating Account..." : "Create an account"}
                        </button>

                    </form>
                </div>
            </main>
        </>
    );
}
