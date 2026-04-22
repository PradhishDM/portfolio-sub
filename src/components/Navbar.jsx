import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll spy logic
      let current = '';
      const navbarHeight = 100;
      
      for (const link of navLinks) {
        const id = link.href.replace('#', '');
        const section = document.getElementById(id);
        
        if (section) {
          const sectionTop = section.offsetTop;
          if (window.scrollY >= sectionTop - navbarHeight - 50) {
            current = id;
          }
        }
      }

      // Special case for hitting the absolute bottom of the page
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        current = 'contact';
      }

      // Fallback for hero section (top of page)
      if (window.scrollY < 100) {
        current = ''; 
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, targetHref) => {
    e.preventDefault();
    const id = targetHref.replace('#', '');
    
    if (id === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsMenuOpen(false);
      return;
    }

    const targetElement = document.getElementById(id);
    if (targetElement) {
      const navbarHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = targetPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, '')} 
          className="text-section-heading font-serif font-bold text-navy-900 tracking-tight"
        >
          Subha<span className="text-accent-cyan italic">.</span>S
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`text-small font-bold transition-all relative group ${
                  isActive ? 'text-accent-cyan' : 'text-navy-900/70 hover:text-primary-blue'
                }`}
              >
                {link.name}
                <span 
                  className={`absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300 ease-in-out ${
                    isActive ? 'w-full bg-accent-cyan' : 'w-0 bg-gradient-primary group-hover:w-full'
                  }`}
                ></span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-navy-900 hover:text-accent-cyan"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-nav shadow-2xl border-t border-white/40">
          <nav className="flex flex-col px-6 py-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`py-4 text-body font-bold transition-colors border-b border-white/30 last:border-0 ${
                    isActive ? 'text-accent-cyan' : 'text-navy-900 hover:text-primary-blue'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
