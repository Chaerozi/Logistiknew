import { motion } from 'framer-motion';
import {
  ArrowRight,
  Truck,
  Package,
  MapPin,
  Clock,
  TrendingUp,
  Shield,
  Globe,
} from 'lucide-react';
import { Button, Container } from '../common';
import { companyInfo } from '../../constants/company';

const heroStats = [
  { value: '99%', label: 'On-Time Delivery', icon: Clock, color: 'from-emerald-500 to-green-600' },
  { value: '25K+', label: 'Shipments Monthly', icon: Package, color: 'from-blue-500 to-indigo-600' },
  { value: '150+', label: 'Cities Covered', icon: Globe, color: 'from-purple-500 to-violet-600' },
];

const heroFeatures = [
  { icon: Truck, title: 'Road Freight', desc: 'Same-day delivery' },
  { icon: Package, title: 'Warehousing', desc: '50K+ sq ft facility' },
  { icon: Shield, title: 'Cargo Security', desc: 'Fully insured' },
  { icon: MapPin, title: 'Live Tracking', desc: 'Real-time GPS' },
];

const Hero = () => {
  return (
    <section
      id="gallery"
      // Tinggi 1 layar penuh hanya dipaksa saat layout 2 kolom aktif (lg).
      // Di bawah itu (mobile & tablet/half-window) tinggi mengikuti konten,
      // jadi tidak ada ruang kosong meski kolom kanan belum tampil.
      className="relative flex h-screen flex-col justify-center overflow-hidden pt-20 sm:h-auto sm:justify-center sm:pt-28 lg:min-h-screen lg:justify-start lg:pt-32"
    >
      {/* Layered gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-brand-background to-accent/[0.02]" />

      {/* Decorative radial gradients */}
      <div className="absolute top-0 right-0 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-accent/20 via-primary/10 to-transparent opacity-60 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-primary/15 via-secondary/10 to-transparent opacity-50 blur-3xl" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,74,39,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(20,74,39,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Floating decorative circles (hidden on mobile to avoid clutter) */}
      <motion.div
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 left-[10%] hidden h-4 w-4 rounded-full bg-accent/30 blur-sm sm:block"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-48 right-[15%] hidden h-3 w-3 rounded-full bg-primary/40 blur-sm sm:block"
      />
      <motion.div
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-40 left-[20%] hidden h-2 w-2 rounded-full bg-secondary/50 sm:block"
      />

      <Container className="relative py-6 sm:py-16 md:py-20 lg:py-24">
        {/* Kolom kanan mulai ikut grid dari md, bukan lg, supaya ukuran
            tablet / setengah window sudah menampilkan ilustrasi */}
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 text-center md:text-left"
          >
            {/* Trust badge with glass effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-3 py-1.5 backdrop-blur-sm sm:mb-8 sm:px-4 sm:py-2"
            >
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                <TrendingUp className="h-4 w-4 text-primary" />
              </span>
              <span className="text-xs font-medium text-brand-heading sm:text-sm">
                Trusted by 500+ Businesses
              </span>
            </motion.div>

            {/* Main heading with premium typography */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mb-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-brand-heading sm:mb-6 sm:text-5xl sm:leading-[1.1] lg:text-[3.5rem] xl:text-6xl"
            >
              Delivering Logistics{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Without Limits
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
                  className="absolute bottom-1 left-0 right-0 -z-0 h-2 origin-left -rotate-1 rounded-full bg-accent/20 sm:bottom-2 sm:h-3"
                />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mx-auto mb-6 max-w-xl text-sm leading-relaxed text-brand-body sm:mb-10 sm:text-lg md:mx-0 lg:text-xl"
            >
              {companyInfo.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-row flex-wrap justify-center gap-3 md:justify-start"
            >
              {/* Get Started */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }}
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="h-11 px-5 text-sm sm:h-12 sm:px-6 sm:text-base"
                >
                  <span className="flex items-center gap-2">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </a>

              {/* Our Services */}
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('services')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="h-11 px-5 text-sm sm:h-12 sm:px-6 sm:text-base"
                >
                  Our Services
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Visual - Premium Hero Illustration
              Sekarang tampil mulai dari md (termasuk mode setengah window),
              hanya disembunyikan penuh di layar mobile (< md). */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative hidden md:block md:pl-4 lg:pl-8"
          >
            {/* Main visual container with glass effect */}
            <div className="relative">
              {/* Background gradient blob */}
              <div className="absolute inset-0 scale-105 transform rounded-[1.5rem] bg-gradient-to-br from-primary/20 via-accent/15 to-secondary/20 blur-xl sm:rounded-[2rem]" />

              {/* Main card with glassmorphism */}
              <div className="relative rounded-[1.5rem] border border-white/50 bg-gradient-to-br from-white/80 to-white/60 p-5 shadow-xl backdrop-blur-xl sm:rounded-[2rem] sm:p-8 lg:p-10">
                {/* Grid of feature cards */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
                  {heroFeatures.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className={`group relative rounded-xl border border-brand-border/50 bg-white p-3.5 shadow-soft transition-all duration-300 hover:border-primary/30 hover:shadow-medium sm:rounded-2xl sm:p-5 lg:p-6 ${
                        index % 2 === 1 ? 'mt-4 sm:mt-6' : ''
                      }`}
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 transition-all duration-300 group-hover:from-primary group-hover:to-secondary sm:mb-4 sm:h-12 sm:w-12 sm:rounded-xl">
                        <feature.icon className="h-4.5 w-4.5 text-primary transition-colors duration-300 group-hover:text-white sm:h-6 sm:w-6" />
                      </div>
                      <h3 className="text-sm font-semibold text-brand-heading sm:text-base lg:text-lg">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-xs text-brand-body sm:text-sm">{feature.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating stat cards with premium design
                (baru tampil dari lg agar tidak numpuk/kepotong di lebar md/half-window) */}
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className={`absolute hidden items-center gap-3 rounded-2xl border border-white/50 bg-white/95 px-5 py-4 shadow-large backdrop-blur-sm lg:flex ${
                  index === 0
                    ? 'top-4 -left-8'
                    : index === 1
                    ? 'bottom-24 -right-8'
                    : 'bottom-8 left-12'
                }`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}
                >
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-brand-heading">{stat.value}</div>
                  <div className="text-xs text-brand-body">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;