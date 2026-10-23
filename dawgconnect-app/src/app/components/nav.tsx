// navbar
'use client'

import Image from "next/image";
import Link from "next/link";
import { isLoggedIn } from "@app/lib/auth";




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
                        height={50}/>
                </Link>
                <p>DawgConnect</p>
            </div>
            <ul className="list-none flex gap-[15]">
                {isLoggedIn ? (
                    <li>Log out</li>
                ) : (
                    <>
                        <li>Sign in</li>
                        <li>Join DawgConnect</li>
                    </>
                )}
            </ul>
        </nav>
    )
}