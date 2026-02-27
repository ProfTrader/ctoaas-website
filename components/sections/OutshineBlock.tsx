import { differentiation } from "@/lib/copy";
import { Card, CardContent } from "@/components/ui/card";

export function OutshineBlock() {
  const points = [
    { label: "Vs Greptile", text: differentiation.vsGreptile },
    { label: "Vs going alone", text: differentiation.vsAlone },
    { label: "MCP / API", text: differentiation.mcpApi },
    { label: "Ideation → deployment", text: differentiation.ideationDeployment },
    { label: "Single source of truth", text: differentiation.singleSource },
  ];
  return (
    <section className="py-16 md:py-20 border-b border-border bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl text-foreground text-center mb-12">
          Why CTOaaS
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((item, i) => (
            <Card key={i} className="bg-card">
              <CardContent className="pt-6">
                <p className="font-medium text-foreground text-lg mb-3">{item.label}</p>
                <p className="text-lg text-muted-foreground leading-relaxed">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
