import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "./Logo";

/**
 * Clearly marked placeholder for a policy page. Replace this with the owner’s
 * real policy text before launch. It is excluded from search indexing.
 */
export function PolicyPlaceholder({ title }: { title: string }) {
  return (
    <main id="main" className="min-h-[100dvh]">
      <div className="container-page max-w-3xl py-10">
        <Link href="/" className="-m-1 inline-flex rounded-lg p-1" aria-label="Back to home">
          <Logo compact />
        </Link>
        <h1 className="mt-16 text-4xl font-semibold tracking-[-0.03em] text-fg md:text-5xl">{title}</h1>
        <div className="mt-8 rounded-2xl border border-accent/25 bg-accent/[0.06] p-6">
          <p className="font-semibold text-fg">This policy is being prepared.</p>
          <p className="mt-2 leading-relaxed text-muted">
            The full {title.toLowerCase()} will be published here. Until then, please refer to the terms shown on the
            checkout page and the details provided with your purchase.
          </p>
        </div>
        <Link href="/" className="mt-10 inline-flex items-center gap-2 text-muted hover:text-fg">
          <ArrowLeft aria-hidden className="size-4" /> Back to the bundle
        </Link>
      </div>
    </main>
  );
}
