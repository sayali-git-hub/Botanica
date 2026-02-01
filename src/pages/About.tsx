import { motion } from "framer-motion";
import { ArrowLeft, Leaf, Heart, Award, Globe, Users, Sparkles } from "lucide-react";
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

const team = [
  { name: "Dr. Elena Rosewood", role: "Founder & Chief Scientist", image: null },
  { name: "James Chen", role: "Head of Sustainability", image: null },
  { name: "Sofia Martinez", role: "Creative Director", image: null },
  { name: "Michael Thompson", role: "Chief Product Officer", image: null },
];

const milestones = [
  { year: "2018", title: "Founded", description: "Botanica was born from a vision for clean beauty" },
  { year: "2019", title: "First Collection", description: "Launched our signature 3-step routine" },
  { year: "2021", title: "B Corp Certified", description: "Recognized for our social & environmental impact" },
  { year: "2023", title: "500K+ Customers", description: "Half a million people trust Botanica" },
  { year: "2024", title: "Global Expansion", description: "Now available in 50+ countries" },
];

const About = () => {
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
              About Us
            </motion.span>
            
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] tracking-luxury text-foreground mb-6"
            >
              Beauty Rooted
              <br />
              <span className="text-primary">in Nature</span>
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            >
              We're on a mission to transform skincare with pure, potent botanicals 
              that deliver real results without compromising our planet.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
            >
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Botanica, we believe that what you put on your skin matters just as much 
                as what you put in your body. That's why we've dedicated ourselves to creating 
                skincare that harnesses the power of nature's most potent ingredients.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every formula is developed by our team of dermatologists and botanists, 
                combining traditional herbal wisdom with cutting-edge scientific research. 
                The result? Products that are as effective as they are gentle.
              </p>
            </motion.div>
            
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.2}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: Leaf, value: "100%", label: "Natural Ingredients" },
                { icon: Heart, value: "0", label: "Animal Testing" },
                { icon: Globe, value: "50+", label: "Countries" },
                { icon: Sparkles, value: "98%", label: "Satisfaction Rate" },
              ].map((stat, index) => (
                <div key={stat.label} className="glass-card-strong rounded-2xl p-6 text-center">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <p className="font-serif text-3xl font-medium text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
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
            Our Journey
          </motion.h2>
          
          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.1}
                className="flex gap-8 mb-12 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-sage-light/50 flex items-center justify-center font-serif text-lg font-medium text-primary">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-px h-full bg-border/50 mt-4" />
                  )}
                </div>
                <div className="pt-3">
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-4">Meet the Team</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Passionate experts dedicated to creating the best botanical skincare.
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.1}
                className="text-center"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-sage-light to-beige mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-12 h-12 text-primary/50" />
                </div>
                <h3 className="font-serif text-lg font-medium text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-background to-cream/30">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="font-serif text-3xl lg:text-4xl text-foreground text-center mb-16"
          >
            What We Stand For
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: "Sustainability", description: "From sourcing to packaging, every decision considers our environmental impact. We're carbon neutral and working toward becoming carbon negative." },
              { icon: Award, title: "Transparency", description: "We believe you have the right to know exactly what's in your skincare. Every ingredient is listed clearly, with its purpose explained." },
              { icon: Heart, title: "Inclusivity", description: "Great skin is for everyone. Our products are formulated to work across all skin types, tones, and concerns." },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.1}
                className="glass-card-strong rounded-2xl p-8"
              >
                <div className="w-14 h-14 rounded-xl bg-sage-light/50 flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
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
              Join the Botanica Family
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Experience the difference of truly clean, effective skincare.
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

export default About;
