"use client";

import { isLoggedIn, setLoggedIn } from "@app/lib/auth";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function LogoutButton() {
    const router = useRouter();
    const [isloggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setLoggedIn(false);
    }, [isLoggedIn]);

    const handleLogout = () => {
        console.log("Logout button clicked");
        setIsLoggedIn(false);
        router.push("/home");
    };

    return (
        <button
            type="submit"
            className="w-full rounded-md bg-red-800 px-4 py-2 font-semibold text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
            onClick={handleLogout}
        >
            Log out
        </button>
    );
}