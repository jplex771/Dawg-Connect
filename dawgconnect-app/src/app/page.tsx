
"use client";

import Image from "next/image";
import Link from "next/link";
import Nav from "@components/nav";
import { useSessionContext } from "@app/context/session-provider";

export default function Splash() {
    const { isLoggedIn, isLoading, user } = useSessionContext();

    return (
        <div>
            <Nav />

            <div className="bg-orange-50 text-black min-h-screen md:content-center">
                <div className="bg-stone-50 border border-black grid gap-8 p-6 md:grid-cols-2 md:items-center md:rounded-l-full md:py-30 md:ml-40">
                    <div className="flex flex-col gap-4 md:ml-40">
                        <h1 className="text-3xl">
                            {isLoading
                                ? "Dawg Connect"
                                : isLoggedIn
                                    ? `Welcome, ${user?.username ?? "Dawg"}`
                                    : "Dawg Connect"}
                        </h1>

                        <p>
                            Connect with UGA students who have been there.
                            Share course advice, discover peer-made tutorials,
                            and build skills together.
                        </p>

                        {isLoading ? (
                            <p>Loading...</p>
                        ) : isLoggedIn ? (
                            <Link href="/pages/home">
                                <p className="bg-red-800 text-white text-center rounded-lg p-2 transition-colors duration-200 hover:bg-red-900">
                                    Explore the community
                                </p>
                            </Link>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <Link href="/pages/home">
                                    <p className="bg-red-800 text-white text-center rounded-lg p-2 transition-colors duration-200 hover:bg-red-900">
                                        Explore the community
                                    </p>
                                </Link>

                                <Link href="/pages/authorize/login">
                                    <p className="bg-stone-500 text-white text-center rounded-lg p-2 transition-colors duration-200 hover:bg-stone-600">
                                        Sign in
                                    </p>
                                </Link>

                                <Link href="/pages/authorize/join">
                                    <p className="bg-red-800 text-white text-center rounded-lg p-2 transition-colors duration-200 hover:bg-red-900">
                                        Join DawgConnect
                                    </p>
                                </Link>
                            </div>
                        )}
                    </div>

                    <Image
                        className="border-5 border-double border-black h-auto w-full"
                        src="/images/DC-splashPic-placeholder.png"
                        alt="Splash page picture"
                        width={800}
                        height={800}
                    />
                </div>
            </div>
        </div>
    );
}
