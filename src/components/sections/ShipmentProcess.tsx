import { motion } from 'framer-motion';
import { Container } from '../common';
import { shipmentProcess } from '../../constants/process';
import * as Icons from 'lucide-react';

const ShipmentProcess = () => {
  return (
    <section
      id="tracking"
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32"
    >
      {/* Subtle background decorations */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* Background gradients — dikecilkan di mobile */}
      <div className="absolute top-1/2 left-0 h-[220px] w-[320px] -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/5 to-transparent blur-2xl sm:h-[400px] sm:w-[600px] sm:blur-3xl" />
      <div className="absolute top-1/2 right-0 h-[180px] w-[260px] -translate-y-1/2 rounded-full bg-gradient-to-l from-accent/5 to-transparent blur-2xl sm:h-[300px] sm:w-[500px] sm:blur-3xl" />

      <Container className="relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 sm:mb-6 sm:px-4 sm:py-2"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
              How It Works
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-3 text-2xl font-bold text-brand-heading sm:mb-4 sm:text-4xl lg:text-5xl"
          >
            Simple Shipment Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-xs text-sm text-brand-body sm:max-w-2xl sm:text-lg"
          >
            Track your package through every step with our transparent,
            tech-driven delivery system.
          </motion.p>
        </motion.div>

        {/* Process timeline */}
        <div className="relative">
          {/* Connection line - hanya tampil di layar penuh (lg) saat 5 langkah sejajar 1 baris */}
          <div className="absolute left-[10%] right-[10%] top-16 hidden h-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-20 lg:block" />
          <div className="absolute left-[10%] right-[10%] top-16 hidden h-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent lg:block">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
            />
          </div>

          {/* Process steps — 2 kolom di mobile, 3 di tablet/setengah window, 5 sejajar di layar penuh */}
          <div className="relative grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {shipmentProcess.map((step, index) => {
              const IconComponent = (Icons as any)[step.icon] || Icons.Package;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
                  className="group relative"
                >
                  {/* Step number */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
                    className="relative z-10 mx-auto mb-3 h-14 w-14 sm:mb-6 sm:h-20 sm:w-20"
                  >
                    {/* Outer glow */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-30 sm:rounded-2xl" />

                    {/* Icon container */}
                    <div className="relative flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl sm:rounded-2xl">
                      <IconComponent className="h-6 w-6 text-white sm:h-8 sm:w-8" />
                    </div>

                    {/* Step indicator badge */}
                    <div className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white shadow-md transition-transform duration-300 group-hover:scale-110 sm:-top-2 sm:-right-2 sm:h-8 sm:w-8 sm:rounded-xl sm:text-sm">
                      {step.step}
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="text-center">
                    <h4 className="mb-1 text-xs font-semibold text-brand-heading transition-colors duration-300 group-hover:text-primary sm:mb-2 sm:text-lg">
                      {step.title}
                    </h4>
                    <p className="mx-auto max-w-[120px] text-[11px] leading-snug text-brand-body sm:max-w-[160px] sm:text-sm sm:leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ShipmentProcess;