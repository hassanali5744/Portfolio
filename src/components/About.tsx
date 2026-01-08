import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 px-4 relative">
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
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl mb-4"
            >
              About <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">Me</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-1 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full"
            ></motion.div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative pl-6 border-l-2 border-yellow-600/30"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-yellow-600 rounded-full"></div>
                <p className="text-lg leading-relaxed text-gray-300">
                  I am a Computer Science undergraduate at FAST-NUCES specializing in high-performance software development and AI/ML Research. My expertise ranges from building RAG-based AI systems and Full-Stack web architectures to low-level systems programming in 8088 Assembly. I am passionate about optimizing complex algorithms and designing robust, data-driven applications that bridge the gap between the register level and the cloud.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="relative pl-6 border-l-2 border-yellow-600/30"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-yellow-600 rounded-full"></div>
                <p className="text-lg leading-relaxed text-gray-300">
                  My journey in tech started with curiosity about how things work under the hood.
                  Today, I specialize in building scalable web applications using modern
                  frameworks and best practices.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative pl-6 border-l-2 border-yellow-600/30"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-yellow-600 rounded-full"></div>
                <p className="text-lg leading-relaxed text-gray-300">
                  When I'm not coding, you'll find me exploring new technologies, contributing
                  to open source, or sharing knowledge through technical writing.
                </p>
              </motion.div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <StatCard number="10+" label="Projects Completed" delay={0.2} />
              <StatCard number="0.4+" label="Years Experience" delay={0.3} />
              <StatCard number="15+" label="Technologies" delay={0.4} />
              <StatCard number="100%" label="Dedication" delay={0.5} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ number, label, delay }: { number: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="relative bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 rounded-xl p-6 text-center overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-600/10 rounded-full blur-2xl group-hover:bg-yellow-600/20 transition-colors"></div>
      <div className="relative z-10">
        <div className="text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-br from-yellow-400 to-yellow-600 mb-2">
          {number}
        </div>
        <div className="text-sm text-gray-400">{label}</div>
      </div>
    </motion.div>
  );
}