import { CheckCircle2, TrendingUp, Lightbulb, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Page Header */}
      <section className="bg-brand-blue py-20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Focus Areas</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Our comprehensive approach to community transformation.
          </p>
        </div>
      </section>

      {/* Focus Area 1 */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center mb-6 text-sunset-yellow">
                <TrendingUp size={32} />
              </div>
              <h2 className="text-3xl font-bold text-brand-blue mb-4">Economic Empowerment</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We believe that sustainable communities require robust local economies. Our programs are designed to inject capital, build capacity, and open new markets for MSMEs in Uganda.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Micro-grant and seed funding programs",
                  "Business acumen and financial literacy training",
                  "Market linkage and value-chain integration",
                  "Women's cooperative support"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-center text-gray-700">
                    <CheckCircle2 className="text-sunset-yellow flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-first md:order-last">
              <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80&auto=format&fit=crop" alt="Marketplace" className="rounded-2xl shadow-xl border border-gray-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Focus Area 2 */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80&auto=format&fit=crop" alt="Innovation Lab" className="rounded-2xl shadow-xl border border-gray-100" />
            </div>
            <div>
              <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mb-6 text-brand-blue">
                <Lightbulb size={32} />
              </div>
              <h2 className="text-3xl font-bold text-brand-blue mb-4">Technology & Innovation</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Harnessing the power of digital tools to leapfrog development constraints. We run incubators that turn local ideas into scalable tech solutions.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Mbale Tech Incubator access",
                  "Digital literacy bootcamps for youth",
                  "Agri-tech solution piloting",
                  "Hackathons addressing local challenges"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-center text-gray-700">
                    <CheckCircle2 className="text-brand-blue flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Area 3 */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center mb-6 text-sunset-yellow">
                <Microscope size={32} />
              </div>
              <h2 className="text-3xl font-bold text-brand-blue mb-4">Research & Development</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Actionable interventions require accurate data. Our research wing partners with global universities and local governments to provide evidence-based policy recommendations.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Baseline socio-economic surveying",
                  "Impact evaluation and M&E consulting",
                  "Policy brief publication",
                  "Data science training for local governance"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-center text-gray-700">
                    <CheckCircle2 className="text-sunset-yellow flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-first md:order-last">
              <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80&auto=format&fit=crop" alt="Research" className="rounded-2xl shadow-xl border border-gray-100" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-brand-blue to-blue-900 text-center text-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Want to collaborate in one of these areas?</h2>
          <Link to="/contact" className="inline-block bg-sunset-yellow hover:bg-sunset-light text-brand-blue font-bold px-8 py-4 rounded shadow-lg transition-all text-lg">
            Propose a Partnership
          </Link>
        </div>
      </section>
    </div>
  );
}
