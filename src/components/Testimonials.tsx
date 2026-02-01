import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Verified Buyer",
    avatar: "SM",
    rating: 5,
    text: "After just two weeks of using the Revitalizing Serum, my skin has never looked better. The natural glow is exactly what I was looking for!",
    product: "Revitalizing Serum",
  },
  {
    id: 2,
    name: "Emily Chen",
    role: "Skincare Enthusiast",
    avatar: "EC",
    rating: 5,
    text: "Finally found a brand that combines luxury with clean ingredients. The Hydra Glow Cream is now a staple in my morning routine.",
    product: "Hydra Glow Cream",
  },
  {
    id: 3,
    name: "Jessica Taylor",
    role: "Beauty Editor",
    avatar: "JT",
    rating: 5,
    text: "As someone who reviews hundreds of skincare products, Botanica stands out for its pure formulations and visible results. Highly recommend.",
    product: "Complete Collection",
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

export const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section 
      ref={sectionRef}
      id="reviews" 
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background via-cream/20 to-background" />
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-sage-light/20 blur-3xl" />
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
            Customer Love
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury text-foreground mb-6">
            Real Stories, Real Results
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
            Join thousands of happy customers who've transformed their skincare routine.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={index * 0.08}
              whileHover={{ y: -6 }}
              className="relative glass-card-strong rounded-3xl p-8 lg:p-10 hover:shadow-elevated transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-8 right-8 w-12 h-12 text-sage-light/80" />

              {/* Stars */}
              <div className="flex gap-1.5 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground leading-relaxed mb-10 text-lg lg:text-xl font-light">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sage-light to-beige flex items-center justify-center shadow-soft">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              {/* Product Tag */}
              <div className="mt-8 pt-6 border-t border-border/40">
                <p className="text-xs text-muted-foreground">
                  Purchased: <span className="text-primary font-medium">{testimonial.product}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
