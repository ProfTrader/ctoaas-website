import { tinkering } from "@/lib/copy";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TinkeringSection() {
  return (
    <section className="py-20 md:py-24 border-b border-border bg-[var(--section-alt)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground">
            {tinkering.headline}
          </h2>
          <p className="mt-5 text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">{tinkering.subline}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="border-l-4 border-l-amber-900/40 dark:border-l-amber-500/30 bg-card hover:shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg text-foreground font-display">
                {tinkering.withoutCto.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-base text-muted-foreground">
                {tinkering.withoutCto.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-accent bg-card hover:shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg text-foreground font-display">
                {tinkering.withCtoaas.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-base text-muted-foreground">
                {tinkering.withCtoaas.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
