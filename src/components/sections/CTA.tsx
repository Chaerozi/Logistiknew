import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react';
import { Button, Container } from '../common';

const ctaBenefits = [
  'Free quote within 24 hours',
  'No hidden fees',
  'Dedicated account manager',
];

const CTA = () => {
  return (
    <section id="contact" className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative"
        >
          {/* Premium gradient background with multiple layers */}
          <div className="absolute inset-0 rounded-[1.25rem] bg-gradient-to-br from-primary via-secondary to-primary sm:rounded-[2rem]" />

          {/* Animated gradient overlay */}
          <motion.div
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 rounded-[1.25rem] bg-[linear-gradient(135deg,transparent_40%,rgba(255,255,255,0.1)_50%,transparent_60%)] bg-[length:200%_200%] sm:rounded-[2rem]"
          />

          {/* Pattern overlay */}
          <div className="absolute inset-0 rounded-[1.25rem] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50 sm:rounded-[2rem]" />

          {/* Decorative blurs — dikecilkan di mobile */}
          <div className="absolute top-0 right-0 h-[220px] w-[220px] -translate-y-1/3 translate-x-1/3 transform rounded-full bg-white/5 blur-2xl sm:h-[500px] sm:w-[500px] sm:blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[180px] w-[180px] -translate-x-1/4 translate-y-1/4 transform rounded-full bg-accent/20 blur-2xl sm:h-[400px] sm:w-[400px] sm:blur-3xl" />

          {/* Floating geometric shapes — disembunyikan di mobile agar tidak menutupi teks */}
          <motion.div
            animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-12 right-16 hidden h-20 w-20 rounded-2xl border-2 border-white/10 sm:block"
          />
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-16 left-20 hidden h-16 w-16 rounded-full border-2 border-white/10 sm:block"
          />
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 right-24 hidden h-4 w-4 rounded-full bg-white/10 sm:block"
          />

          {/* Content */}
          <div className="relative z-10 px-5 py-12 text-center sm:px-6 sm:py-16 lg:px-16 lg:py-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm sm:mb-8 sm:px-4 sm:py-2"
            >
              <Sparkles className="h-3.5 w-3.5 text-white/90 sm:h-4 sm:w-4" />
              <span className="text-xs font-medium text-white/90 sm:text-sm">
                Start Your Journey Today
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 text-2xl font-bold leading-tight text-white sm:mb-6 sm:text-4xl lg:text-5xl xl:text-6xl"
            >
              Ready to Ship Smarter?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mb-6 max-w-xs text-sm leading-relaxed text-white/80 sm:mb-8 sm:max-w-2xl sm:text-lg lg:text-xl"
            >
              Join 500+ businesses that trust LogiFlow for their logistics
              needs. Experience seamless shipping with cutting-edge
              technology.
            </motion.p>

            {/* Benefits pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-7 flex flex-wrap justify-center gap-2 sm:mb-10 sm:gap-3"
            >
              {ctaBenefits.map((benefit, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/90 backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5 sm:text-sm"
                >
                  <CheckCircle className="h-3.5 w-3.5 flex-shrink-0 text-accent sm:h-4 sm:w-4" />
                  <span>{benefit}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <Button
                variant="primary"
                size="lg"
                className="group w-full min-w-[200px] bg-white text-primary hover:bg-brand-background sm:w-auto"
              >
                <span className="flex w-full items-center justify-center gap-2">
                  Get Started Today
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full min-w-[200px] border-white/30 text-white hover:border-white/50 hover:bg-white/10 sm:w-auto"
              >
                Talk to Sales
              </Button>
            </motion.div>

            {/* Trust indicator */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-xs text-white/50 sm:mt-8 sm:text-sm"
            >
              No credit card required. Get started in minutes.
            </motion.p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTA;