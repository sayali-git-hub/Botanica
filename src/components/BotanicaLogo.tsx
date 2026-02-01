import { motion } from "framer-motion";
import logoImage from "@/assets/botanica-logo.png";

interface BotanicaLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export const BotanicaLogo = ({ className = "", size = "md" }: BotanicaLogoProps) => {
  const sizes = {
    sm: "h-20",
    md: "h-24",
    lg: "h-32",
    xl: "h-40",
  };

  return (
    <motion.div 
      className={`flex items-center overflow-hidden -ml-8 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <img 
        src={logoImage} 
        alt="Botanica Skincare" 
        className={`${sizes[size]} w-auto object-cover object-center`}
      />
    </motion.div>
  );
};
