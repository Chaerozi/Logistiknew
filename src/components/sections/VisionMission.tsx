import { motion } from 'framer-motion';
import { Eye, Target, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { Container } from '../common';
import { visionMission } from '../../constants/company';

const VisionMission = () => {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-brand-background py-16 sm:py-24 lg:py-32"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary/5 via-accent/3 to-transparent blur-3xl sm:h-[600px] sm:w-[1000px]" />
      <div className="absolute bottom-0 left-0 h-[200px] w-[200px] rounded-full bg-gradient-to-tr from-secondary/10 to-transparent blur-3xl sm:h-[400px] sm:w-[400px]" />

      {/* Subtle line pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,74,39,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(20,74,39,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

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
            <Sparkles className="h-3.5 w-3.5 text-accent sm:h-4 sm:w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
              Our Purpose
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-3 text-2xl font-bold text-brand-heading sm:mb-4 sm:text-4xl lg:text-5xl"
          >
            Driving Excellence in Logistics
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-xs text-sm text-brand-body sm:max-w-2xl sm:text-lg"
          >
            Our vision and mission guide every decision, shaping the future of
            logistics in Indonesia and beyond.
          </motion.p>
        </motion.div>

        {/* Vision & Mission Cards — pecah 2 kolom mulai md, biar setengah window sudah rapi */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:gap-10">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="group relative"
          >
            {/* Gradient border effect */}
            <div className="absolute -inset-[2px] rounded-[1.25rem] bg-gradient-to-br from-primary via-secondary to-accent opacity-80 transition-opacity duration-300 group-hover:opacity-100 sm:rounded-[2rem]" />

            <div className="relative h-full rounded-[calc(1.25rem-2px)] bg-white p-5 sm:rounded-[calc(2rem-2px)] sm:p-8 lg:p-10">
              {/* Icon and header */}
              <div className="mb-4 flex items-start gap-3 sm:mb-6 sm:gap-5">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg sm:h-16 sm:w-16 sm:rounded-2xl">
                  <Eye className="h-5 w-5 text-white sm:h-8 sm:w-8" />
                </div>
                <div>
                  <h3 className="mb-0.5 text-lg font-bold text-brand-heading sm:mb-1 sm:text-2xl">
                    Our Vision
                  </h3>
                  <p className="text-xs text-brand-body sm:text-sm">Where we're headed</p>
                </div>
              </div>

              {/* Vision content */}
              <p className="text-sm leading-relaxed text-brand-body sm:text-lg">
                {visionMission.vision}
              </p>

              {/* Decorative gradient at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-[calc(1.25rem-2px)] bg-gradient-to-r from-primary via-secondary to-accent opacity-60 sm:rounded-b-[calc(2rem-2px)]" />
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="group relative"
          >
            <div className="absolute -inset-[2px] rounded-[1.25rem] bg-gradient-to-br from-accent via-secondary to-primary opacity-80 transition-opacity duration-300 group-hover:opacity-100 sm:rounded-[2rem]" />

            <div className="relative h-full rounded-[calc(1.25rem-2px)] bg-white p-5 sm:rounded-[calc(2rem-2px)] sm:p-8 lg:p-10">
              {/* Icon and header */}
              <div className="mb-4 flex items-start gap-3 sm:mb-6 sm:gap-5">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-primary shadow-lg sm:h-16 sm:w-16 sm:rounded-2xl">
                  <Target className="h-5 w-5 text-white sm:h-8 sm:w-8" />
                </div>
                <div>
                  <h3 className="mb-0.5 text-lg font-bold text-brand-heading sm:mb-1 sm:text-2xl">
                    Our Mission
                  </h3>
                  <p className="text-xs text-brand-body sm:text-sm">How we'll get there</p>
                </div>
              </div>

              {/* Mission items */}
              <ul className="space-y-3 sm:space-y-4">
                {visionMission.mission.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                    className="group/item flex items-start gap-2.5 sm:gap-3"
                  >
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md bg-accent/10 transition-colors duration-300 group-hover/item:bg-accent sm:h-6 sm:w-6 sm:rounded-lg">
                      <CheckCircle className="h-3.5 w-3.5 text-accent sm:h-4 sm:w-4" />
                    </div>
                    <span className="text-sm leading-relaxed text-brand-body transition-colors duration-300 group-hover/item:text-brand-heading sm:text-base">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="group/cta mt-6 flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary sm:mt-8 sm:text-base"
              >
                <span className="group-hover/cta:underline">Join our journey</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
              </motion.div>

              {/* Decorative gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-[calc(1.25rem-2px)] bg-gradient-to-r from-accent via-secondary to-primary opacity-60 sm:rounded-b-[calc(2rem-2px)]" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default VisionMission;