import Image from "next/image";
import Link from "next/link";
import {
  services,
  stats,
  testimonials,
  clients as clientsData,
} from "@/data/mockData";
import {
  OptimizationIcon,
  AnalyticsIcon,
  StrategyIcon,
  SoftwareIcon,
  AIIcon,
  ChangeIcon,
  ArrowRightIcon,
  QuoteIcon,
  StarIcon,
} from "@/components/Icons";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  optimization: OptimizationIcon,
  analytics: AnalyticsIcon,
  strategy: StrategyIcon,
  software: SoftwareIcon,
  ai: AIIcon,
  change: ChangeIcon,
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop"
            alt="Modern office"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/50" />
        </div>

        <div className="relative container-max section-padding">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
              Over 40 Years of Excellence
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Smarter Decisions
              <br />
              Through{" "}
              <span className="bg-gradient-to-r from-teal-light to-primary-light bg-clip-text text-transparent">
                Analytics & Optimization
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-xl">
              We help the world&apos;s leading organizations unlock value through
              mathematical optimization, advanced analytics, and strategic
              technology consulting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-gradient text-center">
                Start a Conversation
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
              <Link href="/methodology" className="btn-outline !border-white/30 !text-white hover:!bg-white/10 text-center">
                Our Methodology
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-navy-light font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 section-padding">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
              Our{" "}
              <span className="gradient-text">Core Services</span>
            </h2>
            <p className="text-navy-light leading-relaxed">
              We bring together deep technical expertise and business acumen to
              deliver solutions that drive measurable impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <div
                  key={service.title}
                  className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    {Icon && <Icon className="w-7 h-7" />}
                  </div>
                  <h3 className="text-xl font-semibold text-navy mb-3">
                    {service.title}
                  </h3>
                  <p className="text-navy-light text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop"
                  alt="Team collaboration"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-primary text-white rounded-2xl p-6 shadow-xl hidden md:block">
                <div className="text-3xl font-bold">40+</div>
                <div className="text-sm opacity-90">Years of Impact</div>
              </div>
            </div>

            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-6">
                A Legacy of{" "}
                <span className="gradient-text">Innovation</span>
              </h2>
              <p className="text-navy-light leading-relaxed mb-6">
                Since 1981, Princeton Consultants has been at the forefront of
                management consulting and technology. We combine rigorous
                analytical methods with practical business insight to help
                organizations optimize their most critical operations.
              </p>
              <p className="text-navy-light leading-relaxed mb-8">
                Our team of mathematicians, data scientists, and engineers works
                alongside business leaders to solve complex problems that others
                consider unsolvable. From logistics optimization to AI-powered
                decision systems, we deliver results that matter.
              </p>
              <Link href="/about" className="btn-gradient">
                Learn More About Us
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Preview */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Our Clients
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
              Trusted by{" "}
              <span className="gradient-text">Industry Leaders</span>
            </h2>
            <p className="text-navy-light leading-relaxed">
              We partner with organizations across industries to deliver
              transformative results.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {clientsData.slice(0, 8).map((client) => (
              <div
                key={client.name}
                className="bg-white rounded-xl p-6 flex flex-col items-center text-center border border-gray-100 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg mb-4">
                  {client.logo}
                </div>
                <h3 className="font-semibold text-navy text-sm mb-1">
                  {client.name}
                </h3>
                <p className="text-xs text-navy-light">{client.industry}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/clients" className="btn-outline">
              View All Clients
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-navy text-white">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-teal font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
              >
                <QuoteIcon className="w-10 h-10 text-primary/50 mb-4" />
                <p className="text-gray-300 leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="w-4 h-4 text-teal" />
                  ))}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm text-gray-400">
                    {testimonial.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="bg-gradient-primary rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Optimize Your Business?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                Let&apos;s discuss how our expertise in analytics and optimization
                can help you achieve your strategic goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white text-primary font-semibold hover:bg-gray-50 transition-colors shadow-lg"
                >
                  Get in Touch
                  <ArrowRightIcon className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
                >
                  Join Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
