"use client";

import { useState } from "react";
import { Mail, MessageCircle, X, ArrowUpRight } from "lucide-react";

const WHATSAPP_NUMBER = "2347026222049"; // No +, no spaces, no leading 0
const WHATSAPP_MESSAGE =
  "Hi Abdulbasit, I saw your portfolio and would like to discuss a project.";
const EMAIL = "abubakarabdulbasit81@gmail.com";

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;
  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Project Inquiry"
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-60 border border-gold/40 bg-navy p-2 text-cream shadow-xl">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="group flex items-center justify-between px-3 py-2.5 text-sm transition-colors duration-200 hover:bg-cream/10 hover:text-gold"
          >
            <span className="flex items-center gap-2.5">
              <MessageCircle size={15} className="text-gold" />
              WhatsApp
            </span>
            <ArrowUpRight
              size={14}
              className="opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <div className="my-1 border-t border-cream/10" />

          <a
            href={mailHref}
            onClick={() => setOpen(false)}
            className="group flex items-center justify-between px-3 py-2.5 text-sm transition-colors duration-200 hover:bg-cream/10 hover:text-gold"
          >
            <span className="flex items-center gap-2.5">
              <Mail size={15} className="text-gold" />
              Email Me
            </span>
            <ArrowUpRight
              size={14}
              className="opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        aria-expanded={open}
        className="inline-flex items-center gap-2 border border-gold bg-navy px-4 py-2.5 font-mono text-[11px] uppercase tracking-label text-cream shadow-lg transition-colors duration-300 hover:bg-gold hover:text-ink"
      >
        {open ? (
          <>
            <X size={14} />
            Close
          </>
        ) : (
          <>
            <MessageCircle size={14} className="text-gold" />
            Message
          </>
        )}
      </button>
    </div>
  );
}
