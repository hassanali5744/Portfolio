import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Sparkles, Brain, Users, ChevronDown, Code, Rocket, Zap, Target } from "lucide-react";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Scroll progress for the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Track current step (0-6)
  const [currentStep, setCurrentStep] = useState(0);
  const [showAll, setShowAll] = useState(false);

  // Steps for the animation
  const steps = [
    { id: 0, content: "header", label: "About Me" },
    { id: 1, content: "paragraph1", label: "Introduction" },
    { id: 2, content: "paragraph2", label: "What Drives Me" },
    { id: 3, content: "cards", label: "Skills" },
    { id: 4, content: "stat1", label: "17+ Projects" },
    { id: 5, content: "stat2", label: "0.7+ Experience" },
    { id: 6, content: "stat3", label: "25+ Technologies" },
    { id: 7, content: "stat4", label: "100% Satisfaction" },
  ];

  // Update current step based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((value) => {
      // Map scroll progress to steps (0 to 8)
      const step = Math.floor(value * (steps.length + 1));
      const newStep = Math.min(step, steps.length - 1);
      
      if (newStep !== currentStep) {
        setCurrentStep(newStep);
      }
      
      // Check if we've reached the end
      if (value >= 0.92) {
        setShowAll(true);
      } else {
        setShowAll(false);
      }
    });
    
    return () => unsubscribe();
  }, [scrollYProgress, currentStep]);

  // Helper to check if a step is active
  const isActive = (stepId: number) => {
    if (showAll) return false;
    return currentStep === stepId;
  };

  // Helper to check if step is completed
  const isCompleted = (stepId: number) => {
    if (showAll) return false;
    return currentStep > stepId;
  };

  // Helper to check if step is upcoming
  const isUpcoming = (stepId: number) => {
    if (showAll) return false;
    return currentStep < stepId;
  };

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative min-h-[220vh]"
    >
      {/* Sticky container */}
      <div className="sticky top-0 h-screen overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-600/5 via-transparent to-transparent" />
        
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-600/5 rounded-full blur-3xl" />

        <div className="h-full flex items-center justify-center px-4">
          <div className="max-w-6xl w-full mx-auto relative">
            
            {/* Progress bar */}
            <motion.div
              style={{
                width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
              }}
              className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-full"
            />

            {/* Step Counter */}
            <motion.div
              className="absolute top-0 right-0 text-xs text-gray-500"
              style={{
                opacity: useTransform(scrollYProgress, [0, 0.1], [0, 0.5])
              }}
            >
              {!showAll ? `${currentStep + 1}/${steps.length}` : "Complete"}
            </motion.div>

            {/* Content Container */}
            <div className="relative min-h-[500px] flex items-center justify-center">
              
              {/* HEADER - Step 0 */}
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center"
                animate={{
                  opacity: isActive(0) ? 1 : (isCompleted(0) ? 0 : 0),
                  scale: isActive(0) ? 1 : (isCompleted(0) ? 0.8 : 0.8),
                  y: isActive(0) ? 0 : (isCompleted(0) ? -50 : 50)
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ pointerEvents: "none" }}
              >
                <div className="text-center">
                  <h2 className="text-5xl md:text-7xl font-bold mb-4">
                    About{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">
                      Me
                    </span>
                  </h2>
                  <div className="h-1 w-32 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full" />
                </div>
              </motion.div>

              {/* PARAGRAPH 1 - Step 1 */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center px-8"
                animate={{
                  opacity: isActive(1) ? 1 : (isCompleted(1) ? 0 : 0),
                  x: isActive(1) ? 0 : (isCompleted(1) ? 50 : -50),
                  scale: isActive(1) ? 1 : (isCompleted(1) ? 0.9 : 0.9)
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ pointerEvents: "none" }}
              >
                <div className="glass-panel rounded-3xl p-8 md:p-10 border border-yellow-600/10 max-w-2xl">
                  <div className="h-0.5 w-12 bg-yellow-600 mb-4" />
                  <p className="text-lg md:text-xl leading-relaxed text-gray-300">
                    I'm a Computer Science undergraduate at FAST-NUCES focused on building elegant AI products and dependable software systems.
                  </p>
                </div>
              </motion.div>

              {/* PARAGRAPH 2 - Step 2 */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center px-8"
                animate={{
                  opacity: isActive(2) ? 1 : (isCompleted(2) ? 0 : 0),
                  x: isActive(2) ? 0 : (isCompleted(2) ? 50 : -50),
                  scale: isActive(2) ? 1 : (isCompleted(2) ? 0.9 : 0.9)
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ pointerEvents: "none" }}
              >
                <div className="glass-panel rounded-3xl p-8 md:p-10 border border-yellow-600/10 max-w-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-yellow-500" />
                    <span className="text-yellow-500 font-medium">What drives me</span>
                  </div>
                  <p className="text-lg md:text-xl leading-relaxed text-gray-300">
                    I enjoy turning ambitious ideas into practical applications by combining strong engineering fundamentals with thoughtful product design and modern AI tooling.
                  </p>
                </div>
              </motion.div>

              {/* SKILLS CARDS - Step 3 */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center px-8"
                animate={{
                  opacity: isActive(3) ? 1 : (isCompleted(3) ? 0 : 0),
                  scale: isActive(3) ? 1 : (isCompleted(3) ? 0.9 : 0.9),
                  y: isActive(3) ? 0 : (isCompleted(3) ? -30 : 30)
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ pointerEvents: "none" }}
              >
                <div className="grid grid-cols-2 gap-6 max-w-md">
                  {[
                    { icon: Brain, label: "AI/ML", color: "from-purple-400 to-purple-600", desc: "Machine Learning & AI" },
                    { icon: Users, label: "Team Player", color: "from-blue-400 to-blue-600", desc: "Collaboration & Leadership" }
                  ].map((item) => (
                    <motion.div
                      key={item.label}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="glass-panel rounded-2xl p-6 border border-yellow-600/10 text-center"
                    >
                      <item.icon className={`w-10 h-10 mx-auto mb-3 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`} />
                      <div className="text-lg font-semibold text-white mb-1">{item.label}</div>
                      <div className="text-sm text-gray-400">{item.desc}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* STATS - Individual steps (4-7) */}
              {[
                { id: 4, number: "17+", label: "Projects Completed", color: "from-yellow-400 to-yellow-600" },
                { id: 5, number: "0.7+", label: "Years Experience", color: "from-blue-400 to-blue-600" },
                { id: 6, number: "25+", label: "Technologies", color: "from-green-400 to-green-600" },
                { id: 7, number: "100%", label: "Satisfaction", color: "from-purple-400 to-purple-600" }
              ].map((stat) => (
                <motion.div
                  key={stat.id}
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{
                    opacity: isActive(stat.id) ? 1 : (isCompleted(stat.id) ? 0 : 0),
                    scale: isActive(stat.id) ? 1 : (isCompleted(stat.id) ? 0.8 : 0.8),
                    rotate: isActive(stat.id) ? 0 : (isCompleted(stat.id) ? 10 : -10)
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  style={{ pointerEvents: "none" }}
                >
                  <div className="text-center">
                    <motion.div
                      animate={{
                        scale: isActive(stat.id) ? [0.5, 1.2, 1] : 1
                      }}
                      transition={{ duration: 0.6 }}
                      className={`text-8xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${stat.color} mb-3`}
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-2xl md:text-3xl text-gray-300">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* SHOW ALL - Final state with perfect arrangement */}
              {showAll && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full max-w-5xl mx-auto grid md:grid-cols-2 gap-6 p-4 max-h-[80vh] overflow-y-auto"
                >
                  {/* Left Column */}
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="glass-panel rounded-2xl p-6 border border-yellow-600/10">
                      <h2 className="text-2xl md:text-3xl font-bold">
                        About{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">
                          Me
                        </span>
                      </h2>
                      <div className="h-0.5 w-16 bg-yellow-600 mt-2" />
                    </div>

                    {/* Bio */}
                    <div className="glass-panel rounded-2xl p-5 border border-yellow-600/10">
                      <p className="text-sm md:text-base leading-relaxed text-gray-300">
                        Computer Science undergraduate at FAST-NUCES building elegant AI products and dependable software systems.
                      </p>
                    </div>

                    {/* What Drives Me */}
                    <div className="glass-panel rounded-2xl p-5 border border-yellow-600/10">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-yellow-500" />
                        <span className="text-yellow-500 font-medium text-sm">What drives me</span>
                      </div>
                      <p className="text-sm md:text-base leading-relaxed text-gray-300">
                        Turning ambitious ideas into practical applications with strong engineering fundamentals.
                      </p>
                    </div>

                    {/* Skills Cards */}
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: Brain, label: "AI/ML", color: "from-purple-400 to-purple-600" },
                        { icon: Users, label: "Team Player", color: "from-blue-400 to-blue-600" },
                        { icon: Code, label: "Full-Stack", color: "from-green-400 to-green-600" },
                        { icon: Rocket, label: "Innovation", color: "from-orange-400 to-orange-600" }
                      ].map((item) => (
                        <div key={item.label} className="glass-panel rounded-xl p-4 border border-yellow-600/10 text-center hover:border-yellow-600/30 transition-all">
                          <item.icon className={`w-6 h-6 mx-auto mb-2 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`} />
                          <span className="text-xs text-gray-400">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - All Stats */}
                  <div className="grid grid-cols-2 gap-4 content-start">
                    {[
                      { number: "17+", label: "Projects Completed", color: "from-yellow-400 to-yellow-600", icon: Rocket },
                      { number: "0.7+", label: "Years Experience", color: "from-blue-400 to-blue-600", icon: Zap },
                      { number: "25+", label: "Technologies", color: "from-green-400 to-green-600", icon: Code },
                      { number: "100%", label: "Satisfaction", color: "from-purple-400 to-purple-600", icon: Target }
                    ].map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <motion.div
                          key={stat.label}
                          whileHover={{ scale: 1.05, y: -5 }}
                          className="glass-panel rounded-2xl p-5 border border-yellow-600/20 text-center group transition-all hover:border-yellow-600/40"
                        >
                          <Icon className={`w-8 h-8 mx-auto mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent opacity-60 group-hover:opacity-100 transition-opacity`} />
                          <div className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${stat.color} mb-1`}>
                            {stat.number}
                          </div>
                          <div className="text-xs md:text-sm text-gray-400">{stat.label}</div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Scroll Indicator */}
              {!showAll && (
                <motion.div
                  animate={{
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center"
                >
                  <p className="text-xs text-gray-500 tracking-wider">SCROLL TO CONTINUE</p>
                  <ChevronDown className="w-5 h-5 text-gray-500 mx-auto mt-1 animate-bounce" />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}