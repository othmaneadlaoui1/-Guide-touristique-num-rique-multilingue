import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { MOROCCO_PHOTOS } from '../data/moroccoData';

const CityCard = ({ city }) => {
  const cityName = city.name || city.nom;
  const cityDesc = city.shortDesc || city.description;
  const cityImage = city.image || MOROCCO_PHOTOS.marrakech;

  return (
    <motion.div
      className="morocco-card overflow-hidden card-hover"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/city/${city.id}`} className="block h-full">
        <div className="relative h-52 overflow-hidden">
          <img
            src={cityImage}
            alt={cityName}
            onError={(e) => {
              e.currentTarget.src = MOROCCO_PHOTOS.marrakech;
            }}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>
          {city.category && (
            <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-foreground text-xs font-semibold px-2.5 py-1 rounded-full">
              {city.category}
            </span>
          )}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
            <div className="flex items-center">
              <MapPin size={16} className="mr-1 text-primary" />
              <span className="text-sm font-medium">{cityName}</span>
            </div>
            {city.region && (
              <span className="text-xs text-white/80">{city.region}</span>
            )}
          </div>
        </div>
        <div className="p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-1.5">{cityName}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{cityDesc}</p>
          </div>
          <div className="flex items-center justify-between text-xs text-primary font-medium pt-2 border-t border-border/50">
            <span>
              {city.attractions?.length || 0} attraction{(city.attractions?.length || 0) > 1 ? 's' : ''}
            </span>
            <span className="inline-flex items-center gap-1">
              Découvrir <ArrowRight size={13} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CityCard;
