import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useListGallery, useGetGalleryCategories } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const { data: categories = [], isLoading: loadingCategories } = useGetGalleryCategories();
  const { data: photos, isLoading: loadingPhotos } = useListGallery(
    selectedCategory ? { category: selectedCategory } : undefined
  );

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-primary font-medium tracking-wider uppercase mb-3 text-sm">Our Community</h2>
          <h3 className="text-4xl font-serif font-bold text-gray-900 mb-6">Photo Gallery</h3>
          <p className="text-gray-600 text-lg mb-8">
            Glimpses of daily life, special events, and student achievements at Maktab №16.
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            <Badge 
              variant={selectedCategory === null ? "default" : "outline"}
              className="cursor-pointer text-sm py-1.5 px-4"
              onClick={() => setSelectedCategory(null)}
            >
              All Photos
            </Badge>
            {loadingCategories ? (
              <>
                <Skeleton className="h-8 w-20 rounded-full" />
                <Skeleton className="h-8 w-24 rounded-full" />
                <Skeleton className="h-8 w-16 rounded-full" />
              </>
            ) : (
              categories.map(category => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer text-sm py-1.5 px-4"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {loadingPhotos ? (
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={`rounded-xl overflow-hidden ${i % 3 === 0 ? 'row-span-2' : ''}`}>
                <Skeleton className="w-full h-full min-h-[250px]" />
              </div>
            ))
          ) : photos && photos.length > 0 ? (
            <AnimatePresence mode="popLayout">
              {photos.map((photo, i) => (
                <motion.div
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`group relative rounded-xl overflow-hidden bg-gray-200 ${
                    i % 5 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                  }`}
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    className="w-full h-full object-cover aspect-square md:aspect-auto min-h-[250px] transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-white/80 text-xs font-medium uppercase tracking-wider mb-1">
                      {photo.category}
                    </span>
                    <p className="text-white font-medium text-lg leading-tight">
                      {photo.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            <div className="col-span-full py-12 text-center text-gray-500">
              No photos found for this category.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}