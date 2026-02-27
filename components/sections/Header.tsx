import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NavDropdown, NavDropdownItem, NavDropdownLabel } from "@/components/ui/nav-dropdown";
import {
  LayoutDashboard,
  BarChart3,
  Swords,
  Lightbulb,
  ListTodo,
  Heart,
  Shield,
  Puzzle,
  Rocket,
  Layers,
  Compass,
  FileCode,
  Plug,
  ShieldCheck,
  Briefcase,
} from "lucide-react";
import {
  nav,
  solutionsOffered,
  featurePillars,
  marketplacePackages,
  differentiation,
} from "@/lib/copy";

const highlightedMarketplace = marketplacePackages.filter((p) =>
  ["security", "integrations", "launch"].includes(p.id)
);

const solutionIcons = [Layers, Compass, Lightbulb, FileCode, Plug, ShieldCheck, Briefcase];

const featureShortLabels = ["Dashboard", "Data", "Competition", "Ideation", "To-dos", "Support"];
const featureIcons = [LayoutDashboard, BarChart3, Swords, Lightbulb, ListTodo, Heart];

const marketplaceIcons = [Shield, Puzzle, Rocket] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          CTOaaS
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-muted-foreground">
          <NavDropdown label={nav.solutions} href="/solutions" panelClassName="min-w-[240px] py-2">
            {solutionsOffered.map((label, i) => {
              const Icon = solutionIcons[i];
              return (
                <NavDropdownItem
                  key={label}
                  href="/solutions"
                  icon={Icon ? <Icon className="h-4 w-4" /> : undefined}
                >
                  <span className="text-base">{label}</span>
                </NavDropdownItem>
              );
            })}
            <div className="border-t border-border mt-1 pt-2 mx-2">
              <NavDropdownItem href="/solutions" className="font-medium text-accent text-base">
                View all
              </NavDropdownItem>
            </div>
          </NavDropdown>

          <NavDropdown label={nav.features} href="/features" panelClassName="min-w-[400px] py-2">
            <div className="grid grid-cols-3 gap-x-6 gap-y-0.5 px-4">
              {featurePillars.slice(0, 6).map((pillar, i) => {
                const Icon = featureIcons[i];
                const short = featureShortLabels[i] ?? pillar.title;
                return (
                  <NavDropdownItem
                    key={pillar.title}
                    href="/features"
                    icon={Icon ? <Icon className="h-4 w-4 shrink-0" /> : undefined}
                    className="py-2.5 px-3 min-w-[7.5rem]"
                  >
                    <span className="text-base">{short}</span>
                  </NavDropdownItem>
                );
              })}
            </div>
            <div className="border-t border-border mt-2 pt-2 mx-2">
              <NavDropdownItem href="/features" className="font-medium text-accent text-base">
                Learn more
              </NavDropdownItem>
            </div>
          </NavDropdown>

          <Link
            href="/pricing"
            className="text-lg text-muted-foreground hover:text-accent transition-colors duration-200 px-2 py-1"
          >
            {nav.pricing}
          </Link>

          <NavDropdown label={nav.marketplace} href="/marketplace" panelClassName="min-w-[260px] py-2">
            <div className="flex flex-col gap-0.5 px-2">
              {highlightedMarketplace.map((pkg, i) => {
                const Icon = marketplaceIcons[i];
                return (
                  <NavDropdownItem
                    key={pkg.id}
                    href={`/marketplace#${pkg.id}`}
                    icon={Icon ? <Icon className="h-4 w-4 shrink-0" /> : undefined}
                    className="py-2.5 px-3"
                  >
                    <span className="text-base font-medium text-foreground">{pkg.name}</span>
                  </NavDropdownItem>
                );
              })}
            </div>
            <div className="border-t border-border mt-2 pt-2 mx-2">
              <NavDropdownItem href="/marketplace" className="font-medium text-accent text-base">
                View all packages
              </NavDropdownItem>
            </div>
          </NavDropdown>

          <NavDropdown label={nav.integrations} href="/integrations">
            <div className="px-4 py-2.5 text-muted-foreground text-sm leading-relaxed max-w-[280px]">
              {differentiation.mcpApi}
            </div>
            <NavDropdownItem href="/integrations" className="font-medium text-accent">
              Learn more
            </NavDropdownItem>
          </NavDropdown>

          <Link href="/faq" className="text-lg text-muted-foreground hover:text-accent transition-colors duration-200 px-2 py-1">
            {nav.faq}
          </Link>

          <Link href="/contact" className="text-lg text-muted-foreground hover:text-accent transition-colors duration-200 px-2 py-1">
            {nav.contact}
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/contact">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/contact">Start for free</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
