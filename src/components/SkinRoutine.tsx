import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Droplet, Sparkles, Heart, Shield } from "lucide-react";

const steps = [
  {
    icon: Droplet,
    step: "01",
    title: "Cleanse",
    description: "Gently remove impurities with our pH-balanced botanical cleanser.",
    time: "AM & PM",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Treat",
    description: "Target specific concerns with our potent vitamin-enriched serums.",
    time: "AM & PM",
  },
  {
    icon: Heart,
    step: "03",
    title: "Hydrate",
    description: "Lock in moisture with our lightweight, deeply nourishing cream.",
    time: "AM & PM",
  },
  {
    icon: Shield,
    step: "04",
    title: "Protect",
    description: "Shield from environmental damage with mineral SPF protection.",
    time: "AM Only",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

export const SkinRoutine = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [25, -25]);

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-beige/40 via-beige/60 to-beige/40" />
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full bg-sage-light/30 blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-wide-luxury text-primary mb-5">
            Your Daily Ritual
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury text-foreground mb-6">
            Simple. Effective. Radiant.
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
            A curated four-step routine designed by dermatologists for optimal skin health.
          </p>
        </motion.div>

        {/* Steps - Horizontal Layout */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-28 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-transparent via-beige-dark/30 to-transparent" />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                custom={index * 0.08}
                className="relative"
              >
                {/* Card */}
                <motion.div 
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="glass-card-strong rounded-3xl p-8 lg:p-10 text-center hover:shadow-elevated transition-shadow duration-300"
                >
                  {/* Step Number */}
                  <div className="relative inline-flex mb-8">
                    <div className="w-18 h-18 rounded-full bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center shadow-soft">
                      {step.step}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    {step.description}
                  </p>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-sage-light/80 text-primary text-xs font-medium">
                    {step.time}
                  </span>
                </motion.div>

                {/* Arrow - Desktop only */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-28 -right-3 transform translate-x-1/2 z-10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-beige-dark/50">
                      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
