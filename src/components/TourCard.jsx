
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, DollarSign, Star, Users, Building } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';

const TourCard = ({ tour }) => {
  const navigate = useNavigate();

  const handleReservation = () => {
    navigate(`/tours/${tour.id}/booking`);
  };

  const handleDetails = () => {
    navigate(`/tours/${tour.id}`);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow">
        {/* Image du tour */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={tour.image || '/placeholder.svg'}
            alt={tour.titre}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-sm font-semibold text-morocco-blue">
            {tour.prix}€
          </div>
        </div>

        <CardHeader>
          <h3 className="font-bold text-lg line-clamp-2">{tour.titre}</h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {tour.lieu}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {new Date(tour.date).toLocaleDateString('fr-FR')}
            </span>
          </div>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            {tour.description}
          </p>

          {/* Informations sur le guide */}
          {tour.guide && (
            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-morocco-blue/10 flex items-center justify-center">
                  <Users size={14} className="text-morocco-blue" />
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {tour.guide.prenom} {tour.guide.nom}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {tour.guide.specialites?.join(', ')}
                  </p>
                </div>
              </div>
              
              {/* Nom du groupe du guide */}
              {tour.guide.nomgroupe && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Building size={12} />
                  <span>{tour.guide.nomgroupe}</span>
                </div>
              )}
            </div>
          )}

          {/* Informations sur le groupe */}
          {tour.groupe && (
            <div className="mb-3 p-2 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-1 text-sm">
                <Users size={14} />
                <span className="font-medium">Groupe: {tour.groupe.nom}</span>
              </div>
              {tour.groupe.clients && (
                <p className="text-xs text-muted-foreground mt-1">
                  {tour.groupe.clients.length} participant{tour.groupe.clients.length > 1 ? 's' : ''}
                </p>
              )}
            </div>
          )}

          {/* Note moyenne */}
          <div className="flex items-center gap-1 mb-3">
            <Star size={14} className="text-yellow-500 fill-current" />
            <span className="text-sm font-medium">4.5</span>
            <span className="text-xs text-muted-foreground">(12 avis)</span>
          </div>
        </CardContent>

        <CardFooter className="flex gap-2">
          <button
            onClick={handleDetails}
            className="flex-1 px-4 py-2 border border-input rounded-lg hover:bg-muted transition-colors text-sm"
          >
            Voir détails
          </button>
          <button
            onClick={handleReservation}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm"
          >
            Réserver
          </button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default TourCard;
