import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,72rem)]"
    >
      <div className={`rounded-full border px-4 py-3 transition-all duration-300 ${isScrolled ? "border-yellow-600/30 bg-black/70 backdrop-blur-xl shadow-[0_0_40px_rgba(218,165,32,0.12)]" : "border-white/10 bg-black/40 backdrop-blur-md"}`}>
        <div className="flex items-center justify-between">
          <a href="#" className="text-lg font-semibold tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
            HA
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-gray-300 transition-colors hover:text-yellow-500 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-yellow-600 to-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <button
            className="md:hidden rounded-full border border-yellow-600/30 p-2 text-yellow-600 transition-colors hover:bg-yellow-600/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden mt-3 border-t border-yellow-600/20 pt-3">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="block py-2 text-sm text-gray-300 transition-colors hover:text-yellow-500" onClick={() => setIsMobileMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}