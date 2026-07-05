import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

const TestimonialCard = ({ testimonial, index }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group relative bg-white rounded-2xl p-7 lg:p-8 shadow-soft border border-brand-border/30 hover:border-primary/20 hover:shadow-large transition-all duration-300"
    >
      {/* Quote decorator */}
      <div className="absolute top-6 right-6 w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center opacity-60 group-hover:opacity-100 group-hover:bg-primary/10 transition-all duration-300">
        <Quote className="w-5 h-5 text-primary/60 group-hover:text-primary transition-colors duration-300" />
      </div>

      {/* Star rating */}
      <div className="flex items-center gap-1 mb-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + i * 0.05, duration: 0.3 }}
          >
            <Star
              className={`w-5 h-5 ${
                i < testimonial.rating
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-gray-200 text-gray-200'
              }`}
            />
          </motion.div>
        ))}
      </div>

      {/* Testimonial content */}
      <p className="text-brand-body leading-relaxed mb-6 text-sm lg:text-base">
        "{testimonial.content}"
      </p>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-brand-border via-transparent to-brand-border mb-6" />

      {/* Author info */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">{testimonial.avatar}</span>
          </div>
          {/* Online indicator */}
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-white" />
        </div>
        <div>
          <h4 className="font-semibold text-brand-heading group-hover:text-primary transition-colors duration-300">
            {testimonial.name}
          </h4>
          <p className="text-sm text-brand-body">
            {testimonial.role}
          </p>
          <p className="text-xs text-brand-body/70 mt-0.5">
            {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
