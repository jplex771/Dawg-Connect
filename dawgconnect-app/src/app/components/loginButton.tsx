"use client";

import { useRouter } from "next/navigation";

type LoginProp = {
    formData: FormData;
};

export default function LoginButton({ formData }: LoginProp) {
    const router = useRouter();

    const handleLogin = () => {
        router.push("/pages/authorize/login");
    };

    return (
        <button
            type="button"
            className="w-full rounded-md bg-red-800 px-4 py-2 font-semibold text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            onClick={handleLogin}
        >
            Sign in
        </button>
    );
}