import { motion } from 'framer-motion';
import { Statistic } from '../../types';

interface StatCardProps {
  statistic: Statistic;
  index: number;
}

const StatCard = ({ statistic, index }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
        {statistic.value}
        <span className="text-accent">{statistic.suffix}</span>
      </div>
      <p className="text-white/80 text-sm md:text-base">{statistic.label}</p>
    </motion.div>
  );
};

export default StatCard;
