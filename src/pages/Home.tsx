import { motion } from 'motion/react';
import { ArrowRight, Globe, TrendingUp, Lightbulb, Users, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-brand-blue text-white overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sunset-yellow rounded-full blur-[120px] transform translate-x-1/3 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/3"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-32 lg:pt-36 lg:pb-40">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-800/50 border border-blue-700/50 text-sunset-yellow text-sm font-semibold tracking-wide mb-6">
                <MapPinIcon size={16} />
                <span>Impact based in Mbale, Uganda</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
                Catalyzing <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunset-yellow to-yellow-300">Economic</span> Empowerment.
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-lg leading-relaxed">
                Xure Hub is an innovative nexus driving sustainable research and local business transformation across Eastern Africa and beyond.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/services" className="bg-sunset-yellow hover:bg-sunset-light text-brand-blue font-bold px-8 py-4 rounded shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-sunset-yellow focus:ring-offset-2 focus:ring-offset-brand-blue">
                  Explore Our Work <ArrowRight size={20} />
                </Link>
                <Link to="/contact" className="bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 backdrop-blur-sm px-8 py-4 rounded transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-blue">
                  Partner With Us
                </Link>
              </div>
            </motion.div>

            {/* Inspirational Graphic / Stats */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl border-4 border-white/5">
                <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80&auto=format&fit=crop" alt="People collaborating in a vibrant African context" className="object-cover w-full h-full" />
                <div className="absolute inset-0 hero-gradient mix-blend-multiply opacity-60"></div>
                
                {/* Floating stat cards */}
                <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
                   <div className="bg-white/95 backdrop-blur shadow-xl rounded-xl p-4 border border-white/20 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
                     <span className="text-3xl font-black text-brand-blue mb-1">500+</span>
                     <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Entrepreneurs Empowered</span>
                   </div>
                   <div className="bg-white/95 backdrop-blur shadow-xl rounded-xl p-4 border border-white/20 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
                     <span className="text-3xl font-black text-sunset-yellow mb-1">15+</span>
                     <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Research Initiatives</span>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-blue font-bold tracking-wide uppercase text-sm mb-3">Our Core Focus</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Building resilience through holistic intervention</h3>
            <p className="text-lg text-gray-600">We address complex developmental challenges through a multi-faceted approach, emphasizing local ownership and systemic change.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp size={32} className="text-sunset-yellow" />,
                title: "Economic Empowerment",
                desc: "Equipping individuals and communities with the skills, capital, and market networks necessary to build sustainable livelihoods."
              },
              {
                icon: <Lightbulb size={32} className="text-sunset-yellow" />,
                title: "Local Innovation",
                desc: "Fostering grassroots innovation hubs where technology meets indigenous knowledge to solve pressing local challenges."
              },
              {
                icon: <Globe size={32} className="text-sunset-yellow" />,
                title: "Data-Driven Research",
                desc: "Conducting rigorous, contextualised research to inform policy, guide program design, and measure true impact."
              }
            ].map((pillar, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-sunset-yellow/30 hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h4 className="text-xl font-bold text-brand-blue mb-4">{pillar.title}</h4>
                <p className="text-gray-600 leading-relaxed mb-6">{pillar.desc}</p>
                <Link to="/services" className="inline-flex items-center text-brand-blue font-semibold hover:text-sunset-yellow transition-colors">
                  Learn more <ArrowRight size={16} className="ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Story / Pactworld style split section */}
      <section className="bg-gray-50 py-24 overflow-hidden border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-sunset-yellow/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-blue/20 rounded-full blur-2xl"></div>
              
              <img 
                src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&q=80&auto=format&fit=crop" 
                alt="Women working together" 
                className="rounded-2xl shadow-2xl relative z-10 w-full object-cover lg:h-[600px]"
              />
              <div className="absolute -bottom-8 -right-8 bg-brand-blue text-white p-8 rounded-xl shadow-xl z-20 hidden md:block max-w-xs border-r-4 border-sunset-yellow">
                <p className="font-bold text-2xl mb-1">"Xure Hub gave us the framework to scale."</p>
                <p className="text-blue-200 text-sm">- Mbale Artisan Cooperative</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-sunset-yellow font-bold tracking-wide uppercase text-sm mb-3">Our Impact</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-brand-blue mb-6">Transforming lives through measurable results.</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We believe that true development is measurable. Our programmatic approach ensures that every intervention is tailored to local realities and rigorously evaluated.
              </p>
              
              <ul className="space-y-6 mb-10">
                {[
                  "Facilitated over $2M in micro-grants to local MSMEs.",
                  "Published 12 peer-reviewed research papers on rural economic dynamics.",
                  "Trained 3,000+ youth in digital literacy and business acumen.",
                  "Established the first dedicated tech incubator in Mbale."
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <div className="mt-1 flex-shrink-0 text-sunset-yellow">
                      <CheckCircle2 size={24} />
                    </div>
                    <p className="font-medium text-gray-700 text-lg leading-snug">{item}</p>
                  </li>
                ))}
              </ul>
              
              <Link to="/portfolio" className="bg-brand-blue hover:bg-blue-800 text-white font-bold px-8 py-3.5 rounded shadow-lg transition-colors inline-flex items-center gap-2">
                Download Impact Report <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-brand-blue overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1600&q=80&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to create lasting change?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you are a donor, a local entrepreneur, or a research institution, your partnership amplifies our collective impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-sunset-yellow hover:bg-sunset-light text-brand-blue font-bold px-8 py-4 rounded shadow-lg transition-all text-lg">
              Get in Touch Today
            </Link>
            <Link to="/about" className="bg-transparent border-2 border-white hover:bg-white hover:text-brand-blue text-white font-bold px-8 py-4 rounded shadow-lg transition-all text-lg">
              Read Our Mission
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function MapPinIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
