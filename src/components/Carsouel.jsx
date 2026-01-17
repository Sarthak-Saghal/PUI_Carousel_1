import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, MoveRight } from "lucide-react";

const cards = [
  {
    id: "01",
    title: "NEO",
    suffix: "GENESIS",
    color: "from-blue-500 via-indigo-500 to-purple-600",
    img: "https://i.pinimg.com/736x/29/99/98/2999981108f95a9e3e61bf813d596780.jpg",
    category: "Architecture",
  },
  {
    id: "02",
    title: "VIRTUAL",
    suffix: "REALITY",
    color: "from-rose-500 via-pink-500 to-orange-400",
    img: "https://i.pinimg.com/1200x/f2/7b/47/f27b4723039942cc0ce29f53ce8ef08e.jpg",
    category: "Kinetic",
  },
  {
    id: "03",
    title: "LIQUID",
    suffix: "SPACE",
    color: "from-emerald-400 via-teal-500 to-cyan-500",
    img: "https://i.pinimg.com/1200x/7a/d6/aa/7ad6aac7c9370e209d35fd337b2a268c.jpg",
    category: "Fluidity",
  },
  {
    id: "04",
    title: "STELLAR",
    suffix: "DRIFT",
    color: "from-cyan-400 via-blue-500 to-indigo-600",
    img: "https://i.pinimg.com/1200x/e0/c9/e0/e0c9e0c9180e30c3af5a20656cfbece3.jpg",
    category: "Cosmos",
  },
];

