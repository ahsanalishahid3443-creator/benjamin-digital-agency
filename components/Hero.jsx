const CLIENTS = ["Orbit Labs", "Fintra", "Nimbus", "Vertex Retail", "Solace Health", "Kayrion"];

const STATS = [
  { value: "120+", label: "Projects Shipped" },
  { value: "48hr", label: "Avg. Turnaround" },
  { value: "99.9%", label: "Uptime Delivered" },
  { value: "4.9/5", label: "Client Rating" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-40 sm:pt-48">
      <div className="pointer-events-none absolute inset-0 bg-grid-glow" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="animate-fade-up eyebrow">AI-Powered Web Studio</div>

        <h1
          className="animate-fade-up mt-6 font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-6xl md:text-7xl"
          style={{ animationDelay: "0.1s", opacity: 0 }}
        >
          We build websites that
          <span className="block bg-gradient-to-r from-accent-glow to-accent-500 bg-clip-text text-transparent">
            think, sell, and scale.
          </span>
        </h1>

        <p
          className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg text-white/60"
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          Benjamin Digital Agency designs and ships premium AI-driven websites, e-commerce stores, and
          chatbots for brands that refuse to look ordinary — fast, secure, and built to convert.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          <a href="#contact" className="btn-primary">
            Get Your Free Proposal →
          </a>
          <a href="#portfolio" className="btn-secondary">
            View Our Work
          </a>
        </div>

        <div
          className="animate-fade-up mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-white/35">Trusted by</span>
          {CLIENTS.map((name) => (
            <span key={name} className="font-display text-sm font-semibold text-white/40">
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-4 px-6 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="glass-card px-4 py-6 text-center">
            <div className="font-display text-2xl font-bold text-white sm:text-3xl">
              {stat.value}
            </div>
            <div className="mt-1 text-xs text-white/50">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
