import { motion } from "framer-motion";
import { ArrowLeft, Star, ShoppingBag, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { toast } from "@/hooks/use-toast";
import product1 from "@/assets/product-serum.png";
import product2 from "@/assets/product-cream.png";
import product3 from "@/assets/product-oil.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const allProducts = [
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
    category: "Serums",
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
    category: "Moisturizers",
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
    category: "Face Oils",
  },
  {
    id: 4,
    name: "Gentle Cleansing Balm",
    description: "Chamomile + Lavender",
    price: 42,
    image: product2,
    rating: 4.7,
    reviews: 892,
    badge: null,
    category: "Cleansers",
  },
  {
    id: 5,
    name: "Brightening Eye Cream",
    description: "Caffeine + Peptides",
    price: 48,
    image: product1,
    rating: 4.8,
    reviews: 1234,
    badge: null,
    category: "Eye Care",
  },
  {
    id: 6,
    name: "Renewal Night Mask",
    description: "Retinol + Bakuchiol",
    price: 78,
    originalPrice: 95,
    image: product3,
    rating: 4.9,
    reviews: 756,
    badge: "Sale",
    category: "Treatments",
  },
];

const categories = ["All", "Serums", "Moisturizers", "Face Oils", "Cleansers", "Eye Care", "Treatments"];

const Products = () => {
  const navigate = useNavigate();

  const handleAddToCart = useCallback((productName: string) => {
    toast({
      title: "Added to Cart",
      description: `${productName} has been added to your cart.`,
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-20 overflow-hidden">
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
              Our Collection
            </motion.span>
            
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-luxury text-foreground mb-6"
            >
              All Products
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="text-lg text-muted-foreground max-w-2xl leading-relaxed"
            >
              Discover our complete range of botanical skincare, crafted with the purest 
              ingredients for radiant, healthy skin.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="flex flex-wrap gap-2"
            >
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    index === 0
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>
            
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="flex items-center gap-4"
            >
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Filter className="w-4 h-4" />
                Filters
              </button>
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                Sort by: Featured
                <ChevronDown className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {allProducts.map((product, index) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                custom={index * 0.05}
                whileHover={{ y: -8 }}
                className="group relative glass-card-strong rounded-3xl overflow-hidden hover:shadow-elevated transition-all duration-300"
              >
                {product.badge && (
                  <span className="absolute top-6 left-6 z-10 bg-primary text-primary-foreground text-xs font-medium px-4 py-1.5 rounded-full shadow-soft">
                    {product.badge}
                  </span>
                )}

                <div className="relative aspect-square bg-gradient-to-br from-beige/60 to-cream/80 overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-12"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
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

                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm font-medium text-foreground">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews.toLocaleString()})</span>
                  </div>

                  <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {product.description}
                  </p>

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

      <Footer />
    </div>
  );
};

export default Products;
