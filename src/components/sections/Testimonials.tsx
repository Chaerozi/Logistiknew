import { motion } from "framer-motion";
import { Container, SectionTitle, TestimonialCard } from "../common";
import { testimonials } from "../../constants/testimonials";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-brand-background py-14 sm:py-20 lg:py-32"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <div className="absolute -left-24 top-10 h-56 w-56 rounded-full bg-gradient-to-r from-primary/5 to-transparent blur-3xl sm:h-80 sm:w-80 lg:-left-40 lg:h-[500px] lg:w-[500px]" />

      <div className="absolute -right-24 bottom-10 h-56 w-56 rounded-full bg-gradient-to-l from-accent/5 to-transparent blur-3xl sm:h-80 sm:w-80 lg:-right-40 lg:h-[450px] lg:w-[450px]" />

      <div className="absolute inset-0 bg-[radial-gradient(rgba(20,74,39,0.02)_1px,transparent_1px)] bg-[size:22px_22px]" />

      <Container className="relative z-10">
        {/* Title */}
        <SectionTitle
          badge="Testimonials"
          title="What Our Clients Say"
          description="Hear from businesses that trust us with their logistics needs."
        />

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              className="h-full"
            >
              <TestimonialCard
                testimonial={testimonial}
                index={index}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="mt-8 flex justify-center sm:mt-10 lg:mt-14"
        >
          <div className="rounded-full border border-primary/10 bg-white px-5 py-2 shadow-sm">
            <p className="text-center text-sm text-brand-body">
              Trusted by{" "}
              <span className="font-semibold text-primary">
                {testimonials.length}+
              </span>{" "}
              satisfied clients
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Testimonials;