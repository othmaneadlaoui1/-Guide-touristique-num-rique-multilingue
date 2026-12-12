
import { motion } from 'framer-motion';
import { Star, User } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const AvisCard = ({ avis }) => {
  const renderStars = (note) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        className={index < note ? 'text-yellow-500 fill-current' : 'text-gray-300'}
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <User size={14} className="text-primary" />
                </div>
                <div>
                  {avis.client && (
                    <p className="font-medium text-sm">
                      {avis.client.prenom} {avis.client.nom}
                    </p>
                  )}
                  <div className="flex items-center gap-1">
                    {renderStars(avis.note)}
                    <span className="text-sm text-muted-foreground ml-1">
                      ({avis.note}/5)
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground leading-relaxed">
              {avis.contenu}
            </p>

            {avis.tour && (
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  Concernant : <span className="font-medium">{avis.tour.titre}</span>
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AvisCard;
