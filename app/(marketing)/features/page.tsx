import Link from "next/link";
import { Button } from "@/components/ui/button";
import { featurePages } from "@/lib/pageContent";
import { ChevronRight } from "lucide-react";

export default function FeaturesPage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl text-foreground">
            How it works
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Dashboard pillars, AI + human verification, human touch, full lifecycle. Each feature has its own page with use cases and detail.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
            Features in detail
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featurePages.map((page) => (
              <Link
                key={page.slug}
                href={`/features/${page.slug}`}
                className="group rounded-xl border border-border bg-card p-5 hover:border-accent/50 hover:shadow-md transition-all"
              >
                <h3 className="font-display font-semibold text-foreground group-hover:text-accent">
                  {page.title}
                </h3>
                <p className="mt-2 text-base text-muted-foreground line-clamp-2">
                  {page.overview}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-base font-medium text-accent">
                  Read more
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
            Real people, not just AI
          </h2>
          <p className="text-muted-foreground mb-6 text-base leading-relaxed">
            Exclusive support, Slack access, onboarding, office hours, human-led reviews. AI speed, human safety and accountability.
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Pro/Max: direct line to a technical lead</li>
            <li>Slack: shared channel (Pro) or dedicated (Max)</li>
            <li>Office hours: weekly or biweekly architecture Q&A</li>
            <li>Success check-ins (Max)</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
            Full lifecycle
          </h2>
          <p className="text-muted-foreground">
            Ideation → creation → deployment + testing protocols. Ship instead of spending cycles on agent trials and fire-fighting.
          </p>
        </section>

        <div className="text-center">
          <Button asChild>
            <Link href="/pricing">See pricing</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
