
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { tourService } from '../services/api';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Users, 
  Star, 
  ArrowLeft,
  Clock,
  Languages
} from 'lucide-react';
import { Loader2 } from 'lucide-react';

const TourDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: tour, isLoading, error } = useQuery({
    queryKey: ['tour', id],
    queryFn: () => tourService.getTourById(Number(id)),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Tour non trouvé</h2>
          <p className="text-muted-foreground mb-4">Ce tour n'existe pas ou n'est plus disponible.</p>
          <Button onClick={() => navigate('/tours')}>
            Retour aux tours
          </Button>
        </div>
      </div>
    );
  }

  const handleReservation = () => {
    navigate(`/tours/${tour.id}/booking`);
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Bouton retour */}
          <Button 
            variant="ghost" 
            className="mb-6"
            onClick={() => navigate('/tours')}
          >
            <ArrowLeft size={16} className="mr-2" />
            Retour aux tours
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contenu principal */}
            <div className="lg:col-span-2">
              {/* Image principale */}
              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-6">
                <img
                  src={tour.image || '/placeholder.svg'}
                  alt={tour.titre}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 font-semibold text-morocco-blue">
                  {tour.prix}€
                </div>
              </div>

              {/* Titre et description */}
              <h1 className="text-3xl md:text-4xl font-bold mb-4 morocco-title">
                {tour.titre}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-6 text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin size={16} />
                  {tour.lieu}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {new Date(tour.date).toLocaleDateString('fr-FR')}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  Durée: 4h
                </span>
              </div>

              <p className="text-lg leading-relaxed mb-8">
                {tour.description}
              </p>

              {/* Informations sur le guide */}
              {tour.guide && (
                <Card className="mb-6">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Votre guide</h3>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-morocco-blue/10 flex items-center justify-center">
                        <Users size={24} className="text-morocco-blue" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg">
                          {tour.guide.prenom} {tour.guide.nom}
                        </h4>
                        <p className="text-muted-foreground mb-2">
                          {tour.guide.specialites?.join(', ')}
                        </p>
                        {tour.guide.languages && (
                          <div className="flex items-center gap-1 text-sm">
                            <Languages size={14} />
                            <span>Langues: {tour.guide.languages.join(', ')}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar de réservation */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {tour.prix}€
                    </div>
                    <p className="text-sm text-muted-foreground">
                      par personne
                    </p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Date</span>
                      <span className="font-medium">
                        {new Date(tour.date).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Durée</span>
                      <span className="font-medium">4 heures</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Groupe</span>
                      <span className="font-medium">Max 12 personnes</span>
                    </div>
                  </div>

                  {/* Note */}
                  <div className="flex items-center justify-center gap-1 mb-6">
                    <Star size={16} className="text-yellow-500 fill-current" />
                    <span className="font-medium">4.5</span>
                    <span className="text-sm text-muted-foreground">(12 avis)</span>
                  </div>

                  <Button 
                    className="w-full"
                    onClick={handleReservation}
                  >
                    Réserver maintenant
                  </Button>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Annulation gratuite jusqu'à 24h avant le départ
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TourDetail;
