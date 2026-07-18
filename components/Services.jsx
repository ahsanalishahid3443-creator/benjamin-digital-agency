const SERVICES = [
  {
    icon: "◆",
    title: "AI Website Development",
    desc: "Custom-coded, AI-enhanced websites built on Next.js — fast, scalable, and tailored to your brand.",
  },
  {
    icon: "▲",
    title: "Shopify Development",
    desc: "Conversion-focused Shopify stores with custom themes, fast checkout, and clean product experiences.",
  },
  {
    icon: "●",
    title: "WordPress Development",
    desc: "Flexible WordPress builds with custom themes and plugins your team can actually manage.",
  },
  {
    icon: "◉",
    title: "SEO",
    desc: "Technical SEO, on-page optimization, and content structure that gets you found and ranked.",
  },
  {
    icon: "◈",
    title: "AI Chatbots",
    desc: "Trained conversational assistants that answer questions, capture leads, and support customers 24/7.",
  },
  {
    icon: "◇",
    title: "UI/UX Design",
    desc: "Interfaces designed for clarity and conversion — wireframes to polished, production-ready screens.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-heading mt-5">Every layer of your web presence, handled.</h2>
          <p className="mt-4 text-white/55">
            From first line of code to final launch, our team covers design, development,
            search visibility, and AI-driven automation.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.title} className="glass-card group p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/15 text-xl text-accent-glow transition-colors group-hover:bg-accent-500/25">
                {service.icon}
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
