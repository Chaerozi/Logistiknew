import { motion } from "framer-motion";
import { Container, SectionTitle, ProductCard } from "../common";
import { products } from "../../constants/products";

const Products = () => {
  return (
    <section
      id="products"
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32"
    >
      {/* Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      {/* Background Glow */}
      <div className="absolute top-1/4 -left-24 h-52 w-52 rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-2xl sm:-left-48 sm:h-96 sm:w-96 sm:blur-3xl" />

      <div className="absolute bottom-1/4 -right-24 h-52 w-52 rounded-full bg-gradient-to-bl from-accent/5 to-transparent blur-2xl sm:-right-48 sm:h-96 sm:w-96 sm:blur-3xl" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,74,39,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(20,74,39,0.015)_1px,transparent_1px)] bg-[size:80px_80px]" />

      <Container className="relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-4xl text-center lg:mb-16"
        >
          <SectionTitle
            badge="Our Solutions"
            title="Comprehensive Logistics Solutions"
            description="End-to-end logistics services designed to simplify transportation, warehousing, and supply chain operations for your business."
          />
        </motion.div>

        {/* Products */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="flex h-full"
            >
              <ProductCard
                product={product}
                index={index}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Products;