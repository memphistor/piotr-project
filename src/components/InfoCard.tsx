import { motion } from "framer-motion";
import { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  emoji: string;
  items: ReactNode[];
}

const InfoCard = ({ title, emoji, items }: InfoCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card border border-border rounded-xl p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">{emoji}</span>
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
            <span className="text-primary mt-0.5">▸</span>
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default InfoCard;
