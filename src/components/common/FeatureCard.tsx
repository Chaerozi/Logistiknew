import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Feature } from '../../types';

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

const FeatureCard = ({ feature, index }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="flex items-start gap-4 group"
    >
      {/* Animated check container */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 + 0.2, type: 'spring', stiffness: 200 }}
        className="relative flex-shrink-0"
      >
        <div className="w-10 h-10 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center group-hover:from-accent group-hover:to-secondary transition-all duration-300">
          <Check className="w-5 h-5 text-accent group-hover:text-white transition-colors duration-300" />
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-accent/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
      </motion.div>

      {/* Content */}
      <div className="pt-0.5">
        <h4 className="font-semibold text-brand-heading mb-1.5 group-hover:text-primary transition-colors duration-300">
          {feature.title}
        </h4>
        <p className="text-brand-body text-sm leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
