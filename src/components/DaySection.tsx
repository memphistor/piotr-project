import { motion } from "framer-motion";
import { ReactNode } from "react";

interface DaySectionProps {
  day: string;
  date: string;
  subtitle: string;
  emoji: string;
  children: ReactNode;
}

const DaySection = ({ day, date, subtitle, emoji, children }: DaySectionProps) => {
  return (
    <section className="mb-16 md:mb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 md:mb-12"
      >
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">{emoji}</span>
          <span className="font-mono text-primary text-sm uppercase tracking-widest">{date}</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-foreground">{day}</h2>
        <p className="text-muted-foreground mt-1 text-lg">{subtitle}</p>
      </motion.div>
      <div className="ml-2 md:ml-4">
        {children}
      </div>
    </section>
  );
};

export default DaySection;
