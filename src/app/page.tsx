"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Scissors, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronDown,
  Sparkles,
  Crown,
  Calendar,
  ArrowRight
} from "lucide-react";

const VIDEO_URL = "https://videos.pexels.com/video-files/3996571/3996571-uhd_2560_1440_25fps.mp4";

const SERVICES = [
  { icon: Scissors, title: "Coupe", desc: "Coupe personnalisée selon votre morphologie", price: "35€" },
  { icon: Sparkles, title: "Coloration", desc: "Couleur, mèches, balayage, ombré hair", price: "65€" },
  { icon: Crown, title: "Soins", desc: "Soins restructurants, kératine, botox", price: "45€" },
  { icon: Sparkles, title: "Bridal", desc: "Coiffure mariée et événementielle", price: "Sur devis" },
];

const GALLERY = [
  "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&w=600",
  "https://images.pexels.com/photos/3062549/pexels-photo-3062549.jpeg?auto=compress&w=600",
  "https://images.pexels.com/photos/3332032/pexels-photo-3332032.jpeg?auto=compress&w=600",
  "https://images.pexels.com/photos/3065182/pexels-photo-3065182.jpeg?auto=compress&w=600",
  "https://images.pexels.com/photos/3062545/pexels-photo-3062545.jpeg?auto=compress&w=600",
  "https://images.pexels.com/photos/3993451/pexels-photo-3993451.jpeg?auto=compress&w=600",
];

const REVIEWS = [
  { name: "Sophie M.", text: "Absolument sublime ! Le plus beau salon où j'ai mis les pieds.", stars: 5 },
  { name: "Julie D.", text: "Enfin un salon qui comprend ce que je veux ! Coloration parfaite.", stars: 5 },
  { name: "Nathalie P.", text: "Service bridal incroyable. Ma coiffure de mariée était parfaite.", stars: 5 },
];

const navItems = [
  { name: "Prestations", href: "#services" },
  { name: "Galerie", href: "#gallery" }, 
  { name: "Avis", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* NAV */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/10 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            <span className="text-amber-400">HAIR</span>
            <span className="text-white ml-1">LEVALLOIS</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollTo(item.href.substring(1))}
                className="text-sm text-white/70 hover:text-amber-400 transition-colors tracking-wide"
              >
                {item.name}
              </button>
            ))}
          </div>

          <a
            href="https://www.planity.com/hair-levallois-92300-levallois-perret"
            target="_blank"
            className="hidden md:flex items-center gap-2 bg-amber-400 text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-amber-300 transition-all"
          >
            <Calendar className="w-4 h-4" />
            Réserver
          </a>
        </div>
      </motion.nav>

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-amber-400 text-xs tracking-[0.4em] uppercase mb-6"
          >
            Salon de Coiffure Premium
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight"
          >
            <span className="text-white">Sublimez</span>
            <br />
            <span className="text-amber-400">Votre Chevelure</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12"
          >
            Entrez dans un univers où l'excellence artisanale rencontre l'art de la coiffure.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="https://www.planity.com/hair-levallois-92300-levallois-perret"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 bg-amber-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-amber-300 transition-all"
            >
              <Calendar className="w-5 h-5" />
              Prendre rendez-vous
            </a>
            <button
              onClick={() => scrollTo("services")}
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all"
            >
              Découvrir
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-white/30">
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-amber-400 text-xs tracking-[0.4em] uppercase mb-4">Nos Prestations</p>
            <h2 className="text-4xl md:text-5xl font-serif">
              <span className="text-white">L'Excellence </span>
              <span className="text-amber-400">Capillaire</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-amber-400/30 transition-all hover:bg-white/10"
              >
                <div className="w-14 h-14 rounded-full bg-amber-400/10 flex items-center justify-center mb-6 group-hover:bg-amber-400/20 transition-colors">
                  <service.icon className="w-7 h-7 text-amber-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-white/50 text-sm mb-4">{service.desc}</p>
                <p className="text-amber-400 font-medium">{service.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-32 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-amber-400 text-xs tracking-[0.4em] uppercase mb-4">Galerie</p>
            <h2 className="text-4xl md:text-5xl font-serif">
              <span className="text-white">Nos </span>
              <span className="text-amber-400">Créations</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-[4/5] rounded-xl overflow-hidden group relative"
              >
                <img src={img} alt={`Créations ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-medium">Voir plus</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-amber-400 text-xs tracking-[0.4em] uppercase mb-4">Témoignages</p>
            <h2 className="text-4xl md:text-5xl font-serif">
              <span className="text-white">Ce qu'ils </span>
              <span className="text-amber-400">Disent</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.stars)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/60 mb-6 leading-relaxed">"{review.text}"</p>
                <p className="text-white font-medium">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-amber-400 text-xs tracking-[0.4em] uppercase mb-4">Contact</p>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">
                <span className="text-white">Venez </span>
                <span className="text-amber-400">Nous Voir</span>
              </h2>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white/40 text-sm">Adresse</p>
                    <p className="text-white">Levallois-Perret, 92300</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white/40 text-sm">Téléphone</p>
                    <a href="tel:+33123456789" className="text-white hover:text-amber-400 transition-colors">01 23 45 67 89</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white/40 text-sm">Email</p>
                    <a href="mailto:contact@hair-levallois.fr" className="text-white hover:text-amber-400 transition-colors">contact@hair-levallois.fr</a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-10"
            >
              <h3 className="text-2xl font-semibold text-white mb-4">Réservez votre moment</h3>
              <p className="text-white/50 mb-8">
                Prenez rendez-vous en ligne instantanément. Notre équipe vous accueille pour une expérience capillaire exceptionnelle.
              </p>
              <a
                href="https://www.planity.com/hair-levallois-92300-levallois-perret"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 w-full bg-amber-400 text-black py-4 rounded-full font-semibold hover:bg-amber-300 transition-all"
              >
                <Calendar className="w-5 h-5" />
                Réserver sur Planity
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-bold">
            <span className="text-amber-400">HAIR</span>
            <span className="text-white ml-1">LEVALLOIS</span>
          </div>
          <p className="text-white/30 text-sm">© 2026 Hair Levallois. Tous droits réservés.</p>
        </div>
      </footer>
    </main>
  );
}