"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCartStore } from "@/store/cartStore";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/products", label: "Shop" },
  { href: "/orders", label: "Orders" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  const prevTotalRef = useRef(0);

  const totalItems = useCartStore((state) => state.totalItems());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems > prevTotalRef.current) {
      setBadgePulse(true);
      const timer = setTimeout(() => setBadgePulse(false), 500);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(timer);
    }
    prevTotalRef.current = totalItems;
  }, [totalItems]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg-base)] transition-all duration-300",
        scrolled && "glass-nav"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-8 lg:px-16">
        <Link href="/products" className="group flex items-center gap-2">
          <span className="font-playfair text-xl font-bold logo-gradient">
            Mini Store
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-inter text-sm font-medium transition-colors duration-150",
                pathname.startsWith(link.href)
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/cart" className="relative">
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Cart with ${totalItems} items`}
              className="rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
            >
              <ShoppingCart className="size-5" />
              {totalItems > 0 && (
                <span
                  className={cn(
                    "absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[var(--accent)] font-inter text-[10px] font-semibold text-[var(--accent-text)]",
                    badgePulse && "animate-cart-pulse"
                  )}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Button>
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className="inline-flex size-8 items-center justify-center rounded-xl text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)] md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="bottom"
              className="rounded-t-2xl border-[var(--border)] bg-[var(--bg-surface)] px-6 pb-8 pt-6"
            >
              <SheetHeader className="mb-6 text-left">
                <SheetTitle className="font-playfair text-xl font-bold text-[var(--text-primary)]">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 font-inter text-base font-medium transition-colors",
                      pathname.startsWith(link.href)
                        ? "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-between rounded-xl border border-[var(--border)] px-4 py-3 font-inter text-base font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                >
                  <span>Cart</span>
                  {totalItems > 0 && (
                    <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-text)]">
                      {totalItems}
                    </span>
                  )}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
