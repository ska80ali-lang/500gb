import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100dvh] place-items-center px-6 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-fg md:text-5xl">This page isn’t here.</h1>
        <p className="mt-4 text-lg text-muted">The page you’re looking for may have moved.</p>
        <Link href="/" className={buttonClasses({ className: "mt-8" })}>
          Back to the bundle
        </Link>
      </div>
    </main>
  );
}
