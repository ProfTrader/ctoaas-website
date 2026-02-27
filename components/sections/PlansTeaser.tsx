import Link from "next/link";
import { plans } from "@/lib/copy";
import { Check } from "lucide-react";

export function PlansTeaser() {
  return (
    <section className="py-16 md:py-24 border-b border-border bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Get dashboard access + support at your level
          </h2>
          <p className="mt-3 text-muted-foreground text-xl md:text-2xl leading-relaxed">The optimized path. No hassles.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => {
            const isPro = plan.id === "pro";
            return (
              <div
                key={plan.id}
                className={`
                  relative rounded-2xl border bg-card text-card-foreground
                  transition-all duration-200
                  ${isPro ? "border-accent shadow-lg shadow-accent/10 ring-1 ring-accent/20 scale-[1.02]" : "border-border hover:border-muted-foreground/30"}
                `}
              >
                {isPro && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                    Most popular
                  </div>
                )}
                <div className="p-6 md:p-8 flex flex-col h-full">
                  <div className="mb-6">
                    <h3 className="font-display text-2xl font-semibold text-foreground">{plan.name}</h3>
                    <p className="mt-2 text-lg text-muted-foreground leading-relaxed">{plan.tagline}</p>
                    <p className="mt-4 font-display text-3xl font-semibold text-foreground">
                      {plan.price}
                    </p>
                  </div>
                  <ul className="space-y-3 flex-1">
                    {plan.features?.map((feature, i) => (
                      <li key={i} className="flex gap-3 text-base text-muted-foreground">
                        <span className="shrink-0 mt-0.5 text-accent">
                          <Check className="h-4 w-4" strokeWidth={2.5} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-border">
                    <Link
                      href="/pricing"
                      className={`
                        block w-full rounded-lg py-2.5 text-center text-base font-medium transition-colors
                        ${isPro ? "bg-accent text-accent-foreground hover:opacity-90" : "border border-border text-foreground hover:border-accent hover:text-accent"}
                      `}
                    >
                      {isPro ? "Start for free" : "See pricing"}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-center mt-8 text-lg text-muted-foreground">
          <Link href="/pricing" className="underline hover:text-accent">
            Compare all plans
          </Link>
          {" · "}
          No credit card required
        </p>
      </div>
    </section>
  );
}
