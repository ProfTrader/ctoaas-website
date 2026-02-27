import Link from "next/link";
import { Button } from "@/components/ui/button";

const tellCtoSubject = encodeURIComponent("Tell your co-founder about CTOaaS");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ctoaas.com";
const tellCtoBody = encodeURIComponent(
  `Hi,\n\nI thought you'd want to see CTOaaS — CTO as a Service. One dashboard for our technical reality, competition, ideas, and to-dos. AI + human verification. We could ship instead of fire-fighting.\n\nCheck it out: ${siteUrl}\n\nBest`
);

export default function ContactPage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl text-foreground">
            Get a demo
          </h1>
          <p className="mt-4 text-muted-foreground text-lg">
            Talk to us. Start free trial or get a walkthrough.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-8 space-y-8">
          <div>
            <p className="text-base text-muted-foreground text-center mb-6">
              Contact form placeholder. Use Formspree, Loops, or your backend for demo requests.
            </p>
            <Button className="w-full" asChild>
              <a href="mailto:hello@ctoaas.com">Email hello@ctoaas.com</a>
            </Button>
          </div>
          <hr className="border-border" />
          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground mb-2 text-center">
              Tell your co-founder about CTOaaS
            </h2>
            <p className="text-base text-muted-foreground text-center mb-4">
              Send this email template to your co-founder or boss.
            </p>
            <Button variant="outline" className="w-full" asChild>
              <a href={`mailto:?subject=${tellCtoSubject}&body=${tellCtoBody}`}>
                Open email with template
              </a>
            </Button>
          </div>
        </div>
        <p className="text-center text-base text-muted-foreground mt-8">
          <Link href="/" className="hover:text-foreground">Back to home</Link>
        </p>
      </div>
    </div>
  );
}
