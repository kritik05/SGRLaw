import { Link } from "wouter";
import { PageLayout } from "@/components/layout/PageLayout";
import { ArrowRight, Briefcase, Scale, ShieldCheck, ChevronRight } from "lucide-react";
import { useNews } from "@/hooks/use-news";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: newsItems, isLoading } = useNews();

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
  {/* The Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
    style={{ backgroundImage: 'url("/hero-banner.png")' }}
  />
  
  {/* Single Balanced Overlay: Darker at bottom for text, lighter at top for the image */}
  <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/70" />
  
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight animate-slide-up-delayed drop-shadow-xl">
      Justice Built On <br />
      <span className="gold-gradient-text">Unwavering Integrity</span>
    </h1>
    <p className="text-lg md:text-xl text-white mb-10 max-w-2xl mx-auto animate-slide-up-delayed-2 font-light">
      Led by Advocate Praveen Kumar Aggarwal. 30 years of courtroom mastery. Over 10,000 cases fought with absolute dedication.
    </p>
  </div>
</section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border">
            {[
              { label: "Years of Experience", value: "30+", icon: Briefcase },
              { label: "Successful Cases", value: "10,000+", icon: Scale },
              { label: "Client Commitment", value: "100%", icon: ShieldCheck },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center p-8 text-center group">
                <div className="h-16 w-16 bg-secondary rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-500">
                  <stat.icon className="h-8 w-8 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-serif text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                <p className="text-muted-foreground uppercase tracking-widest text-sm font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas Highlight */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="gold-divider mb-6"></div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-4">Areas of Practice</h2>
              <p className="text-muted-foreground max-w-xl">
                Providing comprehensive legal solutions across a diverse range of legal domains. Expertise that translates into results.
              </p>
            </div>
            <Link 
              href="/practice-areas" 
              className="inline-flex items-center gap-2 font-semibold text-primary hover:text-accent transition-colors border-b-2 border-transparent hover:border-accent pb-1"
            >
              View All Areas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Commercial Litigation", desc: "Expertise in complex business disputes, contract breaches, and corporate defense." },
              { title: "Matrimonial Law", desc: "Compassionate yet robust representation in divorce, custody, and family disputes." },
              { title: "Property Disputes", desc: "Resolving intricate real estate, land acquisition, and tenancy conflicts efficiently." },
            ].map((area, i) => (
              <div key={i} className="bg-white p-10 rounded-sm shadow-lg shadow-primary/5 border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border-t-4 border-t-transparent hover:border-t-accent">
                <h3 className="font-serif text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{area.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">{area.desc}</p>
                <div className="w-10 h-[1px] bg-primary/20 group-hover:bg-accent group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="gold-divider mx-auto mb-6"></div>
            <h2 className="font-serif text-4xl font-bold text-primary mb-4">Latest Legal Insights</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay informed with real-time updates from the legal world.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="w-full h-48 rounded-sm" />
                  <Skeleton className="w-3/4 h-6 rounded" />
                  <Skeleton className="w-full h-4 rounded" />
                  <Skeleton className="w-full h-4 rounded" />
                </div>
              ))}
            </div>
          ) : newsItems && newsItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {newsItems.slice(0, 3).map((item, i) => {
                const articleUrl = /^https?:\/\//i.test(item.url) ? item.url : "";
                return (
                <a 
                  key={i} 
                  href={articleUrl || "#"} 
                  target={articleUrl ? "_blank" : undefined} 
                  rel={articleUrl ? "noopener noreferrer" : undefined}
                  onClick={(event) => {
                    if (!articleUrl) event.preventDefault();
                  }}
                  className="group flex flex-col bg-secondary rounded-sm overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  {item.imageUrl ? (
                    <div className="h-48 overflow-hidden relative">
                      <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                      <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-primary/5 flex items-center justify-center">
                      <Scale className="h-12 w-12 text-primary/20" />
                    </div>
                  )}
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center gap-2 text-xs font-semibold text-accent mb-3 uppercase tracking-wider">
                      <span>{item.source}</span>
                      <span>•</span>
                      <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-primary mb-3 leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
                      {item.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-accent transition-colors mt-auto">
                      Read Full Article <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No recent news available at the moment.
            </div>
          )}

          <div className="mt-16 text-center">
            <Link 
              href="/news"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300 rounded-sm"
            >
              View All Legal News
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
