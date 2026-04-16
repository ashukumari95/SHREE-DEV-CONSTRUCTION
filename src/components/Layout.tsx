import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-light">
      {/* Top Bar */}
      <div className="bg-primary text-slate-300 py-2 px-4 text-sm hidden md:block border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} className="text-secondary" />
              <span>+91 9636363629</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={14} className="text-secondary" />
              <span>shreedev.construction@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={14} className="text-secondary" />
              <span>India</span>
            </div>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-secondary transition-colors"><Facebook size={16} /></a>
            <a href="#" className="hover:text-secondary transition-colors"><Twitter size={16} /></a>
            <a href="#" className="hover:text-secondary transition-colors"><Instagram size={16} /></a>
            <a href="#" className="hover:text-secondary transition-colors"><Linkedin size={16} /></a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-md py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-white font-heading font-bold text-2xl shadow-lg shadow-secondary/30 group-hover:scale-105 transition-transform">
              SD
            </div>
            <div>
              <h1 className="font-heading font-black text-2xl leading-tight text-primary uppercase tracking-tight">Shree Dev</h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-secondary font-bold">Construction</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition-colors relative group ${
                  location.pathname === link.path ? 'text-secondary' : 'text-primary hover:text-secondary'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-full h-0.5 bg-secondary transform origin-left transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-secondary hover:bg-secondary-hover text-white px-7 py-3 rounded-md font-bold uppercase tracking-wider text-sm transition-all shadow-lg shadow-secondary/30 hover:shadow-secondary/50 hover:-translate-y-0.5"
            >
              Get Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary p-2 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 overflow-hidden shadow-xl absolute w-full z-40"
          >
            <nav className="flex flex-col px-6 py-6 space-y-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-base font-bold uppercase tracking-wider ${
                    location.pathname === link.path ? 'text-secondary' : 'text-primary'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-secondary text-white text-center px-6 py-4 rounded-md font-bold uppercase tracking-wider text-sm shadow-lg shadow-secondary/30"
              >
                Get Quote
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-slate-300 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-white font-heading font-bold text-2xl">
                SD
              </div>
              <div>
                <h2 className="font-heading font-black text-2xl leading-tight text-white uppercase tracking-tight">Shree Dev</h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-secondary font-bold">Construction</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-8 leading-relaxed">
              Building your dreams into reality with premium construction services, unparalleled quality, and trusted expertise across India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-secondary hover:text-white transition-all hover:-translate-y-1"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-secondary hover:text-white transition-all hover:-translate-y-1"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-secondary hover:text-white transition-all hover:-translate-y-1"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-secondary hover:text-white transition-all hover:-translate-y-1"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-heading font-bold text-lg uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-400 hover:text-secondary transition-colors text-sm flex items-center group">
                    <span className="w-2 h-2 bg-secondary/50 group-hover:bg-secondary rounded-full mr-3 transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-heading font-bold text-lg uppercase tracking-wider mb-6">Our Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-slate-400 hover:text-secondary transition-colors text-sm flex items-center group"><span className="w-2 h-2 bg-secondary/50 group-hover:bg-secondary rounded-full mr-3 transition-colors"></span>Residential Construction</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-secondary transition-colors text-sm flex items-center group"><span className="w-2 h-2 bg-secondary/50 group-hover:bg-secondary rounded-full mr-3 transition-colors"></span>Commercial Construction</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-secondary transition-colors text-sm flex items-center group"><span className="w-2 h-2 bg-secondary/50 group-hover:bg-secondary rounded-full mr-3 transition-colors"></span>Renovation & Remodeling</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-secondary transition-colors text-sm flex items-center group"><span className="w-2 h-2 bg-secondary/50 group-hover:bg-secondary rounded-full mr-3 transition-colors"></span>Interior Work</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-secondary transition-colors text-sm flex items-center group"><span className="w-2 h-2 bg-secondary/50 group-hover:bg-secondary rounded-full mr-3 transition-colors"></span>Civil Engineering</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-heading font-bold text-lg uppercase tracking-wider mb-6">Contact Info</h3>
            <ul className="space-y-5">
              <li className="flex items-start space-x-4 text-sm text-slate-400">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-secondary" />
                </div>
                <span className="pt-2">123 Business Avenue, Tech Park, India 400001</span>
              </li>
              <li className="flex items-center space-x-4 text-sm text-slate-400">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-secondary" />
                </div>
                <span>+91 9636363629</span>
              </li>
              <li className="flex items-center space-x-4 text-sm text-slate-400">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-secondary" />
                </div>
                <span>shreedev.construction@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Shree Dev Construction Company. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919636363629"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:bg-[#1EBE5D] hover:scale-110 transition-all z-50 group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-20 bg-white text-primary px-4 py-2 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us
        </span>
      </a>
      
      {/* Mobile Call Button */}
      <a
        href="tel:+919636363629"
        className="md:hidden fixed bottom-6 left-6 w-14 h-14 bg-secondary text-white rounded-full flex items-center justify-center shadow-2xl shadow-secondary/40 hover:bg-secondary-hover hover:scale-110 transition-all z-50"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}
