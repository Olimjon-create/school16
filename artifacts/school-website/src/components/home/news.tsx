import { motion } from "framer-motion";
import { useListNews } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function News() {
  const { data: news, isLoading, error } = useListNews();

  const recentNews = news?.slice(0, 3) || [];

  return (
    <section id="news" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 text-sm">Stay Updated</h2>
            <h3 className="text-4xl font-serif font-bold text-gray-900 mb-4">News & Announcements</h3>
            <p className="text-gray-600 text-lg">
              The latest happenings, events, and achievements from our school community.
            </p>
          </div>
          <button className="text-primary font-medium hover:text-primary/80 transition-colors whitespace-nowrap hidden md:block">
            View All News →
          </button>
        </div>

        {error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 text-center">
            Failed to load news. Please try again later.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden border-0 shadow-sm">
                    <Skeleton className="h-48 w-full" />
                    <CardHeader>
                      <Skeleton className="h-4 w-20 mb-2" />
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-6 w-2/3" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-4/5" />
                    </CardContent>
                    <CardFooter>
                      <Skeleton className="h-4 w-24" />
                    </CardFooter>
                  </Card>
                ))
              : recentNews.map((article, i) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Card className="h-full flex flex-col overflow-hidden border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                      {article.imageUrl && (
                        <div className="h-48 overflow-hidden">
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <CardHeader className="pb-3 pt-6">
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/10">
                            {article.category}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                          {article.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow text-gray-600 text-sm leading-relaxed">
                        <p>{article.excerpt}</p>
                      </CardContent>
                      <CardFooter className="pt-4 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <span>📅</span>
                          {format(new Date(article.publishedAt), "MMM d, yyyy")}
                        </span>
                        <span className="truncate max-w-[120px]">{article.authorName}</span>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
          </div>
        )}
        
        <div className="mt-10 text-center md:hidden">
          <button className="text-primary font-medium hover:text-primary/80 transition-colors">
            View All News →
          </button>
        </div>
      </div>
    </section>
  );
}