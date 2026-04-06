import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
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

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-2xl md:text-3xl font-bold text-secondary mb-2"
        >
          🎰 Piotr wchodzi w grę 🎰
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-4 text-lg font-mono">
            <span className="bg-muted px-4 py-2 rounded-lg text-primary font-bold">8-10 MAJA 2026</span>
            <span className="text-muted-foreground">→</span>
            <span className="bg-muted px-4 py-2 rounded-lg text-neon-green font-bold">POZNAŃ</span>
          </div>
          <p className="text-muted-foreground text-sm mt-2">
            Ślub: 19 czerwca 2026 · Max 14 wojowników · Organizator: Filip (świadek)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-12"
        >
          <a href="#plan" className="text-muted-foreground hover:text-primary transition-colors animate-bounce inline-block">
            <span className="text-sm block mb-1">Scrolluj po plan</span>
            <span className="text-2xl">↓</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
