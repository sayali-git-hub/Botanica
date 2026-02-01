import { Sparkles, Leaf, Shield, Droplets, Heart, Recycle } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Pure botanical extracts sourced from organic farms worldwide",
  },
  {
    icon: Shield,
    title: "Dermatologist Tested",
    description: "Clinically proven formulas safe for all skin types",
  },
  {
    icon: Droplets,
    title: "Deep Hydration",
    description: "Advanced moisture technology for 72-hour hydration",
  },
  {
    icon: Sparkles,
    title: "Visible Results",
    description: "See improvement in skin texture within 2 weeks",
  },
  {
    icon: Heart,
    title: "Cruelty Free",
    description: "Never tested on animals, always ethical beauty",
  },
  {
    icon: Recycle,
    title: "Sustainable",
    description: "Eco-friendly packaging, carbon-neutral shipping",
  },
];

export const Benefits = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-sage-light">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-3">
            Why Choose Us
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-foreground mb-4">
            The Botanica Difference
          </h2>
          <p className="text-lg text-muted-foreground">
            We believe skincare should be simple, effective, and kind to both your skin and the planet.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group bg-background p-8 rounded-3xl shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-sage-light flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <benefit.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};