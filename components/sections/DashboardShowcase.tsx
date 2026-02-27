export function DashboardShowcase() {
  return (
    <section className="py-20 md:py-24 border-b border-border bg-[var(--section-alt)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground">
            See everything in one place
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            This is what you log into and pay for: features, data viz, competition, ideation, issues and to-dos.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-muted/30 aspect-video max-w-4xl mx-auto flex items-center justify-center">
          <p className="text-muted-foreground text-base">Dashboard mock / screenshot</p>
        </div>
      </div>
    </section>
  );
}
