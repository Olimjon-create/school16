import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}hero-bg.png`} 
          alt="School No. 16 Campus" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium tracking-wider mb-6 backdrop-blur-sm">
            NAVOI KOLKHOZ, JIZZAKH
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
            School No. 16
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            A tradition of excellence, a community of care. Preparing the next generation of leaders for Uzbekistan and beyond.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={scrollToAbout} className="w-full sm:w-auto text-lg h-14 px-8 bg-white text-primary hover:bg-gray-100 hover:text-primary">
              Learn More
            </Button>
            <Link href="/sign-up">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 text-white border-white/30 hover:bg-white/10 hover:text-white backdrop-blur-sm">
                Parent Registration
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-white/70 text-sm mb-2 font-medium tracking-widest uppercase">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/70 to-transparent" />
      </div>
    </section>
  );
}