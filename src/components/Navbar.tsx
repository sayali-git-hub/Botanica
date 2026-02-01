import { motion } from "framer-motion";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BotanicaLogo } from "./BotanicaLogo";

const navLinks = [
  { label: "Products", href: "/products", isPage: true },
  { label: "Science", href: "#science", isPage: false },
  { label: "Reviews", href: "#reviews", isPage: false },
  { label: "About", href: "/about", isPage: true },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string, isPage: boolean) => {
    e.preventDefault();
    
    if (isPage) {
      navigate(href);
      setIsMenuOpen(false);
      return;
    }
    
    // For anchor links, check if we're on the home page
    if (location.pathname !== '/') {
      // Navigate to home page first, then scroll
      navigate('/' + href);
      setIsMenuOpen(false);
      return;
    }
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  }, [navigate, location.pathname]);

  const handleSearch = useCallback(() => {
    navigate('/search');
  }, [navigate]);

  const handleCart = useCallback(() => {
    navigate('/cart');
  }, [navigate]);

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 lg:mx-6 mt-4">
        <div className="glass-card-strong rounded-2xl shadow-medium">
          <div className="container mx-auto px-5 lg:px-10">
            <div className="flex items-center justify-between h-16 lg:h-20">
              {/* Logo */}
              <a href="/" className="flex items-center py-2">
                <BotanicaLogo size="md" className="lg:hidden" />
                <BotanicaLogo size="lg" className="hidden lg:flex" />
              </a>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.isPage)}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.15 }}
                    className="relative px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 rounded-xl hover:bg-accent/50"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-xl" onClick={handleSearch}>
                  <Search className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative rounded-xl" onClick={handleCart}>
                  <ShoppingBag className="h-5 w-5" />
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-medium rounded-full flex items-center justify-center">
                    2
                  </span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden text-muted-foreground hover:text-foreground rounded-xl"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden py-4 border-t border-border/30"
              >
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.isPage)}
                      className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-xl transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
