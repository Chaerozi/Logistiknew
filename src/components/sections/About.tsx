import { motion } from "framer-motion";
import {
  Award,
  Users,
  Globe,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Container, Button } from "../common";
import { companyInfo } from "../../constants/company";

const aboutHighlights = [
  {
    icon: Award,
    value: "15+",
    label: "Years Experience",
    description: "Proven track record in logistics excellence",
  },
  {
    icon: Users,
    value: "500+",
    label: "Enterprise Clients",
    description: "Trusted by leading businesses",
  },
  {
    icon: Globe,
    value: "150+",
    label: "Cities Covered",
    description: "Nationwide logistics network",
  },
  {
    icon: TrendingUp,
    value: "25K+",
    label: "Monthly Shipments",
    description: "Reliable delivery operations",
  },
];

const About = () => {
  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-12 sm:py-20 lg:py-32"
    >
      {/* Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      {/* Background Blur */}
      <div className="absolute top-1/2 -left-20 h-40 w-40 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-3xl sm:-left-32 sm:h-80 sm:w-80 lg:-left-48 lg:h-96 lg:w-96" />
      <div className="absolute top-1/2 -right-20 h-40 w-40 -translate-y-1/2 rounded-full bg-gradient-to-bl from-accent/5 to-transparent blur-3xl sm:-right-32 sm:h-80 sm:w-80 lg:-right-48 lg:h-96 lg:w-96" />

      {/* Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(20,74,39,0.02)_1px,transparent_1px)] bg-[size:28px_28px] sm:bg-[size:32px_32px]" />

      <Container className="relative">
        <div className="grid gap-10 sm:gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 sm:mb-5 sm:px-4 sm:py-2"
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
                About LogiFlow
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-4 text-2xl font-bold leading-tight text-brand-heading sm:mb-5 sm:text-4xl lg:text-5xl"
            >
              Delivering Excellence{" "}
              <span className="text-primary">Since 2009</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-6 text-sm leading-6 text-brand-body sm:mb-8 sm:text-base sm:leading-7 lg:text-lg"
            >
              {companyInfo.description} With over 15 years of experience, we
              have established ourselves as a leader in Indonesia's logistics
              industry, serving businesses of all sizes with dedication and
              innovation.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <a href="#services" onClick={scrollTo("services")}>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <span className="flex items-center justify-center gap-2">
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </a>

              <a href="#vision-mission" onClick={scrollTo("vision-mission")}>
                <Button
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  Our Story
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT — Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-2 gap-3 sm:gap-6"
          >
            {aboutHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="rounded-xl border border-primary/10 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:rounded-2xl sm:p-6"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary sm:mb-4 sm:h-12 sm:w-12 sm:rounded-xl">
                    <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                  </div>

                  <p className="mb-1 text-xl font-bold text-brand-heading sm:text-3xl">
                    {item.value}
                  </p>

                  <p className="mb-1 text-xs font-semibold text-primary sm:text-base">
                    {item.label}
                  </p>

                  <p className="text-[11px] leading-4 text-brand-body sm:text-sm sm:leading-5">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About;