"use client";

import { Menu, MessageSquareHeart, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { navItems, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/55 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Primary">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-cyan-200/25 bg-cyan-200/10 shadow-[0_0_32px_rgba(103,232,249,0.28)] transition group-hover:scale-105">
            <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold text-white">{siteConfig.name}</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="#feedback" variant="secondary" size="sm" aria-label="Open feedback form">
            <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
            Feedback
          </Button>
          <Button href="#showcase" variant="secondary" size="sm">
            View Results
          </Button>
          <Button href="#generator" size="sm">
            Try Virtual Try-On
          </Button>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <div
        className={cn(
          "grid overflow-hidden border-t border-white/10 bg-slate-950/95 transition-[grid-template-rows] duration-300 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/[0.06]"
              >
                {item.label}
              </a>
            ))}
            <Button href="#feedback" variant="secondary" className="mt-2 w-full" onClick={() => setOpen(false)}>
              <MessageSquareHeart className="h-5 w-5" aria-hidden="true" />
              Feedback
            </Button>
            <Button href="#generator" className="mt-2 w-full" onClick={() => setOpen(false)}>
              Try Virtual Try-On
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
