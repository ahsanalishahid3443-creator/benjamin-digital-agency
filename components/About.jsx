const REASONS = [
  { title: "Fast Delivery", desc: "Most projects ship in days, not months." },
  { title: "Modern Design", desc: "Every build follows current design standards." },
  { title: "Unlimited Support", desc: "Post-launch help whenever you need it." },
  { title: "Secure Website", desc: "Hardened builds with best-practice security." },
  { title: "SEO Optimized", desc: "Structured to rank from day one." },
  { title: "Mobile Friendly", desc: "Pixel-perfect on every screen size." },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <div>
            <span className="eyebrow">About NexaAI</span>
            <h2 className="section-heading mt-5">
              Built by people who ship, not just pitch.
            </h2>
            <p className="mt-5 text-white/60">
              Benjamin Digital Agency started with a simple frustration: too many agencies sell templates
              dressed up as custom work. We build every site from the ground up, pairing
              AI-assisted workflows with hands-on engineering so clients get speed without
              sacrificing quality.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="glass-card p-6">
                <h3 className="font-display font-semibold text-white">Our Mission</h3>
                <p className="mt-2 text-sm text-white/55">
                  Give every business — not just enterprises — access to premium, AI-powered
                  web experiences.
                </p>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-display font-semibold text-white">Our Vision</h3>
                <p className="mt-2 text-sm text-white/55">
                  A web where fast, secure, and beautiful are the default, not the upsell.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-white">Why Choose Us</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {REASONS.map((reason) => (
                <div key={reason.title} className="glass-card p-5">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                    <span className="font-display text-sm font-semibold text-white">
                      {reason.title}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/50">{reason.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
