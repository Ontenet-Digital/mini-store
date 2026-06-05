"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/products", label: "Shop" },
  { href: "/orders", label: "Orders" },
];

export default function Navbar() {
  const pathname = usePathname();
  const totalItems = useCartStore((s) => s.totalItems());
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);

  // Track scroll for backdrop blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pulse cart badge when item count changes
  useEffect(() => {
    if (totalItems === 0) return;
    setBadgePulse(true);
    const t = setTimeout(() => setBadgePulse(false), 400);
    return () => clearTimeout(t);
  }, [totalItems]);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 h-16 transition-all duration-300",
          scrolled
            ? "bg-[--bg-base]/80 backdrop-blur-md border-b border-[--border]/50 shadow-subtle"
            : "bg-[--bg-base] border-b border-[--border]"
        )}
      >
        <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/products"
            className="font-playfair text-xl font-bold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #1A1A18 0%, #4A4A47 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            MiniStore
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname.startsWith(link.href)
                    ? "text-[--text-primary] bg-[--bg-muted]"
                    : "text-[--text-secondary] hover:text-[--text-primary] hover:bg-[--bg-muted]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Cart button */}
            <Link
              href="/cart"
              aria-label={`Cart — ${totalItems} items`}
              className="relative p-2 rounded-xl text-[--text-secondary] hover:text-[--text-primary] hover:bg-[--bg-muted] transition-colors"
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span
                  className={cn(
                    "absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-[--accent] text-white text-[10px] font-bold flex items-center justify-center px-1 leading-none",
                    badgePulse && "animate-bounce-badge"
                  )}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden p-2 rounded-xl text-[--text-secondary] hover:text-[--text-primary] hover:bg-[--bg-muted] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 z-30 bg-[--bg-base] border-b border-[--border] animate-slide-up shadow-subtle">
          <nav className="max-w-content mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  pathname.startsWith(link.href)
                    ? "text-[--text-primary] bg-[--bg-muted]"
                    : "text-[--text-secondary] hover:text-[--text-primary] hover:bg-[--bg-muted]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
