import { motion, useScroll, useTransform, AnimatePresence, type Variants } from "framer-motion";
import { useRef, useState, useEffect, useCallback, type ElementType } from "react";
import { 
  Briefcase, GraduationCap, Calendar, Award, 
  Users, Zap, BookOpen, ChevronLeft, ChevronRight, 
  Compass, Quote, Play, Pause, RotateCcw
} from "lucide-react";

interface BaseChapter {
  type: "work" | "education";
  period: string;
  description: string;
  detailedText: string;
  icon: ElementType;
  color: string;
  chapter: string;
  page: number;
  iconBg: string;
}

interface WorkExperience extends BaseChapter {
  type: "work";
  title: string;
  company: string;
  achievements: string[];
}

interface EducationExperience extends BaseChapter {
  type: "education";
  degree: string;
  institution: string;
  highlights: string[];
}

type ChapterItem = WorkExperience | EducationExperience;

const experiences: WorkExperience[] = [
  {
    type: "work",
    title: "AI Voice Intern",
    company: "Dravis Studio, Lahore",
    period: "July 2026 - Present",
    description: "Developing AI voice applications using modern speech and large language model technologies.",
    achievements: [
      "Built and integrated speech-to-text, text-to-speech, and real-time voice agent solutions.",
      "Designed conversational AI workflows with prompt engineering and API integrations.",
      "Optimized accuracy, latency, and user experience through testing and deployment.",
    ],
    detailedText: "During my time at Dravis Studio, I've been at the forefront of AI voice technology innovation. Working with cutting-edge speech recognition and synthesis models, I've developed systems that can understand and respond to natural language with remarkable accuracy. My work involves fine-tuning large language models for specific voice applications, implementing real-time audio processing pipelines, and creating seamless user experiences that feel genuinely conversational.",
    icon: Zap,
    color: "from-purple-400 to-purple-600",
    chapter: "Chapter I",
    page: 1,
    iconBg: "bg-purple-500/20",
  },
  {
    type: "work",
    title: "AI & Software Development Intern",
    company: "Satyron Private Limited, Lahore",
    period: "March 2026 - June 2026",
    description: "Developed and tested AI-powered applications using Python and modern AI frameworks.",
    achievements: [
      "Built and evaluated machine learning models through data preprocessing, training, and performance optimization.",
      "Worked with REST APIs and integrated AI features into software solutions.",
    ],
    detailedText: "At Satyron, I immersed myself in the full lifecycle of AI-powered software development. I worked extensively with Python-based ML frameworks, building models that could analyze and predict patterns from complex datasets. My responsibilities included data preprocessing, feature engineering, model training, and performance optimization. I also developed robust API integrations that allowed these AI capabilities to be seamlessly embedded into existing software products.",
    icon: Users,
    color: "from-blue-400 to-blue-600",
    chapter: "Chapter II",
    page: 2,
    iconBg: "bg-blue-500/20",
  },
  {
    type: "work",
    title: "AI & ML Intern",
    company: "NETSOL Technologies, Lahore",
    period: "August 2025 - September 2025",
    description: "Developed deep learning models for satellite image datasets and improved model performance through extensive experimentation.",
    achievements: [
      "Performed image preprocessing and augmentation to improve model generalization.",
      "Optimized hyperparameters and achieved up to 78% classification accuracy.",
    ],
    detailedText: "My internship at NETSOL was a deep dive into the world of computer vision and deep learning. I worked with large-scale satellite image datasets, implementing state-of-the-art convolutional neural networks for image classification and segmentation. The challenge was immense—dealing with varying image qualities, different lighting conditions, and the need for high accuracy in real-world applications.",
    icon: Award,
    color: "from-green-400 to-green-600",
    chapter: "Chapter III",
    page: 3,
    iconBg: "bg-green-500/20",
  },
];

const education: EducationExperience[] = [
  {
    type: "education",
    degree: "Bachelor of Science in Computer Science",
    institution: "FAST-NUCES, Lahore",
    period: "2023 - August 2027",
    description: "Expected graduation in August 2027 with coursework in data structures, algorithms, systems programming, machine learning, and databases.",
    highlights: [
      "Relevant coursework in data structures, algorithm design, systems programming, and machine learning",
      "Strong foundation in software engineering, AI, and problem solving",
    ],
    detailedText: "My academic journey at FAST-NUCES has been a transformative experience that has shaped my understanding of computer science and artificial intelligence. The rigorous curriculum has covered everything from fundamental data structures and algorithms to advanced topics in machine learning and distributed systems. I've had the opportunity to work on challenging projects, collaborate with talented peers, and learn from experienced faculty members.",
    icon: GraduationCap,
    color: "from-yellow-400 to-yellow-600",
    chapter: "Chapter IV",
    page: 4,
    iconBg: "bg-yellow-500/20",
  },
];

