import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Droplets, Flower2, Sparkles, Sun, Leaf, Heart } from "lucide-react";

const ingredients = [
  {
    icon: Droplets,
    name: "Hyaluronic Acid",
    benefit: "Deep Hydration",
    description: "Holds 1000x its weight in water, plumping skin from within for lasting moisture.",
  },
  {
    icon: Sun,
    name: "Vitamin C",
    benefit: "Brightening",
    description: "Potent antioxidant that fades dark spots and boosts collagen for radiant skin.",
  },
  {
    icon: Flower2,
    name: "Rosehip Oil",
    benefit: "Regeneration",
    description: "Rich in vitamins A & E, promotes cell turnover and reduces fine lines.",
  },
  {
    icon: Leaf,
    name: "Green Tea Extract",
    benefit: "Protection",
    description: "Powerful polyphenols shield skin from environmental stressors and free radicals.",
  },
  {
    icon: Sparkles,
    name: "Niacinamide",
    benefit: "Pore Refinement",
    description: "Minimizes pores, balances oil production, and strengthens skin barrier.",
  },
  {
    icon: Heart,
    name: "Squalane",
    benefit: "Nourishment",
    description: "Plant-derived emollient that mimics skin's natural oils for silky softness.",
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

export const IngredientScience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const contentY = useTransform(scrollYProgress, [0, 1], [15, -10]);

  return (
    <section 
      ref={sectionRef}
      id="science"
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cream/50 via-sage-light/30 to-cream/50" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-sage-glow/30 blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-beige/50 blur-3xl" />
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
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-wide-luxury text-primary mb-5">
            <Sparkles className="w-4 h-4" />
            Science Meets Nature
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury text-foreground mb-6">
            Powered by Botanicals
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
            Each ingredient is carefully selected and clinically proven to deliver visible results, 
            harnessing the power of nature backed by scientific research.
          </p>
        </motion.div>

        {/* Ingredients Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {ingredients.map((ingredient) => (
            <motion.div
              key={ingredient.name}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group glass-card-strong rounded-3xl p-8 lg:p-10 hover:shadow-elevated transition-shadow duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-sage-light/80 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                <ingredient.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <div className="space-y-3">
                <span className="text-xs font-medium uppercase tracking-wide-luxury text-primary">
                  {ingredient.benefit}
                </span>
                <h3 className="font-serif text-xl lg:text-2xl text-foreground">
                  {ingredient.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {ingredient.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
