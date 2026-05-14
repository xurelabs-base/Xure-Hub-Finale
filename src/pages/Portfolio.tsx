import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: "Project Agri-Scale",
    category: "Economic Empowerment",
    image: "https://images.unsplash.com/photo-1595804561819-21cf40b7fd1a?w=800&q=80&auto=format&fit=crop",
    impact: "Increased crop margins by 40% for 200+ farmers in the Mt. Elgon region through cooperative structuring and direct-market access.",
    date: "2024 - Present"
  },
  {
    id: 2,
    title: "Mbale Tech Fellowship",
    category: "Innovation",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80&auto=format&fit=crop",
    impact: "Graduated an inaugural cohort of 50 local developers, with 80% securing remote contracts or local employment within 6 months.",
    date: "2023"
  },
  {
    id: 3,
    title: "Women in Trade Study",
    category: "Research",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&auto=format&fit=crop",
    impact: "Published comprehensive research on cross-border trade barriers affecting women, recognized by regional policymakers.",
    date: "2023 - 2024"
  },
  {
    id: 4,
    title: "Solar Kiosk Initiative",
    category: "Economic Empowerment",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80&auto=format&fit=crop",
    impact: "Deployed 20 solar-powered charging and retail kiosks, creating robust income streams for marginalized youth.",
    date: "2022"
  }
];

export default function Portfolio() {
  return (
    <div className="flex flex-col w-full bg-white">
      <section className="bg-brand-blue py-20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Impact</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Data-backed stories of resilience, scale, and community transformation.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid md:grid-cols-2 gap-12">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-6">
                  <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4 z-20 bg-sunset-yellow text-brand-blue text-xs font-bold px-3 py-1.5 rounded uppercase tracking-wide">
                    {project.category}
                  </div>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500 mb-2 font-medium">{project.date}</p>
                    <h3 className="text-2xl font-bold text-brand-blue mb-3 group-hover:text-sunset-yellow transition-colors">{project.title}</h3>
                    <p className="text-gray-600 leading-relaxed max-w-lg">
                      {project.impact}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-all flex-shrink-0">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      
      {/* Numbers Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-brand-blue mb-12">By The Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                 { num: "500+", text: "Jobs Created" },
                 { num: "$2M+", text: "Capital Deployed" },
                 { num: "12", text: "Districts Reached" },
                 { num: "45", text: "Active Partners" }
               ].map((stat, i) => (
                 <div key={i} className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                   <div className="text-4xl font-extrabold text-sunset-yellow mb-2">{stat.num}</div>
                   <div className="text-gray-600 font-medium">{stat.text}</div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
