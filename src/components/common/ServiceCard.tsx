import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Service } from '../../types';
import * as Icons from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const IconComponent = (Icons as any)[service.icon] || Icons.Package;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative bg-white rounded-2xl p-7 lg:p-8 shadow-soft border border-brand-border/30 hover:border-primary/20 hover:shadow-large transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/[0.02] group-hover:to-accent/[0.02] transition-all duration-300 rounded-2xl" />

      {/* Icon container with premium styling */}
      <div className="relative mb-6">
        <div className="w-14 h-14 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-2xl flex items-center justify-center group-hover:from-primary group-hover:via-secondary group-hover:to-accent transition-all duration-400 shadow-sm group-hover:shadow-md">
          <IconComponent className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-400" />
        </div>
        {/* Decorative dot */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="relative">
        <h3 className="text-xl font-semibold text-brand-heading mb-3 group-hover:text-primary transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-brand-body leading-relaxed text-sm lg:text-base">{service.description}</p>

        {/* Learn more link with arrow */}
        <div className="flex items-center gap-2 mt-5 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transform translate-x-[-8px] group-hover:translate-x-0 transition-all duration-300">
          <span>Learn more</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
    </motion.div>
  );
};

export default ServiceCard;