const EnhancedCarousel = () => {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check for screen size to adjust 3D offsets dynamically
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = useCallback(() => setIndex((p) => (p + 1) % cards.length), []);
  const prev = useCallback(() => setIndex((p) => (p - 1 + cards.length) % cards.length), []);

  const onDragEnd = (e, { offset }) => {
    if (offset.x < -60) next();
    else if (offset.x > 60) prev();
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="h-screen w-full max-w-full bg-[#020205] text-white overflow-hidden flex flex-col font-sans no-scrollbar relative">
      
      {/* 1. BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={cards[index].img}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.15, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full object-cover blur-[80px] md:blur-[120px] brightness-[0.3]"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#020205] via-transparent to-[#020205]" />
      </div>

      {/* 2. TOP MARGIN */}
      <header className="relative z-20 w-full px-6 pt-6 md:px-16 md:pt-12 flex justify-between items-end">
        <div className="space-y-1">
          <p className="text-[8px] md:text-[10px] tracking-[0.5em] text-white/30 font-bold uppercase">Archive // 2024</p>
          <h1 className="text-lg md:text-xl font-medium tracking-tight">Perspective_Shift</h1>
        </div>
        <div className="text-right">
          <p className="text-[8px] md:text-[10px] tracking-[0.3em] text-white/30 font-bold uppercase">Node</p>
          <p className="text-xs md:text-sm font-mono text-white/60">0x74...{cards[index].id}</p>
        </div>
      </header>

      {/* 3. CENTER STAGE (Main Carousel) */}
      <main className="relative z-10 flex-1 flex items-center justify-center perspective-[2000px] touch-none">
        <div className="relative w-full max-w-[100vw] h-[55vh] md:h-[500px] flex items-center justify-center overflow-visible">
          <AnimatePresence initial={false}>
            {cards.map((card, i) => {
              let offset = i - index;
              if (i < index && index - i > cards.length / 2) offset += cards.length;
              if (i > index && i - index > cards.length / 2) offset -= cards.length;

              const isActive = offset === 0;
              const isVisible = Math.abs(offset) <= 1;
              if (!isVisible) return null;

              return (
                <motion.div
                  key={card.id}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={onDragEnd}
                  initial={{ opacity: 0, scale: 0.7, rotateY: offset * 45 }}
                  animate={{
                    opacity: isActive ? 1 : 0.35,
                    scale: isActive ? 1 : 0.75,
                    x: offset * (isMobile ? 220 : 340), // Balanced distance
                    z: isActive ? 100 : -350,
                    rotateY: offset * -32,
                    filter: isActive ? "blur(0px)" : "blur(10px)",
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 22 }}
                  className="absolute w-[80vw] max-w-[340px] h-full rounded-[2.5rem] group cursor-grab active:cursor-grabbing shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)]"
                >
                  <div className="relative w-full h-full rounded-[2.5rem] p-[1px] bg-gradient-to-b from-white/20 to-transparent overflow-hidden">
                    <div className="absolute inset-0 bg-[#0a0a0c] rounded-[2.5rem] overflow-hidden">
                      <motion.img
                        src={card.img}
                        animate={{ scale: isActive ? 1 : 1.2 }}
                        transition={{ duration: 1.2 }}
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                      />

                      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between z-20">
                        <div className="flex justify-between items-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all">
                          <span className="text-[10px] tracking-widest font-bold uppercase bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                            {card.category}
                          </span>
                          <Maximize2 size={16} className="text-white/40" />
                        </div>

                        <div className="space-y-2">
                          <motion.div animate={{ y: isActive ? 0 : 20, opacity: isActive ? 1 : 0 }}>
                            <h3 className="text-3xl md:text-4xl font-black leading-none tracking-tighter">
                              {card.title}<br/>
                              <span className={`bg-clip-text text-transparent bg-gradient-to-r ${card.color}`}>
                                {card.suffix}
                              </span>
                            </h3>
                            <button className="mt-4 md:mt-6 flex items-center gap-3 text-white/40 group/btn hover:text-white transition-colors">
                              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Explore Node</span>
                              <MoveRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                            </button>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </main>

      {/* 4. BOTTOM MARGIN */}
      <footer className="relative z-20 w-full px-6 pb-8 md:px-16 md:pb-16 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="hidden lg:flex gap-12">
           <div className="flex flex-col">
              <span className="text-[9px] text-white/20 font-bold tracking-[0.3em] uppercase mb-1">Status</span>
              <span className="text-xs text-emerald-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live Uplink
              </span>
           </div>
           <div className="flex flex-col">
              <span className="text-[9px] text-white/20 font-bold tracking-[0.3em] uppercase mb-1">Index</span>
              <span className="text-xs font-mono">{index + 1} / {cards.length}</span>
           </div>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={prev} className="nav-button group p-3 md:p-4">
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2">
            {cards.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setIndex(i)}
                className="relative h-1 overflow-hidden bg-white/10"
              >
                <motion.div 
                  animate={{ 
                    width: index === i ? (isMobile ? 30 : 40) : (isMobile ? 8 : 12),
                    backgroundColor: index === i ? "#fff" : "rgba(255,255,255,0.2)"
                  }} 
                  className="h-full transition-all duration-500" 
                />
              </button>
            ))}
          </div>

          <button onClick={next} className="nav-button group p-3 md:p-4">
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="hidden md:block">
           <button className="px-6 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all text-[10px] font-bold tracking-widest uppercase">
              Global Stream
           </button>
        </div>
      </footer>

      {/* CRITICAL: SCROLLER HIDING STYLES */}
      <style>{`
        /* 1. Hide scrollbar for Chrome, Safari and Opera */
        *::-webkit-scrollbar {
          display: none !important;
        }

        /* 2. Hide scrollbar for IE, Edge and Firefox */
        * {
          -ms-overflow-style: none !important;  
          scrollbar-width: none !important;  
        }

        /* 3. Force Body Overflows Off */
        html, body {
          overflow: hidden !important;
          width: 100vw;
          max-width: 100vw;
          height: 100%;
          position: fixed;
          background-color: #020205;
        }

        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .nav-button {
          border-radius: 20px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
        }
        
        @media (hover: hover) {
          .nav-button:hover {
            background: rgba(255,255,255,0.08);
            border-color: rgba(255,255,255,0.25);
            transform: translateY(-2px);
          }
        }
      `}</style>
    </div>
  );
};

export default EnhancedCarousel;