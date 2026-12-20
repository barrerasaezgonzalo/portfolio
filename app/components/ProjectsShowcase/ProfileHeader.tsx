import { Terminal } from "lucide-react";
import ScrambleText from "./ScrambleText";
import Image from "next/image";

export default function ProfileHeader() {
  return (
    <header className="relative mb-6 max-w-6xl">
      <Image
        width={176}
        height={176}
        src="/yop.png"
        alt="Gonzalo Barrera, Software Engineer"
        className="absolute right-0 top-0 h-20 w-20 rounded-full object-cover border border-white/20 opacity-75 md:h-44 md:w-44"
      />

      <h1 className="flex flex-wrap items-center gap-2 pr-20 text-3xl font-bold tracking-tight md:flex-nowrap md:pr-0 md:text-6xl">
        <Terminal
          size={32}
          aria-hidden="true"
          className="shrink-0 md:h-12.5 md:w-12.5"
        />
        <ScrambleText text="Gonzalo" delay={0} />
        <span className="pl-1 text-sky-300 md:pl-4">
          <ScrambleText text="Barrera." delay={0} />
        </span>
      </h1>

      <h2 className="flex flex-wrap items-center gap-2 text-3xl font-bold tracking-tight md:flex-nowrap md:text-6xl">
        <span className="inline-block origin-left transition-transform duration-200 hover:scale-x-110">
          Software
        </span>

        <span className="inline-block origin-left pl-1 text-orange-300 transition-transform duration-200 hover:scale-x-110 md:pl-4">
          Engineer.
        </span>
      </h2>

      <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300 md:text-xl">
        I’m open to new opportunities and collaborations. I help teams and
        businesses turn ideas into reliable digital products through software
        engineering and technology.
      </p>
    </header>
  );
}
