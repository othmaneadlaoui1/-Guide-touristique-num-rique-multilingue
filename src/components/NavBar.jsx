import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon, Menu, X, Map, Compass, Home, Users, Route, Star, Calendar, Settings, LogIn, LogOut, User } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';

const NavBar = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();

  // Détecter le défilement pour changer le style de la navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Fermer le menu mobile lors du changement de page
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Navigation principale
  const mainNavLinks = [
    { name: 'Accueil', path: '/', icon: <Home size={18} /> },
    { name: 'Villes', path: '/cities', icon: <Compass size={18} /> },
    { name: 'Carte', path: '/map', icon: <Map size={18} /> },
  ];

  // Pages supplémentaires organisées par catégorie
  const exploreLinks = [
    { name: 'Tours', path: '/tours', icon: <Route size={16} />, description: 'Découvrez nos tours guidés' },
    { name: 'Guides', path: '/guides', icon: <Users size={16} />, description: 'Rencontrez nos guides experts' },
    { name: 'Générateur de Guide', path: '/generateur', icon: <Settings size={16} />, description: 'Créez votre guide personnalisé' },
  ];

  const planningLinks = [
    { name: 'Itinéraire', path: '/itinerary', icon: <Calendar size={16} />, description: 'Planifiez votre voyage' },
    { name: 'Réservation', path: '/booking', icon: <Star size={16} />, description: 'Réservez votre expérience' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <h1 className="text-2xl font-bold morocco-title text-primary">
            Atlas<span className="text-accent">Voyage</span>
          </h1>
        </Link>

        {/* Navigation sur desktop */}
        <div className="hidden md:flex items-center space-x-2">
          <NavigationMenu>
            <NavigationMenuList>
              {/* Navigation principale */}
              {mainNavLinks.map((link) => (
                <NavigationMenuItem key={link.path}>
                  <Link
                    to={link.path}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors hover:text-primary hover:bg-muted ${
                      location.pathname === link.path ? 'text-primary font-medium bg-muted' : 'text-foreground'
                    }`}
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </Link>
                </NavigationMenuItem>
              ))}

              {/* Menu Explorer */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="flex items-center space-x-1">
                  <Compass size={18} />
                  <span>Explorer</span>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 md:w-[400px]">
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium leading-none">Découvrir</h4>
                      {exploreLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="flex items-center space-x-2 text-sm font-medium leading-none">
                            {link.icon}
                            <span>{link.name}</span>
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {link.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Menu Planifier */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="flex items-center space-x-1">
                  <Calendar size={18} />
                  <span>Planifier</span>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 md:w-[300px]">
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium leading-none">Organisation</h4>
                      {planningLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="flex items-center space-x-2 text-sm font-medium leading-none">
                            {link.icon}
                            <span>{link.name}</span>
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {link.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Barre de recherche, toggle de thème et menu burger sur mobile */}
        <div className="flex items-center space-x-4">
          {/* Barre de recherche */}
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="py-1 px-3 pl-8 rounded-full text-sm bg-background border focus:ring-1 focus:ring-primary focus:outline-none w-40 transition-all focus:w-56"
            />
            <Search size={16} className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          </div>

          {/* Bouton de connexion/déconnexion */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-2">
              <Link to={user.role === 'admin' ? '/admin' : '/mes-reservations'} className="text-sm underline">
                {user.role === 'admin' ? 'Admin' : 'Mes réservations'}
              </Link>
              <button
                onClick={logout}
                className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-muted transition-colors"
              >
                <LogOut size={18} />
                <span className="hidden md:inline">Déconnexion</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              <LogIn size={18} />
              <span className="hidden md:inline">Connexion</span>
            </Link>
          )}

          {/* Toggle thème */}
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-muted transition-colors"
            aria-label={darkMode ? "Mode clair" : "Mode sombre"}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={darkMode ? "dark" : "light"}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Menu burger sur mobile */}
          <button 
            className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={isMenuOpen ? "open" : "closed"}
                initial={{ rotate: 0, opacity: 0 }}
                animate={{ rotate: isMenuOpen ? 180 : 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-background/95 backdrop-blur-md"
          >
            <div className="container mx-auto px-4 py-3">
              {/* Barre de recherche mobile */}
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="py-2 px-4 pl-10 rounded-full text-sm bg-muted/50 w-full"
                />
                <Search size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              </div>

              {/* Navigation principale mobile */}
              <div className="space-y-3 pb-4">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Navigation</h4>
                {mainNavLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center space-x-3 py-2 px-3 rounded-md transition-colors ${
                      location.pathname === link.path 
                        ? 'bg-muted font-medium text-primary' 
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </Link>
                ))}
              </div>

              {/* Section Explorer mobile */}
              <div className="space-y-3 pb-4 border-t pt-4">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Explorer</h4>
                {exploreLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center space-x-3 py-2 px-3 rounded-md transition-colors ${
                      location.pathname === link.path 
                        ? 'bg-muted font-medium text-primary' 
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </Link>
                ))}
              </div>

              {/* Section Planifier mobile */}
              <div className="space-y-3 pb-4 border-t pt-4">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Planifier</h4>
                {planningLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center space-x-3 py-2 px-3 rounded-md transition-colors ${
                      location.pathname === link.path 
                        ? 'bg-muted font-medium text-primary' 
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </Link>
                ))}
              </div>

              {/* Section Connexion mobile */}
              <div className="space-y-3 pt-4 border-t">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Compte</h4>
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 py-2 px-3">
                      <User size={18} />
                      <span>{user?.role === 'admin' ? 'Admin' : 'Utilisateur'}</span>
                    </div>
                    <button
                      onClick={logout}
                      className="flex items-center space-x-3 py-2 px-3 rounded-md hover:bg-muted/50 w-full"
                    >
                      <LogOut size={18} />
                      <span>Déconnexion</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center space-x-3 py-2 px-3 rounded-md hover:bg-muted/50"
                  >
                    <LogIn size={18} />
                    <span>Connexion</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
