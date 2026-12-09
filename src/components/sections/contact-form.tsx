"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown } from "reicon-react";
import { home, industries, site } from "@/content";

const field =
  "h-11 w-full rounded-[10px] border border-white/15 bg-transparent px-4 text-[16px] text-white outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-white/35 hover:border-white/25 focus:border-white/45 focus:ring-4 focus:ring-white/[0.06] md:text-[15px]";
const label = "mb-2 block text-[15px] text-white/90";

/** Altitude-style dark form. No backend yet: opens the user's mail app once an address is set. */
export function ContactForm() {
  const { contact } = home;
  const [notice, setNotice] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // TODO: replace with a real form endpoint once LOOPA confirms one.
    if (!site.contact.email) {
      setNotice("Our enquiry inbox is being set up. Please check back soon.");
      return;
    }
    const body = ["name", "email", "company", "industry", "message"]
      .map((k) => `${k[0].toUpperCase()}${k.slice(1)}: ${data.get(k) ?? ""}`)
      .join("\n");
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      "Enquiry from loopa website",
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[380px]">
      <div className="text-center">
        <h2 className="text-[21px] tracking-[-0.01em] text-white">{contact.heading}</h2>
        <p className="mt-1.5 text-[15px] text-white/75">{contact.subheading}</p>
      </div>

      <div className="mt-9 flex flex-col gap-5">
        <div>
          <label htmlFor="cf-name" className={label}>Your name</label>
          <input id="cf-name" name="name" required autoComplete="name" placeholder="Full name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Work email</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>Company</label>
          <input id="cf-company" name="company" autoComplete="organization" placeholder="Company name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-industry" className={label}>Industry</label>
          <div className="relative">
            <select id="cf-industry" name="industry" defaultValue="" className={`${field} appearance-none pr-10 invalid:text-white/35`} required>
              <option value="" disabled>Select an industry</option>
              {industries.map((i) => (
                <option key={i.name} value={i.name} className="text-black">{i.name}</option>
              ))}
              <option value="Other" className="text-black">Other</option>
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-white/60" />
          </div>
        </div>
        <div>
          <label htmlFor="cf-message" className={label}>Message</label>
          <textarea id="cf-message" name="message" rows={3} placeholder="Tell us about your operation" className={`${field} h-auto resize-none py-3`} />
        </div>

        <button
          type="submit"
          className="mt-2 h-11 w-full rounded-full bg-[#8c8c8c] text-[15px] text-black transition-[background-color,transform] duration-150 hover:bg-[#a3a3a3] active:scale-[0.985]"
        >
          {contact.submitLabel}
        </button>
        <p aria-live="polite" className="text-center text-[13px] leading-[1.5] text-white/55">
          {notice ?? contact.consent}
        </p>
      </div>
    </form>
  );
}
