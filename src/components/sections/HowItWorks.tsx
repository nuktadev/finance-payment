import { SectionLabel } from "@/components/ui";
import { textConfig } from "@/locals";
import { HowItWorksIcon } from "./icons/HowItWorksIcon";

const { howItWorks } = textConfig.landing;

export function HowItWorks() {
  return (
    <section
      className="bg-primary-700 py-16 sm:py-24"
      id="learn"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel label={howItWorks.sectionLabel} light className="mb-4" />
        <h2
          id="how-it-works-heading"
          className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {howItWorks.heading}
        </h2>
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
          {howItWorks.items.map(({ step, title, description, icon }) => (
            <div
              key={step}
              className="relative rounded-2xl bg-white/95 p-8 shadow-lg ring-1 ring-white/20"
            >
              <span
                className="absolute right-6 top-6 text-6xl font-bold text-primary-200"
                aria-hidden
              >
                {step}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                <HowItWorksIcon type={icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-primary-900">
                {title}
              </h3>
              <p className="mt-3 text-primary-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
