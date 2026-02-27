import Link from "next/link";
import { footer } from "@/lib/copy";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h4 className="font-semibold text-foreground mb-4">{footer.product}</h4>
            <ul className="space-y-2 text-base text-muted-foreground">
              <li><Link href="/features" className="hover:text-accent transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-accent transition-colors">Pricing</Link></li>
              <li><Link href="/marketplace" className="hover:text-accent transition-colors">Marketplace</Link></li>
              <li><Link href="/integrations" className="hover:text-accent transition-colors">Integrations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{footer.solutions}</h4>
            <ul className="space-y-2 text-base text-muted-foreground">
              <li><Link href="/solutions" className="hover:text-accent transition-colors">For whom</Link></li>
              <li><Link href="/solutions#personas" className="hover:text-accent transition-colors">Personas</Link></li>
              <li><Link href="/solutions#outcomes" className="hover:text-accent transition-colors">Outcomes</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{footer.resources}</h4>
            <ul className="space-y-2 text-base text-muted-foreground">
              <li><Link href="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
              <li><Link href="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
              <li><Link href="/security" className="hover:text-accent transition-colors">Security</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{footer.company}</h4>
            <ul className="space-y-2 text-base text-muted-foreground">
              <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-base text-muted-foreground">
          <p className="font-medium text-foreground">{footer.cta}</p>
          <p className="mt-2">{footer.tellCto}</p>
          <p className="mt-6">© {new Date().getFullYear()} CTOaaS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
