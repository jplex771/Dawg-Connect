import Image from "next/image";
import Link from "next/link";
import Nav from "@components/nav"

export default function Splash() {
  return (
    <div>
      <Nav />
      <div className="bg-orange-50 text-black min-h-screen md:content-center">
        <div className="bg-stone-50 border border-black grid gap-8 p-6 md:grid-cols-2 md:items-center md:rounded-l-full md:py-30 md:ml-40">
          <div className="flex flex-col gap-4 md:ml-40">
            <h1 className="text-3xl">Dawg Connect</h1>
            <p>Connect with UGA students who have been there. 
              Share course advice, discover peer-made tutorials,
              and build skills together.
            </p>
            <Link href="/pages/home">
              <p className="bg-red-800 text-white text-center rounded-lg p-2 transition-color duration-200 hover:bg-red-900">
                Explore the community
              </p>
            </Link>
          </div>
          <Image 
            className="border-5 border-double border-black h-auto w-full"
            src="/images/DC-splashPic-placeholder.png" 
            alt="Splash page picture"
            width={800} 
            height={800}/>
        </div>
      </div>
    </div>
  );
}
