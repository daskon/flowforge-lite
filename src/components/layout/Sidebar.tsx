"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ListChecks, Menu, Settings, Workflow, X, Zap } from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, href: "/" },
  { label: "Workflows", icon: Workflow, href: "/workflows" },
  { label: "Executions", icon: ListChecks },
  { label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        className="fixed top-4 left-4 z-50 flex size-9 items-center justify-center rounded-md border bg-background text-foreground md:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="size-4" />
      </button>
      {open ? (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setOpen(false)} />
      ) : null}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-background p-4 transition-transform md:static md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 px-2 py-4">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Zap className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">FlowForge</p>
              <p className="text-xs text-muted-foreground">Automation Platform</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground md:hidden"
            onClick={() => setOpen(false)}
          >
            <X className="size-4" />
          </button>
        </div>
        <nav className="mt-8 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = Boolean(item.href) && pathname === item.href;
            const className = cn(
              "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent/50"
            );
            const content = (
              <>
                <Icon className="size-4" />
                {item.label}
              </>
            );
            if (item.href) {
              return (
                <Link key={item.label} href={item.href} className={className}>
                  {content}
                </Link>
              );
            }
            return (
              <button key={item.label} type="button" className={className}>
                {content}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
