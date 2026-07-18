"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "Most single-page sites take 5–7 days. Multi-page or e-commerce builds typically take 2–4 weeks depending on scope.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every plan includes a support window, and Premium clients get ongoing priority support for updates and fixes.",
  },
  {
    q: "Can you work with our existing brand guidelines?",
    a: "Absolutely — we can design around an existing brand kit or build a new visual identity from scratch.",
  },
  {
    q: "Do you build on Shopify and WordPress too?",
    a: "Yes, alongside custom Next.js builds we offer Shopify and WordPress development depending on what fits your needs.",
  },
  {
    q: "Will my website be mobile friendly and fast?",
    a: "Every site we ship is fully responsive and optimized for performance, so it loads fast on any device.",
  },
  {
    q: "How do I get started?",
    a: "Fill out the contact form below or message us on WhatsApp — we'll reply with a free proposal within 24 hours.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-heading mt-5">Common questions, answered.</h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className="glass-card overflow-hidden">
                <button
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="font-display text-sm font-semibold text-white sm:text-base">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent-500/15 text-accent-glow transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-5">
                    <p className="pb-5 text-sm leading-relaxed text-white/55">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
