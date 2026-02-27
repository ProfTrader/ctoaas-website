import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { marketplacePackages } from "@/lib/copy";

export default function MarketplacePage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl text-foreground">
            Marketplace
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Add exactly what you need. Packages for Mini and Pro plans.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketplacePackages.map((pkg) => (
            <Card key={pkg.id} className="bg-card">
              <CardHeader>
                <CardTitle className="text-lg">{pkg.name}</CardTitle>
                <p className="text-base font-medium text-muted-foreground">{pkg.price}</p>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside text-base text-muted-foreground space-y-1 mb-6">
                  {pkg.outcomes.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href="/contact">Add to Mini / Pro</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center text-base text-muted-foreground mt-8">
          Contact us to add packages to your plan.
        </p>
      </div>
    </div>
  );
}
