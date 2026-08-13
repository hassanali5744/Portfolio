import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, User, Code, FolderGit2, Briefcase, Mail, Sparkles, Github, Linkedin, Twitter } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#", icon: Home },
    { label: "About", href: "#about", icon: User },
    { label: "Skills", href: "#skills", icon: Code },
    { label: "Projects", href: "#projects", icon: FolderGit2 },
    { label: "Experience", href: "#experience", icon: Briefcase },
    { label: "Contact", href: "#contact", icon: Mail },
  ];

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,72rem)]"
    >
      <div className={`rounded-full border px-6 py-3 transition-all duration-500 ${
        isScrolled 
          ? "border-yellow-600/30 bg-black/80 backdrop-blur-xl shadow-[0_0_40px_rgba(218,165,32,0.12)] shadow-yellow-600/5" 
          : "border-white/10 bg-black/40 backdrop-blur-md"
      }`}>
        <div className="flex items-center justify-between">
          {/* Logo with glow effect */}
          <a 
            href="#" 
            className="group relative flex items-center gap-2 text-lg font-bold tracking-[0.3em]"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-300 group-hover:scale-105">
              HA
            </span>
            <span className="absolute -inset-2 rounded-full bg-yellow-600/20 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
            <Sparkles className="w-4 h-4 text-yellow-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.href.substring(1) || (item.href === "#" && activeSection === "");
              
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-full transition-all duration-300 group ${
                    isActive 
                      ? "text-yellow-500 bg-yellow-600/10" 
                      : "text-gray-300 hover:text-yellow-500 hover:bg-yellow-600/5"
                  }`}
                >
                  <Icon className={`w-4 h-4 transition-transform duration-300 ${
                    isActive ? "text-yellow-500" : "text-gray-400 group-hover:text-yellow-500"
                  }`} />
                  <span>{item.label}</span>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-full border border-yellow-600/30 bg-yellow-600/5"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop Social & CTA */}
          <div className="hidden md:flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-1.5 rounded-full text-gray-400 transition-all duration-300 hover:text-yellow-500 hover:bg-yellow-600/10 hover:scale-110"
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
            
            <div className="w-px h-6 bg-yellow-600/20 mx-1"></div>
            
            <a
              href="#contact"
              className="relative px-4 py-1.5 text-sm font-medium text-black bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(218,165,32,0.3)] group overflow-hidden"
            >
              <span className="relative z-10">Let's Talk</span>
              <span className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden rounded-full border border-yellow-600/30 p-2 text-yellow-600 transition-all duration-300 hover:bg-yellow-600/10 hover:scale-105"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-yellow-600/20">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 rounded-lg transition-all duration-300 hover:text-yellow-500 hover:bg-yellow-600/5 group"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon className="w-4 h-4 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                      <span>{item.label}</span>
                    </motion.a>
                  );
                })}
                
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-yellow-600/10">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        className="p-2 rounded-full text-gray-400 transition-all duration-300 hover:text-yellow-500 hover:bg-yellow-600/10"
                        aria-label={social.label}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}