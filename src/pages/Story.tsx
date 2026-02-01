import { motion } from "framer-motion";
import { ArrowLeft, Play, Leaf, Heart, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const Story = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-beige via-cream to-sage-light/20 -z-10" />
        
        <div className="container mx-auto px-6 lg:px-12">
          <motion.button
            onClick={() => navigate(-1)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back</span>
          </motion.button>

          <div className="max-w-4xl">
            <motion.span
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="text-xs sm:text-sm font-medium uppercase tracking-wide-luxury text-primary mb-4 block"
            >
              Our Story
            </motion.span>
            
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] tracking-luxury text-foreground mb-6"
            >
              From Garden
              <br />
              <span className="text-primary">to Glow</span>
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            >
              Discover the journey behind Botanica – how a passion for pure, botanical 
              skincare evolved into a movement for clean beauty.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="relative aspect-video bg-gradient-to-br from-sage-light to-beige rounded-3xl overflow-hidden shadow-elevated"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center cursor-pointer shadow-elevated"
              >
                <Play className="w-10 h-10 lg:w-12 lg:h-12 text-primary-foreground ml-2" />
              </motion.div>
            </div>
            <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10">
              <p className="text-sm text-foreground/80 font-medium">Watch our story</p>
              <p className="text-xs text-foreground/60">3 min documentary</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              className="prose prose-lg"
            >
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-6">The Beginning</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Botanica was born in 2018 from a simple question: why should we choose between 
                effective skincare and clean ingredients? Our founder, Dr. Elena Rosewood, 
                a dermatologist with over 15 years of experience, was frustrated by the lack 
                of options that truly delivered results without compromising on purity.
              </p>
              
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-6 mt-16">Our Philosophy</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We believe that nature holds the answers to radiant, healthy skin. Every 
                Botanica product is crafted with intention – combining the wisdom of 
                traditional botanicals with cutting-edge scientific research. We source 
                the finest organic ingredients from sustainable farms around the world, 
                ensuring that what goes on your skin is pure, potent, and effective.
              </p>
              
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-6 mt-16">The Future</h2>
              <p className="text-muted-foreground leading-relaxed">
                Today, Botanica serves over 500,000 customers worldwide who have transformed 
                their skincare routines. But we're just getting started. Our commitment to 
                innovation, sustainability, and clean beauty continues to drive us forward 
                as we develop new formulations that honor both your skin and our planet.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-cream/30 to-background">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="font-serif text-3xl lg:text-4xl text-foreground text-center mb-16"
          >
            Our Core Values
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: "Clean Ingredients", description: "Every ingredient is carefully vetted for purity and efficacy" },
              { icon: Heart, title: "Cruelty Free", description: "Never tested on animals, always kind and conscious" },
              { icon: Award, title: "Science-Backed", description: "Formulated by dermatologists with proven results" },
              { icon: Users, title: "Community First", description: "Built by and for people who care about their skin" },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.1}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-sage-light/50 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-6">
              Ready to Transform Your Skin?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join over 500,000 customers who have discovered the power of botanical skincare.
            </p>
            <Button variant="hero" size="xl" onClick={() => navigate('/products')}>
              Explore Our Products
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Story;
