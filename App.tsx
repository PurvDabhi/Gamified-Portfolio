
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { PROJECTS as INITIAL_PROJECTS, SKILLS as INITIAL_SKILLS, PROFILE_DATA as INITIAL_PROFILE, ACHIEVEMENTS } from './constants';
import { Project } from './types';

// --- Global Audio Engine ---
let audioCtx: AudioContext | null = null;

const playMechanicalSfx = (type: 'click' | 'power-up' | 'glitch' | 'alert' | 'siren') => {
  if (typeof window === 'undefined') return;
  if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  
  const ctx = audioCtx;
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.15, now);
  master.connect(ctx.destination);

  switch (type) {
    case 'click':
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'square';
      clickOsc.frequency.setValueAtTime(800, now);
      clickGain.gain.setValueAtTime(0.3, now);
      clickGain.gain.linearRampToValueAtTime(0, now + 0.05);
      clickOsc.connect(clickGain);
      clickGain.connect(master);
      clickOsc.start(); clickOsc.stop(now + 0.05);
      break;
    case 'alert':
      const alertOsc = ctx.createOscillator();
      alertOsc.type = 'sawtooth';
      alertOsc.frequency.setValueAtTime(100, now);
      alertOsc.frequency.linearRampToValueAtTime(400, now + 0.1);
      const alertGain = ctx.createGain();
      alertGain.gain.setValueAtTime(0.1, now);
      alertGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      alertOsc.connect(alertGain);
      alertGain.connect(master);
      alertOsc.start(); alertOsc.stop(now + 0.2);
      break;
    case 'siren':
      const sirenOsc = ctx.createOscillator();
      sirenOsc.type = 'sawtooth';
      sirenOsc.frequency.setValueAtTime(40, now);
      sirenOsc.frequency.exponentialRampToValueAtTime(1400, now + 0.4);
      sirenOsc.frequency.exponentialRampToValueAtTime(60, now + 0.8);
      const sirenFilter = ctx.createBiquadFilter();
      sirenFilter.type = 'bandpass';
      sirenFilter.frequency.setValueAtTime(1000, now);
      const sirenGain = ctx.createGain();
      sirenGain.gain.setValueAtTime(0, now);
      sirenGain.gain.linearRampToValueAtTime(0.6, now + 0.1);
      sirenGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      sirenOsc.connect(sirenFilter);
      sirenFilter.connect(sirenGain);
      sirenGain.connect(master);
      sirenOsc.start(); sirenOsc.stop(now + 1.2);
      break;
    case 'power-up':
      const pOsc = ctx.createOscillator();
      pOsc.type = 'triangle';
      pOsc.frequency.setValueAtTime(200, now);
      pOsc.frequency.exponentialRampToValueAtTime(800, now + 0.3);
      const pGain = ctx.createGain();
      pGain.gain.setValueAtTime(0.2, now);
      pGain.gain.linearRampToValueAtTime(0, now + 0.3);
      pOsc.connect(pGain);
      pGain.connect(master);
      pOsc.start(); pOsc.stop(now + 0.3);
      break;
  }
};

