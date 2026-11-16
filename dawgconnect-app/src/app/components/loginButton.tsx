"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSessionContext } from "@app/context/session-provider"
import { doCredentialLogin } from "../actions";


// use doCredentialLogin instead of login()

type loginProp = {
    formData: FormData;
}

export default function LoginButton({ formData }: loginProp) {
    const router = useRouter();
    const { isLoggedIn, login } = useSessionContext();

    useEffect(() => {
    }, [isLoggedIn]);

    const handleLogin = async () => {
        console.log("Login button clicked");
        await doCredentialLogin(formData);
        router.push("/pages/home");
    };

    return (
        <button
            type="submit"
            className="w-full rounded-md bg-red-800 px-4 py-2 font-semibold text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            onClick={handleLogin}
        >
            Sign in
        </button>
    );
}