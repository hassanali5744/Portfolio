import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ExternalLink, Github, Sparkles, Zap, Cpu, Bot, Shield, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    title: "EchoHire – AI Interview Assistant",
    description:
      "A multi-modal AI interview platform featuring Retrieval-Augmented Generation (RAG), real-time coding assessments, automated ATS resume analysis, LinkedIn profile optimization, and AI-powered interview feedback.",
    image: "/pic24.png",
    tags: ["React", "FastAPI", "LangChain", "OpenAI API", "RAG", "Python"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Very High",
    private: true,
    personality: "ai",
    gradient: "from-yellow-400/20 via-amber-500/10 to-yellow-600/20",
  },
  {
    title: "AI Voice Assistant",
    description:
      "A real-time conversational AI voice assistant built using LiveKit, Deepgram, ElevenLabs, and FastAPI with streaming Speech-to-Text, LLM reasoning, and Text-to-Speech responses.",
    image: "/pic23.jfif",
    tags: ["React", "FastAPI", "LiveKit", "Deepgram", "ElevenLabs", "Python"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Very High",
    personality: "voice",
    gradient: "from-blue-400/20 via-purple-500/10 to-blue-600/20",
  },
  {
    title: "AI RAG Chatbot",
    description:
      "Context-aware conversational chatbot using LangChain, Tavily real-time search, FastAPI, and MySQL-backed session memory for persistent multi-turn conversations.",
    image: "/pic25.png",
    tags: ["Python", "FastAPI", "LangChain", "Tavily", "MySQL", "RAG"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
    personality: "rag",
    gradient: "from-green-400/20 via-emerald-500/10 to-green-600/20",
  },
  {
    title: "Cyber-Crux",
    description:
      "Interactive cybersecurity learning platform featuring multiple learning paths, AI-powered assistance, authentication, progress tracking, and secure backend services.",
    image: "/pic5.png",
    tags: ["React", "Node.js", "MongoDB", "Express", "Socket.io", "Gemini AI"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
    private: true,
    personality: "cyber",
    gradient: "from-red-400/20 via-rose-500/10 to-red-600/20",
  },
  {
    title: "Satellite Image Super-Resolution",
    description:
      "Deep learning pipeline built with SwinIR and PyTorch for enhancing low-resolution satellite imagery. Trained on the WorldStrat dataset using Kaggle GPUs with preprocessing and augmentation.",
    image: "/pic21.png",
    tags: ["PyTorch", "OpenCV", "SwinIR", "Deep Learning", "Kaggle"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Very High",
    personality: "ai",
    gradient: "from-cyan-400/20 via-blue-500/10 to-cyan-600/20",
  },
  {
    title: "Pothole Detection System",
    description:
      "Computer vision application using YOLOv11 to detect and classify potholes from road images in real time using the RDD2022 dataset.",
    image: "/pic22.jpg",
    tags: ["Python", "YOLOv11", "OpenCV", "Computer Vision", "Deep Learning"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
    personality: "vision",
    gradient: "from-orange-400/20 via-amber-500/10 to-orange-600/20",
  },
  {
    title: "Qalbiyah Web",
    description:
      "Full-stack Islamic learning platform developed with the MERN stack, featuring user authentication, structured educational content, and interactive progress tracking.",
    image: "/pic10.png",
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT", "TailwindCSS"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
    personality: "web",
    gradient: "from-indigo-400/20 via-purple-500/10 to-indigo-600/20",
  },
  {
    title: "Sudoku Solver",
    description:
      "Implemented a complete Sudoku solver in x86 Assembly using register-level programming, interrupt handling, and optimized low-level algorithms.",
    image: "/pic6.png",
    tags: ["Assembly", "8088", "Low-Level Programming", "Algorithms"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
    personality: "code",
    gradient: "from-gray-400/20 via-slate-500/10 to-gray-600/20",
  },
  {
    title: "Solitaire Game",
    description:
      "Console-based implementation of Klondike Solitaire featuring complete game logic, foundation piles, card movement rules, and object-oriented architecture.",
    image: "/pic3.png",
    tags: ["C++", "OOP", "Data Structures", "Game Development"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Medium",
    personality: "code",
    gradient: "from-teal-400/20 via-cyan-500/10 to-teal-600/20",
  },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const spring = {
  type: "spring" as const,
  stiffness: 180,
  damping: 22,
  mass: 0.6,
};

// Entrance animation without hardcoded scale constraints
const cardEntranceVariants: Variants = {
  hidden: (index: number) => ({
    opacity: 0,
    rotate: -6 + (index % 3) * 4,
    x: Math.sin(index * 1.2) * 40,
    y: Math.cos(index * 1.2) * 40,
    filter: "blur(12px)",
  }),
  visible: {
    opacity: 1,
    rotate: 0,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function ProjectCard({
  project,
  index,
  activeCard,
  setActiveCard,
}: {
  project: (typeof projects)[number];
  index: number;
  activeCard: number | null;
  setActiveCard: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const reducedMotion = useReducedMotion();

  const personalityIcons = {
    ai: Bot,
    voice: Zap,
    rag: Sparkles,
    cyber: Shield,
    vision: Eye,
    web: Cpu,
    code: Cpu,
  };

  const PersonalityIcon = personalityIcons[project.personality as keyof typeof personalityIcons] || Sparkles;

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsTouchDevice(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouchDevice || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const percentX = x / rect.width;
    const percentY = y / rect.height;

    setCursor({ x: percentX * 100, y: percentY * 100 });
  };

  const handleMouseEnter = () => {
    setHovered(true);
    setActiveCard(index);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setActiveCard(null);
    setCursor({ x: 50, y: 50 });
  };

  const isOtherCard = activeCard !== null && activeCard !== index;
  const isActive = activeCard === index;

  return (
    /* Outer Entrance Wrapper */
    <motion.div
      custom={index}
      variants={cardEntranceVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      style={{
        zIndex: isActive ? 50 : isOtherCard ? 10 : 20,
      }}
      className="relative"
    >
      {/* Inner Active/Hover Scaling Motion Wrapper */}
      <motion.div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          scale: isActive ? 1.18 : isOtherCard ? 0.94 : 1,
          y: isActive ? -10 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 24,
          mass: 0.6,
        }}
        className="relative w-full h-full"
      >
        {/* Glow effect when active */}
        <motion.div
          className="absolute -inset-4 rounded-3xl pointer-events-none"
          animate={{
            opacity: isActive ? 1 : 0,
            scale: isActive ? 1.50 : 0.78,
          }}
          transition={{ duration: 0.4 }}
          style={{
            background: `radial-gradient(circle, ${project.gradient.replace('20', '50')}, transparent 70%)`,
            filter: "blur(40px)",
          }}
        />

        {/* Main Card */}
        <div
          className={`
            group relative overflow-hidden rounded-2xl
            border transition-all duration-300
            ${isActive ? 'border-yellow-500/70 shadow-2xl shadow-yellow-600/20' : 'border-yellow-600/20'}
            bg-gradient-to-br from-gray-900 via-gray-950 to-black
          `}
          style={{
            boxShadow: isActive
              ? "0 30px 90px rgba(0,0,0,0.8), 0 0 60px rgba(234,179,8,0.15)"
              : "0 10px 30px rgba(0,0,0,0.3)",
          }}
        >
          {/* Spotlight effect */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-20"
            animate={{
              opacity: hovered && !reducedMotion && !isTouchDevice ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            style={{
              background: `radial-gradient(
                400px circle at ${cursor.x}% ${cursor.y}%,
                rgba(234,179,8,0.18),
                transparent 70%
              )`,
              mixBlendMode: "screen",
            }}
          />

          {/* Image Layer */}
          <div className="relative z-10 overflow-hidden aspect-video">
            <motion.div
              className="absolute inset-0"
              animate={{
                scale: hovered ? 1.06 : 1,
              }}
              transition={{ ...spring }}
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-[filter] duration-700"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <motion.div
              className="pointer-events-none absolute inset-0"
              animate={{ opacity: hovered ? 0.15 : 0 }}
              transition={{ duration: 0.5 }}
              style={{
                background: "linear-gradient(120deg, transparent 20%, rgba(234,179,8,0.15), transparent 80%)",
              }}
            />

            {/* Personality Badge */}
            <div className="absolute top-3 left-3 z-30 flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md px-3 py-1 border border-yellow-500/30">
              <PersonalityIcon className="w-3.5 h-3.5 text-yellow-400" />
              <span className="text-[10px] font-medium text-yellow-400/90 uppercase tracking-wider">
                {project.personality}
              </span>
            </div>

            {/* Corner Accents */}
            <div className="pointer-events-none absolute top-4 right-4 h-8 w-8 border-t-2 border-r-2 border-yellow-500/30" />
            <div className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-yellow-500/20" />
          </div>

          {/* Content Layer */}
          <div className="relative z-30 p-6">
            <motion.h3
              className="relative text-xl font-medium text-white mb-2 tracking-tight"
              animate={{
                color: isActive ? "#fbbf24" : "#ffffff",
              }}
              transition={{ duration: 0.2 }}
            >
              {project.title}

              <motion.span
                className="absolute left-0 bottom-[-4px] h-[2px] bg-gradient-to-r from-yellow-500 to-transparent"
                initial={{ width: 0 }}
                animate={{ width: hovered ? "50%" : 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.h3>

            <p className="text-gray-400 mb-4 leading-relaxed text-sm opacity-90">
              {project.description.length > 100 
                ? project.description.slice(0, 100) + "..." 
                : project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 bg-yellow-600/10 text-yellow-500 text-xs rounded-full border border-yellow-600/20 font-medium">
                {project.complexity}
              </span>

              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-yellow-600/10 text-yellow-500 text-[10px] rounded-full border border-yellow-600/20"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 3 && (
                <span className="px-2.5 py-1 text-yellow-500/50 text-[10px] rounded-full">
                  +{project.tags.length - 3}
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 z-40 relative">
              <MagneticButton
                href={project.github}
                variant="outline"
                icon={<Github className="w-4 h-4" />}
              >
                {project.private ? "Private" : "Code"}
              </MagneticButton>

              {project.live ? (
                <MagneticButton
                  href={project.live}
                  variant="primary"
                  icon={<ExternalLink className="w-4 h-4" />}
                >
                  Live Demo
                </MagneticButton>
              ) : (
                <Button
                  size="sm"
                  disabled
                  className="gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black opacity-40 rounded-lg cursor-not-allowed"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </Button>
              )}
            </div>
          </div>

          {/* Bottom Glow Line */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-500/80 to-transparent"
            animate={{
              width: hovered ? "100%" : "0%",
              opacity: hovered ? 1 : 0,
            }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

function MagneticButton({
  href,
  children,
  icon,
  variant,
}: {
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
  variant: "outline" | "primary";
}) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = () => {
      currentX.current += (targetX.current - currentX.current) * 0.14;
      currentY.current += (targetY.current - currentY.current) * 0.14;

      if (buttonRef.current) {
        buttonRef.current.style.transform = `translate3d(${currentX.current}px, ${currentY.current}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);

    targetX.current = clamp(x * 0.12, -5, 5);
    targetY.current = clamp(y * 0.12, -5, 5);
  };

  const handleLeave = () => {
    targetX.current = 0;
    targetY.current = 0;
  };

  const isPrimary = variant === "primary";

  return (
    <a
      ref={buttonRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={
        isPrimary
          ? `
            group/button relative inline-flex items-center justify-center gap-2
            overflow-hidden rounded-lg px-4 py-2 text-sm font-medium text-black
            bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500
            bg-[length:200%_100%]
            transition-all duration-300
            hover:shadow-[0_0_30px_rgba(234,179,8,0.25)]
            hover:bg-[position:100%_0]
          `
          : `
            group/button relative inline-flex items-center justify-center gap-2
            overflow-hidden rounded-lg border border-yellow-600/40 px-4 py-2
            text-sm font-medium text-yellow-400
            transition-all duration-300
            hover:border-yellow-400 hover:bg-yellow-500/10
            hover:shadow-[0_0_25px_rgba(234,179,8,0.1)]
          `
      }
    >
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {children}
      </span>

      <span
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/button:opacity-100 transition-opacity duration-300"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15), transparent 55%)",
        }}
      />
    </a>
  );
}

export function Projects() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden px-4 py-20 bg-gradient-to-b from-black via-gray-950 to-black"
    >
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 opacity-20 blur-[120px]"
          style={{
            background: "radial-gradient(circle, rgba(234,179,8,0.08), transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 h-[300px] w-[400px] opacity-10 blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(234,179,8,0.05), transparent 60%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 h-[300px] w-[400px] opacity-10 blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(234,179,8,0.05), transparent 60%)",
          }}
        />
      </div>

      {/* Golden Vertical Line */}
      <div className="absolute left-1/2 top-0 h-16 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-yellow-600/50 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-16 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block mb-4 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-1.5 text-xs font-medium text-yellow-400"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-3 h-3" />
                Portfolio
              </span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-medium tracking-tight">
              Featured{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mb-4 mt-4 h-1 rounded-full bg-gradient-to-r from-yellow-600 to-yellow-400"
            />

            <p className="mx-auto max-w-2xl text-gray-400">
              A selection of my recent work showcasing various technologies
              and problem-solving approaches
            </p>
          </div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              activeCard={activeCard}
              setActiveCard={setActiveCard}
            />
          ))}
        </div>
      </div>
    </section>
  );
}