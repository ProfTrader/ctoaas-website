import Link from "next/link";
import type { PageContent, UseCase } from "@/lib/pageContent";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

type ContentPageLayoutProps = {
  content: PageContent;
  breadcrumb: { label: string; href: string };
};

function UseCaseCard({ useCase }: { useCase: UseCase }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 md:p-8">
      <h3 className="font-display text-lg font-semibold text-foreground">{useCase.title}</h3>
      <p className="mt-2 text-base text-muted-foreground">{useCase.situation}</p>
      <ol className="mt-4 space-y-2">
        {useCase.flow.map((step, i) => (
          <li key={i} className="flex gap-3 text-base text-foreground">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent font-medium text-sm">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 pt-4 border-t border-border text-base font-medium text-accent">
        → {useCase.outcome}
      </p>
    </div>
  );
}

export function ContentPageLayout({ content, breadcrumb }: ContentPageLayoutProps) {
  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <nav className="mb-8">
          <Link
            href={breadcrumb.href}
            className="text-base text-muted-foreground hover:text-accent inline-flex items-center gap-1"
          >
            {breadcrumb.label}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </nav>

        <header className="mb-12">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {content.hero.headline}
          </h1>
          <p className="mt-4 text-xl text-muted-foreground leading-relaxed">{content.hero.subline}</p>
        </header>

        <section className="mb-14">
          <p className="text-muted-foreground leading-relaxed">{content.overview}</p>
        </section>

        <section className="mb-14">
          <h2 className="font-display text-xl font-semibold text-foreground mb-6">Use cases</h2>
          <div className="space-y-6">
            {content.useCases.map((useCase, i) => (
              <UseCaseCard key={i} useCase={useCase} />
            ))}
          </div>
        </section>

        {content.details && content.details.length > 0 && (
          <section className="mb-14">
            <h2 className="font-display text-xl font-semibold text-foreground mb-6">More detail</h2>
            <div className="space-y-6">
              {content.details.map((section, i) => (
                <div key={i}>
                  <h3 className="font-display text-base font-semibold text-foreground mb-2">
                    {section.heading}
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="pt-8 border-t border-border">
          <Button asChild>
            <Link href={content.cta.href}>{content.cta.label}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
