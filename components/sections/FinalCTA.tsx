import Link from "next/link";
import { Button } from "@/components/ui/button";
import { footer } from "@/lib/copy";

export function FinalCTA() {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {footer.tellCto}
        </h2>
        <p className="mt-4 text-accent-foreground/80">Ship instead of fighting fires.</p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">Book a demo</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10" asChild>
            <Link href="/pricing">Start free trial</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
