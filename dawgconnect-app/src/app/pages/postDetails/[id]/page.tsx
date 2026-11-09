"use client"

import { useEffect } from "react"
import { useParams } from "next/navigation"
import connectMongoDB from "@/config/mongodb"
import { PostData } from "@/src/app/components/post"
import Nav from "@/src/app/components/nav"

export default function PostDetails() {
    const { id } = useParams(); 
    useEffect(() =>{
        //const postInfo = await fetch("/api/")
    },[])

    return (
        <>
            <Nav/>
        </>
    )
}