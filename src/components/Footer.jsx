
import { Link } from 'react-router-dom';
import { Mail, Phone, Instagram, Facebook, Twitter, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card pt-12 pb-6 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Colonne 1: À propos */}
          <div>
            <h3 className="text-xl font-bold mb-4 morocco-title text-primary">
              Atlas<span className="text-accent">Voyage</span>
            </h3>
            <p className="text-muted-foreground mb-4">
              Découvrez le Maroc authentique avec nos guides experts et nos itinéraires personnalisés. Une aventure inoubliable vous attend.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Colonne 2: Liens rapides */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Liens rapides</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link to="/cities" className="text-muted-foreground hover:text-primary transition-colors">Villes</Link></li>
              <li><Link to="/guides" className="text-muted-foreground hover:text-primary transition-colors">Nos guides</Link></li>
              <li><Link to="/map" className="text-muted-foreground hover:text-primary transition-colors">Carte</Link></li>
              <li><Link to="/itinerary" className="text-muted-foreground hover:text-primary transition-colors">Planifier un voyage</Link></li>
            </ul>
          </div>

          {/* Colonne 3: Contact */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Globe size={18} className="mr-2 text-primary" />
                <span>7 Avenue Mohammed V, Rabat, Maroc</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-primary" />
                <a href="tel:+212-555-123-456" className="hover:text-primary transition-colors">+212 555 123 456</a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-primary" />
                <a href="mailto:contact@atlasvoyage.ma" className="hover:text-primary transition-colors">contact@atlasvoyage.ma</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre de copyright */}
        <div className="pt-6 mt-6 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} AtlasVoyage. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
