import { SectionLabel } from "@/components/ui";
import { textConfig } from "@/locals";

const { impact } = textConfig.landing;

export function Impact() {
  return (
    <section
      className="bg-white py-16 sm:py-24"
      aria-labelledby="impact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel label={impact.sectionLabel} className="mb-4" />
        <h2
          id="impact-heading"
          className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl"
        >
          {impact.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-primary-600">
          {impact.subtitle}
        </p>
        <div className="mx-auto mt-16 grid max-w-4xl gap-12 sm:grid-cols-3">
          {impact.stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-4xl font-bold text-primary-500 sm:text-5xl">
                {value}
              </p>
              <p className="mt-2 text-lg font-medium text-primary-800">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
