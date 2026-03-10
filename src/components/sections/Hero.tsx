"use client";

import { useState } from "react";
import Link from "next/link";
import { Input, Button } from "@/components/ui";
import { textConfig } from "@/locals";

const { site, hero, paymentCard } = textConfig.landing;

export function Hero() {
  const [email, setEmail] = useState("");

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-secondary-50 via-white to-primary-50/30"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-primary-900 sm:text-5xl lg:text-6xl"
            >
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-600">
              {site.description}
            </p>
            <form
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                placeholder={hero.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 flex-1"
                aria-label="Business email"
              />
              <Button type="submit" variant="primary" className="shrink-0">
                {hero.getStarted}
              </Button>
            </form>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <HeroCards />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroCards() {
  return (
    <div className="relative h-[320px] w-full max-w-md sm:h-[380px]">
      {/* Decorative back card */}
      <div
        className="absolute bottom-4 left-4 right-4 top-4 rounded-2xl bg-primary-600 shadow-xl"
        aria-hidden
      />
      {/* Middle card */}
      <div
        className="absolute bottom-8 left-8 right-8 top-8 rounded-2xl bg-primary-500/90 shadow-lg"
        aria-hidden
      />
      {/* Front payment card */}
      <div className="absolute bottom-12 left-12 right-12 top-12 rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-primary-500">{paymentCard.creditCard}</p>
            <p className="font-mono text-sm text-primary-800">*** 2345</p>
          </div>
          <span className="rounded bg-secondary-500 px-2 py-0.5 text-xs font-bold text-primary-900">
            {paymentCard.visa}
          </span>
        </div>
        <div className="mt-6 space-y-1 border-b border-primary-100 pb-4">
          <p className="text-xs text-primary-500">Nukta Solutions</p>
          <p className="text-2xl font-bold text-primary-900">$1,687,580</p>
          <p className="text-xs text-primary-500">Invoice · Mar 21 2026</p>
        </div>
        <div className="mt-4 flex gap-4">
          <label className="flex cursor-pointer items-center gap-2">
            <input type="radio" name="method" defaultChecked className="h-4 w-4" />
            <span className="text-sm font-medium text-primary-800">
              {paymentCard.creditCard}
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input type="radio" name="method" className="h-4 w-4" />
            <span className="text-sm text-primary-600">{paymentCard.bankAccount}</span>
          </label>
        </div>
        <Link
          href="#signup"
          className="mt-6 block w-full rounded-lg bg-primary-500 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-600"
        >
          {paymentCard.payNow}
        </Link>
      </div>
    </div>
  );
}
