"use client"

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSessionContext } from "@app/context/session-provider"
import { auth } from "@/src/auth";

type ButtonProp = {
    handleClick: () => void;
    text: string
}

export default function Button({ handleClick, text }: ButtonProp) {

    return (
        <button
            type="button"
            className=" rounded-md bg-red-800 px-3 py-1 font-semibold text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            onClick={handleClick}
        >
            {text}
        </button>
    );
}