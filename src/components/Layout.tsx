import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Menu, 
  X, 
  Linkedin, 
  Twitter, 
  Mail, 
  Phone 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="font-sans antialiased text-gray-800 bg-gray-50 pb-20 md:pb-0">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || location.pathname !== '/' ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center shadow-lg">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className={`text-2xl font-bold ${scrolled || location.pathname !== '/' ? 'text-primary-900' : 'text-white'}`}>RAC Forge</span>
                <p className={`text-[10px] uppercase tracking-widest ${scrolled || location.pathname !== '/' ? 'text-gray-500' : 'text-white/70'}`}>Pvt. Ltd.</p>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`font-medium transition ${scrolled || location.pathname !== '/' ? 'text-gray-600 hover:text-primary-700' : 'text-white/90 hover:text-white'}`}>Home</Link>
              <Link to="/about" className={`font-medium transition ${scrolled || location.pathname !== '/' ? 'text-gray-600 hover:text-primary-700' : 'text-white/90 hover:text-white'}`}>About</Link>
              <Link to="/services" className={`font-medium transition ${scrolled || location.pathname !== '/' ? 'text-gray-600 hover:text-primary-700' : 'text-white/90 hover:text-white'}`}>Services</Link>
              <Link to="/expertise" className={`font-medium transition ${scrolled || location.pathname !== '/' ? 'text-gray-600 hover:text-primary-700' : 'text-white/90 hover:text-white'}`}>Expertise</Link>
              <Link to="/resources" className={`font-medium transition ${scrolled || location.pathname !== '/' ? 'text-gray-600 hover:text-primary-700' : 'text-white/90 hover:text-white'}`}>Resources</Link>
              <Link 
                to="/contact" 
                aria-label="Get a regulatory consultation"
                className="bg-primary-700 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-800 transition shadow-lg hover:shadow-xl"
              >
                Get Consultation
              </Link>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={toggleMenu} 
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                className={scrolled || location.pathname !== '/' ? 'text-gray-600' : 'text-white'}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                <Link to="/" className="block px-3 py-2 text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-md">Home</Link>
                <Link to="/about" className="block px-3 py-2 text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-md">About Us</Link>
                <Link to="/services" className="block px-3 py-2 text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-md">Services</Link>
                <Link to="/expertise" className="block px-3 py-2 text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-md">Expertise</Link>
                <Link to="/resources" className="block px-3 py-2 text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-md">Resources</Link>
                <Link 
                  to="/contact" 
                  aria-label="Get a regulatory consultation"
                  className="block px-3 py-3 text-center bg-primary-700 text-white rounded-md font-semibold mt-4"
                >
                  Get Consultation
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black text-white tracking-tight">RAC Forge Pvt. Ltd.</span>
              </div>
              <p className="text-lg leading-relaxed mb-8 max-w-md font-light">
                Leading regulatory consultancy specializing in Medical Devices compliance. Strategic guidance for CDSCO, USFDA, Anvisa, and EU MDR requirements.
              </p>
              <div className="flex gap-5">
                {[
                  { Icon: Linkedin, label: "LinkedIn" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Mail, label: "Email" }
                ].map(({ Icon, label }, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    aria-label={label}
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gray-800 rounded-2xl flex items-center justify-center hover:bg-primary-700 hover:text-white transition-all duration-300"
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Services</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/services/cdsco-manufacturing-license" className="hover:text-white transition">CDSCO India</Link></li>
                <li><Link to="/services/usfda-510k-submission" className="hover:text-white transition">USFDA 510k</Link></li>
                <li><Link to="/services/eu-mdr-compliance" className="hover:text-white transition">EU MDR</Link></li>
                <li><Link to="/services/anvisa-brazil-approval" className="hover:text-white transition">Anvisa Brazil</Link></li>
                <li><Link to="/services/rd-and-samd" className="hover:text-white transition">SaMD Consulting</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Company</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
                <li><Link to="/expertise" className="hover:text-white transition">Expertise</Link></li>
                <li><Link to="/resources" className="hover:text-white transition">Resources</Link></li>
                <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold uppercase tracking-widest">
            <p>&copy; 2026 RAC Forge Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
              <a href="#" className="hover:text-white transition">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-4 flex justify-center gap-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] md:hidden">
        <a href="tel:+918219327704" className="flex-1 flex items-center justify-center gap-2 py-4 bg-gray-100 text-gray-700 rounded-2xl font-black text-sm uppercase tracking-widest">
          <Phone className="w-5 h-5" />
          Call
        </a>
        <Link 
          to="/contact" 
          aria-label="Get a regulatory consultation"
          className="flex-[2] flex items-center justify-center gap-2 py-4 bg-primary-700 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg"
        >
          Get Consultation
        </Link>
      </div>
    </div>
  );
}
