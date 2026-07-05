import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
} from 'lucide-react';
import { Container } from '../common';
import { companyInfo, footerSections } from '../../constants/company';
import logo from '../../assets/logo.svg';

const Footer = () => {
  return (
    <footer id="contact" className="bg-brand-heading relative overflow-hidden">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl" />

      <Container className="relative py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Company info */}
<div className="lg:col-span-2">
  <motion.a
    href="#home"
    className="inline-flex items-center group"
    whileHover={{ scale: 1.02 }}
    transition={{ duration: 0.2 }}
  >
    <img
      src={logo}
      alt={companyInfo.name}
      className="h-28 lg:h-32 xl:h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
    />
  </motion.a>

  <p className="mt-3 max-w-md text-white/60 leading-8">
    {companyInfo.description}
  </p>

  <div className="flex items-center gap-3 mt-8">
    {[
      { icon: Facebook, href: companyInfo.social.facebook, label: 'Facebook' },
      { icon: Twitter, href: companyInfo.social.twitter, label: 'Twitter' },
      { icon: Linkedin, href: companyInfo.social.linkedin, label: 'LinkedIn' },
      { icon: Instagram, href: companyInfo.social.instagram, label: 'Instagram' },
    ].map((social, index) => (
      <motion.a
        key={social.label}
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: index * 0.1,
          duration: 0.3,
        }}
        whileHover={{
          y: -3,
          scale: 1.08,
        }}
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 transition-all duration-300 hover:bg-primary"
        aria-label={social.label}
      >
        <social.icon className="h-5 w-5 text-white/60 transition-colors duration-300 group-hover:text-white" />
      </motion.a>
    ))}
  </div>
</div>

          {/* Footer sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1, duration: 0.4 }}
            >
              <h3 className="font-semibold text-white mb-5">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: sectionIndex * 0.1 + linkIndex * 0.05, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-white/50 hover:text-white transition-colors duration-300 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>{link.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact info bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Contact details */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-sm">
              <div className="flex items-center gap-2 text-white/50">
                <Mail className="w-4 h-4 text-primary" />
                <span>{companyInfo.email}</span>
              </div>
              <div className="flex items-center gap-2 text-white/50">
                <Phone className="w-4 h-4 text-primary" />
                <span>{companyInfo.phone}</span>
              </div>
              <div className="hidden lg:flex items-center gap-2 text-white/50">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{companyInfo.address.split(',')[0]}</span>
              </div>
            </div>

            {/* Legal links */}
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-white/50 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 pt-8 border-t border-white/5 text-center"
        >
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
        </motion.div>
      </Container>
    </footer>
  );
};

export default Footer;
