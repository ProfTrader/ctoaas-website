"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/lib/copy";

export default function FAQPage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground mb-4">
          Frequently asked questions
        </h1>
        <p className="text-muted-foreground mb-12">
          From Home and Pricing — everything you need to know about CTOaaS.
        </p>
        <Accordion type="single" collapsible className="w-full">
          {faq.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-center text-base text-muted-foreground">
          <Link href="/contact" className="hover:text-foreground">Contact us</Link> for more.
        </p>
      </div>
    </div>
  );
}
