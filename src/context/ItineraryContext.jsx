
import { createContext, useContext, useState, useEffect } from 'react';

// Création du contexte
const ItineraryContext = createContext();

// Hook personnalisé pour utiliser le contexte
export const useItinerary = () => {
  return useContext(ItineraryContext);
};

// Provider du contexte qui enveloppera notre application
export const ItineraryProvider = ({ children }) => {
  // Tenter de récupérer l'itinéraire depuis le localStorage lors du chargement
  const [itinerary, setItinerary] = useState(() => {
    const savedItinerary = localStorage.getItem('moroccoItinerary');
    return savedItinerary ? JSON.parse(savedItinerary) : [];
  });

  // Sauvegarder l'itinéraire dans le localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem('moroccoItinerary', JSON.stringify(itinerary));
  }, [itinerary]);

  // Ajouter un lieu à l'itinéraire
  const addToItinerary = (place) => {
    // Vérifier si le lieu existe déjà dans l'itinéraire
    if (!itinerary.some(item => item.id === place.id && item.type === place.type)) {
      setItinerary([...itinerary, place]);
    }
  };

  // Supprimer un lieu de l'itinéraire
  const removeFromItinerary = (id, type) => {
    setItinerary(itinerary.filter(item => !(item.id === id && item.type === type)));
  };

  // Réorganiser l'itinéraire
  const reorderItinerary = (startIndex, endIndex) => {
    const result = [...itinerary];
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setItinerary(result);
  };

  // Effacer tout l'itinéraire
  const clearItinerary = () => {
    setItinerary([]);
  };

  // Les valeurs que nous souhaitons rendre disponibles dans le contexte
  const value = {
    itinerary,
    addToItinerary,
    removeFromItinerary,
    reorderItinerary,
    clearItinerary
  };

  return (
    <ItineraryContext.Provider value={value}>
      {children}
    </ItineraryContext.Provider>
  );
};
