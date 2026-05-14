import { Calendar, User, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BLOG_POSTS = [
  {
    id: 1,
    title: "Navigating the New Ag-Tech Landscape in Eastern Uganda",
    excerpt: "How local farmers are utilizing mobile technology to bypass middlemen and secure better pricing for their crops.",
    date: "May 10, 2026",
    author: "Grace Nabukwasi",
    category: "Innovation",
    image: "https://images.unsplash.com/photo-1599388344607-b64ecfdf4e9e?w=600&q=80&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Xure Hub Releases 2025 Impact Report",
    excerpt: "A deep dive into our metrics from the past year, highlighting successes in micro-lending and community training.",
    date: "April 22, 2026",
    author: "Research Team",
    category: "Updates",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "The Role of Women in Rural Economic Resilience",
    excerpt: "Insights from our latest qualitative study on how women-led cooperatives endure economic shocks.",
    date: "March 08, 2026",
    author: "Dr. Sarah Mukisa",
    category: "Research",
    image: "https://images.unsplash.com/photo-1571216501170-c752ba17042a?w=600&q=80&auto=format&fit=crop"
  }
];

export default function Blog() {
  return (
    <div className="flex flex-col w-full bg-white">
      <section className="bg-brand-blue py-20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Insights & News</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Stories, research updates, and thought leadership from the field.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-3 gap-10">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mb-4">
                    <span className="text-sunset-yellow uppercase tracking-wider">{post.category}</span>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-blue mb-3 leading-snug">
                    <a href="#" className="hover:text-sunset-yellow transition-colors">{post.title}</a>
                  </h3>
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-brand-blue"><User size={14} /></div>
                      {post.author}
                    </div>
                    <a href="#" className="text-brand-blue hover:text-sunset-yellow transition-colors flex items-center text-sm font-bold">
                      Read more <ChevronRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
             <button className="bg-transparent border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white font-bold px-8 py-3 rounded transition-colors">
               Load More Articles
             </button>
          </div>
        </div>
      </section>
    </div>
  );
}
