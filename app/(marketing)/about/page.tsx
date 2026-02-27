import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground mb-8">
          About CTOaaS
        </h1>
        <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
          We built CTOaaS so teams without a full-time CTO could ship like they have one — with one dashboard, AI + human verification, and the optimized path. No tinkering, no fire-fighting.
        </p>
        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
          Team, story, and &quot;why CTOaaS&quot; content can go here.
        </p>
        <Button asChild>
          <Link href="/contact">Get in touch</Link>
        </Button>
      </div>
    </div>
  );
}
