
import { motion } from 'framer-motion';
import { Calendar, User, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const ReservationCard = ({ reservation }) => {
  const getStatusIcon = (statut) => {
    switch (statut.toLowerCase()) {
      case 'confirmé':
      case 'confirmée':
        return <CheckCircle className="text-green-500" size={16} />;
      case 'en attente':
        return <Clock className="text-yellow-500" size={16} />;
      case 'annulé':
      case 'annulée':
        return <XCircle className="text-red-500" size={16} />;
      default:
        return <Clock className="text-gray-500" size={16} />;
    }
  };

  const getStatusColor = (statut) => {
    switch (statut.toLowerCase()) {
      case 'confirmé':
      case 'confirmée':
        return 'text-green-600 bg-green-50';
      case 'en attente':
        return 'text-yellow-600 bg-yellow-50';
      case 'annulé':
      case 'annulée':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center justify-between">
            <span>Réservation #{reservation.id}</span>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm ${getStatusColor(reservation.statut)}`}>
              {getStatusIcon(reservation.statut)}
              {reservation.statut}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar size={14} />
              <span>Réservé le : {new Date(reservation.date).toLocaleDateString('fr-FR')}</span>
            </div>
            
            {reservation.client && (
              <div className="flex items-center gap-2 text-sm">
                <User size={14} />
                <span>{reservation.client.prenom} {reservation.client.nom}</span>
                <span className="text-muted-foreground">({reservation.client.email})</span>
              </div>
            )}

            {reservation.tour && (
              <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                <h4 className="font-medium text-sm mb-1">{reservation.tour.titre}</h4>
                <p className="text-xs text-muted-foreground">{reservation.tour.lieu} - {reservation.tour.prix}€</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ReservationCard;
