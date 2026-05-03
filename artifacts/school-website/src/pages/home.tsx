import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Administration } from "@/components/home/administration";
import { News } from "@/components/home/news";
import { Gallery } from "@/components/home/gallery";
import { Contact } from "@/components/home/contact";

export function HomePage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Administration />
        <News />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}