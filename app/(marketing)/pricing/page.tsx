import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { plans } from "@/lib/copy";

export default function PricingPage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl text-foreground">
            Pricing
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Get dashboard access + support at your level. The optimized path. No hassles.
          </p>
          <Button variant="outline" className="mt-6" asChild>
            <Link href="/marketplace">View add-on packages (Marketplace)</Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card key={plan.id} className="flex flex-col bg-card">
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <p className="text-base text-muted-foreground">{plan.tagline}</p>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-base text-muted-foreground mb-6">{plan.for}</p>
                <div className="mt-auto space-y-2">
                  <p className="text-sm text-muted-foreground">Prices TBD</p>
                  <Button className="w-full" asChild>
                    <Link href="/contact">Get started</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-base text-muted-foreground leading-relaxed">
            Mini: async support, optional Slack community · Pro: Slack, onboarding, office hours · Max: exclusive support, dedicated Slack, success check-ins
          </p>
        </div>
      </div>
    </div>
  );
}
