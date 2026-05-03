import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 text-sm">Our History & Mission</h2>
            <h3 className="text-4xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Rooted in the community, focused on the future.
            </h3>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Founded to serve the families of Navoi Kolkhoz, Maktab №16 has stood as a pillar of educational excellence in the Jizzakh Region for generations. We believe that a school is more than just a building—it is the heart of a community.
              </p>
              <p>
                Our mission is to provide quality education for all students, nurturing not only their academic potential but also their character. We strive to create an environment where every child feels valued, challenged, and supported.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="text-2xl font-bold text-gray-900 mb-1">Excellence</h4>
                <p className="text-sm text-gray-500">In academics and personal growth</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <h4 className="text-2xl font-bold text-gray-900 mb-1">Integrity</h4>
                <p className="text-sm text-gray-500">Building character and honesty</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden relative z-10">
              {/* Replace with a real photo of the school if available, using the hero image for now */}
              <img 
                src={`${import.meta.env.BASE_URL}hero-bg.png`} 
                alt="Students at School 16" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-2xl z-0" />
            
            <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-[240px]">
              <div className="text-accent text-4xl font-serif mb-2">"</div>
              <p className="text-sm font-medium text-gray-800 leading-snug">
                Education is the passport to the future, for tomorrow belongs to those who prepare for it today.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}