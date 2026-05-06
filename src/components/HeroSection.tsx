import { useState, useEffect } from "react";

const targetDate = new Date("2026-05-08T00:00:00").getTime();
const kidnapDate = new Date("2026-05-08T15:00:00").getTime();

const useCountdown = (target: number) => {
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = target - Date.now();
    return diff > 0 ? diff : 0;
  });

  useEffect(() => {
    const id = setInterval(() => {
      const diff = target - Date.now();
      setTimeLeft(diff > 0 ? diff : 0);
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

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

const MiniUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <span className="text-base md:text-xl font-black font-mono text-neon-pink tabular-nums">
      {String(value).padStart(2, "0")}
    </span>
    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
  </div>
);

const HeroSection = () => {
  const main = useCountdown(targetDate);
  const kidnap = useCountdown(kidnapDate);

  return (
    <section className="relative flex items-center justify-center overflow-hidden px-4 pt-24 pb-12 md:pt-32 md:pb-16">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <p
          className="text-neon-pink font-mono uppercase tracking-[0.3em] text-sm mb-4 animate-fade-in"
        >
          🔥 Ściśle tajne 🔥
        </p>

        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4"
        >
          <span className="text-primary">KAWALERSKI</span>
          <br />
          <span className="text-foreground">OSTREGO</span>
        </h1>

        <div
          className="mt-8 flex flex-col items-center gap-6 animate-fade-in"
          style={{ animationDelay: "0.3s", animationFillMode: "both" }}
        >
          <div className="flex items-center gap-4 text-lg font-mono">
            <span className="bg-muted px-4 py-2 rounded-lg text-primary font-bold">8-10 MAJA 2026</span>
            <span className="text-muted-foreground">→</span>
            <span className="bg-muted px-4 py-2 rounded-lg text-neon-green font-bold">CAMP FORMOZA</span>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <CountdownUnit value={main.days} label="dni" />
            <span className="text-2xl md:text-4xl font-bold text-muted-foreground">:</span>
            <CountdownUnit value={main.hours} label="godz" />
            <span className="text-2xl md:text-4xl font-bold text-muted-foreground">:</span>
            <CountdownUnit value={main.minutes} label="min" />
            <span className="text-2xl md:text-4xl font-bold text-muted-foreground">:</span>
            <CountdownUnit value={main.seconds} label="sek" />
          </div>

          {/* Mini countdown — Godzina PO */}
          <div className="mt-2 inline-flex flex-col items-center gap-2 px-4 py-3 rounded-xl border border-neon-pink/40 bg-neon-pink/5">
            <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-neon-pink font-bold">
              🥷 Godzina PO — Porwanie Ostrego
            </span>
            <div className="flex items-center gap-2 md:gap-3">
              <MiniUnit value={kidnap.days} label="dni" />
              <span className="text-sm font-bold text-muted-foreground">:</span>
              <MiniUnit value={kidnap.hours} label="godz" />
              <span className="text-sm font-bold text-muted-foreground">:</span>
              <MiniUnit value={kidnap.minutes} label="min" />
              <span className="text-sm font-bold text-muted-foreground">:</span>
              <MiniUnit value={kidnap.seconds} label="sek" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
