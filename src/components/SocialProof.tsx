import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Award } from "lucide-react";
import { useRef } from "react";

const stats = [
  {
    value: "150K+",
    label: "Happy Customers",
    description: "Worldwide",
  },
  {
    value: "4.9",
    label: "Average Rating",
    description: "From 12K+ reviews",
    isRating: true,
  },
  {
    value: "98%",
    label: "Would Recommend",
    description: "To a friend",
  },
  {
    value: "25+",
    label: "Awards Won",
    description: "Industry recognition",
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

export const SocialProof = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [25, -25]);
  const contentY = useTransform(scrollYProgress, [0, 1], [15, -10]);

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
        <div className="absolute inset-0 bg-gradient-to-b from-card/80 via-beige/60 to-sage-light/40" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-sage-glow/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-beige/40 blur-3xl" />
      </motion.div>

      <motion.div 
        style={{ y: contentY }}
        className="container mx-auto px-6 lg:px-12"
      >
        {/* Section Header */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm mb-6"
          >
            <Award className="w-4 h-4 text-primary" />
            <span className="text-xs sm:text-sm font-medium uppercase tracking-wide-luxury text-primary">
              Trusted by Thousands
            </span>
          </motion.div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury text-foreground mb-4">
            Results That Speak
            <br className="hidden sm:block" />
            <span className="text-primary"> for Themselves</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Join over 150,000 customers who've discovered their best skin yet.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 mb-14">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={index * 0.06}
              whileHover={{ y: -6, scale: 1.01 }}
              className="text-center glass-card-strong p-8 sm:p-10 rounded-3xl hover:shadow-elevated transition-all duration-300"
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground">
                  {stat.value}
                </span>
                {stat.isRating && (
                  <Star className="w-6 sm:w-7 lg:w-8 h-6 sm:h-7 lg:h-8 text-primary fill-primary" />
                )}
              </div>
              <h3 className="text-sm lg:text-base font-medium text-foreground mb-1">
                {stat.label}
              </h3>
              <p className="text-xs lg:text-sm text-muted-foreground">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Brands/Press Logos */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.4}
          className="pt-12 border-t border-border/30"
        >
          <p className="text-center text-sm text-muted-foreground mb-10">
            As featured in
          </p>
          <div className="flex items-center justify-center gap-10 lg:gap-20 flex-wrap">
            {["Vogue", "Elle", "Harper's Bazaar", "Allure", "Glamour"].map((brand, index) => (
              <motion.span
                key={brand}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                whileHover={{ scale: 1.05, color: "hsl(var(--foreground))" }}
                className="font-serif text-2xl lg:text-3xl text-muted-foreground/40 hover:text-muted-foreground tracking-wide transition-all duration-200 cursor-default"
              >
                {brand}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
