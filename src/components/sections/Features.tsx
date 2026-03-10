import { SectionLabel } from "@/components/ui";
import { textConfig } from "@/locals";
import { FeatureIcon } from "./icons/FeatureIcon";

const { features } = textConfig.landing;

export function Features() {
  return (
    <section
      className="bg-white py-16 sm:py-24"
      id="products"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel label={features.sectionLabel} className="mb-4" />
        <h2
          id="features-heading"
          className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl"
        >
          {features.heading}
        </h2>
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
          {features.items.map(({ title, description, icon }) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                <FeatureIcon type={icon} className="h-6 w-6" />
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
