import Image from "next/image";
import { teamMembers, partners, ethicsValues, stats } from "@/data/mockData";
import { CheckIcon, UsersIcon, StarIcon, BuildingIcon } from "@/components/Icons";

export const metadata = {
  title: "About Us | Princeton Consultants",
  description:
    "Learn about Princeton Consultants — our story, leadership team, partners, and values.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&h=800&fit=crop"
            alt="Office"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/70" />
        </div>
        <div className="relative container-max px-4 sm:px-6 lg:px-8">
          <span className="text-teal font-semibold text-sm uppercase tracking-wider">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            Our Story &{" "}
            <span className="bg-gradient-to-r from-teal-light to-primary-light bg-clip-text text-transparent">
              Mission
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            For over four decades, we&apos;ve helped organizations transform
            complex challenges into competitive advantages through the power of
            analytics and optimization.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section id="story" className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Our Heritage
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-6">
                Founded on a Vision of{" "}
                <span className="gradient-text">Better Decisions</span>
              </h2>
              <p className="text-navy-light leading-relaxed mb-4">
                Princeton Consultants was founded in 1981 with a singular
                mission: to help organizations make better decisions through
                rigorous analytical methods. What began as a small team of
                operations researchers has grown into a full-service consulting
                firm serving Fortune 500 companies across industries.
              </p>
              <p className="text-navy-light leading-relaxed mb-4">
                Our roots in mathematical optimization give us a unique
                perspective. While others rely on intuition and experience alone,
                we combine deep business understanding with quantitative rigor
                to deliver solutions that are provably optimal.
              </p>
              <p className="text-navy-light leading-relaxed mb-8">
                Today, we continue to push the boundaries of what&apos;s possible
                with analytics and AI, helping our clients navigate an
                increasingly complex business landscape.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-4">
                    <div className="text-2xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-sm text-navy-light">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop"
                  alt="Team meeting"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="leadership" className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
              Meet Our{" "}
              <span className="gradient-text">Team</span>
            </h2>
            <p className="text-navy-light leading-relaxed">
              Our leadership team brings together decades of experience across
              consulting, technology, and analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-navy">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-navy-light text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Partnerships
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
              Strategic{" "}
              <span className="gradient-text">Partners</span>
            </h2>
            <p className="text-navy-light leading-relaxed">
              We partner with leading technology companies to deliver
              best-in-class solutions for our clients.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="bg-gray-50 rounded-xl p-8 text-center border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {partner.name.charAt(0)}
                </div>
                <h3 className="font-semibold text-navy mb-1">
                  {partner.name}
                </h3>
                <p className="text-sm text-navy-light">{partner.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code of Ethics */}
      <section id="ethics" className="section-padding bg-navy text-white">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-teal font-semibold text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
              Code of Ethics
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Our values guide every decision we make and every interaction we
              have with clients, partners, and each other.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ethicsValues.map((value) => (
              <div
                key={value.title}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-teal/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-teal flex items-center justify-center mb-5">
                  <CheckIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
