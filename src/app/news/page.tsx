import Image from "next/image";
import Link from "next/link";
import { newsArticles } from "@/data/mockData";
import { ArrowRightIcon, ClockIcon } from "@/components/Icons";

export const metadata = {
  title: "News & Insights | Princeton Consultants",
  description:
    "Stay up to date with the latest insights, case studies, and events from Princeton Consultants.",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsPage() {
  const featured = newsArticles[0];
  const rest = newsArticles.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&h=800&fit=crop"
            alt="News and insights"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/70" />
        </div>
        <div className="relative container-max px-4 sm:px-6 lg:px-8">
          <span className="text-teal font-semibold text-sm uppercase tracking-wider">
            News & Insights
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            Latest{" "}
            <span className="bg-gradient-to-r from-teal-light to-primary-light bg-clip-text text-transparent">
              Updates
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Insights, case studies, events, and announcements from our team.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={featured.image}
                alt={featured.title}
                width={800}
                height={500}
                className="w-full h-80 object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {featured.category}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-navy-light">
                  <ClockIcon className="w-4 h-4" />
                  {formatDate(featured.date)}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
                {featured.title}
              </h2>
              <p className="text-navy-light leading-relaxed mb-6">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-navy-light">
                  By {featured.author}
                </span>
                <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
                  Read More <ArrowRightIcon className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-navy-light mb-3">
                    <ClockIcon className="w-4 h-4" />
                    {formatDate(article.date)}
                  </div>
                  <h3 className="text-lg font-semibold text-navy mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-navy-light text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-navy-light">
                      By {article.author}
                    </span>
                    <span className="inline-flex items-center gap-1 text-primary font-medium text-sm">
                      Read <ArrowRightIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
