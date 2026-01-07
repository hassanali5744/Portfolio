import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Download, ArrowDown } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated background with golden accents */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(218,165,32,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(218,165,32,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(218,165,32,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>
      
      {/* Floating golden particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-600/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left order-2 md:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <span className="px-4 py-2 bg-yellow-600/10 border border-yellow-600/20 rounded-full text-yellow-600 text-sm">
                Welcome to my portfolio
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl mb-4"
            >
              Hi, I'm{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-yellow-600 to-yellow-500">
                Hassan Ali
              </span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <h2 className="text-2xl md:text-3xl text-gray-400 mb-2">
                Full Stack Developer
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full"></div>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-gray-400 mb-8 leading-relaxed"
            >
            Driven by a passion for building scalable, high-performance applications and continuously exploring emerging technologies to push innovation forward.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Button
                className="gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black"
                size="lg"
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                    setTimeout(() => document.getElementById('contact-name')?.focus(), 600);
                  } else {
                    // fallback to mailto
                    window.location.href = 'mailto:hassann5744@gmail.com';
                  }
                }}
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </Button>

              <a
                href="http://localhost:4000/download-cv"
                aria-label="Download CV"
                className="inline-flex items-center gap-2 border border-yellow-600/50 text-yellow-600 px-4 py-2 rounded-lg hover:bg-yellow-600/10 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4"
            >
              <a
                href="https://github.com/hassanali5744"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/hassan-ali-408310364/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hassann5744@gmail.com"
                className="w-12 h-12 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="tel:+923259621118"
                className="w-12 h-12 flex items-center justify-center border border-yellow-600/30 rounded-full text-yellow-600 hover:bg-yellow-600/10 hover:border-yellow-600 transition-all"
              >
                <Phone className="w-5 h-5" />
              </a>
            </motion.div>
            <div className="mt-4 text-gray-400">
              <p>
                Lahore, Pakistan • <a href="mailto:hassann5744@gmail.com" className="hover:text-yellow-500">hassann5744@gmail.com</a> • <a href="tel:+923259621118" className="hover:text-yellow-500">+92-325-9621118</a>
              </p>
            </div>
          </motion.div>
          
          {/* Right side - Profile picture */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Animated golden rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 -m-8"
              >
                <div className="w-full h-full border-2 border-yellow-600/20 rounded-full"></div>
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 -m-12"
              >
                <div className="w-full h-full border-2 border-dashed border-yellow-600/10 rounded-full"></div>
              </motion.div>
              
              {/* Golden glow effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-600/20 via-transparent to-yellow-400/20 rounded-full blur-3xl"></div>
              
              {/* Profile image */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-yellow-600/50 shadow-[0_0_50px_rgba(218,165,32,0.3)]"
              >
                <ImageWithFallback
                  src="/pic1.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </motion.div>
              
              {/* Floating badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -bottom-4 -right-4 bg-gradient-to-br from-yellow-600 to-yellow-500 text-black px-6 py-3 rounded-full shadow-lg border-4 border-black"
              >
                <p className="text-sm">3+ Years</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-yellow-600 hover:text-yellow-500 transition-colors"
      >
        <span className="text-sm">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6" />
        </motion.div>
      </motion.a>
    </section>
  );
}