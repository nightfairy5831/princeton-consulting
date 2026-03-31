import Image from "next/image";
import { offices } from "@/data/mockData";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/Icons";

export const metadata = {
  title: "Offices | Princeton Consultants",
  description:
    "Visit our offices in Princeton, New York, and Washington D.C.",
};

export default function OfficesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=800&fit=crop"
            alt="Office building"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/70" />
        </div>
        <div className="relative container-max px-4 sm:px-6 lg:px-8">
          <span className="text-teal font-semibold text-sm uppercase tracking-wider">
            Our Locations
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            Our{" "}
            <span className="bg-gradient-to-r from-teal-light to-primary-light bg-clip-text text-transparent">
              Offices
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Strategically located across the East Coast to serve our clients
            wherever they are.
          </p>
        </div>
      </section>

      {/* Offices Grid */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {offices.map((office) => (
              <div
                key={office.city}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={office.image}
                    alt={`${office.city} office`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {office.isHQ && (
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-primary text-white text-xs font-semibold">
                        Headquarters
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-navy mb-1">
                    {office.city}
                  </h3>
                  <p className="text-primary font-medium text-sm mb-6">
                    {office.state}
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPinIcon className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                      <div>
                        <p className="text-navy-light text-sm">
                          {office.address}
                        </p>
                        <p className="text-navy-light text-sm">
                          {office.city}, {office.state} {office.zip}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <PhoneIcon className="w-5 h-5 text-teal shrink-0" />
                      <a
                        href={`tel:${office.phone}`}
                        className="text-navy-light hover:text-primary transition-colors text-sm"
                      >
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <MailIcon className="w-5 h-5 text-teal shrink-0" />
                      <a
                        href={`mailto:${office.email}`}
                        className="text-navy-light hover:text-primary transition-colors text-sm"
                      >
                        {office.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="section-padding bg-gray-50">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold text-navy mb-4">
            Serving Clients{" "}
            <span className="gradient-text">Nationwide</span>
          </h2>
          <p className="text-navy-light mb-8 max-w-xl mx-auto">
            While our offices are on the East Coast, we work with clients across
            the United States and internationally.
          </p>
          <div className="bg-white rounded-2xl p-12 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {offices.map((office) => (
                <div key={office.city} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                    {office.city.charAt(0)}
                  </div>
                  <p className="font-semibold text-navy text-sm">
                    {office.city}
                  </p>
                  <p className="text-xs text-navy-light">{office.state}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
