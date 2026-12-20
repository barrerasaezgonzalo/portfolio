"use client";
import { ArrowUpRight } from "lucide-react";
import { useContactForm } from "@/app/hooks/useContactForm";

export default function ContactForm() {
  const { errors, sending, clearError, handleSubmit } = useContactForm();

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="mt-8 rounded-xl border border-white/15 bg-[#080b13]/60 p-6 backdrop-blur-xl"
    >
      <input
        type="hidden"
        name="access_key"
        value="89af537d-e74b-49a6-b52a-0347b86ff2f3"
      />
      <input
        type="hidden"
        name="redirect"
        value={`${process.env.NEXT_PUBLIC_SITE_URL}/?success=true`}
      />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <div className="mb-4 flex items-center">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-orange-400 text-xl text-orange-400"
            >
              01
            </div>
            <div
              aria-hidden="true"
              className="ml-4 hidden flex-1 border-t border-dashed border-white/25 lg:block"
            />
          </div>

          <label
            htmlFor="contact-name"
            className="block font-semibold text-white"
          >
            Your name
          </label>
          <p className="mt-1 text-xs text-orange-400">INTRODUCTION</p>

          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder="Enter your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={() => clearError("name")}
            className="mt-4 w-full cursor-pointer rounded border border-white/15 bg-white/5 px-3 py-3 text-sm text-white outline-none focus:border-orange-400 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-orange-400"
          />
          {errors.name && (
            <p
              id="name-error"
              role="alert"
              className="mt-2 text-sm text-orange-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-violet-400 text-xl text-violet-400"
            >
              02
            </div>
            <div
              aria-hidden="true"
              className="ml-4 hidden flex-1 border-t border-dashed border-white/25 lg:block"
            />
          </div>

          <label
            htmlFor="contact-email"
            className="block font-semibold text-white"
          >
            Your email
          </label>
          <p className="mt-1 text-xs text-violet-400">CONTACT DETAILS</p>

          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="your@email.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearError("email")}
            className="mt-4 w-full cursor-pointer rounded border border-white/15 bg-white/5 px-3 py-3 text-sm text-white outline-none focus:border-violet-400 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-2 text-sm text-violet-400"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-400 text-xl text-emerald-400"
            >
              03
            </div>
            <div
              aria-hidden="true"
              className="ml-4 hidden flex-1 border-t border-dashed border-white/25 lg:block"
            />
          </div>

          <label
            htmlFor="contact-message"
            className="block font-semibold text-white"
          >
            Your message
          </label>
          <p className="mt-1 text-xs text-emerald-400">PROJECT DETAILS</p>

          <input
            id="contact-message"
            type="text"
            name="message"
            required
            placeholder="Tell me about your idea..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            onChange={() => clearError("message")}
            className="mt-4 w-full cursor-pointer rounded border border-white/15 bg-white/5 px-3 py-3 text-sm text-white outline-none focus:border-emerald-400 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          />
          {errors.message && (
            <p
              id="message-error"
              role="alert"
              className="mt-2 text-sm text-emerald-400"
            >
              {errors.message}
            </p>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-sky-400 text-xl text-sky-400"
            >
              04
            </div>
          </div>

          <h3 className="font-semibold text-white">Lets connect</h3>
          <p className="mt-1 text-xs text-sky-400">SEND MESSAGE</p>

          <button
            type="submit"
            disabled={sending}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded border border-sky-400/40 bg-sky-400/10 px-4 py-3 text-sm text-sky-300 transition-all hover:bg-sky-400/20 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? "Opening email..." : "Send message"}
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
