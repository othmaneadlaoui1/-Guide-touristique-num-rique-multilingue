import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Users, CalendarCheck } from 'lucide-react';
import { MOROCCO_PHOTOS } from '../../data/moroccoData';

const CallToAction = () => {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 z-0">
        <img
          src={MOROCCO_PHOTOS.ergChebbi}
          alt="Dunes dorées de l'Erg Chebbi au Sahara marocain"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 morocco-title">Prêt pour l'aventure ?</h2>
          <p className="text-lg md:text-xl mb-8">
            Commencez à explorer les villes fascinantes du Maroc, réservez un circuit avec un guide local et créez votre itinéraire de voyage personnalisé dès maintenant.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/cities" className="morocco-button inline-flex items-center">
              <Compass size={18} className="mr-1.5" />
              <span>Explorer les villes</span>
            </Link>
            <Link to="/booking" className="morocco-button-secondary inline-flex items-center">
              <CalendarCheck size={18} className="mr-1.5" />
              <span>Réserver maintenant</span>
            </Link>
            <Link to="/guides" className="inline-flex items-center px-4 py-2 rounded-md border border-white/40 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors font-medium">
              <Users size={18} className="mr-1.5" />
              <span>Trouver un guide</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
