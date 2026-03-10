import Link from "next/link";
import { textConfig } from "@/locals";

const { partners } = textConfig.landing;

export function Partners() {
  return (
    <section
      className="border-y border-primary-100 bg-white py-12"
      aria-labelledby="partners-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p
          id="partners-heading"
          className="sr-only"
        >
          Trusted by leading companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {partners.items.map(({ name, href }) => (
            <Link
              key={name}
              href={href}
              className="text-lg font-semibold text-primary-700 transition-colors hover:text-primary-500"
            >
              {name}
            </Link>
          ))}
          <Link
            href="#customers"
            className="text-lg font-semibold text-primary-400 transition-colors hover:text-primary-600"
          >
            {partners.more}
          </Link>
        </div>
      </div>
    </section>
  );
}
