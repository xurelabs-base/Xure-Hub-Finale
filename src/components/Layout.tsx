import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Twitter, Linkedin, Instagram, MapPin, Mail, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Focus Areas', path: '/services' },
  { name: 'Our Impact', path: '/portfolio' },
  { name: 'Insights', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Top Bar for immediate contact info (Pactworld style) */}
      <div className="bg-brand-blue text-white text-xs py-2 px-4 md:px-8 hidden md:flex justify-between items-center">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5"><MapPin size={14} /> plot 12, Republic Street, Mbale, Uganda</div>
          <div className="flex items-center gap-1.5"><Mail size={14} /> hello@xurehub.org</div>
        </div>
        <div className="flex gap-3">
          <a href="#" aria-label="Facebook" className="hover:text-sunset-yellow transition-colors"><Facebook size={16} /></a>
          <a href="#" aria-label="Twitter" className="hover:text-sunset-yellow transition-colors"><Twitter size={16} /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-sunset-yellow transition-colors"><Linkedin size={16} /></a>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brand-blue rounded flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-md">
                <span className="text-white font-bold text-xl">X</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl text-brand-blue leading-none">Xure<span className="text-sunset-yellow">Hub</span></span>
                <span className="text-[0.65rem] tracking-wider text-gray-500 uppercase font-medium mt-0.5">Empowering Mbale</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 items-center">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-medium transition-colors p-2 relative outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                      isActive ? 'text-brand-blue' : 'text-gray-600 hover:text-brand-blue'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="active-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-sunset-yellow"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
              <Link to="/contact" className="ml-4 bg-sunset-yellow hover:bg-sunset-light text-brand-blue font-bold px-6 py-2.5 rounded shadow-sm hover:shadow transition-all outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2">
                Work With Us
              </Link>
            </nav>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center">
              <button 
                onClick={toggleMenu} 
                className="text-gray-600 hover:text-brand-blue p-2 outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle Navigation"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-100 bg-white overflow-hidden shadow-lg absolute w-full"
            >
              <div className="px-4 pt-2 pb-6 flex flex-col space-y-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-md text-base font-medium ${
                      location.pathname === link.path
                        ? 'bg-blue-50 text-brand-blue font-bold'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-brand-blue'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-gray-100 px-4">
                  <Link
                    to="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex justify-center w-full bg-brand-blue text-white font-bold px-6 py-3 rounded text-center shadow"
                  >
                    Work With Us
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Modern Footer */}
      <footer className="bg-brand-blue text-white pt-16 pb-8 border-t-[8px] border-sunset-yellow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="space-y-4">
              <Link to="/" className="flex items-center gap-2 group mb-6 inline-flex">
                <div className="w-10 h-10 bg-white rounded flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                  <span className="text-brand-blue font-bold text-xl">X</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-2xl text-white leading-none">Xure<span className="text-sunset-yellow">Hub</span></span>
                </div>
              </Link>
              <p className="text-blue-100 text-sm leading-relaxed max-w-xs">
                A premier center for economic empowerment, innovation, and research based in Mbale, Uganda. We transform communities through sustainable solutions.
              </p>
              <div className="flex gap-4 pt-4">
                <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white hover:bg-sunset-yellow hover:text-brand-blue transition-colors focus:outline-none focus:ring-2 focus:ring-sunset-yellow focus:ring-offset-2 focus:ring-offset-brand-blue"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white hover:bg-sunset-yellow hover:text-brand-blue transition-colors focus:outline-none focus:ring-2 focus:ring-sunset-yellow focus:ring-offset-2 focus:ring-offset-brand-blue"><Twitter size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white hover:bg-sunset-yellow hover:text-brand-blue transition-colors focus:outline-none focus:ring-2 focus:ring-sunset-yellow focus:ring-offset-2 focus:ring-offset-brand-blue"><Linkedin size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white hover:bg-sunset-yellow hover:text-brand-blue transition-colors focus:outline-none focus:ring-2 focus:ring-sunset-yellow focus:ring-offset-2 focus:ring-offset-brand-blue"><Instagram size={18} /></a>
              </div>
            </div>

            <div>
              <h3 className="text-sunset-yellow font-bold text-lg mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
              <ul className="space-y-3">
                {NAV_LINKS.map(link => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-blue-100 hover:text-white hover:underline transition-colors focus:outline-none focus:underline">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sunset-yellow font-bold text-lg mb-6 uppercase tracking-wider text-sm">Focus Areas</h3>
              <ul className="space-y-3">
                <li><Link to="/services" className="text-blue-100 hover:text-white hover:underline transition-colors focus:outline-none focus:underline">Economic Empowerment</Link></li>
                <li><Link to="/services" className="text-blue-100 hover:text-white hover:underline transition-colors focus:outline-none focus:underline">Research & Development</Link></li>
                <li><Link to="/services" className="text-blue-100 hover:text-white hover:underline transition-colors focus:outline-none focus:underline">Tech Innovation</Link></li>
                <li><Link to="/services" className="text-blue-100 hover:text-white hover:underline transition-colors focus:outline-none focus:underline">Community Capacity Building</Link></li>
                <li><Link to="/services" className="text-blue-100 hover:text-white hover:underline transition-colors focus:outline-none focus:underline">Youth Entrepreneurship</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sunset-yellow font-bold text-lg mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-sunset-yellow shrink-0 mt-1" size={18} />
                  <span className="text-blue-100 text-sm leading-relaxed">
                    Plot 12, Republic Street<br/>
                    P.O Box 1234<br/>
                    Mbale, Uganda
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-sunset-yellow shrink-0" size={18} />
                  <span className="text-blue-100 text-sm">+256 700 000 000</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-sunset-yellow shrink-0" size={18} />
                  <span className="text-blue-100 text-sm">contact@xurehub.org</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-blue-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-200 text-sm">
              &copy; {new Date().getFullYear()} Xure Hub. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
