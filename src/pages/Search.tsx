import { motion } from "framer-motion";
import { ArrowLeft, Search as SearchIcon, Star, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { useState, useCallback } from "react";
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
    image: product1,
    rating: 4.9,
    reviews: 2847,
  },
  {
    id: 2,
    name: "Hydra Glow Cream",
    description: "Deep Moisture Complex",
    price: 54,
    image: product2,
    rating: 4.8,
    reviews: 1923,
  },
  {
    id: 3,
    name: "Botanical Face Oil",
    description: "Rosehip + Jojoba Blend",
    price: 72,
    image: product3,
    rating: 4.9,
    reviews: 1456,
  },
];

const popularSearches = ["Vitamin C", "Hydrating", "Anti-aging", "Serum", "Face Oil", "Moisturizer"];

const Search = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.length > 0) {
      setHasSearched(true);
    }
  }, []);

  const handleAddToCart = useCallback((productName: string) => {
    toast({
      title: "Added to Cart",
      description: `${productName} has been added to your cart.`,
    });
  }, []);

  const filteredProducts = allProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

          <div className="max-w-2xl mx-auto text-center">
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-luxury text-foreground mb-8"
            >
              Search
            </motion.h1>
            
            {/* Search Input */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="relative"
            >
              <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for products, ingredients..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full h-16 pl-14 pr-6 text-lg rounded-2xl border-border/50 bg-background/80 backdrop-blur-sm focus-visible:ring-primary"
              />
            </motion.div>
            
            {/* Popular Searches */}
            {!hasSearched && (
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mt-8"
              >
                <p className="text-sm text-muted-foreground mb-4">Popular searches</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSearch(term)}
                      className="px-4 py-2 text-sm bg-muted text-muted-foreground hover:bg-accent hover:text-foreground rounded-full transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Search Results */}
      {hasSearched && (
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-muted-foreground mb-8"
            >
              {filteredProducts.length} results for "{searchQuery}"
            </motion.p>
            
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    variants={fadeInUp}
                    initial="hidden"
                    animate="visible"
                    custom={index * 0.05}
                    whileHover={{ y: -8 }}
                    className="group relative glass-card-strong rounded-3xl overflow-hidden hover:shadow-elevated transition-all duration-300"
                  >
                    <div className="relative aspect-square bg-gradient-to-br from-beige/60 to-cream/80 overflow-hidden">
                      <motion.img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain p-12"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-500 flex items-end justify-center pb-10 opacity-0 group-hover:opacity-100">
                        <Button variant="hero" size="lg" className="shadow-elevated" onClick={() => handleAddToCart(product.name)}>
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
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

                      <span className="text-xl font-semibold text-foreground">
                        ${product.price}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground mb-6">No products found matching your search.</p>
                <Button variant="hero-outline" onClick={() => navigate('/products')}>
                  Browse All Products
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Search;
