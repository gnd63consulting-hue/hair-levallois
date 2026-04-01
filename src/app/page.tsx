"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Scissors, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Camera, 
  ChevronDown,
  Sparkles,
  Crown,
  Calendar
} from "lucide-react";

// Vidéo de fond - hair/salon
const VIDEO_URL = "https://videos.pexels.com/video-files/3996571/3996571-uhd_2560_1440_25fps.mp4";

const NAV_LINKS = [
  { name: "Prestations", href: "#services" },
  { name: "Galerie", href: "#gallery" },
  { name: "Avis", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Scissors,
    title: "Coupe",
    description: "Coupe personnalisée selon la morphologie et le style desired",
    price: "À partir de 35€",
  },
  {
    icon: Sparkles,
    title: "Coloration",
    description: "Couleur, mèches, balayage, ombré hair - produits premium",
    price: "À partir de 65€",
  },
  {
    icon: Crown,
    title: "Soins",
    description: "Soins restructurants, keratine, botox capillaire",
    price: "À partir de 45€",
  },
  {
    icon: Sparkles,
    title: "Bridal",
    description: "Coiffure mariée et événementielle - service premium",
    price: "Sur devis",
  },
];

const GALLERY_IMAGES = [
  "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3062549/pexels-photo-3062549.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3332032/pexels-photo-3332032.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3065182/pexels-photo-3065182.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3062545/pexels-photo-3062545.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3993451/pexels-photo-3993451.jpeg?auto=compress&cs=tinysrgb&w=800",
];

const REVIEWS = [
  {
    name: "Sophie M.",
    rating: 5,
    text: "Absolument sublime ! Le plus beau salon où j'ai mis les pieds. Équipe au top, résultat parfait à chaque fois.",
  },
  {
    name: "Julie D.",
    rating: 5,
    text: "Finally un salon qui comprend ce que je veux ! Coloration parfaite, je ne changerai pour rien au monde.",
  },
  {
    name: "Nathalie P.",
    rating: 5,
    text: "Service bridal incredible. Ma coiffure de mariée était parfaite. Je recommande à 100% !",
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-dark py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="text-2xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-gold-gradient font-[family-name:var(--font-syne)]">
              HAIR
            </span>
            <span className="text-white font-[family-name:var(--font-syne)]">
              {" "}LEVALLOIS
            </span>
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-white/80 hover:text-[#D4AF37] transition-colors text-sm font-medium tracking-wide"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <motion.a
            href="https://www.planity.com/hair-levallois-92300-levallois-perret"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex btn-gold px-6 py-2.5 rounded-full text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Réserver
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-white transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-white transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-white transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-dark mt-2 mx-4 rounded-2xl overflow-hidden"
            >
              <div className="p-6 space-y-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className="block w-full text-left text-white/80 hover:text-[#D4AF37] py-2"
                  >
                    {link.name}
                  </button>
                ))}
                <a
                  href="https://www.planity.com/hair-levallois-92300-levallois-perret"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center btn-gold px-6 py-3 rounded-full text-sm mt-4"
                >
                  Réserver maintenant
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={VIDEO_URL} type="video/mp4" />
          </video>
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              Salon de Coiffure Premium
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-[family-name:var(--font-syne)]"
          >
            <span className="text-white">Sublimez</span>
            <br />
            <span className="text-gold-gradient text-shimmer">Votre Chevelure</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Entrez dans un univers où l&apos;excellence artisanale rencontre l&apos;art de la coiffure. 
            Chaque visite est une expérience unique de transformation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="https://www.planity.com/hair-levallois-92300-levallois-perret"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-4 rounded-full text-base inline-flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Prendre rendez-vous
            </motion.a>
            <motion.button
              onClick={() => scrollToSection("#services")}
              className="glass px-8 py-4 rounded-full text-white inline-flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir nos services
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-white/50"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
              Nos Prestations
            </p>
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)]">
              <span className="text-white">L&apos;Excellence </span>
              <span className="text-gold-gradient">Capillaire</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-8 rounded-2xl hover:border-[#D4AF37]/30 transition-all group"
              >
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/20 transition-colors">
                  <service.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-syne)]">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <p className="text-[#D4AF37] font-medium">
                  {service.price}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-6 bg-[#141414]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
              Galerie
            </p>
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)]">
              <span className="text-white">Nos </span>
              <span className="text-gold-gradient">Créations</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="aspect-[4/5] rounded-2xl overflow-hidden group relative"
              >
                <img
                  src={img}
                  alt={`Coiffure ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-medium">See more</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
              Témoignages
            </p>
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)]">
              <span className="text-white">Ce qu&apos;ils </span>
              <span className="text-gold-gradient">Disent</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-8 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-white/70 mb-6 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <p className="text-white font-medium">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-[#141414]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
                Contact
              </p>
              <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)] mb-8">
                <span className="text-white">Venez </span>
                <span className="text-gold-gradient">Nous Voir</span>
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Adresse</p>
                    <p className="text-white/60">Levallois-Perret, 92300</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Téléphone</p>
                    <a href="tel:+33123456789" className="text-white/60 hover:text-[#D4AF37] transition-colors">
                      01 23 45 67 89
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Email</p>
                    <a href="mailto:contact@hair-levallois.fr" className="text-white/60 hover:text-[#D4AF37] transition-colors">
                      contact@hair-levallois.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Camera className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Instagram</p>
                    <a 
                      href="https://instagram.com/hairlevallois" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-[#D4AF37] transition-colors"
                    >
                      @hairlevallois
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass p-10 rounded-3xl"
            >
              <h3 className="text-2xl font-bold text-white mb-4 font-[family-name:var(--font-syne)]">
                Réservez votre moment de douceur
              </h3>
              <p className="text-white/60 mb-8 leading-relaxed">
                Prenez rendez-vous en ligne instantanément. 
                Notre équipe vous accueille pour une expérience capillaire exceptionnelle.
              </p>
              <a
                href="https://www.planity.com/hair-levallois-92300-levallois-perret"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full py-4 rounded-full text-base inline-flex items-center justify-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Réserver sur Planity
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-2xl font-bold font-[family-name:var(--font-syne)]">
              <span className="text-gold-gradient">HAIR</span>
              <span className="text-white"> LEVALLOIS</span>
            </div>
            <p className="text-white/40 text-sm">
              © 2026 Hair Levallois. Tous droits réservés.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/hairlevallois"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-[#D4AF37]/50 transition-colors"
              >
                <Camera className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}