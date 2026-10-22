import Image from "next/image";
import Link from "next/image";
import Nav from "@components/nav"

export default function Splash() {
  return (
    <div>
      <Nav />
      <div className="bg-orange-100 text-black grid gap-8 md:grid-cols-2 md:items-center ">
        <div className="ml-60">
          <h1 className="text-3xl">Dawg Connect</h1>
          <p>Connect with UGA students who have been there. 
            Share course advice, discover peer-made tutorials,
            and build skills together.
          </p>
          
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
