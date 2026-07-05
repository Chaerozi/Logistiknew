import { motion } from 'framer-motion';
import { Container, FeatureCard } from '../common';
import { features } from '../../constants/features';
import { Warehouse, Package, Truck, CheckCircle, ArrowRight } from 'lucide-react';

const showcaseItems = [
  { icon: Warehouse, title: 'Modern Warehouse', stat: '50,000+', sub: 'sq ft facility', color: 'from-emerald-500 to-green-600' },
  { icon: Truck, title: 'Fleet Network', stat: '500+', sub: 'delivery vehicles', color: 'from-blue-500 to-indigo-600' },
  { icon: Package, title: 'Package Handling', stat: '10M+', sub: 'parcels annually', color: 'from-orange-500 to-amber-600' },
  { icon: CheckCircle, title: 'Quality Control', stat: '99.9%', sub: 'accuracy rate', color: 'from-purple-500 to-violet-600' },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,74,39,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(20,74,39,0.015)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Decorative gradients */}
      <div className="absolute top-0 left-0 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-primary/5 to-transparent opacity-60 blur-3xl sm:h-[500px] sm:w-[500px]" />
      <div className="absolute bottom-0 right-0 h-[240px] w-[240px] rounded-full bg-gradient-to-tl from-accent/5 to-transparent opacity-50 blur-3xl sm:h-[400px] sm:w-[400px]" />

      <Container className="relative">
        {/* Kolom pecah jadi 2 mulai md, supaya mode setengah window sudah rapi */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
          {/* Left side - Visual showcase */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            {/* Background decorative element */}
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-50 blur-xl" />

            {/* Main content card */}
            <div className="relative rounded-2xl border border-brand-border/50 bg-gradient-to-br from-brand-background to-white p-4 sm:rounded-[2rem] sm:p-8 lg:p-10">
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                {showcaseItems.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className={`group relative cursor-pointer rounded-xl bg-white p-3.5 shadow-soft transition-all duration-300 hover:shadow-large sm:rounded-2xl sm:p-6 ${
                      index % 2 === 1 ? 'mt-4 sm:mt-8' : ''
                    }`}
                  >
                    {/* Icon with gradient */}
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${item.color} mb-3 shadow-md sm:h-12 sm:w-12 sm:rounded-xl sm:mb-4`}
                    >
                      <item.icon className="h-4 w-4 text-white sm:h-6 sm:w-6" />
                    </div>

                    <h4 className="text-xs font-semibold text-brand-heading sm:text-base">
                      {item.title}
                    </h4>
                    <div className="mt-1 sm:mt-2">
                      <span className="text-lg font-bold text-brand-heading sm:text-2xl">
                        {item.stat}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-brand-body sm:text-xs">
                        {item.sub}
                      </span>
                    </div>

                    {/* Hover arrow */}
                    <ArrowRight className="absolute bottom-3 right-3 h-3.5 w-3.5 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 sm:bottom-4 sm:right-4 sm:h-4 sm:w-4" />
                  </motion.div>
                ))}
              </div>

              {/* Decorative floating element */}
              <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-2xl bg-gradient-to-br from-primary to-secondary opacity-10 blur-lg" />
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 sm:mb-6 sm:px-4 sm:py-2"
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
                Why Choose Us
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 text-2xl font-bold leading-tight text-brand-heading sm:mb-6 sm:text-4xl lg:text-5xl"
            >
              The Smart Choice for{' '}
              <span className="text-primary">Your Logistics</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-7 text-sm leading-relaxed text-brand-body sm:mb-10 sm:text-lg"
            >
              We combine cutting-edge technology, industry expertise, and
              unwavering dedication to deliver exceptional logistics
              experiences that drive your business forward.
            </motion.p>

            {/* Features list */}
            <div className="space-y-3 sm:space-y-5">
              {features.map((feature, index) => (
                <FeatureCard key={feature.id} feature={feature} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;