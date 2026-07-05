import { motion } from 'framer-motion';
import { GalleryCategory } from '../../types';

interface GalleryFilterProps {
  categories: GalleryCategory[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const GalleryFilter = ({ categories, activeCategory, onCategoryChange }: GalleryFilterProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-10">
      {categories.map((category, index) => {
        const isActive = activeCategory === category.id;
        return (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onCategoryChange(category.id)}
            className={`relative px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
              isActive
                ? 'text-white'
                : 'text-brand-body hover:text-brand-heading bg-brand-background hover:bg-white'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="galleryFilter"
                className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-xl"
                transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default GalleryFilter;
