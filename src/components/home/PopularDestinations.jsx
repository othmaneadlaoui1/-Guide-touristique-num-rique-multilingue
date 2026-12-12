import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ChevronRight, Loader2 } from 'lucide-react';
import CityCard from '../CityCard';
import { cityService } from '../../services/api';

const PopularDestinations = () => {
  const { data: cities = [], isLoading } = useQuery({
    queryKey: ['cities'],
    queryFn: cityService.getCities,
  });

  // Prendre seulement 3 villes pour la section "Destinations populaires"
  const popularCities = cities.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 morocco-title">Destinations populaires</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">Découvrez les villes les plus fascinantes du Maroc, chacune avec son caractère unique et son héritage culturel riche.</p>
        </motion.div>
        
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <div className="morocco-grid">
            {popularCities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>
        )}
        
        <div className="mt-10 text-center">
          <Link to="/cities" className="morocco-button inline-flex items-center">
            <span>Voir toutes les destinations</span>
            <ChevronRight size={16} className="ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
