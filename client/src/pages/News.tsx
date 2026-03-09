import { PageLayout } from "@/components/layout/PageLayout";
import { useNews } from "@/hooks/use-news";
import { ExternalLink, Calendar, Newspaper, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function News() {
  const { data: newsItems, isLoading, isError } = useNews();

  return (
    <PageLayout>
      <section className="bg-primary pt-24 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="gold-divider mb-6"></div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 animate-slide-up">
            Legal <span className="gold-gradient-text">News & Updates</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl animate-slide-up-delayed font-light">
            Stay informed with the latest developments, judgements, and legal updates from across the nation.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background min-h-[500px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="flex flex-col space-y-4">
                  <Skeleton className="h-56 w-full rounded-sm" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </div>
          )}

          {isError && (
            <div className="flex flex-col items-center justify-center text-center p-12 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertCircle className="h-12 w-12 text-destructive mb-4" />
              <h3 className="text-lg font-bold text-destructive mb-2">Unable to load news</h3>
              <p className="text-destructive/80">There was an issue connecting to the news feed. Please try again later.</p>
            </div>
          )}

          {!isLoading && !isError && newsItems && newsItems.length === 0 && (
            <div className="text-center py-20">
              <Newspaper className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-muted-foreground">No news articles found</h3>
            </div>
          )}

          {!isLoading && !isError && newsItems && newsItems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {newsItems.map((item, idx) => {
                const articleUrl = /^https?:\/\//i.test(item.url) ? item.url : "";
                return (
                <a 
                  key={idx}
                  href={articleUrl || "#"}
                  target={articleUrl ? "_blank" : undefined}
                  rel={articleUrl ? "noopener noreferrer" : undefined}
                  onClick={(event) => {
                    if (!articleUrl) event.preventDefault();
                  }}
                  className="group flex flex-col bg-white rounded-sm border border-border shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
                >
                  {item.imageUrl ? (
                    <div className="h-56 overflow-hidden relative">
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10"></div>
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                  ) : (
                    <div className="h-56 bg-secondary flex items-center justify-center">
                      <Newspaper className="h-16 w-16 text-primary/10" />
                    </div>
                  )}
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
                      <span className="text-accent bg-accent/10 px-2 py-1 rounded">{item.source}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(item.publishedAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <h2 className="font-serif text-xl font-bold text-primary mb-3 leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      {item.title}
                    </h2>
                    
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
                      {item.description}
                    </p>
                    
                    <div className="mt-auto flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors pt-4 border-t border-border">
                      Read Full Article <ExternalLink className="ml-2 h-4 w-4" />
                    </div>
                  </div>
                </a>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
