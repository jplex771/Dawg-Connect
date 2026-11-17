import Link from "next/link";
import Nav from "@components/nav"
import ArchRunner from "@components/archRunner";

export default function Splash() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f3ee] text-stone-900">
      <Nav />
      <main className="grid flex-1 md:grid-cols-2">
        <section className="flex flex-col justify-center gap-6 px-6 py-14 sm:px-12 md:px-16">
          <h1 className="font-serif text-6xl leading-none md:text-8xl">
            Learn beyond the <em className="text-[#ba0c2f]">lecture hall.</em>
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-stone-600">
            Connect with UGA students who have been there. 
            Share course advice, discover peer-made tutorials,
            and build skills together.
          </p>
          <Link
            href="/pages/home"
            className="self-start rounded-lg bg-[#ba0c2f] px-6 py-3 font-semibold text-white shadow transition hover:bg-[#9a0a27]"
          >
            Explore the community →
          </Link>
        </section>
        {/* Campus photo (with a hidden game: press Space) */}
        <div className="relative min-h-80 overflow-hidden md:min-h-0 md:rounded-bl-[10rem]">
          <ArchRunner photoSrc="/images/DC-splashPic-placeholder.png" photoAlt="Splash page picture" />
        </div>
      </main>
    </div>
  );
}
