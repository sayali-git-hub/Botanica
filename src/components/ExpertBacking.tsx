import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Award, BadgeCheck, FlaskConical, Users } from "lucide-react";

const credentials = [
  {
    icon: FlaskConical,
    title: "Lab Tested",
    description: "Every formula undergoes rigorous testing in certified laboratories.",
  },
  {
    icon: BadgeCheck,
    title: "Dermatologist Approved",
    description: "Developed and endorsed by board-certified dermatologists.",
  },
  {
    icon: Award,
    title: "Clinical Studies",
    description: "Proven efficacy through independent clinical trials.",
  },
  {
    icon: Users,
    title: "Allergy Tested",
    description: "Safe for sensitive skin, tested on diverse skin types.",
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

export const ExpertBacking = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const leftContentY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const rightContentY = useTransform(scrollYProgress, [0, 1], [20, -15]);

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="relative py-20 lg:py-28 bg-foreground text-primary-foreground overflow-hidden"
    >
      {/* Parallax Background Elements */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/3 blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <motion.div
            style={{ y: leftContentY }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-wide-luxury text-primary mb-5">
              <FlaskConical className="w-4 h-4" />
              Backed by Science
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury mb-6">
              Expert Formulated,
              <br />
              <span className="text-primary">Clinically Proven</span>
            </h2>
            <p className="text-lg lg:text-xl text-primary-foreground/70 leading-relaxed mb-10">
              Our formulations are developed in partnership with leading dermatologists and 
              backed by peer-reviewed research. Each product undergoes rigorous clinical testing 
              to ensure safety, efficacy, and visible results.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-10 lg:gap-14">
              {[
                { value: "15+", label: "Years Research" },
                { value: "50+", label: "Clinical Studies" },
                { value: "12", label: "Expert Advisors" },
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                >
                  <span className="font-serif text-4xl lg:text-5xl xl:text-6xl text-primary">{stat.value}</span>
                  <p className="text-sm text-primary-foreground/60 mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Credentials Grid */}
          <motion.div
            style={{ y: rightContentY }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
            className="grid sm:grid-cols-2 gap-5 lg:gap-6"
          >
            {credentials.map((cred, index) => (
              <motion.div
                key={cred.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.06}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-3xl p-8 hover:bg-primary-foreground/10 transition-all duration-300"
              >
                <cred.icon className="w-9 h-9 text-primary mb-5" />
                <h3 className="font-serif text-xl text-primary-foreground mb-3">
                  {cred.title}
                </h3>
                <p className="text-sm text-primary-foreground/60 leading-relaxed">
                  {cred.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
