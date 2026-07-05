import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { Container } from '../common';
import { statistics } from '../../constants/statistics';
import { TrendingUp, Package, Building2, Heart } from 'lucide-react';

const statIcons = [Package, Building2, TrendingUp, Heart];

const AnimatedCounter = ({ value, suffix }: { value: string; suffix?: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayValue = useTransform(rounded, (latest) => `${latest}${suffix || ''}`);

  useEffect(() => {
    const numValue = parseInt(value);
    const controls = animate(count, numValue, {
      duration: 2,
      ease: 'easeOut',
    });
    return controls.stop;
  }, [count, value]);

  return <motion.span className="tabular-nums">{displayValue}</motion.span>;
};

const Statistics = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary" />

      {/* Layered patterns */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      {/* Decorative blurs — smaller on mobile so they don't overflow or slow scroll */}
      <div className="absolute top-0 left-0 h-[220px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-2xl sm:h-[400px] sm:w-[600px] sm:blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[260px] w-[260px] translate-x-1/4 translate-y-1/4 rounded-full bg-accent/10 blur-2xl sm:h-[500px] sm:w-[500px] sm:blur-3xl" />

      {/* Floating geometric shapes — hidden on mobile to reduce clutter */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 left-[10%] hidden h-20 w-20 rounded-2xl border border-white/10 opacity-30 sm:block"
      />
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-32 right-[15%] hidden h-16 w-16 rounded-full border border-white/10 opacity-30 sm:block"
      />

      <Container className="relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm sm:mb-6 sm:px-4 sm:py-2"
          >
            <TrendingUp className="h-3.5 w-3.5 text-white/80 sm:h-4 sm:w-4" />
            <span className="text-xs font-medium uppercase tracking-wider text-white/90 sm:text-sm">
              Our Impact
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-3 text-2xl font-bold text-white sm:mb-4 sm:text-4xl lg:text-5xl"
          >
            Numbers That Speak
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-xs text-sm text-white/70 sm:max-w-xl sm:text-lg"
          >
            Our commitment to excellence is reflected in every milestone we achieve.
          </motion.p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4 lg:gap-10">
          {statistics.map((statistic, index) => {
            const IconComponent = statIcons[index] || Package;
            return (
              <motion.div
                key={statistic.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                {/* Glass card */}
                <div className="relative rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/15 sm:rounded-2xl sm:p-6 lg:p-8">
                  {/* Icon */}
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors duration-300 group-hover:bg-white/20 sm:mb-5 sm:h-14 sm:w-14 sm:rounded-xl">
                    <IconComponent className="h-5 w-5 text-white sm:h-7 sm:w-7" />
                  </div>

                  {/* Counter value */}
                  <div className="mb-1 text-2xl font-bold tracking-tight text-white sm:mb-2 sm:text-4xl lg:text-5xl xl:text-6xl">
                    <AnimatedCounter value={statistic.value} suffix={statistic.suffix} />
                  </div>

                  {/* Label */}
                  <p className="text-xs leading-snug text-white/70 sm:text-sm lg:text-base">
                    {statistic.label}
                  </p>

                  {/* Decorative line on hover */}
                  <div className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full bg-white/30 transition-all duration-500 group-hover:w-3/4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Statistics;