// Enhanced page flip animation variants with 3D effect
const pageFlipVariants: Variants = {
  initial: (direction: number) => ({
    rotateY: direction > 0 ? -180 : 180,
    opacity: 0.3,
    scale: 0.92,
    x: direction > 0 ? -60 : 60,
    z: -100,
  }),
  animate: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    x: 0,
    z: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    }
  },
  exit: (direction: number) => ({
    rotateY: direction < 0 ? -180 : 180,
    opacity: 0.3,
    scale: 0.92,
    x: direction < 0 ? -60 : 60,
    z: -100,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    }
  })
};

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoFlipRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isHoveringLeft, setIsHoveringLeft] = useState(false);
  const [isHoveringRight, setIsHoveringRight] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHoveringBook, setIsHoveringBook] = useState(false);
  
  const chapters: ChapterItem[] = [...experiences, ...education];
  const totalPages = chapters.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const currentChapter = (chapters[currentPage] ?? chapters[0]) as ChapterItem;

  // Auto-flip pages
  useEffect(() => {
    if (isAutoPlaying && !isFlipping && !isHoveringBook) {
      autoFlipRef.current = setInterval(() => {
        if (currentPage < totalPages - 1) {
          handlePageTurn(1);
        } else {
          // Reset to first page when reaching the end
          setDirection(-1);
          setIsFlipping(true);
          setCurrentPage(0);
          setTimeout(() => setIsFlipping(false), 800);
        }
      }, 4000);
    } else {
      if (autoFlipRef.current) {
        clearInterval(autoFlipRef.current);
        autoFlipRef.current = null;
      }
    }

    return () => {
      if (autoFlipRef.current) {
        clearInterval(autoFlipRef.current);
        autoFlipRef.current = null;
      }
    };
  }, [isAutoPlaying, isFlipping, isHoveringBook, currentPage, totalPages]);

  const handlePageTurn = useCallback((newDirection: number) => {
    setCurrentPage((prevPage) => {
      const newPage = prevPage + newDirection;
      if (newPage >= 0 && newPage < totalPages && !isFlipping) {
        setDirection(newDirection);
        setIsFlipping(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setIsFlipping(false), 800);
        return newPage;
      }
      return prevPage;
    });
  }, [totalPages, isFlipping]);

  // Clean up timers
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (autoFlipRef.current) clearInterval(autoFlipRef.current);
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePageTurn(-1);
      if (e.key === 'ArrowRight') handlePageTurn(1);
      if (e.key === ' ') {
        e.preventDefault();
        setIsAutoPlaying(!isAutoPlaying);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePageTurn, isAutoPlaying]);

  // Safe property resolution
  const IconComponent = currentChapter?.icon || Briefcase;
  const iconBgClass = currentChapter?.iconBg || "bg-yellow-500/20";
  const titleText = currentChapter.type === "work" ? currentChapter.title : currentChapter.degree;
  const subtitleText = currentChapter.type === "work" ? currentChapter.company : currentChapter.institution;
  const itemsList = currentChapter.type === "work" ? currentChapter.achievements : currentChapter.highlights;

  // Progress percentage
  const progress = ((currentPage + 1) / totalPages) * 100;

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="min-h-screen py-12 px-4 relative overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -50, 100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 50, 0],
            y: [0, 50, -100, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl"
        />
        
        {/* Book Texture */}
        <div className="absolute inset-0 opacity-5" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fbbf24' fill-opacity='0.1'%3E%3Cpath d='M30 0L60 30L30 60L0 30L30 0z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Golden accent */}
      <motion.div 
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-16 bg-gradient-to-b from-transparent via-yellow-600 to-transparent origin-top"
      />
      
      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <motion.div
          style={{ opacity: bgOpacity }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            className="inline-block mb-3 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-1.5 text-xs font-medium text-yellow-400"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-3 h-3" />
              My Journey
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-light tracking-wide"
          >
            <span className="text-gray-400">The</span>{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 font-medium">
              Story
            </span>
            <span className="text-gray-400"> of My</span>{" "}
            <span className="text-white font-medium">Career</span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="h-0.5 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full mt-3"
          />
        </motion.div>

        {/* Book Container */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHoveringBook(true)}
          onMouseLeave={() => setIsHoveringBook(false)}
        >
          {/* Book Spine */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-600/20 via-yellow-600/10 to-transparent -translate-x-1/2 pointer-events-none" />
          
          {/* Controls Bar */}
          <div className="flex items-center justify-between mb-4">
            {/* Page Counter with Progress */}
            <div className="flex items-center gap-3">
              <motion.span 
                className="text-xs text-gray-500 font-mono"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {String(currentPage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
              </motion.span>
              <div className="w-24 h-0.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Auto-Play Controls */}
            <div className="flex items-center gap-2">
              <motion.button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="p-1.5 rounded-lg border border-yellow-600/20 text-yellow-500 hover:bg-yellow-600/10 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title={isAutoPlaying ? "Pause auto-flip" : "Resume auto-flip"}
              >
                {isAutoPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </motion.button>
              <motion.button
                onClick={() => {
                  setDirection(-1);
                  setIsFlipping(true);
                  setCurrentPage(0);
                  setTimeout(() => setIsFlipping(false), 800);
                }}
                className="p-1.5 rounded-lg border border-yellow-600/20 text-yellow-500/50 hover:bg-yellow-600/10 hover:text-yellow-500 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: -180 }}
                whileTap={{ scale: 0.9 }}
                title="Reset to beginning"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>

          {/* Book Pages - With Enhanced Page Flip Effect */}
          <div className="relative [perspective:1500px] min-h-[550px] md:min-h-[600px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={pageFlipVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="absolute inset-0"
                style={{
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  transformOrigin: direction > 0 ? "left" : "right",
                }}
              >
                {/* Page Shadow/Depth Effect */}
                <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_100px_rgba(0,0,0,0.4)] pointer-events-none" />
                <div className="absolute inset-0 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] pointer-events-none" />
                
                {/* Page Flip Shadow - Creates depth during flip */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background: `linear-gradient(to ${direction > 0 ? 'left' : 'right'}, rgba(0,0,0,0.4), transparent 60%)`,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Main Page Content */}
                <div className={`
                  relative rounded-2xl p-6 md:p-8 
                  border 
                  bg-gradient-to-br from-gray-900/95 via-gray-950/95 to-black/95
                  backdrop-blur-xl
                  shadow-2xl
                  min-h-[500px] md:min-h-[550px]
                  ${currentChapter?.type === 'education' ? 'border-yellow-600/30' : 'border-yellow-600/20'}
                `}>
                  {/* Page Number with Chapter */}
                  <div className="absolute top-4 right-6 flex items-center gap-2 text-xs text-gray-600 font-mono">
                    <span className="text-yellow-600/50">{currentChapter?.chapter || "Chapter"}</span>
                    <span className="text-gray-700">•</span>
                    <span>{String(currentChapter?.page || 1).padStart(2, '0')}</span>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start gap-4">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ 
                          delay: 0.2, 
                          duration: 0.6,
                          type: "spring",
                          stiffness: 200
                        }}
                        className={`p-3 rounded-xl ${iconBgClass} border border-yellow-600/20`}
                      >
                        <IconComponent className="w-6 h-6 text-yellow-400" />
                      </motion.div>
                      <div className="flex-1">
                        <motion.h3 
                          className="text-xl md:text-2xl font-medium text-white"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          {titleText}
                        </motion.h3>
                        <motion.p 
                          className="text-yellow-500 text-sm"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          {subtitleText}
                        </motion.p>
                      </div>
                    </div>

                    {/* Period with animated calendar */}
                    <motion.div 
                      className="flex items-center gap-2 text-sm text-gray-400"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Calendar className="w-4 h-4 text-yellow-600" />
                      <span>{currentChapter?.period || ""}</span>
                    </motion.div>

                    {/* Quote/Description */}
                    {currentChapter?.description && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.45 }}
                        className="relative"
                      >
                        <Quote className="w-4 h-4 text-yellow-600/50 absolute -top-1 -left-1" />
                        <p className="text-gray-400 text-sm leading-relaxed pl-6 pt-1">
                          {currentChapter.description}
                        </p>
                      </motion.div>
                    )}

                    {/* Detailed Rich Text */}
                    {currentChapter?.detailedText && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="bg-yellow-600/5 rounded-xl p-4 border border-yellow-600/10 hover:border-yellow-600/20 transition-colors duration-300"
                      >
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {currentChapter.detailedText}
                        </p>
                      </motion.div>
                    )}

                    {/* Achievements / Highlights with icons */}
                    {itemsList && itemsList.length > 0 && (
                      <motion.div 
                        className="space-y-1.5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        {itemsList.map((item: string, i: number) => (
                          <motion.div
                            key={i}
                            className="flex items-start gap-2 text-sm text-gray-400"
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 + i * 0.05 }}
                          >
                            <motion.span 
                              className="text-yellow-600 mt-0.5"
                              animate={{
                                scale: [1, 1.3, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.3,
                              }}
                            >
                              ◆
                            </motion.span>
                            <span>{item}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}

                    {/* Decorative Corners */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-yellow-600/20" />
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-yellow-600/20" />
                    
                    {/* Page Glow Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      animate={{
                        opacity: [0, 0.05, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{
                        background: `radial-gradient(circle at 50% 50%, rgba(234,179,8,0.1), transparent 70%)`,
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Page Turn Hotspots - Left */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-1/3 cursor-pointer z-10 rounded-l-2xl"
              onMouseEnter={() => setIsHoveringLeft(true)}
              onMouseLeave={() => setIsHoveringLeft(false)}
              onClick={() => handlePageTurn(-1)}
              whileHover={{ backgroundColor: "rgba(234,179,8,0.03)" }}
            >
              {currentPage > 0 && (
                <motion.div
                  className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-yellow-600/50"
                  animate={{
                    x: isHoveringLeft ? 8 : 0,
                    opacity: isHoveringLeft ? 1 : 0.4,
                    scale: isHoveringLeft ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronLeft className="w-7 h-7" />
                  <span className="text-xs font-medium hidden md:inline">Previous</span>
                </motion.div>
              )}
            </motion.div>

            {/* Page Turn Hotspots - Right */}
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-1/3 cursor-pointer z-10 rounded-r-2xl"
              onMouseEnter={() => setIsHoveringRight(true)}
              onMouseLeave={() => setIsHoveringRight(false)}
              onClick={() => handlePageTurn(1)}
              whileHover={{ backgroundColor: "rgba(234,179,8,0.03)" }}
            >
              {currentPage < totalPages - 1 && (
                <motion.div
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-yellow-600/50"
                  animate={{
                    x: isHoveringRight ? -8 : 0,
                    opacity: isHoveringRight ? 1 : 0.4,
                    scale: isHoveringRight ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-xs font-medium hidden md:inline">Next</span>
                  <ChevronRight className="w-7 h-7" />
                </motion.div>
              )}
            </motion.div>

            {/* Page Corner Fold Effect */}
            <motion.div
              className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none"
              animate={{
                opacity: isHoveringRight ? 1 : 0.2,
              }}
            >
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-3 border-r-3 border-yellow-600/30 rounded-br-xl" />
              <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-yellow-600/20 rounded-br-lg" />
            </motion.div>
          </div>

          {/* Page Dots with Labels */}
          <div className="flex justify-center items-center gap-3 mt-6">
            {chapters.map((chapter, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  if (!isFlipping && index !== currentPage) {
                    setDirection(index > currentPage ? 1 : -1);
                    setIsFlipping(true);
                    setCurrentPage(index);
                    if (timerRef.current) clearTimeout(timerRef.current);
                    timerRef.current = setTimeout(() => setIsFlipping(false), 800);
                  }
                }}
                className="relative group"
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className={`
                  w-3 h-3 rounded-full transition-all duration-300
                  ${index === currentPage 
                    ? 'bg-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.5)]' 
                    : 'bg-gray-700 hover:bg-gray-500'
                  }
                `} />
                {index === currentPage && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-yellow-500"
                    animate={{
                      scale: [1, 3, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded bg-gray-800 text-[10px] text-gray-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  {chapter.type === 'work' ? chapter.title : chapter.degree}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Keyboard & Auto-Play Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center mt-3 text-xs text-gray-600"
          >
            <span className="flex items-center justify-center gap-4">
              <span className="flex items-center gap-1">
                <ChevronLeft className="w-3 h-3" />
                <span>Click sides</span>
                <ChevronRight className="w-3 h-3" />
              </span>
              <span className="text-gray-700">|</span>
              <span className="flex items-center gap-1">
                <span>⌨️ Arrow keys</span>
              </span>
              <span className="text-gray-700">|</span>
              <span className="flex items-center gap-1">
                <span>␣ Space to {isAutoPlaying ? 'pause' : 'play'}</span>
              </span>
            </span>
          </motion.div>
        </div>

        {/* Bottom Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 h-px bg-gradient-to-r from-transparent via-yellow-600/20 to-transparent"
        />

        {/* Summary Card - Appears at the end with enhanced animation */}
        {currentPage === totalPages - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 p-4 rounded-xl border border-yellow-600/20 bg-gradient-to-r from-yellow-600/10 to-transparent backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Compass className="w-5 h-5 text-yellow-500" />
              </motion.div>
              <div>
                <p className="text-sm text-gray-400">
                  <span className="text-yellow-500 font-medium">{totalPages} chapters</span> of professional growth
                </p>
                <p className="text-xs text-gray-500">
                  From intern to AI engineer — the journey continues
                </p>
              </div>
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="ml-auto text-yellow-500/30 text-xs font-mono"
              >
                ✦ THE END ✦
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}