import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Heart, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black border-t border-yellow-600/20">
      {/* Back to top button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-full flex items-center justify-center text-black shadow-lg hover:shadow-yellow-600/50 transition-shadow"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="flex items-start gap-4">
            <img src="/pic1.jpg" alt="Hassan Ali" className="w-16 h-16 rounded-full object-cover border border-yellow-600/20" />
            <div>
              <h3 className="text-2xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 mb-1">
                Hassan Ali
              </h3>
              <p className="text-gray-400 mb-3">Full Stack Developer passionate about creating exceptional digital experiences.</p>

              <div className="flex gap-4 mt-2">
                <a
                  href="https://github.com/hassanali5744"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/hassan-ali-408310364/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:hassann5744@gmail.com"
                  aria-label="Email"
                  className="w-10 h-10 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="tel:+923259621118"
                  aria-label="Phone"
                  className="w-10 h-10 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg text-yellow-500 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-yellow-500 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-gray-400 hover:text-yellow-500 transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-yellow-500 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="text-gray-400 hover:text-yellow-500 transition-colors">
                  Experience
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg text-yellow-500 mb-4">Get In Touch</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Lahore, Pakistan</li>
              <li>
                <a href="mailto:hassann5744@gmail.com" className="hover:text-yellow-500 transition-colors">hassann5744@gmail.com</a>
              </li>
              <li>
                <a href="tel:+923259621118" className="hover:text-yellow-500 transition-colors">+92-325-9621118</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-yellow-600/10 text-center">
          <p className="text-gray-500 flex items-center justify-center gap-2">
            © {currentYear} Hassan Ali. Made with <Heart className="w-4 h-4 text-yellow-600 fill-yellow-600" /> and passion
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent"></div>
    </footer>
  );
}