import Link from "next/link";
import { Button } from "@/components/ui/button";

export function MarketplaceTeaser() {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-muted/20">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl text-foreground">
          Add exactly what you need
        </h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Packages for security, scaling, integrations, compliance. Add to Mini or Pro.
        </p>
        <Button variant="outline" size="lg" className="mt-8" asChild>
          <Link href="/marketplace">View Marketplace</Link>
        </Button>
      </div>
    </section>
  );
}
