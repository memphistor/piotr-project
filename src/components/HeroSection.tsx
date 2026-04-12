import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const targetDate = new Date("2026-05-08T00:00:00").getTime();

const useCountdown = () => {
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = targetDate - Date.now();
    return diff > 0 ? diff : 0;
  });

  useEffect(() => {
    const id = setInterval(() => {
      const diff = targetDate - Date.now();
      setTimeLeft(diff > 0 ? diff : 0);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return { days, hours, minutes, seconds };
};

const CountdownUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <span className="text-3xl md:text-5xl font-black font-mono text-primary tabular-nums">
      {String(value).padStart(2, "0")}
    </span>
    <span className="text-xs md:text-sm uppercase tracking-widest text-muted-foreground mt-1">{label}</span>
  </div>
);

const HeroSection = () => {
  const { days, hours, minutes, seconds } = useCountdown();

  return (
    <section className="relative flex items-center justify-center overflow-hidden px-4 pt-24 pb-12 md:pt-32 md:pb-16">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-neon-pink font-mono uppercase tracking-[0.3em] text-sm mb-4"
        >
          🔥 Ściśle tajne 🔥
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4"
        >
          <span className="text-primary">KAWALERSKI</span>
          <br />
          <span className="text-foreground">OSTREGO</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-4 text-lg font-mono">
            <span className="bg-muted px-4 py-2 rounded-lg text-primary font-bold">8-10 MAJA 2026</span>
            <span className="text-muted-foreground">→</span>
            <span className="bg-muted px-4 py-2 rounded-lg text-neon-green font-bold">CAMP FORMOZA</span>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <CountdownUnit value={days} label="dni" />
            <span className="text-2xl md:text-4xl font-bold text-muted-foreground">:</span>
            <CountdownUnit value={hours} label="godz" />
            <span className="text-2xl md:text-4xl font-bold text-muted-foreground">:</span>
            <CountdownUnit value={minutes} label="min" />
            <span className="text-2xl md:text-4xl font-bold text-muted-foreground">:</span>
            <CountdownUnit value={seconds} label="sek" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
