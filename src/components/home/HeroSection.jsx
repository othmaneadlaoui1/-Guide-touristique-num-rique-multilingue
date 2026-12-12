import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Map, Calendar } from 'lucide-react';
import { MOROCCO_PHOTOS } from '../../data/moroccoData';

const HeroSection = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Image d'arrière-plan */}
      <div className="absolute inset-0 z-0">
        <img
          src={MOROCCO_PHOTOS.aitBenhaddou}
          alt="Ksar d'Aït Benhaddou au Maroc"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/70"></div>
      </div>

      {/* Contenu texte */}
      <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl text-white"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight morocco-title">
            Explorez les merveilles du Maroc
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Des médinas animées aux vastes dunes du désert, découvrez un pays riche en culture, en histoire et en beautés naturelles.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/cities" className="morocco-button inline-flex items-center">
              <span>Découvrir les villes</span>
              <ChevronRight size={16} className="ml-1" />
            </Link>
            <Link to="/tours" className="morocco-button-secondary inline-flex items-center">
              <span>Réserver un tour</span>
              <Calendar size={16} className="ml-1" />
            </Link>
            <Link to="/map" className="inline-flex items-center px-4 py-2 rounded-md border border-white/40 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors font-medium">
              <span>Explorer la carte</span>
              <Map size={16} className="ml-1" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-sm mb-2">Découvrir plus</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronRight size={24} className="transform rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
