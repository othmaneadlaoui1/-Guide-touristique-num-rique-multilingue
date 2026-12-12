import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { guideService } from '../services/api';
import GuideCard from '../components/GuideCard';
import { Search, Filter, SlidersHorizontal, Check, Loader2, AlertCircle } from 'lucide-react';

const Guides = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    languages: [],
    available: false
  });
  const [showFilters, setShowFilters] = useState(false);

  // Récupérer les guides depuis l'API
  const { data: guides = [], isLoading, error } = useQuery({
    queryKey: ['guides'],
    queryFn: guideService.getGuides,
  });

  // Liste des langues disponibles (extraites des guides)
  const availableLanguages = [...new Set(guides.flatMap(guide => guide.languages || []))].sort();

  // Toggle pour ajouter/retirer une langue du filtre
  const toggleLanguageFilter = (language) => {
    if (filters.languages.includes(language)) {
      setFilters({...filters, languages: filters.languages.filter(lang => lang !== language)});
    } else {
      setFilters({...filters, languages: [...filters.languages, language]});
    }
  };

  // Toggle pour le filtre de disponibilité
  const toggleAvailabilityFilter = () => {
    setFilters({...filters, available: !filters.available});
  };

  // Filtrer les guides en fonction des critères
  const filteredGuides = guides.filter(guide => {
    // Filtre de texte
    const fullName = `${guide.prenom} ${guide.nom}`.toLowerCase();
    const matchesSearch = !searchTerm || 
      fullName.includes(searchTerm.toLowerCase()) ||
      guide.specialites?.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // Filtre de langue
    const matchesLanguage = filters.languages.length === 0 || 
      filters.languages.some(lang => guide.languages?.includes(lang));
    
    // Filtre de disponibilité
    const matchesAvailability = !filters.available || guide.available;
    
    return matchesSearch && matchesLanguage && matchesAvailability;
  });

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
          <p className="text-muted-foreground">Impossible de charger les guides pour le moment.</p>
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
        className="bg-gradient-to-r from-morocco-blue/20 to-morocco-mint/20 py-16 mb-8"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 morocco-title">Nos guides experts</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Découvrez le Maroc avec nos guides locaux passionnés qui vous feront vivre une expérience authentique et immersive. Nos guides parlent plusieurs langues et connaissent les secrets les mieux gardés du pays.
          </p>
        </div>
      </motion.div>

      {/* Recherche et filtres */}
      <div className="container mx-auto px-4 mb-8">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          {/* Barre de recherche */}
          <div className="relative flex-grow max-w-2xl">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher par nom ou spécialité..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          
          {/* Bouton de filtre */}
          <button
            className="flex items-center gap-2 py-3 px-5 rounded-lg border border-input bg-background hover:bg-muted transition-colors"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={18} />
            <span>Filtres</span>
            {(filters.languages.length > 0 || filters.available) && (
              <span className="ml-1 bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {filters.languages.length + (filters.available ? 1 : 0)}
              </span>
            )}
          </button>
        </div>

        {/* Panneau de filtres */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 p-5 rounded-lg border border-input bg-muted/30 overflow-hidden"
          >
            <div className="flex flex-col md:flex-row gap-6">
              {/* Filtre par langue */}
              <div className="flex-1">
                <h3 className="font-semibold mb-3 flex items-center">
                  <SlidersHorizontal size={16} className="mr-2" /> 
                  Langues parlées
                </h3>
                <div className="flex flex-wrap gap-2">
                  {availableLanguages.map(language => (
                    <button
                      key={language}
                      onClick={() => toggleLanguageFilter(language)}
                      className={`px-3 py-1 text-sm rounded-full flex items-center transition-colors ${
                        filters.languages.includes(language) 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-background border hover:bg-muted'
                      }`}
                    >
                      {filters.languages.includes(language) && <Check size={14} className="mr-1" />}
                      {language}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Filtre par disponibilité */}
              <div>
                <h3 className="font-semibold mb-3">Disponibilité</h3>
                <button
                  onClick={toggleAvailabilityFilter}
                  className={`px-3 py-1 text-sm rounded-full flex items-center transition-colors ${
                    filters.available 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-background border hover:bg-muted'
                  }`}
                >
                  {filters.available && <Check size={14} className="mr-1" />}
                  Disponibles uniquement
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Liste des guides */}
      <div className="container mx-auto px-4 mb-16">
        {filteredGuides.length > 0 ? (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {filteredGuides.map(guide => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <h3 className="text-xl font-semibold mb-2">Aucun guide trouvé</h3>
            <p className="text-muted-foreground">
              Essayez de modifier vos critères de recherche ou de filtrage
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Guides;
