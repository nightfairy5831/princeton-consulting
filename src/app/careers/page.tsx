import Image from "next/image";
import Link from "next/link";
import { careers } from "@/data/mockData";
import {
  MapPinIcon,
  BriefcaseIcon,
  BuildingIcon,
  CheckIcon,
  ArrowRightIcon,
} from "@/components/Icons";

export const metadata = {
  title: "Careers | Princeton Consultants",
  description:
    "Join our team of world-class consultants, engineers, and analysts. Explore open positions at Princeton Consultants.",
};

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=800&fit=crop"
            alt="Team working together"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/70" />
        </div>
        <div className="relative container-max px-4 sm:px-6 lg:px-8">
          <span className="text-teal font-semibold text-sm uppercase tracking-wider">
            Join Our Team
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            Build Your{" "}
            <span className="bg-gradient-to-r from-teal-light to-primary-light bg-clip-text text-transparent">
              Career
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Join a team of talented professionals solving the world&apos;s most
            complex business challenges through analytics, optimization, and
            technology.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Why Princeton Consultants
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
              Why You&apos;ll Love{" "}
              <span className="gradient-text">Working Here</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Impactful Work",
                desc: "Work on projects that move the needle for Fortune 500 companies. Your models and solutions directly influence multi-million dollar decisions.",
              },
              {
                title: "Growth & Learning",
                desc: "Continuous learning is in our DNA. Access conferences, certifications, mentorship programs, and work alongside industry experts.",
              },
              {
                title: "Work-Life Balance",
                desc: "Flexible work arrangements, competitive benefits, generous PTO, and a culture that values your well-being as much as your output.",
              },
            ].map((perk) => (
              <div
                key={perk.title}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
              >
                <h3 className="text-xl font-semibold text-navy mb-3">
                  {perk.title}
                </h3>
                <p className="text-navy-light text-sm leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Open Positions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
              Current{" "}
              <span className="gradient-text">Opportunities</span>
            </h2>
            <p className="text-navy-light">
              Explore our open roles and find where you can make an impact.
            </p>
          </div>

          <div className="space-y-6">
            {careers.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h3 className="text-xl font-semibold text-navy">
                        {job.title}
                      </h3>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                        {job.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4">
                      <span className="flex items-center gap-1.5 text-sm text-navy-light">
                        <BuildingIcon className="w-4 h-4 text-teal" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-navy-light">
                        <MapPinIcon className="w-4 h-4 text-teal" />
                        {job.location}
                      </span>
                    </div>

                    <p className="text-navy-light text-sm leading-relaxed mb-4">
                      {job.description}
                    </p>

                    <div className="space-y-2">
                      {job.requirements.map((req) => (
                        <div key={req} className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                          <span className="text-sm text-navy-light">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <button className="btn-gradient !px-6 text-sm whitespace-nowrap">
                      Apply Now
                      <ArrowRightIcon className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold text-navy mb-4">
            Don&apos;t See the Right Role?
          </h2>
          <p className="text-navy-light mb-8 max-w-xl mx-auto">
            We&apos;re always looking for exceptional talent. Send us your resume
            and we&apos;ll keep you in mind for future opportunities.
          </p>
          <Link href="/contact" className="btn-gradient">
            Get in Touch
            <ArrowRightIcon className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
