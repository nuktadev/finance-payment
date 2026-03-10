import Link from "next/link";
import { textConfig } from "@/locals";

const { cta } = textConfig.landing;

export function CtaBanner() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-secondary-100 via-secondary-50 to-white py-16 sm:py-24"
      aria-labelledby="cta-heading"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--primary-300) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="cta-heading"
          className="text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl"
        >
          {cta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-600">
          {cta.subtext}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#signup"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-500 px-6 py-3 text-base font-semibold text-white shadow-md transition-colors hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
          >
            {cta.primaryLabel}
          </Link>
          <Link
            href="#learn"
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-primary-500 bg-transparent px-6 py-3 text-base font-semibold text-primary-600 transition-colors hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
          >
            {cta.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
