
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useItinerary } from '../context/ItineraryContext';
import { Plus, Check } from 'lucide-react';

const AttractionCard = ({ attraction, cityId, cityName }) => {
  const { itinerary, addToItinerary } = useItinerary();
  const [isAdded, setIsAdded] = useState(
    itinerary.some(item => item.id === attraction.id && item.type === 'attraction')
  );

  const handleAddToItinerary = () => {
    if (isAdded) return;
    
    addToItinerary({
      id: attraction.id,
      type: 'attraction',
      name: attraction.name,
      cityId,
      cityName,
      image: attraction.image,
      position: attraction.position || null
    });
    
    setIsAdded(true);
  };

  return (
    <motion.div 
      className="morocco-card overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={attraction.image}
          alt={attraction.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
          <h4 className="text-white font-medium text-sm">{attraction.name}</h4>
        </div>
      </div>
      <div className="p-3">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{attraction.description}</p>
        <button
          onClick={handleAddToItinerary}
          disabled={isAdded}
          className={`w-full flex items-center justify-center space-x-1 py-1.5 px-3 rounded-md text-sm transition-colors ${
            isAdded 
              ? 'bg-muted text-muted-foreground cursor-not-allowed' 
              : 'bg-primary text-primary-foreground hover:bg-primary/90'
          }`}
        >
          {isAdded ? (
            <>
              <Check size={15} />
              <span>Ajouté</span>
            </>
          ) : (
            <>
              <Plus size={15} />
              <span>Ajouter à l'itinéraire</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default AttractionCard;
