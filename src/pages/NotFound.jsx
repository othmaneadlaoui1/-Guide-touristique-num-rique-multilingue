
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="morocco-card p-8 text-center"
        >
          <h1 className="text-6xl font-bold morocco-title text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-6">Page non trouvée</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée. Vous pouvez revenir à la page d'accueil ou explorer nos destinations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="morocco-button inline-flex items-center">
              <Home size={18} className="mr-1" />
              <span>Accueil</span>
            </Link>
            <Link to="/cities" className="morocco-button-secondary inline-flex items-center">
              <ArrowLeft size={18} className="mr-1" />
              <span>Explorer les villes</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
