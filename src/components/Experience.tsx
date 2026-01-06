import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const experiences = [
  {
    type: "work",
    title: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2023 - Present",
    description: "Leading development of scalable web applications, mentoring junior developers, and implementing best practices.",
    achievements: [
      "Reduced app load time by 40% through optimization",
      "Led a team of 5 developers on major project",
      "Implemented CI/CD pipeline reducing deployment time by 60%",
    ],
  },
  {
    type: "work",
    title: "Full Stack Developer",
    company: "Digital Solutions Co.",
    period: "2021 - 2023",
    description: "Developed and maintained multiple client projects using React, Node.js, and cloud technologies.",
    achievements: [
      "Built 15+ production applications",
      "Improved code quality with testing coverage to 85%",
      "Mentored 3 junior developers",
    ],
  },
];

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    period: "2017 - 2021",
    description: "Graduated with honors. Focused on software engineering, algorithms, and data structures.",
    highlights: [
      "GPA: 3.8/4.0",
      "Dean's List all semesters",
      "Led university coding club",
    ],
  },
  {
    degree: "Full Stack Web Development Bootcamp",
    institution: "Code Academy",
    period: "2020",
    description: "Intensive program covering modern web development technologies and best practices.",
    highlights: [
      "Top 5% of class",
      "Built 10+ full-stack projects",
      "Graduated with distinction",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 relative bg-gradient-to-b from-black via-gray-950 to-black">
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
              Experience & <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">Education</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              My professional journey and academic background
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Work Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-yellow-600/20 to-yellow-600/5 rounded-lg border border-yellow-600/30">
                  <Briefcase className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-2xl">Work Experience</h3>
              </div>
              
              <div className="space-y-6 relative">
                {/* Timeline line */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-600 via-yellow-600/50 to-transparent"></div>
                
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative pl-8"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-2 w-3 h-3 bg-yellow-600 rounded-full -translate-x-[5px] shadow-[0_0_10px_rgba(218,165,32,0.5)]"></div>
                    
                    <div className="bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 rounded-xl p-6 hover:border-yellow-600/40 transition-colors">
                      <h4 className="text-xl mb-1">{exp.title}</h4>
                      <p className="text-yellow-500 mb-2">{exp.company}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <p className="text-gray-400 mb-3">{exp.description}</p>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
                            <span className="text-yellow-600 mt-1">▹</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-yellow-600/20 to-yellow-600/5 rounded-lg border border-yellow-600/30">
                  <GraduationCap className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-2xl">Education</h3>
              </div>
              
              <div className="space-y-6 relative">
                {/* Timeline line */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-600 via-yellow-600/50 to-transparent"></div>
                
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative pl-8"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-2 w-3 h-3 bg-yellow-600 rounded-full -translate-x-[5px] shadow-[0_0_10px_rgba(218,165,32,0.5)]"></div>
                    
                    <div className="bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 rounded-xl p-6 hover:border-yellow-600/40 transition-colors">
                      <h4 className="text-xl mb-1">{edu.degree}</h4>
                      <p className="text-yellow-500 mb-2">{edu.institution}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                      <p className="text-gray-400 mb-3">{edu.description}</p>
                      <ul className="space-y-1">
                        {edu.highlights.map((highlight, i) => (
                          <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
                            <span className="text-yellow-600 mt-1">▹</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
