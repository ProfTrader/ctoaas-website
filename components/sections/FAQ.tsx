"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/lib/copy";

export function FAQ() {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl text-foreground text-center mb-12">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faq.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
