import Image from "next/image";
import Link from "next/link";
import Nav from "@components/nav"

export default function Splash() {
  return (
    <div>
      <Nav />
      <div className="bg-orange-100 text-black min-h-screen grid gap-8 md:grid-cols-2 md:items-center ">
        <div className="ml-60">
          <h1 className="text-3xl">Dawg Connect</h1>
          <p>Connect with UGA students who have been there. 
            Share course advice, discover peer-made tutorials,
            and build skills together.
          </p>
          <Link href="/home">
            <p className="bg-red-800 text-white text-center rounded-lg p-2 transition-color duration-200 hover:bg-red-900">
              Explore the community
            </p>
          </Link>
        </div>
        <Image 
          src="/images/DC-splashPic-placeholder.png" 
          alt="Splash page picture"
          width={800} 
          height={800}/>
      </div>
    </div>
  );
}
