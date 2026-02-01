import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Play } from "lucide-react";
import { FloatingParticle, OrganicBlob } from "@/components/FloatingElements";
import heroProduct from "@/assets/hero-product.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: (delay: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

export const Hero = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const productY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 25]);

  const handleShopCollection = useCallback(() => {
    navigate('/products');
  }, [navigate]);

  const handleWatchStory = useCallback(() => {
    navigate('/story');
  }, [navigate]);

  return (
    <section ref={containerRef} className="relative min-h-screen pt-24 lg:pt-28 overflow-hidden">
      {/* Animated Background */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute top-0 right-0 w-full lg:w-[55%] h-[45%] lg:h-full -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-beige via-beige to-cream-dark rounded-bl-[100px] lg:rounded-bl-[200px]" />
        
        {/* Organic Blobs */}
        <OrganicBlob className="w-[400px] h-[400px] bg-sage-glow top-20 right-20" />
        <OrganicBlob className="w-[300px] h-[300px] bg-beige-dark/30 bottom-40 right-40" />
      </motion.div>

      {/* Floating Particles */}
      <FloatingParticle className="top-[20%] left-[15%]" delay={0} size="sm" />
      <FloatingParticle className="top-[40%] left-[8%]" delay={2} size="md" />
      <FloatingParticle className="top-[60%] right-[25%]" delay={4} size="lg" />
      <FloatingParticle className="top-[30%] right-[35%]" delay={1} size="sm" />
      <FloatingParticle className="bottom-[25%] left-[20%]" delay={3} size="md" />
      
      <div className="container mx-auto px-6 lg:px-12 h-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-5rem)] py-12 lg:py-0">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8 order-2 lg:order-1 text-center lg:text-left">
            {/* Tagline */}
            <motion.div 
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="flex items-center justify-center lg:justify-start gap-2 text-primary"
            >
              <Leaf className="w-4 h-4" />
              <span className="text-xs sm:text-sm font-medium uppercase tracking-wide-luxury">
                Clean Beauty, Pure Results
              </span>
            </motion.div>

            {/* Headline - Refined Typography */}
            <motion.h1 
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-luxury text-foreground"
            >
              Nature's Secret
              <br />
              <span className="text-primary">to Radiant Skin</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="text-base lg:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Discover our dermatologist-formulated collection of botanical skincare. 
              Gentle, effective, and crafted with the purest ingredients nature has to offer.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2"
            >
              <Button variant="hero" size="xl" className="group w-full sm:w-auto" onClick={handleShopCollection}>
                Shop Collection
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button variant="hero-outline" size="xl" className="group w-full sm:w-auto" onClick={handleWatchStory}>
                <Play className="w-4 h-4 mr-1" />
                Watch Story
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-6 pt-6"
            >
              {["Cruelty Free", "Vegan", "Clean Ingredients"].map((badge, index) => (
                <motion.div 
                  key={badge}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground"
                >
                  <div className="w-6 h-6 rounded-full bg-sage-light/80 backdrop-blur-sm flex items-center justify-center shrink-0 shadow-xs">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <span>{badge}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Product Image */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            {/* Decorative rings */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] xl:w-[520px] xl:h-[520px] rounded-full border border-beige-dark/20 -z-10" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[360px] lg:h-[360px] xl:w-[420px] xl:h-[420px] rounded-full border border-beige-dark/10 -z-10" 
            />
            
            {/* Floating decorative elements */}
            <motion.div 
              animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex absolute top-4 lg:top-8 left-4 lg:left-0 w-14 lg:w-18 h-14 lg:h-18 glass-card rounded-2xl items-center justify-center shadow-medium"
            >
              <Leaf className="w-6 lg:w-7 h-6 lg:h-7 text-primary" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="hidden sm:block absolute bottom-20 lg:bottom-24 left-0 lg:-left-8 w-12 lg:w-14 h-12 lg:h-14 bg-accent/80 backdrop-blur-sm rounded-2xl shadow-soft" 
            />

            {/* Main Product Image with Parallax */}
            <motion.div 
              style={{ y: productY }}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="relative"
            >
              <motion.img
                src={heroProduct}
                alt="Botanica Premium Skincare Product"
                className="w-[220px] sm:w-[280px] md:w-[320px] lg:w-[400px] xl:w-[450px] h-auto object-contain drop-shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Floating price tag */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -right-2 sm:right-0 lg:-right-6 top-1/4 glass-card-strong rounded-2xl shadow-elevated p-4 lg:p-5"
              >
                <p className="text-xs text-muted-foreground font-medium">Starting at</p>
                <p className="font-serif text-xl lg:text-2xl font-semibold text-foreground">$54</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden lg:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-wide-luxury">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/20 flex items-start justify-center p-1.5"
        >
          <motion.div 
            animate={{ opacity: [0.5, 1, 0.5], height: [6, 10, 6] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 rounded-full bg-primary" 
          />
        </motion.div>
      </motion.div>
    </section>
  );
};