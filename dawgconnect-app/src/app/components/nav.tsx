// navbar
'use client'

import Image from "next/image";
import Link from "next/link";
import LogoutButton from "./logoutButton";
import Button from "./button";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { useSessionContext } from "@app/context/session-provider";
import { getSession } from "next-auth/react";
import { Session } from "next-auth";


export default function Nav() {
    const { isLoggedIn, currentPage } = useSessionContext();
    const [ isAtHome, setIsAtHome ] = useState<Boolean>(false);
    
    useEffect(() => {
        setIsAtHome(currentPage === "home");
    }, [])
    //const isAtHome = () => currentPage === "home";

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
                {!isAtHome ?
                    <Button
                    handleClick={() => redirect("/pages/home")}
                    text="Back to Home"
                    />
                    :
                    <></>
                }
            </ul>
        </nav>
    )
}