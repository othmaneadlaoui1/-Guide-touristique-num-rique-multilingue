import { motion } from 'framer-motion';
import { Globe, Mail, Phone, Building, Languages } from 'lucide-react';
import { Link } from 'react-router-dom';

const GuideCard = ({ guide }) => {
  // Adapter aux deux formats possibles (ancien et nouveau)
  const displayName = guide.name || `${guide.prenom} ${guide.nom}`;
  const languages = guide.languages || [];
  const specialties = guide.specialties || guide.specialites || [];
  const isAvailable = guide.available !== undefined ? guide.available : true;

  return (
    <motion.div 
      className="morocco-card overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col md:flex-row">
        {/* Photo du guide */}
        <div className="w-full md:w-1/3 h-48 md:h-auto relative overflow-hidden">
          {guide.photo ? (
            <img
              src={guide.photo}
              alt={displayName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="text-4xl font-bold text-muted-foreground">
                {(guide.prenom?.[0] || guide.name?.[0] || 'G').toUpperCase()}
              </span>
            </div>
          )}
          <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-medium ${
            isAvailable ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
          }`}>
            {isAvailable ? 'Disponible' : 'Indisponible'}
          </div>
        </div>
        
        {/* Informations du guide */}
        <div className="w-full md:w-2/3 p-4">
          <h3 className="text-lg font-semibold mb-1">{displayName}</h3>
          
          {/* Nom du groupe */}
          {guide.nomgroupe && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
              <Building size={14} />
              <span>{guide.nomgroupe}</span>
            </div>
          )}
          
          {/* Langues */}
          {languages.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {languages.map((language, idx) => (
                <span key={idx} className="bg-muted text-xs px-2 py-0.5 rounded-full">
                  {language}
                </span>
              ))}
            </div>
          )}
          
          <div className="mb-3 text-sm space-y-1">
            {guide.experience && (
              <p>
                <strong>Expérience:</strong> {guide.experience}
              </p>
            )}
            {guide.price && (
              <p>
                <strong>Tarif:</strong> {guide.price}
              </p>
            )}
            {specialties.length > 0 && (
              <p>
                <strong>Spécialités:</strong> {specialties.join(', ')}
              </p>
            )}
          </div>

          <div className="space-y-1.5 mb-3">
            {guide.email && (
              <a 
                href={`mailto:${guide.email}`} 
                className="flex items-center text-sm text-muted-foreground hover:text-primary"
              >
                <Mail size={14} className="mr-1.5" />
                {guide.email}
              </a>
            )}
            {guide.phone && (
              <a 
                href={`tel:${guide.phone}`} 
                className="flex items-center text-sm text-muted-foreground hover:text-primary"
              >
                <Phone size={14} className="mr-1.5" />
                {guide.phone}
              </a>
            )}
          </div>
          
          <Link
            to={`/booking?guide=${guide.id}`}
            className={`morocco-button w-full text-center text-sm ${
              !isAvailable ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={(e) => !isAvailable && e.preventDefault()}
          >
            Réserver
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default GuideCard;
