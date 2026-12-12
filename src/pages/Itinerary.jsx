import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useItinerary } from '../context/ItineraryContext';
import MapComponent from '../components/MapComponent';
import { Trash2, Calendar, Share, Download, MapPin } from 'lucide-react';

const Itinerary = () => {
  const { itinerary, removeFromItinerary, clearItinerary } = useItinerary();
  const [mapPoints, setMapPoints] = useState([]);
  
  // Prépare les points pour la carte en ajoutant leurs positions
  useEffect(() => {
    const points = itinerary.map(item => {
      // Si l'item a déjà une position, l'utiliser
      if (item.position) {
        return {
          id: `${item.type}-${item.id}`,
          position: item.position,
          title: item.name,
          cityName: item.cityName
        };
      }
      
      // Retourner null si aucune position n'est trouvée
      return null;
    }).filter(point => point !== null); // Filtrer les points sans position
    
    setMapPoints(points);
  }, [itinerary]);

  // Regrouper les attractions par ville
  const attractionsByCity = itinerary.reduce((acc, item) => {
    if (item.type === 'attraction') {
      // Utiliser le nom de la ville comme clé ou 'Autre' si non défini
      const cityName = item.cityName || 'Autre';
      
      if (!acc[cityName]) {
        acc[cityName] = [];
      }
      
      acc[cityName].push(item);
    }
    return acc;
  }, {});

  // Animation variants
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
    <div className="pt-24 min-h-screen">
      <div className="container mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 morocco-title">Votre itinéraire</h1>
          <p className="text-muted-foreground">Planifiez votre voyage à travers le Maroc en sélectionnant les lieux que vous souhaitez visiter.</p>
        </motion.div>

        {itinerary.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="morocco-card p-6 text-center"
          >
            <h3 className="text-xl font-semibold mb-3">Votre itinéraire est vide</h3>
            <p className="text-muted-foreground mb-6">
              Commencez à explorer les villes et ajoutez des attractions à votre itinéraire pour créer votre voyage personnalisé.
            </p>
            <a href="/cities" className="morocco-button">
              Explorer les villes
            </a>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Partie gauche : Liste des lieux */}
            <div className="lg:col-span-1">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="morocco-card p-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Attractions ({itinerary.length})</h2>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => clearItinerary()}
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-full hover:bg-muted"
                      aria-label="Effacer l'itinéraire"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                {/* Liste des attractions regroupées par ville */}
                <div className="space-y-6">
                  {Object.entries(attractionsByCity).map(([cityName, attractions]) => (
                    <motion.div key={cityName} variants={itemVariants} className="mb-4">
                      <h3 className="text-lg font-medium mb-2 flex items-center">
                        <MapPin size={16} className="mr-1 text-primary" />
                        {cityName}
                      </h3>
                      <ul className="space-y-3">
                        {attractions.map(item => (
                          <li key={`${item.type}-${item.id}`} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                            <div className="flex items-center">
                              {item.image && (
                                <img 
                                  src={item.image} 
                                  alt={item.name} 
                                  className="w-10 h-10 object-cover rounded-md mr-3" 
                                />
                              )}
                              <span>{item.name}</span>
                            </div>
                            <button 
                              onClick={() => removeFromItinerary(item.id, item.type)}
                              className="p-1 text-muted-foreground hover:text-destructive transition-colors rounded-full hover:bg-muted"
                              aria-label={`Supprimer ${item.name}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
                
                {/* Actions disponibles */}
                <div className="mt-8 border-t pt-4 flex flex-wrap gap-2">
                  <button className="flex items-center text-sm px-3 py-1.5 border border-input rounded-md hover:bg-muted transition-colors">
                    <Calendar size={16} className="mr-1" />
                    <span>Exporter</span>
                  </button>
                  <button className="flex items-center text-sm px-3 py-1.5 border border-input rounded-md hover:bg-muted transition-colors">
                    <Share size={16} className="mr-1" />
                    <span>Partager</span>
                  </button>
                  <button className="flex items-center text-sm px-3 py-1.5 border border-input rounded-md hover:bg-muted transition-colors">
                    <Download size={16} className="mr-1" />
                    <span>Télécharger PDF</span>
                  </button>
                </div>
              </motion.div>
            </div>
            
            {/* Partie droite : Carte avec le tracé */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="h-[600px] morocco-card overflow-hidden"
              >
                <MapComponent 
                  center={[31.7917, -7.0926]} 
                  zoom={6}
                  itineraryPoints={mapPoints}
                  height="100%"
                />
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Itinerary;
