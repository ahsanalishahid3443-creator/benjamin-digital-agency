"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass-card grid gap-0 overflow-hidden lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <span className="eyebrow">Get In Touch</span>
            <h2 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">
              Let's build something premium.
            </h2>
            <p className="mt-4 text-white/55">
              Tell us about your project and we'll send a free proposal within 24 hours.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:Benjaminforan22@gmail.com"
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-500/15 text-accent-glow">
                  ✉
                </span>
                Benjaminforan22@gmail.com
              </a>
              <a
                href="mailto:Benjaminforan22@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-500/15 text-accent-glow">
                  ✆
                </span>
                Send us an Email
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="border-t border-white/10 p-8 sm:p-12 lg:border-l lg:border-t-0">
            <div className="space-y-4">
              <input
                required
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-accent-500/60"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-accent-500/60"
              />
              <textarea
                required
                rows={4}
                placeholder="Tell us about your project"
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-accent-500/60"
              />
              <button type="submit" className="btn-primary w-full">
                {status === "sent" ? "Message Sent ✓" : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
