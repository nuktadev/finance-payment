import { SectionLabel } from "@/components/ui";
import { textConfig } from "@/locals";
import { WhyTrustIcon } from "./icons/WhyTrustIcon";

const { whyTrust } = textConfig.landing;

export function WhyTrust() {
  return (
    <section
      className="bg-white py-16 sm:py-24"
      id="customers"
      aria-labelledby="why-trust-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel label={whyTrust.sectionLabel} className="mb-4" />
        <h2
          id="why-trust-heading"
          className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl"
        >
          {whyTrust.heading}
        </h2>
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
          {whyTrust.items.map((item, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl bg-secondary-50/50 p-8 ring-1 ring-primary-100"
            >
              <div className="absolute right-4 top-4 opacity-20">
                <WhyTrustIcon type={item.icon} className="h-16 w-16 text-primary-500" />
              </div>
              {item.stat && (
                <p className="text-4xl font-bold text-primary-600">{item.stat}</p>
              )}
              <p className="mt-2 text-lg font-medium text-primary-900">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
