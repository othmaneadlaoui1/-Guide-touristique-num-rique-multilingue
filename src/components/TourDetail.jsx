import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { tourService, avisService, reservationService } from '../services/api';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import GroupeInfo from '../components/GroupeInfo';
import AvisCard from '../components/AvisCard';
import ReservationCard from '../components/ReservationCard';
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Users, 
  Star, 
  ArrowLeft,
  Clock,
  Languages,
  Building,
  AlertCircle
} from 'lucide-react';
import { Loader2 } from 'lucide-react';

const TourDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Récupérer le tour
  const { data: tour, isLoading: tourLoading, error: tourError } = useQuery({
    queryKey: ['tour', id],
    queryFn: () => tourService.getTourById(Number(id)),
    enabled: !!id,
  });

  // Récupérer les avis du tour
  const { data: avis = [], isLoading: avisLoading } = useQuery({
    queryKey: ['tour-avis', id],
    queryFn: () => avisService.getTourAvis(Number(id)),
    enabled: !!id,
  });

  // Récupérer les réservations du tour
  const { data: reservations = [], isLoading: reservationsLoading } = useQuery({
    queryKey: ['tour-reservations', id],
    queryFn: () => reservationService.getTourReservations(Number(id)),
    enabled: !!id,
  });

  // Calculer la note moyenne
  const averageRating = avis.length > 0 
    ? (avis.reduce((sum, a) => sum + a.note, 0) / avis.length).toFixed(1)
    : 0;

  if (tourLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (tourError || !tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-destructive mb-2">Tour non trouvé</h2>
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
            <div className="lg:col-span-2 space-y-6">
              {/* Image principale */}
              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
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
              <div>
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

                <p className="text-lg leading-relaxed">
                  {tour.description}
                </p>
              </div>

              {/* Informations sur le guide */}
              {tour.guide && (
                <Card>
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
                        
                        {/* Nom du groupe */}
                        {tour.guide.nomgroupe && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                            <Building size={14} />
                            <span>{tour.guide.nomgroupe}</span>
                          </div>
                        )}
                        
                        <p className="text-muted-foreground mb-2">
                          {tour.guide.specialites?.join(', ')}
                        </p>
                        {tour.guide.languages && (
                          <div className="flex items-center gap-1 text-sm">
                            <Languages size={14} />
                            <span>Langues: {tour.guide.languages.join(', ')}</span>
                          </div>
                        )}
                        <p className="text-sm text-muted-foreground mt-1">
                          {tour.guide.email}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Informations sur le groupe */}
              {tour.groupe && <GroupeInfo groupe={tour.groupe} />}

              {/* Avis */}
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Avis des clients 
                  {avis.length > 0 && <span className="text-muted-foreground text-base ml-2">({avis.length})</span>}
                </h3>
                {avisLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin" />
                  </div>
                ) : avis.length > 0 ? (
                  <div className="space-y-4">
                    {avis.map((avisItem) => (
                      <AvisCard key={avisItem.id} avis={avisItem} />
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    Aucun avis pour ce tour. Soyez le premier à donner votre avis !
                  </p>
                )}
              </div>

              {/* Réservations */}
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Réservations
                  {reservations.length > 0 && <span className="text-muted-foreground text-base ml-2">({reservations.length})</span>}
                </h3>
                {reservationsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin" />
                  </div>
                ) : reservations.length > 0 ? (
                  <div className="space-y-4">
                    {reservations.map((reservation) => (
                      <ReservationCard key={reservation.id} reservation={reservation} />
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    Aucune réservation pour ce tour.
                  </p>
                )}
              </div>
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
                    <span className="font-medium">{averageRating}</span>
                    <span className="text-sm text-muted-foreground">({avis.length} avis)</span>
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
