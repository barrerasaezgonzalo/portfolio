import { ArrowUpRight, BookCheck, Merge, UserRound } from "lucide-react";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row">
      <p className="text-sm text-gray-400">
        Designed & developed by{" "}
        <span className="font-medium text-white">Gonzalo Barrera / 2026</span>
      </p>

      <nav
        aria-label="Social and professional links"
        className="flex flex-wrap items-center justify-center gap-5"
      >
        <a
          href="https://github.com/barrerasaezgonzalo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile (opens in a new tab)"
          className="flex cursor-pointer sm:ml-auto items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-gray-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <Merge size={17} aria-hidden="true" />
          GitHub
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <a
          href="https://www.linkedin.com/in/gonzalo-barrera-saez"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-gray-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <UserRound size={17} aria-hidden="true" />
          Linkedin
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <a
          href="https://docs.google.com/document/d/1wiLbqoK2V0aw9NfTWcSI45AlbC7hIEk7DdnWRBLL3v8/edit?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resume (opens in a new tab)"
          className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-gray-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <BookCheck size={17} aria-hidden="true" />
          Resume
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
    </footer>
  );
}
