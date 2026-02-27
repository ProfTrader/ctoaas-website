import Link from "next/link";
import { Button } from "@/components/ui/button";
import { hero } from "@/lib/copy";

export function Hero() {
  const active = hero.options.c;
  return (
    <section className="relative overflow-hidden border-b border-border hero-bg grain py-24 md:py-32">
      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground opacity-0 animate-fade-in-up">
            {active.headline}
          </h1>
          <p className="mt-8 text-xl text-muted-foreground md:text-2xl max-w-2xl mx-auto opacity-0 animate-fade-in-up animate-fade-in-up-delay-1 leading-relaxed">
            {active.subline}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up animate-fade-in-up-delay-2">
            <Button size="lg" className="text-base px-8" asChild>
              <Link href="/contact">{hero.primaryCta}</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8" asChild>
              <Link href="/pricing">{hero.secondaryCta}</Link>
            </Button>
          </div>
          <p className="mt-8 text-base text-muted-foreground opacity-0 animate-fade-in-up animate-fade-in-up-delay-3">
            {hero.trustLine} · {hero.trustLineAlt}
          </p>
        </div>
      </div>
    </section>
  );
}
