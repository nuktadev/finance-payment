import {
  Header,
  Footer,
  Hero,
  Partners,
  Features,
  WhyTrust,
  HowItWorks,
  Impact,
  Pricing,
  CtaBanner,
} from "@/components";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Partners />
        <Features />
        <WhyTrust />
        <HowItWorks />
        <Impact />
        <Pricing />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
