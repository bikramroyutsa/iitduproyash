import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { withBasePath } from "@/lib/asset";

export default function SiteHeader() {
  return (
    <header className="print:hidden sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/proyash-logo.jpeg")}
            alt="Proyash"
            className="h-9 w-9 rounded-xl object-cover shadow-xs"
          />
          <div className="leading-tight">
            <div className="font-bold tracking-tight text-foreground group-hover:text-accent">
              IITDU Proyash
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
