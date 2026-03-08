'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import fixtures from '@/data/fixtures.json';
import Countdown from '@/components/Countdown';
import Link from 'next/link';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const nextMatch = fixtures[0];
  const isScrolling = useRef(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleWheel = (e: React.WheelEvent) => {
    if (isScrolling.current) return;
    
    if (e.deltaY > 30 && currentSlide === 0) {
      isScrolling.current = true;
      setCurrentSlide(1);
      setTimeout(() => (isScrolling.current = false), 1000);
    } else if (e.deltaY < -30 && currentSlide === 1) {
      isScrolling.current = true;
      setCurrentSlide(0);
      setTimeout(() => (isScrolling.current = false), 1000);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart || isScrolling.current) return;
    const currentTouch = e.targetTouches[0].clientY;
    const diff = touchStart - currentTouch;

    if (diff > 50 && currentSlide === 0) {
      isScrolling.current = true;
      setCurrentSlide(1);
      setTouchStart(null);
      setTimeout(() => (isScrolling.current = false), 1000);
    } else if (diff < -50 && currentSlide === 1) {
      isScrolling.current = true;
      setCurrentSlide(0);
      setTouchStart(null);
      setTimeout(() => (isScrolling.current = false), 1000);
    }
  };

  return (
    <div
      className="relative w-full h-[calc(100vh-8rem)] overflow-hidden rounded-3xl"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      <AnimatePresence mode="wait">
        {currentSlide === 0 && (
          <motion.div
            key="slide1"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 bg-background border-[4px] md:border-[8px] border-white shadow-sm overflow-hidden"
          >
            {/* Background patterns */}
            <div className="absolute inset-0 bg-dot-pattern opacity-60"></div>
            
            {/* Grid Line splits */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-border -translate-x-1/2 hidden md:block"></div>
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-border -translate-y-1/2"></div>
            <div className="absolute left-0 right-0 top-32 h-[1px] bg-border border-dashed"></div>
            <div className="absolute left-0 right-0 bottom-32 h-[1px] bg-border border-dashed"></div>

            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative z-10 text-xl text-chelsea-blue bg-white px-6 py-2 rounded-full border border-border uppercase tracking-[0.2em] font-black mb-16 shadow-sm"
            >
              Matchday Pre-game
            </motion.h2>

            <div className="relative z-10 flex flex-col items-center justify-center gap-12 w-full max-w-5xl md:flex-row md:gap-24 bg-white/80 backdrop-blur-md p-8 md:p-16 rounded-[3rem] border border-border shadow-2xl">
              {/* Chelsea Logo Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex flex-col items-center gap-6 w-full md:w-1/2"
              >
                <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-[2rem] shadow-sm border-[4px] border-border md:h-48 md:w-48 bg-white">
                  <Image
                    src="/images/chelsea.png"
                    alt="Chelsea FC Logo"
                    fill
                    sizes="(max-width: 768px) 128px, 192px"
                    className="object-contain p-2"
                    priority
                  />
                </div>
                <span className="text-2xl font-black uppercase tracking-[0.2em] text-chelsea-blue md:text-3xl mix-blend-multiply">
                  Chelsea
                </span>
              </motion.div>

              {/* VS mark */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-20 w-20 items-center justify-center rounded-full bg-chelsea-yellow border-4 border-white shadow-lg"
              >
                <span className="text-3xl font-black italic text-chelsea-blue">VS</span>
              </motion.div>

              {/* Opponent Logo Image */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col items-center gap-6 w-full md:w-1/2"
              >
                <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-[2rem] shadow-sm border-[4px] border-border md:h-48 md:w-48 bg-white">
                  <Image
                    src="/images/psg.png"
                    alt={`${nextMatch.opponent} Logo`}
                    fill
                    sizes="(max-width: 768px) 128px, 192px"
                    className="object-contain p-2"
                    priority
                  />
                </div>
                <span className="text-2xl font-black uppercase tracking-[0.2em] text-text-primary md:text-3xl mix-blend-multiply text-center">
                  {nextMatch.opponent}
                </span>
              </motion.div>
            </div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="absolute bottom-6 flex flex-col items-center cursor-pointer bg-white px-6 py-3 rounded-full border border-border shadow-sm z-10"
              onClick={() => setCurrentSlide(1)}
            >
              <span className="text-sm font-black text-chelsea-blue uppercase tracking-[0.2em] flex items-center gap-2">
                Scroll Down <span className="text-xl">↓</span>
              </span>
            </motion.div>
          </motion.div>
        )}

          <motion.div
            key="slide2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 bg-background border-[4px] md:border-[8px] border-white shadow-sm overflow-hidden"
          >
            {/* Ticket pattern logic */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center w-full max-w-5xl bg-white/90 backdrop-blur-md border border-border rounded-[3rem] p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
              <div className="absolute top-0 left-16 bottom-0 w-[1px] bg-border border-dashed hidden lg:block"></div>
              <div className="absolute top-0 right-16 bottom-0 w-[1px] bg-border border-dashed hidden lg:block"></div>
              
              <div className="flex flex-wrap justify-center items-center gap-4 mb-8">
                <span className="rounded-full bg-chelsea-blue px-6 py-2 text-xs md:text-sm font-black uppercase tracking-[0.2em] text-white shadow-sm">
                  {nextMatch.competition}
                </span>
                <span className="rounded-full bg-white border border-border px-6 py-2 text-xs md:text-sm font-black uppercase tracking-[0.2em] text-text-secondary shadow-sm">
                  {nextMatch.venue}
                </span>
              </div>
              
              <h1 className="mb-8 w-full max-w-4xl text-5xl font-black tracking-tighter text-chelsea-blue md:text-7xl lg:text-8xl break-words uppercase mix-blend-multiply">
                {nextMatch.opponent}
              </h1>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-12 w-full">
                <div className="bg-background border border-border px-8 py-4 rounded-[2rem] shadow-inner text-center">
                  <p className="text-xl md:text-2xl font-black tracking-[0.1em] text-text-primary uppercase">
                    {new Date(nextMatch.date).toLocaleDateString('en-US', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    }).replace(/\//g, '. ')} 
                  </p>
                </div>
                <div className="bg-background border border-border px-8 py-4 rounded-[2rem] shadow-inner text-center">
                  <p className="text-xl md:text-2xl font-black tracking-[0.1em] text-text-primary uppercase">
                    {nextMatch.stadium}
                  </p>
                </div>
              </div>
              
              <div className="mb-12 w-full max-w-3xl pt-10 border-t border-border border-dashed relative">
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white px-6 py-1 rounded-full border border-border text-sm font-black uppercase tracking-[0.3em] text-chelsea-yellow shadow-sm">
                  Time Remaining
                </span>
                <Countdown targetDate={nextMatch.date} />
              </div>

              <Link
                href={`/matches/${nextMatch.id}`}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-chelsea-blue px-12 py-5 font-black tracking-[0.2em] uppercase text-white transition-all hover:bg-[#0450a8] hover:shadow-lg hover:-translate-y-1"
              >
                <span className="relative z-10">Enter Match</span>
              </Link>
            </div>

            <motion.button
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               onClick={() => setCurrentSlide(0)}
               className="absolute top-8 left-8 bg-white border border-border px-6 py-2 rounded-full text-chelsea-blue hover:bg-background transition-colors text-sm font-black tracking-[0.2em] uppercase flex items-center gap-2 shadow-sm z-20"
            >
               <span className="text-xl">↑</span> Back
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
