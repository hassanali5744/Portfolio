import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";

import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  ArrowDown,
  Sparkles,
  Cpu,
  Rocket,
  Code,
  Zap,
  Star,
  ChevronRight,
} from "lucide-react";

function NameReveal({
  name,
  delay = 0.3,
}: {
  name: string;
  delay?: number;
}) {
  const [displayedName, setDisplayedName] = useState("");
  const [finished, setFinished] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Accessibility: show the complete name immediately
    // when reduced motion is enabled.
    if (shouldReduceMotion) {
      setDisplayedName(name);
      setFinished(true);
      return;
    }

    setDisplayedName("");
    setFinished(false);

    let currentIndex = 0;
    let typingInterval: ReturnType<typeof setInterval>;

    const startTimer = setTimeout(() => {
      typingInterval = setInterval(() => {
        currentIndex++;

        // Always take characters directly from the real name.
        setDisplayedName(name.slice(0, currentIndex));

        if (currentIndex >= name.length) {
          clearInterval(typingInterval);

          // Guarantee the final value is exactly the name.
          setDisplayedName(name);
          setFinished(true);
        }
      }, 110);
    }, delay * 1000);

    return () => {
      clearTimeout(startTimer);

      if (typingInterval) {
        clearInterval(typingInterval);
      }
    };
  }, [name, delay, shouldReduceMotion]);

  return (
    <span className="relative inline-flex items-baseline">
      {/* Typed name */}
      <motion.span
        initial={{ opacity: 0, filter: "blur(8px)" }}
        animate={{
          opacity: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
        className="relative text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500"
      >
        {displayedName}
      </motion.span>

      {/* Blinking typing cursor */}
      {!finished && !shouldReduceMotion && (
        <motion.span
          animate={{
            opacity: [1, 0, 1],
          }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="ml-2 inline-block h-[0.85em] w-[3px] rounded-full bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.9)]"
        />
      )}

      {/* Final cursor */}
      {finished && !shouldReduceMotion && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{
            opacity: [1, 0, 1],
          }}
          transition={{
            duration: 1,
            repeat: 2,
            ease: "easeInOut",
          }}
          className="ml-2 inline-block h-[0.8em] w-[3px] rounded-full bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.8)]"
        />
      )}

      {/* Small glow after typing finishes */}
      {finished && !shouldReduceMotion && (
        <motion.span
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: [0, 0.35, 0],
            scale: [0.8, 1.15, 1.3],
          }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
          }}
          className="absolute inset-0 rounded-xl bg-yellow-400/20 blur-2xl pointer-events-none"
        />
      )}
    </span>
  );
}
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";


