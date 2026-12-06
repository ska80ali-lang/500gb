import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import type { LegalDoc } from "@/config/legal";
import { site } from "@/config/site";
import { Logo } from "./Logo";
import { Footer } from "./Footer";

/** Shared layout for the Privacy, Terms and Refund pages. Content comes from config/legal.ts. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-page flex h-14 items-center justify-between md:h-16">
          <Link href="/" className="-m-1 rounded-lg p-1" aria-label="Back to home">
            <Logo compact />
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
            <ArrowLeft aria-hidden className="size-4" /> Back to the bundle
          </Link>
        </div>
      </header>

      <main id="main" className="container-page max-w-3xl py-12 md:py-16">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">Legal</p>
        <h1 className="mt-2 text-4xl font-bold tracking-[-0.035em] text-fg md:text-5xl">{doc.title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated: {doc.updated}</p>
        <p className="mt-6 text-lg leading-relaxed text-fg/90">{doc.intro}</p>

        <div className="mt-10 space-y-9">
          {doc.sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={`legal-${i}`}>
              <h2 id={`legal-${i}`} className="text-xl font-bold tracking-[-0.01em] text-fg md:text-2xl">
                {s.heading}
              </h2>
              {s.list && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-muted marker:text-accent">
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-3 text-[16px] leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-3 rounded-3xl bg-ink-2 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold text-fg">Need help?</p>
            <p className="text-[15px] text-muted">We reply to support requests by email.</p>
          </div>
          <a
            href={`mailto:${site.contact.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            <Mail aria-hidden className="size-4" /> {site.contact.email}
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
