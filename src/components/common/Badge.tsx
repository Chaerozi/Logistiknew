import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'premium';
}

const Badge = ({ children, className = '', variant = 'default' }: BadgeProps) => {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
        variant === 'premium'
          ? 'bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10 border border-primary/20 text-primary hover:border-primary/40'
          : 'bg-primary/5 text-primary border border-transparent hover:border-primary/20'
      } ${className}`}
    >
      {variant === 'premium' && (
        <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
      )}
      {children}
    </motion.span>
  );
};

export default Badge;
