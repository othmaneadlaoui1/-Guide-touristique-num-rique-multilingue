import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { MapPin, CalendarDays, Clock, Coffee, Hotel, Ticket, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { cityService } from '../services/api';
import MapComponent from '../components/MapComponent';
import AttractionCard from '../components/AttractionCard';
import { useState } from 'react';

const CityDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('attractions');

  // Récupérer la ville depuis l'API
  const { data: city, isLoading, error } = useQuery({
    queryKey: ['city', id],
    queryFn: () => cityService.getCityById(Number(id)),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="pt-24 min-h-screen flex justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error || !city) {
    return (
      <div className="pt-24 min-h-screen container mx-auto px-4">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold">Ville non trouvée</h2>
          <p className="mt-2 text-muted-foreground">La ville que vous recherchez n'existe pas.</p>
          <Link to="/cities" className="morocco-button mt-4 inline-flex items-center">
            <ArrowLeft size={16} className="mr-1" />
            Retour aux villes
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'attractions', label: 'Attractions', icon: <Ticket size={18} /> },
    { id: 'hotels', label: 'Hôtels', icon: <Hotel size={18} /> },
    { id: 'restaurants', label: 'Restaurants', icon: <Coffee size={18} /> },
  ];

  const cityName = city.name || city.nom || 'Ville';
  const cityImage = city.image || '/placeholder.svg';
  const cityDescription = city.description || city.shortDesc || '';
  const cityPosition = city.position || [31.6295, -7.9811];
  const attractions = city.attractions || [];
  const hotels = city.hotels || [];
  const restaurants = city.restaurants || [];

  return (
    <div className="pt-16 min-h-screen">
      {/* En-tête avec image de couverture */}
      <div className="relative h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={cityImage} 
            alt={cityName} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8">
          <div className="container mx-auto">
            <Link to="/cities" className="inline-flex items-center text-white/80 hover:text-white mb-2">
              <ArrowLeft size={16} className="mr-1" />
              Retour aux villes
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 morocco-title">{cityName}</h1>
            <div className="flex items-center text-white/90">
              <MapPin size={16} className="mr-1" />
              <span>Maroc</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Informations principales */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-semibold mb-4">À propos de {cityName}</h2>
              <p className="text-muted-foreground mb-6">{cityDescription}</p>
              
              {/* Onglets */}
              <div className="border-b mb-6">
                <div className="flex overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center px-4 py-2 mr-4 border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-primary text-primary font-medium'
                          : 'border-transparent hover:border-muted-foreground/30'
                      }`}
                    >
                      {tab.icon}
                      <span className="ml-2">{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Contenu de l'onglet */}
              <div className="min-h-[300px]">
                {activeTab === 'attractions' && (
                  attractions.length > 0 ? (
                    <div className="morocco-grid">
                      {attractions.map((attraction) => (
                        <AttractionCard 
                          key={attraction.id} 
                          attraction={attraction} 
                          cityId={city.id}
                          cityName={cityName}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">Aucune attraction disponible.</p>
                  )
                )}
                
                {activeTab === 'hotels' && (
                  hotels.length > 0 ? (
                    <div className="space-y-4">
                      {hotels.map((hotel) => (
                        <div key={hotel.id} className="morocco-card p-4 flex justify-between items-center">
                          <div>
                            <h3 className="font-semibold">{hotel.name || hotel.nom}</h3>
                            <div className="flex items-center mt-1">
                              <div className="text-primary mr-3">
                                {Array(5).fill(0).map((_, i) => (
                                  <span key={i} className={i < (hotel.stars || hotel.etoiles || 0) ? "text-morocco-gold" : "text-muted"}>★</span>
                                ))}
                              </div>
                              <span className="text-muted-foreground">{hotel.priceRange || hotel.prix}</span>
                            </div>
                          </div>
                          <button className="text-primary hover:underline text-sm">Plus d'infos</button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">Aucun hôtel disponible.</p>
                  )
                )}
                
                {activeTab === 'restaurants' && (
                  restaurants.length > 0 ? (
                    <div className="space-y-4">
                      {restaurants.map((restaurant) => (
                        <div key={restaurant.id} className="morocco-card p-4 flex justify-between items-center">
                          <div>
                            <h3 className="font-semibold">{restaurant.name || restaurant.nom}</h3>
                            <div className="flex items-center mt-1">
                              <span className="text-sm mr-3">{restaurant.cuisine}</span>
                              <span className="text-muted-foreground">{restaurant.priceRange || restaurant.prix}</span>
                            </div>
                          </div>
                          <button className="text-primary hover:underline text-sm">Plus d'infos</button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">Aucun restaurant disponible.</p>
                  )
                )}
              </div>
            </motion.div>
          </div>
          
          {/* Carte et informations secondaires */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="morocco-card p-4 mb-6"
            >
              <h3 className="font-semibold mb-3">Localisation</h3>
              <div className="h-[300px] rounded overflow-hidden mb-4">
                <MapComponent
                  center={cityPosition}
                  zoom={12}
                  markers={[{
                    id: `city-${city.id}`,
                    position: cityPosition,
                    title: cityName,
                    description: city.shortDesc || cityDescription,
                  }]}
                  height="300px"
                />
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin size={14} className="mr-1 text-primary" />
                <span>{cityName}, Maroc</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="morocco-card p-4 mb-6"
            >
              <h3 className="font-semibold mb-3">Meilleure période pour visiter</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <CalendarDays size={16} className="mr-2 mt-0.5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Mars à Mai, Septembre à Novembre</p>
                    <p className="text-xs text-muted-foreground">Températures agréables et moins de touristes</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock size={16} className="mr-2 mt-0.5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Durée de visite recommandée</p>
                    <p className="text-xs text-muted-foreground">3-4 jours pour explorer les principales attractions</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="morocco-card p-4"
            >
              <h3 className="font-semibold mb-3">Besoin d'un guide?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Découvrez {cityName} avec un guide local qui connaît tous les secrets de la ville.
              </p>
              <Link to="/guides" className="morocco-button w-full inline-block text-center">
                Trouver un guide
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CityDetail;
