import { useState } from 'react';
import { motion } from 'framer-motion';
import MapComponent from '../components/MapComponent';
import { Layers, Map, Filter, ChevronDown, ChevronUp } from 'lucide-react';

const MapPage = () => {
  const [mapFilters, setMapFilters] = useState({
    showCities: true,
    showPOIs: true,
    categories: []
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Liste des catégories (à récupérer depuis l'API si nécessaire)
  const categories = ['Nature', 'Histoire', 'Culture'];

  // Toggle pour les filtres de la carte
  const toggleFilter = (filter) => {
    setMapFilters(prev => ({
      ...prev,
      [filter]: !prev[filter]
    }));
  };

  // Toggle pour les catégories de points d'intérêt
  const toggleCategory = (category) => {
    setMapFilters(prev => {
      if (prev.categories.includes(category)) {
        return {
          ...prev,
          categories: prev.categories.filter(c => c !== category)
        };
      } else {
        return {
          ...prev,
          categories: [...prev.categories, category]
        };
      }
    });
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* En-tête de la page */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-morocco-blue/20 to-morocco-ochre/20 py-8"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2 morocco-title">Carte du Maroc</h1>
          <p className="text-muted-foreground">
            Explorez les destinations et points d'intérêt à travers le Maroc.
          </p>
        </div>
      </motion.div>

      {/* Section principale avec la carte et les filtres */}
      <div className="container mx-auto px-4 py-8">
        {/* Barre de filtres */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4"
        >
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-semibold flex items-center">
              <Layers size={18} className="mr-1" /> 
              Couches de la carte
            </h2>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center text-sm p-1 hover:text-primary transition-colors"
            >
              {isFilterOpen ? (
                <>
                  <ChevronUp size={18} className="mr-1" />
                  <span className="hidden sm:inline">Réduire</span>
                </>
              ) : (
                <>
                  <ChevronDown size={18} className="mr-1" />
                  <span className="hidden sm:inline">Plus d'options</span>
                </>
              )}
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => toggleFilter('showCities')}
              className={`flex items-center text-sm px-3 py-1.5 rounded-md transition-colors ${
                mapFilters.showCities 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-background border border-input hover:bg-muted'
              }`}
            >
              <Map size={16} className="mr-1" />
              <span>Villes</span>
            </button>
            
            <button
              onClick={() => toggleFilter('showPOIs')}
              className={`flex items-center text-sm px-3 py-1.5 rounded-md transition-colors ${
                mapFilters.showPOIs 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-background border border-input hover:bg-muted'
              }`}
            >
              <Filter size={16} className="mr-1" />
              <span>Points d'intérêt</span>
            </button>
          </div>
          
          {/* Options de filtrage supplémentaires */}
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 p-4 border border-input rounded-lg bg-muted/20"
            >
              <h3 className="font-medium mb-3">Catégories de points d'intérêt</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => toggleCategory(category)}
                    className={`text-sm px-3 py-1 rounded-full transition-colors ${
                      mapFilters.categories.includes(category)
                        ? 'bg-secondary text-secondary-foreground'
                        : 'bg-background border hover:bg-muted'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* La carte */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="h-[70vh] morocco-card overflow-hidden"
        >
          <MapComponent 
            center={[31.7917, -7.0926]} 
            zoom={6} 
            showAllCities={mapFilters.showCities}
            showAllPOIs={mapFilters.showPOIs}
            height="100%"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default MapPage;
