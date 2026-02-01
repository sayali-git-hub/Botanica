import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Gift, Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Welcome to Botanica!",
        description: "You've been subscribed. Check your email for your 15% discount code.",
      });
      setEmail("");
    }
  };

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
        <div className="absolute inset-0 bg-gradient-to-b from-beige/50 via-beige/70 to-beige/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-sage-light/20 blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Icon */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 3 }}
            transition={{ duration: 0.2 }}
            className="w-20 h-20 rounded-3xl bg-primary/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-10 shadow-soft"
          >
            <Gift className="w-9 h-9 text-primary" />
          </motion.div>

          {/* Content */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury text-foreground mb-6">
            Get 15% Off Your First Order
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
            Subscribe to our newsletter for exclusive offers, skincare tips, and early access to new products.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-8">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-16 px-6 rounded-2xl bg-background/90 backdrop-blur-sm border-border/50 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary shadow-soft text-base"
              required
            />
            <Button type="submit" variant="hero" size="xl" className="group shrink-0 h-16">
              Subscribe
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </form>

          {/* Trust Text */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <p>No spam, unsubscribe anytime. Join 50,000+ skincare lovers.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
