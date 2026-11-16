// navbar
'use client'

import Image from "next/image";
import Link from "next/link";
import Button from "./button";
import { useSessionContext } from "@app/context/session-provider";
import { usePathname, useRouter } from "next/navigation";
import { doLogout } from "../actions";
import { Suspense } from "react";


export default function Nav() {
    const { isLoggedIn, isLoading, user, logout } = useSessionContext();
    const pathname = usePathname();
    const router = useRouter()
    
    const isAtHome = pathname === "/pages/home"

    const handleLogout = () => {
        logout();
        doLogout();
    }

    return (
        <Suspense fallback={(<p>Loading Nav...</p>)}>
             <nav className="flex flex-wrap items-center justify-between gap-2 bg-stone-200 p-2 text-black">
                <div className="flex shrink-0 items-center gap-3">
                    <Link href='/' className="shrink-0">
                        <Image
                            className="rounded-lg"
                            src="/images/DC-logo-v1.png"
                            alt="logo"
                            width={50}
                            height={50}
                            style={{ width: 50, height: "auto" }} />
                    </Link>
                    <p>DawgConnect</p>
                </div>
                <ul className="flex list-none flex-wrap items-center justify-end gap-2 text-sm sm:gap-4 sm:text-base">
                    {/* Wait for the session check so the buttons don't flicker */}
                    {isLoading ? null : isLoggedIn ? (
                        <>
                            <li className="text-stone-700">
                                Welcome, <span className="font-semibold">{user?.username ?? user?.email}</span>
                            </li>
                            <Button
                                handleClick={handleLogout}
                                text="Log out"
                            />
                        </>
                    ) : (
                        <>
                            <Button
                                handleClick={() => router.push("/pages/authorize/login")}
                                text="Sign in"
                            />
                            <Button
                                handleClick={() => router.push("/pages/authorize/join")}
                                text="Join DawgConnect"
                            />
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
        </Suspense>
       
    )
}
