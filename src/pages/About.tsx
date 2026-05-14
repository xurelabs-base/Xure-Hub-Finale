import { motion } from 'motion/react';
import { Target, Heart, Zap, Globe2 } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Page Header */}
      <section className="bg-brand-blue py-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Xure Hub</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            We are rooted in Mbale, with a vision that extends far beyond. We exist to close the gap between potential and opportunity in emerging economies.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-blue/5 p-10 rounded-2xl border-l-4 border-sunset-yellow"
            >
              <Target size={40} className="text-sunset-yellow mb-6" />
              <h2 className="text-3xl font-bold text-brand-blue mb-4">Our Mission</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To catalyze localized economic empowerment, foster technological innovation, and conduct rigorous research that drives systemic, sustainable development across marginalized communities in Uganda.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-sunset-yellow/10 p-10 rounded-2xl border-l-4 border-brand-blue"
            >
              <Globe2 size={40} className="text-brand-blue mb-6" />
              <h2 className="text-3xl font-bold text-brand-blue mb-4">Our Vision</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                A thriving, resilient, and inclusive regional economy where indigenous innovation meets global best practices, ensuring self-reliance for future generations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-brand-blue font-bold tracking-wide uppercase text-sm mb-3">Our History</h2>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Born from the community, for the community</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded in Mbale, Xure Hub began as a grassroots initiative by local researchers and entrepreneurs who recognized a critical disconnect: ample local talent existed alongside a stark lack of structured support, capital, and data-driven strategy.
            </p>
          </div>
          <div className="aspect-[21/9] bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=1200&q=80&auto=format&fit=crop" alt="Mbale Community" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-blue mb-4">Our Guiding Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Heart />, title: "Empathy-Driven", desc: "Solutions must center the lived realities of the people we serve." },
              { icon: <Zap />, title: "Agile Innovation", desc: "Adapting rapidly to environmental feedback and technological shifts." },
              { icon: <Target />, title: "Measurable Impact", desc: "If we can't measure it, we can't improve it. Data is our compass." },
              { icon: <Globe2 />, title: "Inclusive Growth", desc: "Leaving no one behind, particularly women and youth in rural sectors." }
            ].map((val, idx) => (
              <div key={idx} className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                <div className="w-14 h-14 mx-auto rounded-full bg-blue-50 text-brand-blue flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{val.title}</h4>
                <p className="text-gray-600">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
