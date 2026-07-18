const PROJECTS = [
  { title: "AI Agency", tag: "SaaS / Agency", gradient: "from-accent-500/30 to-transparent" },
  { title: "Shopify Store", tag: "E-commerce", gradient: "from-emerald-500/25 to-transparent" },
  { title: "Restaurant", tag: "Hospitality", gradient: "from-amber-500/25 to-transparent" },
  { title: "Real Estate", tag: "Property", gradient: "from-sky-500/25 to-transparent" },
  { title: "Gym", tag: "Fitness", gradient: "from-rose-500/25 to-transparent" },
  { title: "Dental Clinic", tag: "Healthcare", gradient: "from-violet-500/25 to-transparent" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Selected Work</span>
          <h2 className="section-heading mt-5">Six industries, one build standard.</h2>
          <p className="mt-4 text-white/55">
            A sample of the demo builds we use to show clients exactly what NexaAI delivers.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <div key={project.title} className="glass-card group overflow-hidden">
              <div
                className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${project.gradient} bg-base-800`}
              >
                <span className="font-display text-4xl font-extrabold text-white/10 transition-transform duration-300 group-hover:scale-110">
                  {project.title.split(" ")[0]}
                </span>
              </div>
              <div className="p-6">
                <span className="text-xs uppercase tracking-widest text-accent-glow">
                  {project.tag}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-medium text-white/60 transition-colors hover:text-white"
                >
                  View case study →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
