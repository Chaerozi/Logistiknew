import { motion } from "framer-motion";

interface SectionTitleProps {
  badge?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

const SectionTitle = ({
  badge,
  title,
  description,
  centered = true,
}: SectionTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`${centered ? "text-center" : ""} mb-12 lg:mb-16`}
    >
      {/* Badge */}
      {badge && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/5 px-5 py-2"
        >
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            {badge}
          </span>
        </motion.div>
      )}

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`${
          centered ? "mx-auto" : ""
        } max-w-5xl text-3xl font-bold leading-tight text-brand-heading sm:text-4xl lg:text-5xl xl:text-6xl`}
      >
        {title}
      </motion.h2>

      {/* Description */}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`${
            centered ? "mx-auto text-center" : ""
          } mt-6 max-w-3xl text-base leading-8 text-brand-body sm:text-lg`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionTitle;