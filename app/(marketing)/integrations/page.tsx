import Link from "next/link";
import { Button } from "@/components/ui/button";
import { integrationPages } from "@/lib/pageContent";
import { differentiation } from "@/lib/copy";
import { ChevronRight } from "lucide-react";

export default function IntegrationsPage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl text-foreground">
            Integrations & API
          </h1>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            MCP, API, payments, analytics. Each integration has its own page with use cases and detail.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
            Integrations in detail
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrationPages.map((page) => (
              <Link
                key={page.slug}
                href={`/integrations/${page.slug}`}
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

        <section className="space-y-8 text-muted-foreground text-base leading-relaxed">
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">MCP / API</h2>
            <p>{differentiation.mcpApi}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">Ideation → deployment</h2>
            <p>{differentiation.ideationDeployment}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">Single source of truth</h2>
            <p>{differentiation.singleSource}</p>
          </div>
        </section>

        <div className="text-center mt-12">
          <Button asChild>
            <Link href="/contact">Contact for API access</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
