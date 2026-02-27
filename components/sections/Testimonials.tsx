import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/lib/copy";

export function Testimonials() {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl text-foreground text-center mb-12">
          From teams that use CTOaaS
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} className="bg-card">
              <CardContent className="pt-6">
                <p className="text-base text-foreground italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-sm text-muted-foreground">
                  — {t.author}, {t.role}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
