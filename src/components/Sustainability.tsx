import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Leaf, Recycle, Heart, Globe } from "lucide-react";

const values = [
  {
    icon: Recycle,
    title: "Sustainable Packaging",
    description: "100% recyclable materials, refillable containers, and plastic-free shipping.",
  },
  {
    icon: Heart,
    title: "Cruelty Free Forever",
    description: "Never tested on animals. Certified by Leaping Bunny and PETA.",
  },
  {
    icon: Leaf,
    title: "Clean Sourcing",
    description: "Ethically harvested ingredients from certified organic farms worldwide.",
  },
  {
    icon: Globe,
    title: "Carbon Neutral",
    description: "Offsetting 100% of our carbon footprint through verified programs.",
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

export const Sustainability = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [25, -25]);

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cream/40 via-sage-light/30 to-cream/40" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-sage-glow/20 blur-3xl" />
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
            <Leaf className="w-4 h-4" />
            Our Promise
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury text-foreground mb-6">
            Beauty That Cares
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
            We believe in beauty that's kind—to your skin, to animals, and to our planet.
          </p>
        </motion.div>

        {/* Values - Horizontal Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={index * 0.06}
              whileHover={{ y: -6 }}
              className="glass-card-strong rounded-3xl p-8 lg:p-10 text-center hover:shadow-elevated transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-sage-light/80 mx-auto flex items-center justify-center mb-6">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-4">
                {value.title}
              </h3>
              <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.4}
          className="pt-12 text-center border-t border-border/30"
        >
          <p className="text-muted-foreground mb-6">
            Certified by leading sustainability organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-16 text-muted-foreground/50">
            {["B Corp", "1% For The Planet", "Leaping Bunny", "PETA"].map((cert, index) => (
              <motion.span 
                key={cert} 
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.04, duration: 0.25 }}
                whileHover={{ scale: 1.05, color: "hsl(var(--muted-foreground))" }}
                className="font-serif text-xl lg:text-2xl transition-colors duration-300 cursor-default"
              >
                {cert}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
