import Image from "next/image";
import Link from "next/link";
import { methodologySteps } from "@/data/mockData";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";

export const metadata = {
  title: "Methodology | Princeton Consultants",
  description:
    "Our proven five-step methodology ensures we deliver measurable results on every engagement.",
};

export default function MethodologyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=800&fit=crop"
            alt="Strategy planning"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/70" />
        </div>
        <div className="relative container-max px-4 sm:px-6 lg:px-8">
          <span className="text-teal font-semibold text-sm uppercase tracking-wider">
            Our Approach
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            A Proven{" "}
            <span className="bg-gradient-to-r from-teal-light to-primary-light bg-clip-text text-transparent">
              Methodology
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Our five-step methodology combines analytical rigor with agile
            delivery to ensure every engagement produces measurable, sustainable
            results.
          </p>
        </div>
      </section>

      {/* Methodology Steps */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="space-y-16">
            {methodologySteps.map((step, index) => (
              <div
                key={step.step}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center text-white font-bold text-xl shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <span className="text-primary text-sm font-medium">
                        Step {step.step} of 5
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold text-navy">
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-navy-light leading-relaxed mb-6">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckIcon className="w-3.5 h-3.5 text-teal" />
                        </div>
                        <span className="text-navy-light text-sm">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div className="bg-gradient-to-br from-primary/5 to-teal/5 rounded-2xl p-8 md:p-12 border border-gray-100">
                    <div className="text-8xl font-bold gradient-text opacity-20 mb-4">
                      0{step.step}
                    </div>
                    <h3 className="text-xl font-semibold text-navy mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-navy-light">
                      {step.description.split(".")[0]}.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Methodology */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Why It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
              Built for{" "}
              <span className="gradient-text">Real Results</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Data-Driven",
                desc: "Every recommendation is backed by rigorous analysis and mathematical proof, not just intuition.",
              },
              {
                title: "Agile Delivery",
                desc: "We deliver working solutions every two weeks, ensuring continuous feedback and rapid value realization.",
              },
              {
                title: "Sustainable Impact",
                desc: "We don't just build solutions — we transfer knowledge and establish governance for long-term success.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <h3 className="text-xl font-semibold text-navy mb-3">
                  {item.title}
                </h3>
                <p className="text-navy-light text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-max text-center">
          <div className="bg-gradient-primary rounded-3xl p-10 md:p-16 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                Let us show you how our methodology can deliver transformative
                results for your organization.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white text-primary font-semibold hover:bg-gray-50 transition-colors shadow-lg"
              >
                Schedule a Discovery Call
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
