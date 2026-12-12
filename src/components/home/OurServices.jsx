
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Map, Users, Route } from 'lucide-react';

const OurServices = () => {
  // Animation variants pour les entrées animées
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 morocco-title">Nos services</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">Planifiez votre voyage au Maroc en toute simplicité avec nos services sur mesure.</p>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {/* Service 1 */}
          <motion.div variants={itemVariants} className="morocco-card p-6 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <Map size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Carte interactive</h3>
            <p className="text-muted-foreground">Explorez le Maroc avec notre carte détaillée montrant les points d'intérêt et les itinéraires.</p>
            <Link to="/map" className="mt-4 text-primary hover:underline inline-flex items-center">
              <span>Découvrir la carte</span>
              <ChevronRight size={14} className="ml-1" />
            </Link>
          </motion.div>
          
          {/* Service 2 */}
          <motion.div variants={itemVariants} className="morocco-card p-6 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <Users size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Guides experts</h3>
            <p className="text-muted-foreground">Nos guides qualifiés vous feront découvrir l'histoire et la culture marocaines.</p>
            <Link to="/guides" className="mt-4 text-primary hover:underline inline-flex items-center">
              <span>Rencontrer nos guides</span>
              <ChevronRight size={14} className="ml-1" />
            </Link>
          </motion.div>
          
          {/* Service 3 */}
          <motion.div variants={itemVariants} className="morocco-card p-6 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <Route size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Itinéraires personnalisés</h3>
            <p className="text-muted-foreground">Créez votre propre circuit en sélectionnant les lieux que vous souhaitez visiter.</p>
            <Link to="/itinerary" className="mt-4 text-primary hover:underline inline-flex items-center">
              <span>Planifier votre voyage</span>
              <ChevronRight size={14} className="ml-1" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurServices;
