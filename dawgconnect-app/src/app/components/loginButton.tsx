"use client";

import { useRouter } from "next/navigation";
import { isLoggedIn, setLoggedIn } from "@app/lib/auth";
import { useState, useEffect } from "react";

export default function LoginButton() {
    const router = useRouter();
    const [isloggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setLoggedIn(isLoggedIn);
    }, [isloggedIn]);

    const handleLogin = () => {
        console.log("Login button clicked");
        setIsLoggedIn(() => {
            setLoggedIn(true);
            return isLoggedIn;
        });
        router.push("/home");
    };

    return (
        <button
            type="submit"
            className="w-full rounded-md bg-red-800 px-4 py-2 font-semibold text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            onClick={handleLogin}
        >
            Log in
        </button>
    );
}