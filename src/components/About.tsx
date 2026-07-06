import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-20 bg-gradient-to-b from-transparent via-yellow-600 to-transparent"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <div className="text-center mb-16">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl mb-4">
              About <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">Me</span>
            </motion.h2>
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} className="h-1 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full"></motion.div>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div className="space-y-4">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="glass-panel rounded-3xl p-7">
                <p className="text-lg leading-relaxed text-gray-300">
                  I’m a Computer Science undergraduate at FAST-NUCES focused on building elegant AI products and dependable software systems. My work spans RAG-based assistants, voice agents, full-stack web platforms, and low-level systems programming.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="glass-panel rounded-3xl p-7">
                <p className="text-lg leading-relaxed text-gray-300">
                  I enjoy turning ambitious ideas into practical applications by combining strong engineering fundamentals with thoughtful product design and modern AI tooling.
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <StatCard number="17+" label="Projects Completed" delay={0.2} />
              <StatCard number="0.7+" label="Years Experience" delay={0.3} />
              <StatCard number="25+" label="Technologies" delay={0.4} />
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
      className="relative overflow-hidden rounded-2xl border border-yellow-600/20 bg-gradient-to-br from-gray-900 to-black p-6 text-center group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
      <div className="absolute top-0 right-0 h-20 w-20 rounded-full bg-yellow-600/10 blur-2xl transition-colors group-hover:bg-yellow-600/20"></div>
      <div className="relative z-10">
        <div className="mb-2 text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-br from-yellow-400 to-yellow-600">{number}</div>
        <div className="text-sm text-gray-400">{label}</div>
      </div>
    </motion.div>
  );
}