export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);

  // -------------------------------------------------------------------------
  // MOUSE / PARALLAX
  // -------------------------------------------------------------------------

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  const springConfig = {
    damping: 25,
    stiffness: 150,
  };

  const mouseX = useSpring(rawMouseX, springConfig);
  const mouseY = useSpring(rawMouseY, springConfig);

  // -------------------------------------------------------------------------
  // 3D PROFILE CARD TILT
  // -------------------------------------------------------------------------

  const cardRotateX = useTransform(mouseY, [-300, 300], [8, -8]);
  const cardRotateY = useTransform(mouseX, [-300, 300], [-8, 8]);

  // -------------------------------------------------------------------------
  // PARALLAX LAYERS
  // -------------------------------------------------------------------------

  const bgGridX = useTransform(mouseX, [-500, 500], [-10, 10]);
  const bgGridY = useTransform(mouseY, [-500, 500], [-10, 10]);

  const textParallaxX = useTransform(mouseX, [-500, 500], [-6, 6]);
  const textParallaxY = useTransform(mouseY, [-500, 500], [-6, 6]);

  // -------------------------------------------------------------------------
  // CURSOR LIGHT
  // -------------------------------------------------------------------------

  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = x - rect.width / 2;
      const centerY = y - rect.height / 2;

      rawMouseX.set(centerX);
      rawMouseY.set(centerY);
      setCursorPos({ x, y });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
      setIsHovered(false);
      rawMouseX.set(0);
      rawMouseY.set(0);
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [rawMouseX, rawMouseY]);

  // -------------------------------------------------------------------------
  // LOADING STATE
  // -------------------------------------------------------------------------

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // -------------------------------------------------------------------------
  // RETURN
  // -------------------------------------------------------------------------

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black select-none"
    >
      {/* ----------------------------------------------------------------- */}
      {/* AMBIENT CURSOR GLOW */}
      {/* ----------------------------------------------------------------- */}

      {!shouldReduceMotion && cursorPos && isHovered && (
        <motion.div
          className="pointer-events-none absolute w-[500px] h-[500px] rounded-full bg-yellow-500/8 blur-[120px] z-0"
          style={{
            left: cursorPos.x - 250,
            top: cursorPos.y - 250,
          }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {/* ----------------------------------------------------------------- */}
      {/* BACKGROUND - Clean Minimalist */}
      {/* ----------------------------------------------------------------- */}

      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          x: bgGridX,
          y: bgGridY,
        }}
      >
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/3 rounded-full blur-[150px]" />

        {/* Subtle grid */}
        <motion.div
          animate={{
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"
        />
      </motion.div>

      {/* ----------------------------------------------------------------- */}
      {/* FLOATING PARTICLES - Minimal */}
      {/* ----------------------------------------------------------------- */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {!shouldReduceMotion &&
          Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-yellow-400/30"
              style={{
                left: `${5 + i * 8}%`,
                top: `${10 + (i % 4) * 20}%`,
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, (i % 2 === 0 ? 1 : -1) * 15, 0],
                opacity: [0.1, 0.5, 0.1],
              }}
              transition={{
                duration: 5 + (i % 3),
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* MAIN CONTAINER */}
      {/* ----------------------------------------------------------------- */}

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">

          {/* ============================================================= */}
          {/* LEFT CONTENT */}
          {/* ============================================================= */}

          <motion.div
            style={{
              x: textParallaxX,
              y: textParallaxY,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-left order-2 lg:order-1"
          >
            {/* TOP BADGE - Modern Pill */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-8"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/5 px-5 py-2 text-sm text-yellow-400 backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span className="font-medium">AI Engineer & Creator</span>
                <ChevronRight className="w-3 h-3 opacity-50" />
              </motion.div>
            </motion.div>

            {/* =========================================================== */}
            {/* NAME - Modern Reveal */}
            {/* =========================================================== */}

            <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.7,
    delay: 0.1,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="mb-4"
>
  <div className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1]">
    <span className="text-white/80">
      Hi, I'm{" "}
    </span>

    <NameReveal
      name="Hassan Ali"
      delay={0.5}
    />
  </div>
</motion.div>

            {/* ROLE - Animated Typing */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mb-6"
            >
              <h2 className="text-2xl md:text-3xl text-gray-300 font-medium flex items-center gap-3">
                <span>AI & Software Engineer</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-0.5 h-8 bg-yellow-400/60"
                />
              </h2>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2 mt-4">
                {["LLM Systems", "Voice Agents", "Full-Stack", "RAG"].map((skill, idx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4 + idx * 0.08 }}
                    whileHover={{ 
                      y: -2,
                      scale: 1.05,
                      backgroundColor: "rgba(234,179,8,0.15)",
                    }}
                    className="px-4 py-1.5 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-300 border border-yellow-500/20 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* DESCRIPTION */}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="text-lg text-gray-400 mb-10 leading-relaxed max-w-2xl"
            >
              Building AI-powered applications, voice agents, and 
              LLM-based solutions with a focus on clean code and 
              exceptional user experiences.
            </motion.p>

            {/* BUTTONS */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  className="gap-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:from-yellow-500 hover:via-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-[0_0_40px_rgba(234,179,8,0.2)] transition-all rounded-full px-8 py-6 text-base hover:shadow-[0_0_60px_rgba(234,179,8,0.3)]"
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth" });
                      setTimeout(() => document.getElementById("contact-name")?.focus(), 600);
                    }
                  }}
                >
                  <Mail className="w-5 h-5" />
                  Let's Connect
                </Button>
              </motion.div>

              <motion.a
                href="/Hassan_CV.pdf"
                download="Hassan's CV.pdf"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-yellow-600/30 bg-black/40 px-6 py-3.5 text-yellow-400 font-medium transition-all hover:bg-yellow-600/10 hover:border-yellow-500 hover:shadow-[0_0_20px_rgba(234,179,8,0.1)] backdrop-blur-sm"
              >
                <Download className="w-4 h-4" />
                Resume
              </motion.a>
            </motion.div>

            {/* FEATURE CARDS */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.0 }}
              className="grid sm:grid-cols-3 gap-4 mb-10"
            >
              {[
                { icon: Cpu, title: "AI Systems", desc: "RAG & LLM workflows" },
                { icon: Rocket, title: "Fast Shipping", desc: "Production-ready code" },
                { icon: Star, title: "Quality", desc: "Clean & maintainable" },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass-panel rounded-xl p-4 bg-black/30 border border-white/5 hover:border-yellow-500/30 transition-all duration-300"
                >
                  <card.icon className="w-5 h-5 text-yellow-400 mb-2" />
                  <div className="text-white font-medium text-sm">{card.title}</div>
                  <p className="text-xs text-gray-400">{card.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* SOCIAL & CONTACT */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.2 }}
              className="flex flex-wrap items-center gap-4"
            >
              {/* Social Icons */}
              <div className="flex gap-3">
                {[
                  { href: "https://github.com/hassanali5744", icon: Github, label: "GitHub" },
                  { href: "https://www.linkedin.com/in/hassan-ali-408310364/", icon: Linkedin, label: "LinkedIn" },
                  { href: "mailto:hassann5744@gmail.com", icon: Mail, label: "Email" },
                  { href: "tel:+923259621118", icon: Phone, label: "Phone" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-full bg-black/40 border border-yellow-600/20 text-yellow-400 hover:text-white hover:bg-yellow-500/20 hover:border-yellow-400 transition-all"
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>

              <div className="w-px h-6 bg-yellow-600/20" />

              <div className="text-xs text-gray-400">
                <a href="mailto:hassann5744@gmail.com" className="hover:text-yellow-400 transition-colors">
                  hassann5744@gmail.com
                </a>
                <span className="mx-2">•</span>
                <a href="tel:+923259621118" className="hover:text-yellow-400 transition-colors">
                  +92-325-9621118
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* ============================================================= */}
          {/* RIGHT PROFILE IMAGE */}
          {/* ============================================================= */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <motion.div
              style={{
                rotateX: shouldReduceMotion ? 0 : cardRotateX,
                rotateY: shouldReduceMotion ? 0 : cardRotateY,
                transformStyle: "preserve-3d",
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-[280px] sm:w-[350px] cursor-pointer group"
            >
              {/* OUTER GLOW */}

              <div className="absolute inset-0 rounded-[2.2rem] bg-gradient-to-br from-yellow-500/20 via-amber-500/10 to-yellow-600/20 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

              {/* ORBITING RING */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-[2.3rem] bg-[conic-gradient(from_0deg,transparent_0_280deg,rgba(234,179,8,0.3)_360deg)] opacity-30 group-hover:opacity-60 transition-opacity pointer-events-none"
              />

              {/* PROFILE CARD */}

              <div className="glass-panel relative rounded-[2rem] p-3 bg-black/40 border border-yellow-500/20 shadow-[0_0_60px_rgba(218,165,32,0.08)] backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-yellow-500/20">
                  <ImageWithFallback
                    src="/pic1.jpg"
                    alt="Hassan Ali Profile"
                    className="w-full h-[380px] sm:h-[480px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                 {/* Premium Image Overlay */}
<div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

{/* Golden Ambient Glow */}
<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(250,204,21,0.14),transparent_60%)] pointer-events-none" />

{/* Cinematic Light Sweep */}
<motion.div
  initial={{ x: "-140%", opacity: 0 }}
  animate={{
    x: "140%",
    opacity: [0, 0.45, 0.45, 0],
  }}
  transition={{
    duration: 3.2,
    repeat: Infinity,
    repeatDelay: 6,
    ease: "easeInOut",
  }}
  className="absolute top-0 bottom-0 -left-[30%] w-[45%] bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-18deg] blur-[3px] pointer-events-none"
/>

{/* Subtle Golden Highlight */}
<motion.div
  initial={{ x: "-100%", opacity: 0 }}
  animate={{
    x: "200%",
    opacity: [0, 0.25, 0],
  }}
  transition={{
    duration: 2.5,
    repeat: Infinity,
    repeatDelay: 8,
    ease: "easeInOut",
  }}
  className="absolute top-0 bottom-0 w-[18%] bg-gradient-to-r from-transparent via-yellow-300/20 to-transparent skew-x-[-18deg] blur-md pointer-events-none"
/>

{/* Soft Vignette */}
<div className="absolute inset-0 rounded-[1.5rem] shadow-[inset_0_-80px_80px_rgba(0,0,0,0.45)] pointer-events-none" />

                  {/* Badge */}
                  <div className="absolute bottom-4 left-4 rounded-full border border-yellow-500/30 bg-black/60 px-4 py-1.5 text-xs font-medium text-yellow-300 backdrop-blur-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                    Available for Work
                  </div>
                </div>
              </div>

              {/* EXPERIENCE BADGE */}

              <motion.div
                initial={{ scale: 0, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05, rotate: 3 }}
                className="absolute -bottom-3 -right-2 rounded-xl border border-yellow-400/40 bg-gradient-to-br from-yellow-400 to-yellow-600 px-4 py-2.5 text-black shadow-[0_10px_30px_rgba(234,179,8,0.3)]"
              >
                <p className="text-[10px] uppercase tracking-wider text-black/70 font-bold">
                  Experience
                </p>
                <p className="text-sm font-extrabold text-black">
                  0.7+ Years
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* SCROLL DOWN */}
      {/* ----------------------------------------------------------------- */}

      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-yellow-500/60 hover:text-yellow-400 transition-colors z-20 group"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-500/60 group-hover:text-yellow-300 font-medium">
          Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}