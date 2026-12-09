"use client";

import { useState } from "react";

type Plan = {
  name: string;
  description: string;
  price: number | null;
  monthlyPrice: number | null;
  features: string[];
  action: string;
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    description: "For small shops and freelancers getting online.",
    price: 25000,
    monthlyPrice: 2500,
    features: [
      "One-page website",
      "Mobile-friendly design",
      "WhatsApp chat button",
      "1 month of support",
    ],
    action: "Choose Starter",
  },
  {
    name: "Business",
    description: "For growing businesses that sell online.",
    price: 60000,
    monthlyPrice: 6000,
    features: [
      "Up to 8 pages",
      "Edit content yourself (CMS)",
      "M-PESA payments",
      "Basic SEO setup",
      "3 months of support",
    ],
    action: "Choose Business",
    popular: true,
  },
  {
    name: "Custom",
    description: "For web apps, systems and integrations.",
    price: null,
    monthlyPrice: null,
    features: [
      "Web or mobile app",
      "Integrations (M-PESA, ERP, APIs)",
      "Dedicated project lead",
      "Ongoing support plans",
    ],
    action: "Book a call",
  },
];

function formatPrice(price: number) {
  return `KES ${price.toLocaleString("en-KE")}`;
}

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"one-off" | "monthly">(
    "one-off",
  );

  return (
    <section id="pricing" className="bg-[#f4edff] px-5 py-16 md:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-[740px] text-center">
          <p className="text-[12px] font-bold tracking-[0.12em] text-[#5e17eb] md:text-[13px]">
            PRICING
          </p>
          <h2 className="mt-3 text-[26px] leading-[1.15] font-extrabold tracking-[-0.035em] text-[#1d0b45] md:text-[40px]">
            Simple pricing for every stage
          </h2>
          <p className="mx-auto mt-4 max-w-[660px] text-[15px] leading-6 text-[#5b5475] md:text-[17px] md:leading-7">
            Pick a package that fits your business today. You can always grow
            into the next one.
          </p>

          <div
            className="mx-auto mt-7 inline-flex rounded-full border border-[#e7e3f0] bg-white p-1"
            role="group"
            aria-label="Choose pricing period"
          >
            <button
              type="button"
              aria-pressed={billingPeriod === "one-off"}
              onClick={() => setBillingPeriod("one-off")}
              className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e17eb] ${
                billingPeriod === "one-off"
                  ? "bg-[#1d0b45] text-white"
                  : "text-[#5b5475] hover:bg-[#f4edff]"
              }`}
            >
              One-off
            </button>
            <button
              type="button"
              aria-pressed={billingPeriod === "monthly"}
              onClick={() => setBillingPeriod("monthly")}
              className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e17eb] ${
                billingPeriod === "monthly"
                  ? "bg-[#1d0b45] text-white"
                  : "text-[#5b5475] hover:bg-[#f4edff]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-5 md:mt-8 md:grid-cols-2 md:gap-5 lg:mt-6 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan) => {
            const isCustom = plan.price === null || plan.monthlyPrice === null;
            const currentPrice =
              billingPeriod === "monthly" ? plan.monthlyPrice : plan.price;

            return (
              <article
                key={plan.name}
                className={`relative flex min-h-[435px] flex-col rounded-[18px] border bg-white p-5 md:min-h-[450px] md:p-6 ${
                  plan.popular
                    ? "border-2 border-[#5e17eb] shadow-[0_16px_34px_rgba(94,23,235,0.12)]"
                    : "border-[#e7e3f0]"
                } ${isCustom ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-6 rounded-full bg-[#ff7a1f] px-4 py-2 text-[12px] leading-none font-semibold text-white">
                    Most popular
                  </span>
                )}

                <h3 className="text-[18px] font-bold text-[#1d0b45] md:text-[20px]">
                  {plan.name}
                </h3>
                <p className="mt-1 text-[14px] leading-6 text-[#5b5475]">
                  {plan.description}
                </p>

                <div className="mt-6">
                  {isCustom ? (
                    <>
                      <p className="text-[32px] leading-tight font-extrabold tracking-[-0.035em] text-[#1d0b45] md:text-[34px] lg:text-[38px]">
                        Let&apos;s talk
                      </p>
                      <p className="mt-1 text-[13px] text-[#5b5475]">
                        Quoted after a free consultation
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-[30px] leading-tight font-extrabold tracking-[-0.04em] text-[#1d0b45] md:text-[34px] lg:text-[38px]">
                          {formatPrice(currentPrice ?? 0)}
                        </span>
                        <span className="text-[14px] font-semibold text-[#5b5475]">
                          {billingPeriod === "monthly" ? "/month" : "one-off"}
                        </span>
                      </p>
                      <p className="mt-1 text-[13px] text-[#5b5475]">
                        {billingPeriod === "monthly"
                          ? "Billed monthly"
                          : `or ${formatPrice(plan.monthlyPrice ?? 0)}/month`}
                      </p>
                    </>
                  )}
                </div>

                <ul className="mt-6 flex flex-col gap-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[13px] leading-5 text-[#1d0b45] md:text-[15px] md:leading-6"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f4edff] text-[12px] font-bold text-[#5e17eb]"
                      >
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <a
                    href="/quote"
                    className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] border px-4 text-[14px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e17eb] ${
                      plan.popular
                        ? "border-[#5e17eb] bg-[#5e17eb] text-white hover:bg-[#4d10c9]"
                        : "border-[#1d0b45] text-[#1d0b45] hover:bg-[#f4edff]"
                    }`}
                  >
                    {plan.action}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-7 text-center text-[13px] text-[#5b5475]">
          Prices shown are sample data for this task only.
        </p>
      </div>
    </section>
  );
}
