"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type NavDropdownProps = {
  label: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
  panelClassName?: string;
};

export function NavDropdown({ label, href = "#", children, className, panelClassName }: NavDropdownProps) {
  return (
    <div className={cn("relative group", className)}>
      <Link
        href={href}
        className="inline-flex items-center gap-1 hover:text-accent transition-colors duration-200 text-lg text-muted-foreground"
      >
        {label}
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>
      <div className="absolute left-0 top-full pt-1 -mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-50">
        <div className={cn("min-w-[220px] rounded-lg border border-border bg-card shadow-lg py-2 text-base overflow-hidden", panelClassName)}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function NavDropdownItem({
  href,
  children,
  className,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 px-4 py-2.5 text-muted-foreground hover:bg-muted hover:text-accent transition-colors",
        className
      )}
    >
      {icon != null && <span className="shrink-0 text-accent [&>svg]:h-4 [&>svg]:w-4">{icon}</span>}
      {children}
    </Link>
  );
}

export function NavDropdownLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("px-4 py-2 text-sm font-semibold text-foreground uppercase tracking-wider", className)}>{children}</div>;
}
