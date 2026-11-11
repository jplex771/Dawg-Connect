"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSessionContext } from "../context/session-provider";

export default function LogoutButton() {
    const router = useRouter();
    //const [isloggedIn, setIsLoggedIn] = useState(false);
    const { logout, isLoggedIn } = useSessionContext();

    useEffect(() => {
    }, [isLoggedIn]);

    const handleLogout = () => {
        console.log("Logout button clicked");
        logout();
        router.push("/pages/home");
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