'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Countdown({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const target = new Date(targetDate).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!isMounted) return null;

  return (
    <div className="flex flex-wrap justify-center gap-4 text-center items-center">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="hidden md:block text-2xl font-black text-border mix-blend-multiply">•</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="hidden md:block text-2xl font-black text-border mix-blend-multiply">•</span>
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <span className="hidden md:block text-2xl font-black text-border mix-blend-multiply">•</span>
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center"
    >
      <div className="flex h-20 w-32 md:h-28 md:w-44 items-center justify-center rounded-[4rem] bg-card border-[3px] border-border text-5xl md:text-7xl font-black text-chelsea-blue shadow-sm relative overflow-hidden group">
        <div className="absolute inset-0 bg-dot-pattern opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <span className="relative z-10 tracking-tighter mix-blend-multiply">
          {value.toString().padStart(2, '0')}.
        </span>
      </div>
      <span className="mt-3 text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-text-secondary">
        {label}
      </span>
    </motion.div>
  );
}
