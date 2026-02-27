const delayClasses = [
  "animate-social-proof-in-delay-0",
  "animate-social-proof-in-delay-1",
  "animate-social-proof-in-delay-2",
  "animate-social-proof-in-delay-3",
];

export function SocialProof() {
  const labels = ["Startup", "AI Creator", "Agency", "Founder"];
  return (
    <section className="relative py-14 md:py-20 border-y border-border bg-[var(--section-alt)] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-base md:text-lg font-display font-semibold text-foreground mb-8 opacity-0 animate-fade-in-up">
          Trusted by vibe coders, AI creators, and startups
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {labels.map((label, i) => (
            <div
              key={label}
              className={`text-base font-medium text-muted-foreground border-2 border-border rounded-lg px-5 py-3 bg-card shadow-sm opacity-0 animate-social-proof-in ${delayClasses[i] ?? ""} hover:border-accent/50 hover:text-accent transition-colors duration-300`}
            >
              {label}
            </div>
          ))}
        </div>
        <p className="text-center text-base font-semibold text-foreground mt-8 opacity-0 animate-fade-in-up animate-fade-in-up-delay-2">
          X+ teams ship with CTOaaS
        </p>
      </div>
    </section>
  );
}
