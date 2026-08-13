import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Code2,
  Database,
  Layout,
  Server,
  Smartphone,
  Terminal,
  Sparkles,
} from "lucide-react";
import { useRef } from "react";

const skillCategories = [
  {
    icon: Layout,
    title: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Framer Motion",
      "Redux",
    ],
  },

  {
    icon: Server,
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "REST APIs",
      "JWT Authentication",
      "Socket.io",
      "WebSockets",
    ],
  },

  {
    icon: Database,
    title: "Databases & Cloud",
    skills: [
      "MongoDB",
      "MySQL",
      "SQLite",
      "Firebase",
      "Redis",
      "Docker",
      "GitHub",
      "Kaggle GPU",
    ],
  },

  {
    icon: Code2,
    title: "Programming Languages",
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "C++",
      "Java",
      "C",
      "x86 Assembly (8088)",
      "SQL",
    ],
  },

  {
    icon: Smartphone,
    title: "AI & Machine Learning",
    skills: [
      "PyTorch",
      "LangChain",
      "OpenAI API",
      "Google Gemini API",
      "RAG",
      "Prompt Engineering",
      "LLMs",
      "YOLOv11",
      "OpenCV",
      "Computer Vision",
      "Deep Learning",
      "NLP",
      "Tavily Search",
      "SwinIR",
      "Model Training",
      "Data Augmentation",
    ],
  },

  {
    icon: Terminal,
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "VS Code",
      "Postman",
      "Figma",
      "LiveKit",
      "Deepgram",
      "ElevenLabs",
      "CI/CD",
      "npm",
      "Vite",
    ],
  },
];

/* ------------------------------------------------ */
/* 3D TILT CARD */
/* ------------------------------------------------ */

function SkillCard({
  category,
  index,
}: {
  category: (typeof skillCategories)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [7, -7]),
    {
      stiffness: 180,
      damping: 20,
    }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-7, 7]),
    {
      stiffness: 180,
      damping: 20,
    }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const Icon = category.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{
        opacity: 0,
        y: 70,
        scale: 0.92,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
      }}
      className="group relative h-full"
    >
      {/* Animated outer glow */}

      <motion.div
        className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-yellow-600/0 via-yellow-500/40 to-yellow-600/0 opacity-0 blur-sm"
        whileHover={{
          opacity: 1,
        }}
        transition={{
          duration: 0.4,
        }}
      />

      {/* Card */}

      <div className="relative h-full overflow-hidden rounded-2xl border border-yellow-600/20 bg-gradient-to-br from-gray-900/95 via-gray-950/95 to-black/95 p-6 backdrop-blur-xl transition-all duration-500 group-hover:border-yellow-500/50">
        {/* Animated shine */}

        <motion.div
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-yellow-400/[0.08] to-transparent"
          whileHover={{
            translateX: "100%",
          }}
          transition={{
            duration: 0.9,
            ease: "easeInOut",
          }}
        />

        {/* Background radial glow */}

        <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-yellow-500/10 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-yellow-500/20" />

        <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-yellow-600/5 blur-3xl transition-all duration-700 group-hover:scale-150" />

        {/* Corner lines */}

        <div className="absolute right-0 top-0 h-16 w-16">
          <div className="absolute right-5 top-5 h-px w-8 bg-gradient-to-r from-transparent to-yellow-500/40" />
          <div className="absolute right-5 top-5 h-8 w-px bg-gradient-to-b from-yellow-500/40 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 h-16 w-16">
          <div className="absolute bottom-5 left-5 h-px w-8 bg-gradient-to-r from-yellow-500/30 to-transparent" />
          <div className="absolute bottom-5 left-5 h-8 w-px bg-gradient-to-t from-yellow-500/30 to-transparent" />
        </div>

        {/* Content */}

        <div className="relative z-10">
          {/* Icon */}

          <div className="mb-6 flex items-center justify-between">
            <motion.div
              whileHover={{
                rotate: 360,
                scale: 1.12,
              }}
              transition={{
                rotate: {
                  duration: 0.8,
                  ease: "easeInOut",
                },
                scale: {
                  duration: 0.25,
                },
              }}
              className="relative"
            >
              {/* Icon glow */}

              <motion.div
                className="absolute inset-0 rounded-xl bg-yellow-500/20 blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
              />

              <div className="relative rounded-xl border border-yellow-600/25 bg-gradient-to-br from-yellow-600/20 to-yellow-600/5 p-3 backdrop-blur-sm transition-all duration-500 group-hover:border-yellow-500/60 group-hover:bg-yellow-500/15">
                <Icon className="h-6 w-6 text-yellow-500 transition-all duration-500 group-hover:text-yellow-300" />
              </div>
            </motion.div>

            {/* Number */}

            <motion.span
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              transition={{
                delay: index * 0.1 + 0.4,
              }}
              className="font-mono text-xs text-yellow-600/30 transition-colors duration-300 group-hover:text-yellow-500/60"
            >
              0{index + 1}
            </motion.span>
          </div>

          {/* Title */}

          <h3 className="mb-5 text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-yellow-100">
            {category.title}
          </h3>

          {/* Animated divider */}

          <div className="mb-5 h-px w-full overflow-hidden bg-yellow-600/10">
            <motion.div
              className="h-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-transparent"
              initial={{
                width: "15%",
              }}
              whileHover={{
                width: "100%",
              }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
            />
          </div>

          {/* Skills */}

          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill, skillIndex) => (
              <motion.span
                key={skill}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  y: 8,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.1 + skillIndex * 0.035,
                }}
                viewport={{
                  once: true,
                }}
                whileHover={{
                  scale: 1.08,
                  y: -3,
                }}
                className="relative cursor-default overflow-hidden rounded-full border border-yellow-600/10 bg-gray-800/40 px-3 py-1.5 text-sm text-gray-300 backdrop-blur-sm transition-all duration-300 hover:border-yellow-500/50 hover:bg-yellow-500/10 hover:text-yellow-200 hover:shadow-[0_0_15px_rgba(234,179,8,0.12)]"
              >
                {/* Pill shine */}

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 hover:translate-x-full" />

                <span className="relative z-10">{skill}</span>
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------ */
/* FLOATING PARTICLES */
/* ------------------------------------------------ */

