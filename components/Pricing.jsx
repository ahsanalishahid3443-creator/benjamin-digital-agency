const PLANS = [
  {
    name: "Basic",
    price: "$499",
    desc: "For simple, single-page sites that need to launch fast.",
    features: [
      "1–3 page website",
      "Mobile responsive design",
      "Basic on-page SEO",
      "Contact form",
      "7-day delivery",
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "$999",
    desc: "For growing businesses that need a full multi-page presence.",
    features: [
      "Up to 8 pages",
      "Custom UI/UX design",
      "SEO + analytics setup",
      "WhatsApp + contact integration",
      "AI chatbot (basic)",
      "14-day delivery",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$1,999",
    desc: "For brands that want the full AI-powered experience.",
    features: [
      "Unlimited pages",
      "Custom AI chatbot & automations",
      "Shopify / WordPress build option",
      "Advanced SEO strategy",
      "Priority support",
      "30-day delivery",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Pricing</span>
          <h2 className="section-heading mt-5">Simple plans, no surprise fees.</h2>
          <p className="mt-4 text-white/55">Pick a starting point — every plan can be customized.</p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`glass-card relative flex flex-col p-8 ${
                plan.highlighted ? "border-accent-500/60 shadow-glow lg:-translate-y-4" : ""
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-4 py-1 text-xs font-semibold text-white shadow-glow">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-2 text-sm text-white/50">{plan.desc}</p>
              <div className="mt-6 font-display text-4xl font-extrabold text-white">
                {plan.price}
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-white/65">
                    <span className="mt-0.5 text-accent-glow">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 text-center ${
                  plan.highlighted ? "btn-primary" : "btn-secondary"
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
