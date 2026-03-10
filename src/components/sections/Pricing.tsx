import Link from "next/link";
import { SectionLabel } from "@/components/ui";
import { Card } from "@/components/ui";
import { textConfig } from "@/locals";

const { pricing } = textConfig.landing;

export function Pricing() {
  return (
    <section
      className="bg-primary-50/30 py-16 sm:py-24"
      id="pricing"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel label={pricing.sectionLabel} className="mb-4" />
        <h2
          id="pricing-heading"
          className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl"
        >
          {pricing.heading}
        </h2>
        <div className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-3">
          {pricing.plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative flex flex-col p-8 ${
                plan.popular ? "ring-2 ring-primary-500 shadow-lg" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-200 px-3 py-1 text-xs font-semibold text-primary-800">
                  {pricing.popularBadge}
                </div>
              )}
              <h3 className="text-xl font-bold text-primary-900">{plan.name}</h3>
              <p className="mt-1 text-sm text-primary-600">{plan.for}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 shrink-0 text-primary-500" />
                    <span className="text-sm text-primary-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-primary-100 pt-6">
                <p className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-primary-900">
                    {plan.currency}
                    {plan.price}
                  </span>
                  <span className="text-primary-600">/ {pricing.period}</span>
                </p>
                <Link
                  href="#signup"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 ${
                    plan.ctaVariant === "primary"
                      ? "bg-primary-500 text-white hover:bg-primary-600"
                      : "border-2 border-primary-500 text-primary-600 hover:bg-primary-50"
                  }`}
                >
                  {plan.cta}
                  {plan.popular && " →"}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
