import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  external = false,
  className,
}: ButtonLinkProps) {
  const styles = cn(
    "group inline-flex items-center gap-2 border px-6 py-3.5 font-sans text-sm font-medium tracking-wide transition-colors duration-300",
    variant === "solid"
      ? "border-ink bg-ink text-cream hover:border-navy hover:bg-navy"
      : "border-ink/30 bg-transparent text-ink hover:border-navy hover:text-navy",
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
      <ArrowRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}
