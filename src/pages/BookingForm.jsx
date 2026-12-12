import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Mail, Phone, MessageSquare, Check, Loader2 } from 'lucide-react';
import { guideService, tourService } from '../services/api';
import { backend } from '../services/backend';
import { useAuth } from '../context/AuthContext';

const BookingForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const guideId = params.get('guide') ? parseInt(params.get('guide'), 10) : null;
  
  const { id: tourId } = useParams();
  const { user } = useAuth();
  const [submitError, setSubmitError] = useState('');
  const { data: tour } = useQuery({
    queryKey: ['tour', tourId],
    queryFn: () => tourService.getTourById(tourId),
    enabled: !!tourId,
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: user.nom,
    email: user.email,
    phone: '',
    date: '',
    message: '',
    participants: 1
  });
  const [errors, setErrors] = useState({});

  // Charger les données du guide depuis l'API
  const { data: guide, isLoading } = useQuery({
    queryKey: ['guide', guideId],
    queryFn: () => guideService.getGuideById(guideId),
    enabled: !!guideId,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Le nom est requis';
    if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'L\'email est invalide';
    if (!formData.phone.trim()) newErrors.phone = 'Le téléphone est requis';
    if (!formData.date.trim()) newErrors.date = 'La date est requise';
    else if (new Date(formData.date) < new Date()) newErrors.date = 'La date doit être dans le futur';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        // Envoyer la réservation à l'API
        await backend('reservations', {
          ...formData,
          type: tourId ? 'tour' : guideId ? 'guide' : 'general',
          item_id: tourId || guideId,
          item_name: tourId ? tour?.titre || `Tour #${tourId}` : guide ? displayName : '',
        });
        setFormSubmitted(true);
        setTimeout(() => navigate('/mes-reservations'), 2000);
      } catch (error) {
        setSubmitError(error.message);
      }
    }
  };

  const displayName = guide?.name || `${guide?.prenom || ''} ${guide?.nom || ''}`.trim();
  const specialties = guide?.specialties || guide?.specialites || [];
  const languages = guide?.languages || [];

  return (
    <div className="pt-24 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl mb-16">
        <Link to="/guides" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft size={16} className="mr-1" />
          Retour aux guides
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="morocco-card p-6 md:p-8"
        >
          {formSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={32} className="text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Demande envoyée avec succès!</h2>
              <p className="text-muted-foreground mb-6">
                Nous avons bien reçu votre demande de réservation.
              </p>
            </div>
          ) : (
            <>
              <h1 className="text-2xl md:text-3xl font-bold mb-6">{tourId ? `Réserver : ${tour?.titre || 'tour'}` : 'Réserver un guide'}</h1>
              
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin" />
                </div>
              ) : guide && (
                <div className="flex items-center p-4 bg-muted/50 rounded-lg mb-6">
                  {guide.photo ? (
                    <img src={guide.photo} alt={displayName} className="w-16 h-16 rounded-full object-cover mr-4" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                      <span className="text-xl font-bold">{displayName[0]}</span>
                    </div>
                  )}
                  <div>
                    <h2 className="font-semibold">{displayName}</h2>
                    <p className="text-sm text-muted-foreground">
                      {specialties.join(', ')} • {languages.join(', ')}
                    </p>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">Nom complet</label>
                    <div className="relative">
                      <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-2 rounded-md border ${errors.name ? 'border-red-500' : 'border-input'} focus:outline-none focus:ring-1 focus:ring-primary`}
                        placeholder="Votre nom" />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-2 rounded-md border ${errors.email ? 'border-red-500' : 'border-input'} focus:outline-none focus:ring-1 focus:ring-primary`}
                        placeholder="votre.email@exemple.com" />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1">Téléphone</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-2 rounded-md border ${errors.phone ? 'border-red-500' : 'border-input'} focus:outline-none focus:ring-1 focus:ring-primary`}
                        placeholder="+212 6XX XXX XXX" />
                    </div>
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium mb-1">Date souhaitée</label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <input type="date" id="date" name="date" value={formData.date} onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-2 rounded-md border ${errors.date ? 'border-red-500' : 'border-input'} focus:outline-none focus:ring-1 focus:ring-primary`} />
                    </div>
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="participants" className="block text-sm font-medium mb-1">Nombre de participants</label>
                    <select id="participants" name="participants" value={formData.participants} onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-md border border-input focus:outline-none focus:ring-1 focus:ring-primary">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'personne' : 'personnes'}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label htmlFor="message" className="block text-sm font-medium mb-1">Message (optionnel)</label>
                    <div className="relative">
                      <MessageSquare size={18} className="absolute left-3 top-3 text-muted-foreground" />
                      <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} rows={4}
                        className="w-full pl-10 pr-4 py-2 rounded-md border border-input focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="Détails supplémentaires..."></textarea>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  {submitError && <p className="text-red-600 mb-3">{submitError}</p>}
                  <button type="submit" className="morocco-button w-full sm:w-auto px-6 py-3">Réserver</button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default BookingForm;
