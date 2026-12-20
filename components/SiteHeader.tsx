import Link from "next/link";
import { GraduationCap } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-bold tracking-tight text-foreground group-hover:text-accent">
              IIT Proyash
            </div>
            <div className="text-[11px] font-medium text-muted-foreground">
              IIT, University of Dhaka · BSSE
            </div>
          </div>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
