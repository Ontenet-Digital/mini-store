import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[--border] bg-[--bg-base] mt-auto">
      <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-playfair text-sm font-bold text-[--text-primary]">
          MiniStore
        </p>
        <p className="text-xs text-[--text-muted]">
          © {new Date().getFullYear()} MiniStore. Portfolio project.
        </p>
        <nav className="flex items-center gap-4">
          <Link
            href="/products"
            className="text-xs text-[--text-muted] hover:text-[--text-primary] transition-colors"
          >
            Shop
          </Link>
          <Link
            href="/orders"
            className="text-xs text-[--text-muted] hover:text-[--text-primary] transition-colors"
          >
            Orders
          </Link>
          <Link
            href="/cart"
            className="text-xs text-[--text-muted] hover:text-[--text-primary] transition-colors"
          >
            Cart
          </Link>
        </nav>
      </div>
    </footer>
  );
}
