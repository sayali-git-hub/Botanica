import { motion } from "framer-motion";
import { Leaf, Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

const footerLinks = {
  shop: {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Serums", href: "/products" },
      { label: "Moisturizers", href: "/products" },
      { label: "Face Oils", href: "/products" },
      { label: "Gift Sets", href: "/products" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Story", href: "/story" },
      { label: "Sustainability", href: "/about" },
      { label: "Careers", href: "/about" },
      { label: "Press", href: "/about" },
    ],
  },
  support: {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/about" },
      { label: "FAQ", href: "/about" },
      { label: "Shipping", href: "/about" },
      { label: "Returns", href: "/about" },
      { label: "Track Order", href: "/cart" },
    ],
  },
};

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Youtube, href: "https://youtube.com", label: "Youtube" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

export const Footer = () => {
  const navigate = useNavigate();

  const handleLinkClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  }, [navigate]);

  const handleSocialClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    window.open(href, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <footer id="about" className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-14 lg:gap-10">
          {/* Brand Column */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-serif text-2xl lg:text-3xl font-medium">
                Botanica
              </span>
            </div>
            <p className="text-primary-foreground/60 leading-relaxed mb-10 max-w-sm text-base lg:text-lg">
              Luxury skincare rooted in nature. We believe in the power of botanicals to transform your skin, naturally.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  onClick={(e) => handleSocialClick(e, social.href)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-12 h-12 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          {Object.values(footerLinks).map((column, index) => (
            <motion.div 
              key={column.title}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1 + index * 0.1}
            >
              <h4 className="font-medium text-sm uppercase tracking-wide-luxury mb-6">
                {column.title}
              </h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-primary-foreground/60 hover:text-primary-foreground transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.4}
          className="mt-20 pt-10 border-t border-primary-foreground/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-primary-foreground/50">
              © 2025 Botanica. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-primary-foreground/50">
              <a href="/about" onClick={(e) => handleLinkClick(e, "/about")} className="hover:text-primary-foreground transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="/about" onClick={(e) => handleLinkClick(e, "/about")} className="hover:text-primary-foreground transition-colors duration-300">
                Terms of Service
              </a>
              <a href="/about" onClick={(e) => handleLinkClick(e, "/about")} className="hover:text-primary-foreground transition-colors duration-300">
                Cookie Settings
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
