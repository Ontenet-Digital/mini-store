import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center animate-fade-in">
      <p className="font-mono text-7xl font-bold text-[--bg-muted] select-none">
        404
      </p>
      <h1 className="font-playfair text-3xl font-bold text-[--text-primary] mt-4 mb-2">
        Page not found
      </h1>
      <p className="text-[--text-secondary] mb-8 max-w-xs">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link href="/products">
        <Button variant="primary" size="lg">
          Back to Shop
        </Button>
      </Link>
    </div>
  );
}
