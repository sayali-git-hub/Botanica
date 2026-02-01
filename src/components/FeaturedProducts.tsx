import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Star, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import product1 from "@/assets/product-serum.png";
import product2 from "@/assets/product-cream.png";
import product3 from "@/assets/product-oil.png";

const products = [
  {
    id: 1,
    name: "Revitalizing Serum",
    description: "Vitamin C + Hyaluronic Acid",
    price: 68,
    originalPrice: 85,
    image: product1,
    rating: 4.9,
    reviews: 2847,
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Hydra Glow Cream",
    description: "Deep Moisture Complex",
    price: 54,
    image: product2,
    rating: 4.8,
    reviews: 1923,
    badge: null,
  },
  {
    id: 3,
    name: "Botanical Face Oil",
    description: "Rosehip + Jojoba Blend",
    price: 72,
    image: product3,
    rating: 4.9,
    reviews: 1456,
    badge: "New",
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

export const FeaturedProducts = () => {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const handleViewAllProducts = useCallback(() => {
    navigate('/products');
  }, [navigate]);

  const handleAddToCart = useCallback((productName: string) => {
    toast({
      title: "Added to Cart",
      description: `${productName} has been added to your cart.`,
    });
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="products" 
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle background parallax */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-cream/30 to-background"
      />

      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 lg:mb-16"
        >
          <div>
            <span className="text-xs sm:text-sm font-medium uppercase tracking-wide-luxury text-primary mb-4 block">
              Our Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-luxury text-foreground">
              Customer Favorites
            </h2>
          </div>
          <Button variant="hero-outline" size="lg" className="group w-fit" onClick={handleViewAllProducts}>
            View All Products
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={index * 0.08}
              whileHover={{ y: -8 }}
              className="group relative glass-card-strong rounded-3xl overflow-hidden hover:shadow-elevated transition-all duration-300"
            >
              {/* Badge */}
              {product.badge && (
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="absolute top-6 left-6 z-10 bg-primary text-primary-foreground text-xs font-medium px-4 py-1.5 rounded-full shadow-soft"
                >
                  {product.badge}
                </motion.span>
              )}

              {/* Image Container */}
              <div className="relative aspect-square bg-gradient-to-br from-beige/60 to-cream/80 overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-12"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
                {/* Quick Add Overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-500 flex items-end justify-center pb-10 opacity-0 group-hover:opacity-100">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Button variant="hero" size="lg" className="shadow-elevated" onClick={() => handleAddToCart(product.name)}>
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </motion.div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10">
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviews.toLocaleString()})</span>
                </div>

                {/* Name & Description */}
                <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-center gap-3">
                  <span className="text-xl font-semibold text-foreground">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
