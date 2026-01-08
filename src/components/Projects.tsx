import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    title: "Cyber-Crux",
    description: "A cybersecurity-focused chatbot powered by Google’s Gemini; answers security questions, explains threats, and provides best-practice guidance.",
    image: "/pic5.png",
    tags: ["JavaScript", "Google Gemini", "Security", "Node.js", "Express", "React","Socket.io","SQLite"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
    private: true,
  },
  {
    title: "RAG-Tavily-Chatbot",
    description: "Python-based chatbot implementing Retrieval-Augmented Generation for accurate, context-aware responses.",
    image: "/pic4.png",
    tags: ["Python", "RAG", "NLP", "Machine Learning", "Flask","SQLite"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
  },
  {
    title: "Qalbiyah_Web",
    description: "Web-based frontend version of the Qalbiyah concept with a focus on layout, components, and user-friendly design.",
    image: "/pic10.png",
    tags: ["HTML", "CSS", "JavaScript","React","TailwindCSS","Figma"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
  },
  {
    title: "Sudoku",
    description: "A logic-based Sudoku game implemented in Assembly Language with input validation and efficient low-level logic.",
    image: "/pic6.png",
    tags: ["Assembly"," Logic", "Game Development",],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "High",
  },
  {
    title: "Solitaire-Game",
    description: "Console-based C++ implementation of Klondike Solitaire featuring card movement rules and foundation piles.",
    image: "/pic3.png",
    tags: ["C++", "Game Development", "OOP", "Data Structures"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Medium",
  },
  {
    title: "Social-Sphere-APP",
    description: "Console-based social networking application with account creation, posting, and friend management.",
    image: "/pic7.png",
    tags: ["C++"," OOP", "Data Structures", "File Handling"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Medium",
  },
  {
    title: "Time-Table-Maker",
    description: "Utility to create and manage weekly schedules with optional Excel export support.",
    image: "/pic8.png",
    tags: ["C++", "Python", "JavaScript"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Medium",
  },
  {
    title: "BRICK-BREAKER-GAME",
    description: "Classic Brick Breaker game implementation showcasing collision detection and game logic in C++.",
    image: "/pic9.png",
    tags: ["C++"],
    github: "https://github.com/hassanali5744",
    live: "",
    complexity: "Medium",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 relative">
      {/* Golden accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-20 bg-gradient-to-b from-transparent via-yellow-600 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">
              Featured <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">Projects</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A selection of my recent work showcasing various technologies and problem-solving approaches
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 rounded-xl overflow-hidden"
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative overflow-hidden aspect-video">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  
                  {/* Golden corner accent */}
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-yellow-600/50"></div>
                </div>
                
                <div className="p-6 relative">
                  <h3 className="text-2xl mb-2 group-hover:text-yellow-500 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-yellow-600/10 text-yellow-500 text-sm rounded-full border border-yellow-600/20">
                        Complexity: {project.complexity}
                      </span>

                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-yellow-600/10 text-yellow-500 text-sm rounded-full border border-yellow-600/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.image ? (
                      <span className="text-sm text-gray-400">Image ready</span>
                    ) : (
                      <span className="text-sm text-gray-500 italic">Image placeholder</span>
                    )}
                  </div>

                  <div className="flex gap-3">
                    {project.private ? (
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm" className="gap-2 border-yellow-600/50 text-yellow-600 hover:bg-yellow-600/10">
                          <Github className="w-4 h-4" />
                          Private — Profile
                        </Button>
                      </a>
                    ) : (
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm" className="gap-2 border-yellow-600/50 text-yellow-600 hover:bg-yellow-600/10">
                          <Github className="w-4 h-4" />
                          Code
                        </Button>
                      </a>
                    )}

                    {project.live ? (
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black">
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </Button>
                      </a>
                    ) : (
                      <Button size="sm" className="gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black" disabled>
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </Button>
                    )}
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