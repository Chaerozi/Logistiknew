import { motion } from "framer-motion";
import { Container, SectionTitle, ServiceCard } from "../common";
import { services } from "../../constants/services";

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-brand-background py-16 sm:py-20 lg:py-28 xl:py-32"
    >
      {/* Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* Left Glow */}
      <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-[120px] lg:h-[520px] lg:w-[520px]" />

      {/* Right Glow */}
      <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-accent/5 blur-[120px] lg:h-[420px] lg:w-[420px]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(20,74,39,0.03)_1px,transparent_1px)] bg-[size:20px_20px] lg:bg-[size:28px_28px]" />

      <Container className="relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl lg:mb-20"
        >
          <SectionTitle
            badge="Our Services"
            title="Comprehensive Logistics Solutions"
            description="We deliver complete logistics solutions designed to simplify your supply chain, improve efficiency, and support your business growth."
          />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
              }}
              className="flex"
            >
              <ServiceCard
                service={service}
                index={index}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;