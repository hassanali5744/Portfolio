import { motion } from "framer-motion";
import { Code2, Database, Layout, Server, Smartphone, Terminal } from "lucide-react";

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

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 relative bg-gradient-to-b from-black via-gray-950 to-black">
      {/* Golden accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-20 bg-gradient-to-b from-transparent via-yellow-600 to-transparent"></div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">
              Skills & <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">Expertise</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern applications
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="relative bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 rounded-xl p-6 group overflow-hidden"
              >
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Corner decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-600/5 rounded-full blur-2xl group-hover:bg-yellow-600/10 transition-colors"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-gradient-to-br from-yellow-600/20 to-yellow-600/5 rounded-lg border border-yellow-600/20 group-hover:border-yellow-600/40 transition-colors">
                      <category.icon className="w-6 h-6 text-yellow-600" />
                    </div>
                    <h3 className="text-xl">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gray-800/50 text-gray-300 text-sm rounded-full border border-yellow-600/10 hover:border-yellow-600/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}