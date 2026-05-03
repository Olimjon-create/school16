import { motion } from "framer-motion";
import directorPhoto from "@assets/image_1777787898081.png";

export function Administration() {
  return (
    <section id="administration" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-medium tracking-wider uppercase mb-3 text-sm">Leadership</h2>
          <h3 className="text-4xl font-serif font-bold text-gray-900 mb-6">School Administration</h3>
          <p className="text-gray-600 text-lg">
            Guided by experienced educators who are deeply committed to our students' success and the continued growth of our school community.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col md:flex-row"
          >
            <div className="w-full md:w-2/5 aspect-[4/5] md:aspect-auto">
              <img 
                src={directorPhoto} 
                alt="Ergash Karimov, School Director" 
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4 w-fit">
                School Director
              </div>
              <h4 className="text-3xl font-bold text-gray-900 mb-2">Ergash Karimov</h4>
              <p className="text-gray-500 mb-6 italic">Serving Maktab №16 with dedication and vision</p>
              
              <div className="space-y-4 text-gray-600">
                <p>
                  "Our goal at School No. 16 is not simply to impart knowledge, but to inspire a lifelong love of learning. We believe that every child in Navoi Kolkhoz deserves an education that challenges them to reach their full potential."
                </p>
                <p>
                  Under Director Karimov's leadership, the school has focused on modernizing teaching methods while preserving the strong community values that have always defined the institution. 
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">45+</div>
                  <div className="text-sm text-gray-500">Dedicated Teachers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">100%</div>
                  <div className="text-sm text-gray-500">Commitment to Students</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}