function FloatingParticles() {
  const particles = Array.from({ length: 35 });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((_, index) => {
        const size = index % 3 === 0 ? 3 : 2;

        return (
          <motion.div
            key={index}
            className="absolute rounded-full bg-yellow-500"
            style={{
              width: size,
              height: size,
              left: `${(index * 29) % 100}%`,
              top: `${(index * 47) % 100}%`,
              opacity: 0.15 + (index % 4) * 0.08,
              boxShadow: "0 0 10px rgba(234,179,8,0.5)",
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.15, 0.6, 0.15],
              scale: [0.8, 1.4, 0.8],
            }}
            transition={{
              duration: 4 + (index % 5),
              repeat: Infinity,
              delay: index * 0.12,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}

/* ------------------------------------------------ */
/* MAIN COMPONENT */
/* ------------------------------------------------ */

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black px-4 py-24 md:py-32"
    >
      {/* ------------------------------------------ */}
      {/* BACKGROUND */}
      {/* ------------------------------------------ */}

      <FloatingParticles />

      {/* Large animated golden orb */}

      <motion.div
        className="pointer-events-none absolute left-[-150px] top-[20%] h-[450px] w-[450px] rounded-full bg-yellow-600/[0.04] blur-[120px]"
        animate={{
          x: [0, 80, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="pointer-events-none absolute bottom-[10%] right-[-150px] h-[500px] w-[500px] rounded-full bg-yellow-500/[0.035] blur-[130px]"
        animate={{
          x: [0, -70, 0],
          y: [0, 50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234,179,8,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ------------------------------------------ */}
      {/* TOP GOLD LINE */}
      {/* ------------------------------------------ */}

      <div className="absolute left-1/2 top-0 h-24 w-px -translate-x-1/2 overflow-hidden">
        <motion.div
          className="h-full w-full bg-gradient-to-b from-transparent via-yellow-500 to-transparent"
          animate={{
            y: ["-100%", "100%"],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* ------------------------------------------ */}
      {/* CONTENT */}
      {/* ------------------------------------------ */}

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {/* Header */}

          <div className="mb-16 text-center">
            {/* Small label */}

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
              }}
              viewport={{
                once: true,
              }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-600/20 bg-yellow-600/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-yellow-500/80 backdrop-blur-sm"
            >
              <motion.span
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
              </motion.span>

              Technical Arsenal
            </motion.div>

            {/* Heading */}

            <motion.h2
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              viewport={{
                once: true,
              }}
              className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
            >
              Skills &{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Expertise
                </span>

                {/* Animated underline */}

                <motion.span
                  className="absolute -bottom-2 left-0 h-[2px] rounded-full bg-gradient-to-r from-yellow-600 via-yellow-300 to-transparent"
                  initial={{
                    width: 0,
                  }}
                  whileInView={{
                    width: "100%",
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.5,
                    ease: "easeOut",
                  }}
                  viewport={{
                    once: true,
                  }}
                />
              </span>
            </motion.h2>

            {/* Divider */}

            <div className="relative mx-auto mt-7 h-px w-32 overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </div>

            {/* Description */}

            <motion.p
              initial={{
                opacity: 0,
                y: 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
              }}
              viewport={{
                once: true,
              }}
              className="mx-auto mt-6 max-w-2xl text-gray-400"
            >
              A comprehensive toolkit for building modern applications,
              intelligent systems, and scalable digital experiences.
            </motion.p>
          </div>

          {/* -------------------------------------- */}
          {/* SKILL GRID */}
          {/* -------------------------------------- */}

          <div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            style={{
              perspective: "1200px",
            }}
          >
            {skillCategories.map((category, index) => (
              <SkillCard
                key={category.title}
                category={category}
                index={index}
              />
            ))}
          </div>

          {/* -------------------------------------- */}
          {/* BOTTOM STATUS */}
          {/* -------------------------------------- */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.5,
            }}
            viewport={{
              once: true,
            }}
            className="mt-12 flex justify-center"
          >
            <div className="flex items-center gap-3 rounded-full border border-yellow-600/10 bg-gray-900/40 px-5 py-2.5 text-xs text-gray-500 backdrop-blur-md">
              <motion.span
                className="h-2 w-2 rounded-full bg-yellow-500"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                }}
              />

              <span>
                Continuously learning · Building · Experimenting
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}