const SpiderSenseEffect: React.FC<{ trigger: boolean }> = ({ trigger }) => (
  <AnimatePresence>
    {trigger && (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1.1 }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
        className="fixed inset-0 pointer-events-none z-[10000] flex items-center justify-center overflow-hidden"
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              scale: [1, 1.5], 
              opacity: [0.6, 0],
              rotate: [0, (i % 2 === 0 ? 5 : -5)]
            }}
            transition={{ duration: 0.4, repeat: 2, ease: "easeOut" }}
            className="absolute inset-0 border-[10px] border-red-600/30"
            style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 40%' }}
          />
        ))}
        <motion.div
          animate={{ x: [-5, 5, -5, 5, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1, repeat: 5 }}
          className="comic-font text-red-600 text-4xl sm:text-6xl lg:text-9xl italic uppercase tracking-tighter text-center"
        >
          INTEL_DEPLOYED
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const CinematicSplash: React.FC<{ onComplete: (audioRef: React.RefObject<HTMLAudioElement | null>) => void, audioRef: React.RefObject<HTMLAudioElement | null> }> = ({ onComplete, audioRef }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-[20000] flex flex-col items-center justify-center p-10 cursor-pointer overflow-hidden"
      onClick={() => onComplete(audioRef)}
    >
      <div className="absolute inset-0 halftone-bg opacity-30" />
      <motion.div 
        initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
        animate={{ scale: 1.2, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "backOut" }}
        className="relative z-10 text-center"
      >
        <h1 className="comic-font text-[10vw] sm:text-[12vw] lg:text-[15vw] text-white leading-none uppercase italic drop-shadow-[10px_10px_0px_#9d00ff] sm:drop-shadow-[15px_15px_0px_#9d00ff] lg:drop-shadow-[20px_20px_0px_#9d00ff]">
          PURV<br/>DABHI
        </h1>
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="mt-6 sm:mt-8 lg:mt-10 font-mono text-[#39ff14] text-sm sm:text-lg lg:text-xl tracking-[0.5em] sm:tracking-[0.8em] lg:tracking-[1em] uppercase bg-black/80 px-4 py-2 sm:px-6 sm:py-2 lg:px-8 lg:py-2 border-2 border-[#39ff14]"
        >
          Click to Synchronize
        </motion.div>
      </motion.div>
      <div className="absolute bottom-10 left-10 font-mono text-zinc-800 text-xs">V.PROWLER_OS_4.0</div>
    </motion.div>
  );
};

const ChromaticText: React.FC<{ children: React.ReactNode; className?: string; glitch?: boolean }> = ({ children, className, glitch }) => (
  <div className={`relative inline-block ${className}`}>
    <span className="relative z-10">{children}</span>
    <motion.span 
      animate={glitch ? { x: [-3, 3, -1, 4, 0], opacity: [0.8, 0.4, 0.9] } : { x: -2 }}
      transition={{ repeat: Infinity, duration: 0.12 }}
      className="absolute inset-0 z-0 text-[#9d00ff] opacity-80 mix-blend-screen select-none pointer-events-none"
    >
      {children}
    </motion.span>
    <motion.span 
      animate={glitch ? { x: [3, -3, 1, -4, 0], opacity: [0.8, 0.4, 0.9] } : { x: 2 }}
      transition={{ repeat: Infinity, duration: 0.12 }}
      className="absolute inset-0 z-0 text-[#39ff14] opacity-80 mix-blend-screen select-none pointer-events-none"
    >
      {children}
    </motion.span>
  </div>
);

const ProwlerGlitchEffect: React.FC<{ trigger: boolean }> = ({ trigger }) => {
  if (!trigger) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden"
      >
        {/* Horizontal scan lines */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`scan-${i}`}
            initial={{ x: '-100vw', opacity: 0 }}
            animate={{ 
              x: ['100vw', '-100vw'],
              opacity: [0, 0.8, 0.4, 0]
            }}
            transition={{ 
              duration: 0.3,
              delay: i * 0.03,
              ease: 'linear'
            }}
            className="absolute w-full bg-gradient-to-r from-transparent via-[#9d00ff] to-transparent mix-blend-screen"
            style={{
              height: `${Math.random() * 8 + 2}px`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(0.5px)',
              boxShadow: '0 0 10px #9d00ff'
            }}
          />
        ))}
        
        {/* Vertical glitch bars */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`bar-${i}`}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              scaleX: [0, 1, 0.8, 0],
              x: [0, Math.random() * 20 - 10]
            }}
            transition={{ 
              duration: 0.15,
              delay: i * 0.05,
              ease: 'easeInOut'
            }}
            className="absolute bg-[#39ff14] mix-blend-multiply"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: '100vh',
              left: `${Math.random() * 100}%`,
              opacity: 0.3
            }}
          />
        ))}
        
        {/* Screen distortion overlay */}
        <motion.div
          animate={{
            opacity: [0, 0.6, 0.3, 0],
            scale: [1, 1.01, 0.99, 1],
            skewX: [0, 0.5, -0.5, 0]
          }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="absolute inset-0 bg-gradient-to-b from-[#9d00ff]/20 via-transparent to-[#39ff14]/20 mix-blend-overlay"
        />
        
        {/* Digital noise */}
        <motion.div
          animate={{
            opacity: [0, 0.4, 0.2, 0],
            filter: ['blur(0px)', 'blur(1px)', 'blur(0px)']
          }}
          transition={{ duration: 0.1, repeat: 2 }}
          className="absolute inset-0 bg-black/10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.3'/%3E%3C/svg%3E")`,
            mixBlendMode: 'multiply'
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

const ProwlerCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const lerpPos = useRef({ x: 0, y: 0 });
  const trailRef = useRef<{ x: number, y: number }[]>([]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    handleResize(); // Set initial size

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    const render = () => {
      lerpPos.current.x += (mousePos.current.x - lerpPos.current.x) * 0.15;
      lerpPos.current.y += (mousePos.current.y - lerpPos.current.y) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${lerpPos.current.x - 10}px, ${lerpPos.current.y - 10}px, 0) rotate(45deg)`;
      }

      trailRef.current.unshift({ ...lerpPos.current });
      if (trailRef.current.length > 25) trailRef.current.pop();
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (trailRef.current.length > 1) {
        ctx.beginPath();
        ctx.moveTo(trailRef.current[0].x, trailRef.current[0].y);
        trailRef.current.forEach((p, i) => {
          const jitter = (Math.random() - 0.5) * 4;
          ctx.lineTo(p.x + jitter, p.y + jitter);
        });
        const grad = ctx.createLinearGradient(
          trailRef.current[0].x, trailRef.current[0].y, 
          trailRef.current[trailRef.current.length-1].x, trailRef.current[trailRef.current.length-1].y
        );
        grad.addColorStop(0, '#39ff14');
        grad.addColorStop(0.5, '#9d00ff');
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      raf = requestAnimationFrame(render);
    };
    render();
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[20000] opacity-70 will-change-transform" />
      <div 
        ref={cursorRef}
        className="fixed w-5 h-5 border-2 border-white z-[20001] pointer-events-none mix-blend-difference will-change-transform"
      />
    </>
  );
};

