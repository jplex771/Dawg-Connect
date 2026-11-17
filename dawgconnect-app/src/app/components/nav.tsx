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
            <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-4 py-3 text-stone-900 sm:px-8">
                <Link href='/' className="flex shrink-0 items-center gap-3">
                    <Image
                        className="rounded-lg"
                        src="/images/DC-logo-v1.png"
                        alt="logo"
                        width={44}
                        height={44}
                        style={{ width: 44, height: "auto" }} />
                    <span className="text-lg font-semibold tracking-tight">DawgConnect</span>
                </Link>
                <ul className="flex list-none flex-wrap items-center justify-end gap-1 text-sm sm:gap-2 sm:text-base">
                    {/* Wait for the session check so the buttons don't flicker */}
                    {isLoading ? null : isLoggedIn ? (
                        <>
                            <li className="px-2 text-stone-600">
                                Welcome, <span className="font-semibold text-stone-900">{user?.username ?? user?.email}</span>
                            </li>
                            {!isAtHome &&
                                <Button
                                    handleClick={() => router.push("/pages/home")}
                                    text="Home"
                                    variant="quiet"
                                />
                            }
                            <Button
                                handleClick={handleLogout}
                                text="Log out"
                                variant="quiet"
                            />
                        </>
                    ) : (
                        <>
                            {!isAtHome &&
                                <Button
                                    handleClick={() => router.push("/pages/home")}
                                    text="Home"
                                    variant="quiet"
                                />
                            }
                            <Button
                                handleClick={() => router.push("/pages/authorize/login")}
                                text="Sign in"
                                variant="quiet"
                            />
                            <Button
                                handleClick={() => router.push("/pages/authorize/join")}
                                text="Join DawgConnect"
                            />
                        </>
                    )}
                </ul>
            </nav>
        </Suspense>
    )
}
