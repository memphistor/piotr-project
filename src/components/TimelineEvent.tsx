import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TimelineEventProps {
  time: string;
  title: string;
  description: string;
  emoji: string;
  color: "gold" | "pink" | "green" | "blue";
  funFact?: string;
  children?: ReactNode;
}

const colorMap = {
  gold: "border-neon-gold bg-neon-gold/10 text-neon-gold",
  pink: "border-neon-pink bg-neon-pink/10 text-neon-pink",
  green: "border-neon-green bg-neon-green/10 text-neon-green",
  blue: "border-neon-blue bg-neon-blue/10 text-neon-blue",
};

const dotColorMap = {
  gold: "bg-neon-gold shadow-[0_0_12px_hsl(var(--neon-gold))]",
  pink: "bg-neon-pink shadow-[0_0_12px_hsl(var(--neon-pink))]",
  green: "bg-neon-green shadow-[0_0_12px_hsl(var(--neon-green))]",
  blue: "bg-neon-blue shadow-[0_0_12px_hsl(var(--neon-blue))]",
};

const TimelineEvent = ({ time, title, description, emoji, color, funFact, children }: TimelineEventProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="relative pl-8 md:pl-12 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
      
      {/* Timeline dot */}
      <div className={`absolute left-0 top-1 w-3 h-3 rounded-full -translate-x-[5px] ${dotColorMap[color]}`} />

      <div className={`rounded-xl border p-5 md:p-6 ${colorMap[color]} border-opacity-30 bg-opacity-5`}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{emoji}</span>
          <span className="font-mono text-sm opacity-70">{time}</span>
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
        {funFact && (
          <p className="mt-3 text-sm italic opacity-60">💡 {funFact}</p>
        )}
        {children}
      </div>
    </motion.div>
  );
};

export default TimelineEvent;
