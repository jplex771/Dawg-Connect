// navbar
'use client'

import Image from "next/image";
import Link from "next/link";
import LogoutButton from "./logoutButton";
import Button from "./button";
import { useSessionContext } from "@app/context/session-provider";
import { usePathname, useRouter } from "next/navigation";


export default function Nav() {
    const { isLoggedIn } = useSessionContext();
    const pathname = usePathname();
    const router = useRouter()

    const isAtHome = pathname === "/pages/home"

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
    )
}