const App: React.FC = () => {
  const [initialized, setInitialized] = useState(false);
  const [spiderSense, setSpiderSense] = useState(false);
  const [hasTriggeredSpiderSense, setHasTriggeredSpiderSense] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [glitchTrigger, setGlitchTrigger] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 40, damping: 20 });
  const scale = useTransform(smoothProgress, [0, 0.1], [1, 0.85]);
  const rotate = useTransform(smoothProgress, [0, 0.1], [0, -3]);

  const handleInit = async (ref: React.RefObject<HTMLAudioElement | null>) => {
    playMechanicalSfx('siren');
    if (ref.current) {
      try {
        if (audioCtx?.state === 'suspended') await audioCtx.resume();
        await ref.current.play();
      } catch (err) {
        console.error("Audio failed to play:", err);
      }
    }
    setInitialized(true);
  };

  const handleDownloadResume = () => {
    playMechanicalSfx('power-up');
    setGlitchTrigger(true);
    setTimeout(() => setGlitchTrigger(false), 200);
    
    const resumeUrl = 'https://drive.google.com/file/d/1hzGDVbqC2QLFSkNr6Wvj7ueQmwZtyPi0/view?usp=drive_link';
    window.open(resumeUrl, '_blank');
  };

  useEffect(() => {
    const handleInteraction = () => {
      setGlitchTrigger(true);
      setTimeout(() => setGlitchTrigger(false), 200);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (v > 0.4 && !hasTriggeredSpiderSense) {
        setSpiderSense(true);
        setHasTriggeredSpiderSense(true);
        playMechanicalSfx('alert');
        setTimeout(() => setSpiderSense(false), 1200);
      }
    });
    return () => unsub();
  }, [scrollYProgress, hasTriggeredSpiderSense]);

  return (
    <div className="bg-[#020202] text-white min-h-screen selection:bg-purple-900 selection:text-green-400 overflow-x-hidden">
      <audio 
        ref={audioRef} 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
        loop 
        preload="auto"
      />

      <AnimatePresence>
        {!initialized && <CinematicSplash onComplete={handleInit} audioRef={audioRef} />}
      </AnimatePresence>

      {initialized && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <ProwlerCursor />
          <ProwlerGlitchEffect trigger={glitchTrigger} />
          <SpiderSenseEffect trigger={spiderSense} />

          {/* Project Popup */}
          <AnimatePresence>
            {selectedProject && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 z-[15000] flex items-center justify-center p-4"
                onClick={() => setSelectedProject(null)}
              >
                <motion.div 
                  initial={{ scale: 0.8, rotate: -5 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0.8, rotate: 5 }}
                  className="comic-panel p-6 sm:p-8 lg:p-12 bg-[#050505] max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="absolute top-0 right-0 p-2 sm:p-4 font-mono text-[8px] sm:text-xs text-zinc-700">PROJECT_INTEL.V2</div>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 w-8 h-8 bg-red-600 text-white font-black text-lg hover:bg-red-500 transition-colors"
                  >
                    ×
                  </button>
                  
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-[10px] bg-[#39ff14] text-black px-2 py-1 font-black">XP: {selectedProject.xp}</span>
                    <span className="text-zinc-700 text-[10px] font-mono">{selectedProject.date}</span>
                  </div>
                  
                  <h2 className="comic-font text-4xl sm:text-5xl lg:text-6xl text-[#39ff14] mb-4 italic uppercase">{selectedProject.title}</h2>
                  <div className="text-purple-500 font-mono text-sm mb-6 uppercase">{selectedProject.category}</div>
                  
                  <p className="font-mono text-sm text-zinc-400 mb-8 uppercase leading-relaxed border-l-4 border-[#39ff14] pl-4">
                    {selectedProject.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="text-xs border border-zinc-800 px-2 py-1 text-zinc-400 uppercase">{tag}</span>
                    ))}
                  </div>
                  
                  {selectedProject.link && (
                    <motion.button 
                      whileHover={{ scale: 1.05, rotate: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        playMechanicalSfx('power-up');
                        window.open(selectedProject.link!.url, '_blank');
                      }}
                      className="comic-font text-xl sm:text-2xl bg-white text-black px-6 py-3 shadow-[6px_6px_0px_#9d00ff] hover:shadow-[8px_8px_0px_#39ff14] transition-all uppercase italic"
                    >
                      {selectedProject.link.type === 'live' ? 'DEPLOY_MISSION' : 
                       selectedProject.link.type === 'github' ? 'ACCESS_CODE' : 
                       selectedProject.link.type === 'figma' ? 'SCAN_BLUEPRINT' : 'LAUNCH_PROJECT'}
                    </motion.button>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="fixed top-4 left-4 lg:top-8 lg:left-8 z-[1000] font-mono text-[8px] sm:text-[10px] text-[#39ff14] pointer-events-none">
            <div className="flex items-center gap-1 sm:gap-2 mb-1">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-600 animate-pulse rounded-full" />
              <span>LIVE_SIGNAL_ACTIVE</span>
            </div>
            <div className="opacity-50 uppercase text-[7px] sm:text-[10px]">User: Purv Dabhi // Sector: Computer_Eng</div>
          </div>

          <div className="fixed bottom-4 right-4 lg:bottom-8 lg:right-8 z-[1000] flex gap-4">
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                playMechanicalSfx('click');
                setIsMuted(!isMuted);
                if (audioRef.current) {
                  audioRef.current.muted = !isMuted;
                }
              }}
              className="comic-font text-sm sm:text-lg lg:text-xl bg-black text-[#39ff14] border-2 border-[#39ff14] px-3 py-1 sm:px-4 sm:py-2 lg:px-4 lg:py-2 shadow-[4px_4px_0px_#9d00ff] hover:shadow-[6px_6px_0px_#9d00ff] transition-all uppercase"
            >
              {isMuted ? 'SIGNAL_MUTE' : 'EMIT_SIGNAL'}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleDownloadResume}
              className="comic-font text-lg sm:text-2xl lg:text-3xl bg-white text-black px-3 py-1 sm:px-4 sm:py-2 lg:px-6 lg:py-2 shadow-[4px_4px_0px_#9d00ff] sm:shadow-[6px_6px_0px_#9d00ff] lg:shadow-[8px_8px_0px_#9d00ff] hover:shadow-[6px_6px_0px_#39ff14] sm:hover:shadow-[8px_8px_0px_#39ff14] lg:hover:shadow-[12px_12px_0px_#39ff14] transition-all"
            >
              DEPLOY_INTEL
            </motion.button>
          </div>

          <main className="max-w-7xl mx-auto px-4 sm:px-6">
            <section className="min-h-screen flex flex-col justify-center items-start relative py-8">
              <motion.div style={{ scale, rotate }} className="will-change-transform">
                <ChromaticText glitch className="comic-font text-[12vw] sm:text-[15vw] lg:text-[18vw] leading-[0.8] italic uppercase">
                  PURV<br/>DABHI
                </ChromaticText>
                <motion.p 
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="mt-6 sm:mt-10 max-w-2xl font-mono text-sm sm:text-lg lg:text-xl text-zinc-400 uppercase leading-relaxed border-l-4 border-[#39ff14] pl-4 sm:pl-6"
                >
                  {INITIAL_PROFILE.summary}
                </motion.p>
              </motion.div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 select-none">
                <span className="comic-font text-[25vw] sm:text-[35vw] lg:text-[40vw] text-white">24</span>
              </div>
            </section>

            <section className="py-10 sm:py-16 lg:py-20 grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-20">
              <div className="comic-panel p-6 sm:p-8 lg:p-12 bg-[#050505]">
                <div className="absolute top-0 right-0 p-2 sm:p-4 font-mono text-[8px] sm:text-xs text-zinc-700">EXPERIENCE_LOG.V1</div>
                <h2 className="comic-font text-3xl sm:text-5xl lg:text-6xl text-[#39ff14] mb-6 sm:mb-8 lg:mb-12 italic uppercase underline decoration-[#9d00ff] decoration-4 sm:decoration-6 lg:decoration-8">OPERATIONS</h2>
                {INITIAL_PROFILE.experience.map((exp, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="mb-10 last:mb-0 border-b-2 border-zinc-900 pb-10"
                  >
                    <h3 className="comic-font text-xl sm:text-2xl lg:text-3xl text-white mb-2">{exp.role.toUpperCase()}</h3>
                    <div className="text-purple-500 font-mono text-[10px] sm:text-xs mb-2 sm:mb-4">@ {exp.company.toUpperCase()} // {exp.period}</div>
                    <p className="text-zinc-500 font-mono text-xs sm:text-sm leading-relaxed uppercase">{exp.details}</p>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-10 sm:space-y-16 lg:space-y-20">
                <div className="comic-panel p-6 sm:p-8 lg:p-10 bg-[#080808] text-white">
                  <h2 className="comic-font text-3xl sm:text-4xl lg:text-5xl mb-6 sm:mb-8 italic uppercase text-white">ARSENAL</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {INITIAL_SKILLS.map((s, i) => (
                      <div key={i} className="group">
                        <div className="flex justify-between font-mono text-xs font-black mb-2 text-zinc-100">
                          <span>{s.name}</span>
                          <span className="text-[#39ff14]">{s.level}%</span>
                        </div>
                        <div className="h-3 bg-zinc-900 border-2 border-white/20 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            transition={{ duration: 1.2, ease: "circOut" }}
                            className="h-full bg-purple-700 halftone-bg"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="comic-panel p-6 sm:p-8 lg:p-10 border-dashed border-[#39ff14] bg-transparent">
                  <h2 className="comic-font text-3xl sm:text-4xl lg:text-5xl text-[#39ff14] mb-6 sm:mb-8 italic uppercase">ACADEMY</h2>
                  {INITIAL_PROFILE.education.map((edu, i) => (
                    <div key={i} className="font-mono">
                      <div className="text-white text-lg sm:text-xl font-black">{edu.degree.toUpperCase()}</div>
                      <div className="text-[#39ff14] text-xs mt-1">{edu.institution}</div>
                      <p className="text-zinc-600 text-xs mt-2 sm:mt-4 uppercase italic">{edu.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="py-10 sm:py-16 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-20">
                <div className="comic-panel p-6 sm:p-8 lg:p-10 bg-[#0a0a0a]">
                   <h2 className="comic-font text-3xl sm:text-5xl lg:text-6xl text-white mb-6 sm:mb-8 lg:mb-10 italic uppercase underline decoration-[#39ff14] decoration-4 sm:decoration-6 lg:decoration-8">CREDENTIALS</h2>
                   <div className="grid gap-6">
                     {ACHIEVEMENTS.map((ach) => (
                       <motion.div 
                        key={ach.id}
                        whileHover={{ x: 12 }}
                        className="p-6 border-2 border-zinc-800 bg-black/40 hover:border-[#9d00ff] transition-all cursor-pointer"
                        onClick={() => {
                          if (ach.link) {
                            playMechanicalSfx('click');
                            window.open(ach.link, '_blank');
                          }
                        }}
                       >
                         <div className="flex justify-between items-start">
                           <div>
                            <h4 className="comic-font text-lg sm:text-xl lg:text-2xl text-[#39ff14] uppercase italic">{ach.title}</h4>
                            <p className="font-mono text-[10px] sm:text-xs text-zinc-400 mt-1 sm:mt-2 uppercase">{ach.description}</p>
                           </div>
                           <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center border-2 border-[#9d00ff] text-[#9d00ff] font-black text-sm sm:text-base">✔</div>
                         </div>
                       </motion.div>
                     ))}
                   </div>
                </div>

                <div className="comic-panel p-6 sm:p-8 lg:p-10 bg-white">
                  <h2 className="comic-font text-3xl sm:text-5xl lg:text-6xl mb-6 sm:mb-8 lg:mb-10 italic uppercase text-[#9d00ff]">ENHANCEMENTS</h2>
                  <div className="space-y-4 sm:space-y-6">
                    {INITIAL_PROFILE.strengths.map((str, i) => (
                      <div key={i} className="flex gap-3 sm:gap-4 items-center border-b-2 border-black/10 pb-3 sm:pb-4">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#9d00ff] text-white flex items-center justify-center font-black rotate-12 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] text-sm sm:text-base">
                          {i + 1}
                        </div>
                        <p className="font-mono text-xs sm:text-sm font-black uppercase italic leading-tight text-purple-600">{str}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="py-10 sm:py-16 lg:py-20">
              <h2 className="comic-font text-4xl sm:text-6xl lg:text-9xl italic text-center text-zinc-900 select-none mb-[-20px] sm:mb-[-30px] lg:mb-[-50px]">INTERNAL_OPS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                {INITIAL_PROJECTS.map((p, i) => (
                  <motion.div 
                    key={p.id}
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    whileHover={{ scale: 1.03, rotate: i % 2 === 0 ? 1 : -1 }}
                    className="comic-panel p-4 sm:p-6 lg:p-8 bg-[#080808] group cursor-pointer will-change-transform"
                    onClick={() => {
                      playMechanicalSfx('click');
                      setSelectedProject(p);
                    }}
                  >
                    <div className="flex justify-between items-center mb-4 sm:mb-6">
                      <span className="font-mono text-[8px] sm:text-[10px] bg-[#39ff14] text-black px-1.5 py-0.5 sm:px-2 sm:py-1 font-black">XP: {p.xp}</span>
                      <span className="text-zinc-700 text-[8px] sm:text-[10px] font-mono">{p.date}</span>
                    </div>
                    <h3 className="comic-font text-2xl sm:text-3xl lg:text-4xl text-white mb-3 sm:mb-4 italic group-hover:text-[#39ff14] transition-colors uppercase">{p.title}</h3>
                    <p className="font-mono text-[10px] sm:text-xs text-zinc-500 mb-4 sm:mb-6 uppercase leading-relaxed">{p.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map(t => (
                        <span key={t} className="text-[8px] sm:text-[9px] border border-zinc-800 px-1.5 py-0.5 sm:px-2 sm:py-1 text-zinc-400 uppercase">{t}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="py-10 sm:py-16 lg:py-20">
              <div className="comic-panel p-6 sm:p-10 lg:p-16 border-[6px] sm:border-[8px] lg:border-[10px] border-[#9d00ff] bg-black relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full halftone-bg opacity-5 pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row gap-8 sm:gap-12 lg:gap-16 items-center">
                  <div className="flex-1">
                    <h2 className="comic-font text-4xl sm:text-6xl lg:text-8xl text-white italic uppercase leading-none mb-4 sm:mb-6 lg:mb-8">
                      EXTERNAL<br/>
                      <span className="text-[#9d00ff]">SIGNAL</span>
                    </h2>
                    <p className="font-mono text-sm sm:text-base lg:text-lg text-[#39ff14] uppercase italic mb-4 sm:mb-6 lg:mb-8 border-l-4 border-[#39ff14] pl-3 sm:pl-4 lg:pl-6">
                      Field Deployment: Augmetic Infiniti LLP // UI & WordPress Engineering
                    </p>
                    <div className="space-y-2 sm:space-y-3 lg:space-y-4 font-mono text-zinc-400 text-xs sm:text-sm uppercase">
                      <p>• Optimized e-commerce checkout flows for global high-traffic nodes.</p>
                      <p>• Engineered custom WordPress plugin ecosystems for dynamic data delivery.</p>
                      <p>• Spearheaded UI/UX overhauls using Figma to ensure cross-dimensional responsiveness.</p>
                    </div>
                  </div>
                  <div className="w-full md:w-1/3 flex flex-col gap-4 sm:gap-6">
                    <motion.a 
                      whileHover={{ scale: 1.05, rotate: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={INITIAL_PROFILE.github} target="_blank"
                      className="bg-[#39ff14] text-black p-4 sm:p-5 lg:p-6 font-black text-center text-base sm:text-lg lg:text-xl italic uppercase shadow-[6px_6px_0px_#fff] sm:shadow-[8px_8px_0px_#fff] lg:shadow-[10px_10px_0px_#fff]"
                    >
                      Github Repo
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      whileTap={{ scale: 0.95 }}
                      href={INITIAL_PROFILE.linkedin} target="_blank"
                      className="bg-white text-black p-4 sm:p-5 lg:p-6 font-black text-center text-base sm:text-lg lg:text-xl italic uppercase shadow-[6px_6px_0px_#9d00ff] sm:shadow-[8px_8px_0px_#9d00ff] lg:shadow-[10px_10px_0px_#9d00ff]"
                    >
                      Connect ID
                    </motion.a>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <footer className="py-20 sm:py-30 lg:py-40 border-t-4 sm:border-t-6 lg:border-t-8 border-[#39ff14] bg-white text-black text-center relative overflow-hidden">
            <div className="absolute inset-0 halftone-bg opacity-10" />
            <div className="relative z-10 px-4 sm:px-6">
              <h2 className="comic-font text-[10vw] sm:text-[12vw] lg:text-[15vw] leading-none uppercase italic underline decoration-purple-600 decoration-4 sm:decoration-6 lg:decoration-8">
                SIGNAL_OFF
              </h2>
              <div className="mt-10 sm:mt-15 lg:mt-20 flex flex-col sm:flex-row justify-center gap-8 sm:gap-12 lg:gap-20 font-mono text-base sm:text-lg lg:text-xl font-black">
                <a href={INITIAL_PROFILE.github} className="hover:text-purple-600 transition-colors">GITHUB</a>
                <a href={INITIAL_PROFILE.linkedin} className="hover:text-purple-600 transition-colors">LINKEDIN</a>
                <a href="https://instagram.com/purv.dabhi" className="hover:text-purple-600 transition-colors">INSTAGRAM</a>
                <a href={`mailto:${INITIAL_PROFILE.email}`} className="hover:text-purple-600 transition-colors">EMAIL</a>
              </div>
              <p className="mt-10 sm:mt-15 lg:mt-20 font-mono text-[10px] sm:text-xs text-zinc-500 uppercase">
                Prowler Protocol // Built for the Multiverse // 2025
              </p>
            </div>
          </footer>
        </motion.div>
      )}

      <style>{`
        .comic-font { font-family: 'Bangers', system-ui; }
        .halftone-bg {
          background-image: radial-gradient(circle, #222 10%, transparent 10%);
          background-size: 10px 10px;
        }
        .comic-panel {
          position: relative;
          background: #080808;
          border: 4px solid #fff;
          box-shadow: 12px 12px 0px #9d00ff;
          transition: transform 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67), box-shadow 0.2s;
          will-change: transform, box-shadow;
        }
        .comic-panel:hover {
          box-shadow: 18px 18px 0px #39ff14;
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #020202; }
        ::-webkit-scrollbar-thumb { background: #9d00ff; border: 2px solid #000; }
        ::-webkit-scrollbar-thumb:hover { background: #39ff14; }
        
        * {
          backface-visibility: hidden;
          -webkit-font-smoothing: antialiased;
        }
      `}</style>
    </div>
  );
};

export default App;
