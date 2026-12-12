import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { cityService } from '../services/api';
import CityCard from '../components/CityCard';
import { Search, Filter, X, Loader2, AlertCircle } from 'lucide-react';

const Cities = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Récupérer les villes depuis l'API
  const { data: cities = [], isLoading, error } = useQuery({
    queryKey: ['cities'],
    queryFn: cityService.getCities,
  });
  
  // Filtrer les villes en fonction du terme de recherche
  const filteredCities = cities.filter(city => {
    if (!searchTerm.trim()) return true;
    
    const normalizedSearchTerm = searchTerm.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const cityName = (city.name || city.nom || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const cityDesc = (city.shortDesc || city.description || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    return cityName.includes(normalizedSearchTerm) || cityDesc.includes(normalizedSearchTerm);
  });

  // Animation variants pour les entrées
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-destructive mb-2">Erreur de chargement</h2>
          <p className="text-muted-foreground">Impossible de charger les villes pour le moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      {/* En-tête de la page */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-morocco-ochre/20 to-morocco-terracotta/20 py-16 mb-8"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 morocco-title">Découvrez les villes du Maroc</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Explorez les médinas animées, les plages idylliques et les montagnes majestueuses du Royaume. Chaque ville offre une expérience unique et inoubliable.
          </p>
        </div>
      </motion.div>

      {/* Barre de recherche et filtres */}
      <div className="container mx-auto px-4 mb-8">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          {/* Barre de recherche */}
          <div className="relative flex-grow max-w-2xl">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher une ville..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {searchTerm && (
              <button 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                onClick={() => setSearchTerm('')}
              >
                <X size={18} />
              </button>
            )}
          </div>
          
          {/* Bouton de filtre */}
          <button
            className="flex items-center gap-2 py-3 px-5 rounded-lg border border-input bg-background hover:bg-muted transition-colors"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter size={18} />
            <span>Filtres</span>
          </button>
        </div>

        {/* Panneau de filtres */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 p-5 rounded-lg border border-input bg-muted/30 overflow-hidden"
            >
              <h3 className="font-semibold mb-4">Filtrer par:</h3>
              <div className="flex flex-wrap gap-4">
                <p className="text-muted-foreground">Options de filtrage à venir...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Liste des villes */}
      <div className="container mx-auto px-4 mb-16">
        {filteredCities.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="morocco-grid"
          >
            {filteredCities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <h3 className="text-xl font-semibold mb-2">Aucune ville trouvée</h3>
            <p className="text-muted-foreground">
              Essayez de modifier vos termes de recherche
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Cities;
