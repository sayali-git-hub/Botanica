import { motion } from "framer-motion";

interface FloatingParticleProps {
  className?: string;
  delay?: number;
  duration?: number;
  size?: "sm" | "md" | "lg";
}

export const FloatingParticle = ({ 
  className = "", 
  delay = 0, 
  duration = 20,
  size = "md" 
}: FloatingParticleProps) => {
  const sizeClasses = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-5 h-5",
  };

  return (
    <motion.div
      className={`absolute rounded-full bg-sage-glow/40 ${sizeClasses[size]} ${className}`}
      animate={{
        y: [-20, 20, -20],
        x: [-10, 15, -10],
        scale: [1, 1.1, 1],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

interface OrganicBlobProps {
  className?: string;
}

export const OrganicBlob = ({ className = "" }: OrganicBlobProps) => {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      animate={{
        scale: [1, 1.08, 1],
        opacity: [0.15, 0.25, 0.15],
        rotate: [0, 5, 0],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

export const FloatingLeaf = ({ className = "", delay = 0 }: { className?: string; delay?: number }) => {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{
        y: [-10, 10, -10],
        rotate: [-5, 5, -5],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-primary/20">
        <path
          d="M12 2C6.5 2 2 6.5 2 12c0 5.5 4.5 10 10 10 1.5 0 3-.3 4.3-.9-1.5-1.5-2.3-3.5-2.3-5.6 0-4.4 3.6-8 8-8.5C20.8 4.2 16.8 2 12 2z"
          fill="currentColor"
        />
      </svg>
    </motion.div>
  );
};