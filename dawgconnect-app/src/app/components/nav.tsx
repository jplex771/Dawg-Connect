// navbar
'use client'

import Image from "next/image";
import Link from "next/link";
import LogoutButton from "./logoutButton";
import Button from "./button";
import { useSessionContext } from "@app/context/session-provider";
import { usePathname, useRouter } from "next/navigation";
import { doLogout } from "../actions";


export default function Nav() {
    const { isLoggedIn, logout } = useSessionContext();
    const pathname = usePathname();
    const router = useRouter()
    
    const isAtHome = pathname === "/pages/home"

    const handleLogout = () => {
        logout();
        doLogout();
    }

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
                    <Button
                        handleClick={handleLogout}
                        text="Log out"
                    />

                ) : (
                    <>
                        
                        <Link href="/pages/authorize/login">
                            <p className="bg-stone-500 text-white text-center rounded-lg p-2 transition-color duration-200 hover:bg-stone-600">
                            Sign in
                            </p>
                        </Link>
                        <Link href="/pages/authorize/join">
                            <p className="bg-red-800 text-white text-center rounded-lg p-2 transition-color duration-200 hover:bg-red-900">
                                Join DawgConnect
                            </p>
                        </Link>
                    </>
                )}
                {!isAtHome &&
                    <Button
                        handleClick={() => router.push("/pages/home")}
                        text="Home"
                    />
                }
            </ul>
        </nav>
    )
}