import { motion } from 'framer-motion';
import { Container } from '../common';
import { partners } from '../../constants/partners';

const Partners = () => {
  return (
    <section className="relative overflow-hidden bg-brand-background py-16 lg:py-20">
      {/* Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-brand-border to-transparent" />

      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
            Trusted By
          </p>

          <h2 className="mt-3 text-3xl font-bold text-brand-heading lg:text-4xl">
            Our Trusted Partners
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-brand-body leading-7">
            We collaborate with trusted partners across logistics,
            transportation, and supply chain industries to deliver
            reliable and efficient services.
          </p>
        </motion.div>

        {/* Mobile Marquee */}
<div className="overflow-hidden lg:hidden">
  <motion.div
    className="flex w-max items-center gap-10"
    animate={{
      x: ['0%', '-50%'],
    }}
    transition={{
      repeat: Infinity,
      duration: 20,
      ease: 'linear',
    }}
  >
    {[...partners, ...partners].map((partner, index) => (
      <div
        key={`${partner.id}-${index}`}
        className="flex h-16 min-w-[120px] items-center justify-center"
      >
        <img
          src={partner.logo}
          alt={partner.name}
          className="h-12 w-auto object-contain grayscale opacity-70 transition-all duration-300"
        />
      </div>
    ))}
  </motion.div>
</div>

{/* Desktop Grid */}
<div className="hidden flex-wrap items-center justify-center gap-x-16 gap-y-10 lg:flex lg:gap-x-20">
  {partners.map((partner, index) => (
    <motion.div
      key={partner.id}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      whileHover={{
        scale: 1.05,
        y: -3,
      }}
      className="group flex items-center justify-center"
    >
      <img
        src={partner.logo}
        alt={partner.name}
        className="
          h-20
          w-auto
          object-contain
          grayscale
          opacity-70
          transition-all
          duration-300
          group-hover:grayscale-0
          group-hover:opacity-100
        "
      />
    </motion.div>
  ))}
</div>
      </Container>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-brand-border to-transparent" />
    </section>
  );
};

export default Partners;