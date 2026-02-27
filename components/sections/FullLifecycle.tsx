export function FullLifecycle() {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl text-foreground text-center">
          Full lifecycle: Ideation → creation → deployment + testing
        </h2>
        <p className="mt-6 text-muted-foreground text-center max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
          Idea validation → technical design → implementation support (vibe coding / AI-assisted) → deployment pipelines + testing protocols. Ship instead of spending cycles on agent trials and fire-fighting.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-lg">
          <span className="rounded-full border-2 border-accent/30 bg-accent/10 px-5 py-2.5 text-foreground font-medium">Ideation</span>
          <span className="text-accent font-display">→</span>
          <span className="rounded-full border-2 border-accent/30 bg-accent/10 px-5 py-2.5 text-foreground font-medium">Creation</span>
          <span className="text-accent font-display">→</span>
          <span className="rounded-full border-2 border-accent/30 bg-accent/10 px-5 py-2.5 text-foreground font-medium">Deployment</span>
          <span className="text-accent font-display">→</span>
          <span className="rounded-full border-2 border-accent/30 bg-accent/10 px-5 py-2.5 text-foreground font-medium">Testing</span>
        </div>
      </div>
    </section>
  );
}
