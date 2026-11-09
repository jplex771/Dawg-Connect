"use client"

import Nav from "@app/components/nav"

export default function notFoundPage() {
    return (
        <>
            <Nav/>
            <div className="bg-white min-h-screen flex justify-center items-center">
                <div className="p-20 h-70 bg-stone-100 flex items-center justify-center">
                    <p className="text-center text-4xl">404 Not found</p>
                </div>
            </div>
        </>
    )
}