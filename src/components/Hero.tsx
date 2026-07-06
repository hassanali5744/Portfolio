import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Download, ArrowDown, Sparkles, Cpu, Rocket } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(250,204,21,0.16),transparent_35%),radial-gradient(circle_at_85%_0%,rgba(251,191,36,0.12),transparent_28%),radial-gradient(circle_at_80%_85%,rgba(255,255,255,0.05),transparent_20%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-20 left-10 h-40 w-40 rounded-full bg-yellow-500/10 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 h-48 w-48 rounded-full bg-yellow-600/10 blur-3xl"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-yellow-500/40"
            style={{ left: `${8 + i * 5}%`, top: `${12 + (i % 5) * 15}%` }}
            animate={{ y: [0, -24, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-6 rounded-full border border-yellow-600/30 bg-yellow-600/10 px-4 py-2 text-sm text-yellow-500 shadow-[0_0_30px_rgba(218,165,32,0.08)]"
            >
              <Sparkles className="w-4 h-4" />
              Building AI products that feel human
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl mb-4 leading-tight"
            >
              Hi, I’m{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600">
                Hassan Ali
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <h2 className="text-2xl md:text-3xl text-gray-300 mb-3">
                AI & Software Engineer
              </h2>
              <div className="flex flex-wrap gap-2">
                <span className="chip">LLM Systems</span>
                <span className="chip">Voice Agents</span>
                <span className="chip">Full-Stack Apps</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-gray-400 mb-8 leading-relaxed max-w-2xl"
            >
              AI engineer with hands-on experience building and deploying AI-powered applications, voice agents, and LLM-based solutions using Python and modern AI frameworks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Button
                className="gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black shadow-[0_0_30px_rgba(234,179,8,0.25)]"
                size="lg"
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                    setTimeout(() => document.getElementById("contact-name")?.focus(), 600);
                  } else {
                    window.location.href = "mailto:hassann5744@gmail.com";
                  }
                }}
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </Button>

              <a
                href="/Hassan_CV.pdf"
                aria-label="Download CV"
                className="inline-flex items-center gap-2 rounded-full border border-yellow-600/40 bg-black/40 px-5 py-3 text-yellow-600 transition-all hover:bg-yellow-600/10 hover:-translate-y-0.5"
                download="Hassan's CV.pdf"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-3 mb-8">
              <div className="glass-panel rounded-2xl p-3">
                <div className="flex items-center gap-2 text-yellow-500 mb-1"><Cpu className="w-4 h-4" /> AI Systems</div>
                <p className="text-sm text-gray-400">RAG, agents, and LLM workflows</p>
              </div>
              <div className="glass-panel rounded-2xl p-3">
                <div className="flex items-center gap-2 text-yellow-500 mb-1"><Rocket className="w-4 h-4" /> Shipping</div>
                <p className="text-sm text-gray-400">Fast deployment and real-world products</p>
              </div>
              <div className="glass-panel rounded-2xl p-3">
                <div className="flex items-center gap-2 text-yellow-500 mb-1"><Sparkles className="w-4 h-4" /> Design</div>
                <p className="text-sm text-gray-400">Clean, modern, and user-focused experiences</p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4"
            >
              <a href="https://github.com/hassanali5744" target="_blank" rel="noopener noreferrer" className="social-pill">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/hassan-ali-408310364/" target="_blank" rel="noopener noreferrer" className="social-pill">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:hassann5744@gmail.com" className="social-pill">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:+923259621118" className="social-pill">
                <Phone className="w-5 h-5" />
              </a>
            </motion.div>

            <div className="mt-4 text-gray-400">
              <p>
                Lahore, Pakistan • <a href="mailto:hassann5744@gmail.com" className="hover:text-yellow-500">hassann5744@gmail.com</a> • <a href="tel:+923259621118" className="hover:text-yellow-500">+92-325-9621118</a>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-[280px] sm:w-[340px]">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-yellow-600/20 via-transparent to-yellow-400/20 blur-3xl"></div>
              <div className="glass-panel rounded-[2rem] p-3 shadow-[0_0_80px_rgba(218,165,32,0.12)]">
                <motion.div whileHover={{ scale: 1.03, y: -4 }} className="relative overflow-hidden rounded-[1.5rem] border border-yellow-600/30">
                  <ImageWithFallback src="/pic1.jpg" alt="Profile" className="w-full h-[360px] sm:h-[460px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 rounded-full border border-yellow-600/30 bg-black/50 px-3 py-1 text-sm text-yellow-400">
                    AI + Web Experience
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -bottom-4 -right-3 rounded-full border border-yellow-600/40 bg-gradient-to-br from-yellow-600 to-yellow-500 px-5 py-3 text-black shadow-lg"
              >
                <p className="text-sm font-semibold">0.7+ Years</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-yellow-600 hover:text-yellow-500 transition-colors"
      >
        <span className="text-sm">Scroll Down</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown className="w-6 h-6" />
        </motion.div>
      </motion.a>
    </section>
  );
}