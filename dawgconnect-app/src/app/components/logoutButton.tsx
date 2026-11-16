
"use client";

import { doLogout } from "@app/actions";

export default function LogoutButton() {
    const handleLogout = async () => {
        await doLogout();
    };

    return (
        <button
            type="button"
            className="w-full rounded-md bg-red-800 px-4 py-2 font-semibold text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
            onClick={handleLogout}
        >
            Log out
        </button>
    );
}
