import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { featurePillars } from "@/lib/copy";

export function FeaturePillars() {
  return (
    <section className="py-20 md:py-24 border-b border-border bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground">
            What you pay for
          </h2>
          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto text-xl leading-relaxed">
            One dashboard. Your technical reality, competition, ideas, and to-dos — so everyone is informed and nothing slips.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featurePillars.map((pillar, i) => (
            <Card key={i} className="bg-card group hover:-translate-y-0.5">
              <CardHeader>
                <CardTitle className="text-base font-display group-hover:text-accent transition-colors">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base text-muted-foreground leading-relaxed">{pillar.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
