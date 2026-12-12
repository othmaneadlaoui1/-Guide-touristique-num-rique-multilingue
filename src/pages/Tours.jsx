
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { tourService } from '../services/api';
import TourCard from '../components/TourCard';
import TourFilters from '../components/TourFilters';
import { Loader2 } from 'lucide-react';

const Tours = () => {
  const [filters, setFilters] = useState({
    lieu: '',
    date: '',
    prix_min: '',
    prix_max: ''
  });

  // Récupérer tous les tours
  const { data: tours = [], isLoading, error } = useQuery({
    queryKey: ['tours'],
    queryFn: tourService.getTours,
  });

  // Pour le moment, on affiche tous les tours sans filtrage
  const filteredTours = tours;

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
          <h2 className="text-2xl font-bold text-red-600 mb-2">Erreur de chargement</h2>
          <p className="text-muted-foreground">Impossible de charger les tours pour le moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-8 morocco-title">
          Découvrir nos Tours
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filtres */}
          <div className="lg:col-span-1">
            <TourFilters filters={filters} onFiltersChange={setFilters} />
          </div>
          
          {/* Liste des tours */}
          <div className="lg:col-span-3">
            {filteredTours.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <h3 className="text-xl font-semibold mb-2">Aucun tour trouvé</h3>
                <p className="text-muted-foreground">
                  Essayez de modifier vos critères de recherche.
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Tours;
