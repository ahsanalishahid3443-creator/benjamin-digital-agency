const REVIEWS = [
  {
    name: "Sarah Malik",
    role: "Founder, Orbit Labs",
    quote:
      "NexaAI turned our outdated site into something that actually converts. Delivery was faster than any agency we'd used before.",
  },
  {
    name: "David Chen",
    role: "CEO, Vertex Retail",
    quote:
      "The Shopify build they shipped increased our checkout completion rate within the first month. Communication was excellent throughout.",
  },
  {
    name: "Ayesha Raza",
    role: "Marketing Lead, Solace Health",
    quote:
      "Their chatbot now handles most of our repetitive support questions. It freed up our team to focus on real patient care.",
  },
  {
    name: "Michael Torres",
    role: "Owner, Kayrion Fitness",
    quote:
      "Clean design, fast load times, and they actually explained the SEO work instead of just saying 'trust us'.",
  },
  {
    name: "Fatima Sheikh",
    role: "Director, Nimbus Realty",
    quote:
      "We needed a real estate site that felt premium, not generic. NexaAI nailed the brief on the first draft.",
  },
  {
    name: "James Okafor",
    role: "Founder, Fintra",
    quote:
      "Best web team we've worked with. Responsive, detail-oriented, and the final site genuinely looks premium.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Client Feedback</span>
          <h2 className="section-heading mt-5">Trusted by teams who care about quality.</h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <div key={review.name} className="glass-card flex flex-col justify-between p-7">
              <div>
                <div className="flex gap-1 text-accent-glow">{"★★★★★"}</div>
                <p className="mt-4 text-sm leading-relaxed text-white/65">"{review.quote}"</p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-500/20 font-display text-sm font-semibold text-accent-glow">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{review.name}</div>
                  <div className="text-xs text-white/45">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
