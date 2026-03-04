import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageSquare, Headphones, ShieldCheck, Zap, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";

const experiences = [
  {
    id: 1,
    title: "Client Retention",
    desc: "Optimizing communication to keep customers happy and engaged long-term.",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    bg: "from-blue-500/10 to-transparent",
  },
  {
    id: 2,
    title: "Fast Resolution",
    desc: "Implementing data-driven solutions to slash average ticket handle times.",
    icon: <Zap className="w-8 h-8 text-accent" />,
    bg: "from-amber-500/10 to-transparent",
  },
  {
    id: 3,
    title: "Strategic Growth",
    desc: "Building scalable support frameworks matching high-growth SaaS needs.",
    icon: <LineChart className="w-8 h-8 text-green-500" />,
    bg: "from-green-500/10 to-transparent",
  }
];

export function HeroSection() {
  const [currentExp, setCurrentExp] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentExp((prev) => (prev + 1) % experiences.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Refined SaaS Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[120px] rounded-full opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="text-left w-full h-full flex flex-col justify-center max-w-2xl mx-auto lg:mx-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 text-sm font-medium text-primary border-primary/20 w-fit"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for New Opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl lg:text-[4rem] font-semibold tracking-tight text-foreground/90 mb-6 leading-[1.15]"
            >
              Hello! <span className="text-gradient block mt-2 font-semibold">I am Samreen Fatima.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl text-muted-foreground/80 mb-10 leading-relaxed font-normal tracking-wide max-w-xl"
            >
              I deliver elite customer support for high-growth teams, empowering tech companies with scalable operations, exceptional client retention, and data-driven problem solving.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start lg:items-center gap-4"
            >
              <Button 
                size="lg" 
                className="w-full sm:w-auto text-base font-semibold px-8 h-12 rounded-full bg-primary text-primary-foreground hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-xl shadow-primary/20"
                onClick={scrollToContact}
              >
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="w-full sm:w-auto text-base font-semibold px-8 h-12 rounded-full border-border bg-background/50 backdrop-blur-sm hover:bg-background/80 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Case Studies
              </Button>
            </motion.div>
          </div>

          {/* Right Column: Experience Carousel */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="relative h-[400px] lg:h-[500px] w-full flex items-center justify-center p-6 lg:p-12"
          >
            {/* Soft backdrop element */}
            <div className="absolute inset-0 bg-primary/5 rounded-[3rem] border border-primary/10 -rotate-3 transition-transform duration-1000 ease-in-out" />
            <div className="absolute inset-0 glass-panel rounded-[3rem] rotate-3 transition-transform duration-1000 ease-in-out" />

            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentExp}
                  initial={{ opacity: 0, y: 20, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -20, rotate: 2 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className={`absolute inset-4 sm:inset-8 lg:inset-4 p-8 sm:p-10 rounded-3xl bg-gradient-to-br ${experiences[currentExp].bg} border border-border/50 shadow-2xl flex flex-col justify-center backdrop-blur-md bg-background/80`}
                >
                  <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center mb-6 shadow-lg shadow-black/5">
                    {experiences[currentExp].icon}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight text-foreground" style={{ fontFamily: 'var(--font-display)' }}>
                    {experiences[currentExp].title}
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {experiences[currentExp].desc}
                  </p>
                  
                  {/* Decorative pagination dots */}
                  <div className="absolute bottom-6 left-8 sm:left-10 flex gap-2">
                    {experiences.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          currentExp === i ? "w-6 bg-primary" : "w-1.5 bg-primary/20"
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Floating Element Decor */}
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 lg:-top-10 lg:-right-10 flex items-center justify-center w-20 h-20 rounded-2xl glass-panel shadow-2xl shadow-primary/10 z-20"
            >
              <Headphones className="w-8 h-8 text-primary" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
