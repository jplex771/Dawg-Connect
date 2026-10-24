// navbar
'use client'

import Image from "next/image";
import Link from "next/link";
import { isLoggedIn } from "@app/lib/auth";
import LogoutButton from "./logoutButton";



export default function Nav() {

    return (
        <nav className="p-[10] bg-stone-200 text-black flex justify-between">
            <div className="flex gap-5">
                <Link href='/'>
                    <Image
                        className="rounded-lg"
                        src="/images/DC-logo-v1.png"
                        alt="logo"
                        width={50}
                        height={50} />
                </Link>
                <p>DawgConnect</p>
            </div>
            <ul className="list-none flex gap-[15]">
                {isLoggedIn ? (
                    <LogoutButton />
                ) : (
                    <>
                        <Link href="/authorize/login">
                            <p className="bg-stone-500 text-white text-center rounded-lg p-2 transition-color duration-200 hover:bg-stone-600">
                               Sign in
                            </p>
                        </Link>
                        <Link href="/authorize/join">
                            <p className="bg-red-800 text-white text-center rounded-lg p-2 transition-color duration-200 hover:bg-red-900">
                               Join DawgConnect
                            </p>
                        </Link>
                    </>
                )}
            </ul>
        </nav>
    )
}