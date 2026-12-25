
"use client";

import { useState } from "react";
import { ArrowUpRight, BookCheck, Code, UserRound } from "lucide-react";

export default function Footer() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <footer className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row">
      <p className="text-sm text-gray-400">
        Designed & developed in CL by{" "}
        <span className="font-medium text-white">Gonzalo Barrera</span>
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
          className="flex cursor-pointer sm:ml-auto items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-gray-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <Code size={17} aria-hidden="true" className="cursor-pointer" />
          GitHub
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <a
          href="https://www.linkedin.com/in/gonzalo-barrera-saez"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-gray-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <UserRound size={17} aria-hidden="true" />
          Linkedin
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <div className="relative">
          <button
            type="button"
            onClick={() => setResumeOpen((open) => !open)}
            aria-expanded={resumeOpen}
            aria-haspopup="true"
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-gray-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            <BookCheck size={17} aria-hidden="true" />
            Resume
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>

          {resumeOpen && (
            <div className="absolute bottom-full right-0 z-20 mb-2 flex min-w-36 flex-col rounded-lg border border-white/15 bg-[#111827] p-1 shadow-xl">
              <a
                href="/cv-en.pdf"
                download="Gonzalo-Barrera-CV-English.pdf"
                className="cursor-pointer rounded px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                English
              </a>

              <a
                href="/cv-en.pdf"
                download="Gonzalo-Barrera-CV-Espanol.pdf"
                className="cursor-pointer rounded px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Español
              </a>
            </div>
          )}
        </div>
      </nav>
    </footer>
  );
}
