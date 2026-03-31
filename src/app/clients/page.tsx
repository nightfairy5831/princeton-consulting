import { clients } from "@/data/mockData";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import Image from "next/image";

export const metadata = {
  title: "Clients | Princeton Consultants",
  description:
    "Explore our client portfolio and the transformative results we deliver across industries.",
};

export default function ClientsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=800&fit=crop"
            alt="Business collaboration"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/70" />
        </div>
        <div className="relative container-max px-4 sm:px-6 lg:px-8">
          <span className="text-teal font-semibold text-sm uppercase tracking-wider">
            Our Clients
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            Partnerships That{" "}
            <span className="bg-gradient-to-r from-teal-light to-primary-light bg-clip-text text-transparent">
              Deliver Results
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            We work with organizations across industries, from Fortune 500
            enterprises to innovative growth companies, delivering measurable
            impact.
          </p>
        </div>
      </section>

      {/* Client Grid */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {clients.map((client) => (
              <div
                key={client.name}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20 group"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center text-white font-bold text-xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {client.logo}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-navy">
                        {client.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-medium mb-3">
                      {client.industry}
                    </span>
                    <p className="text-navy-light text-sm leading-relaxed">
                      {client.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gray-50">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            Want to Be Our Next{" "}
            <span className="gradient-text">Success Story</span>?
          </h2>
          <p className="text-navy-light text-lg mb-8 max-w-xl mx-auto">
            Let&apos;s explore how our optimization and analytics expertise can
            transform your operations.
          </p>
          <Link href="/contact" className="btn-gradient">
            Start a Conversation
            <ArrowRightIcon className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
