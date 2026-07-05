import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

const Card = ({ children, className = '', hover = true }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 20px 25px -5px rgba(20, 74, 39, 0.1)' } : {}}
      transition={{ duration: 0.3 }}
      className={`bg-brand-white rounded-2xl shadow-soft p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
