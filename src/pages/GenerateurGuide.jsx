
import { useState } from 'react';
import { useForm } from "react-hook-form";
import { motion } from 'framer-motion';
import { Loader2, ArrowRight, FileText, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { MOROCCO_PHOTOS } from "../data/moroccoData";

// Données pour simuler une génération avec photos officielles du Maroc
const generateCityGuide = (cityName) => {
  // Simuler un délai de traitement
  return new Promise((resolve) => {
    setTimeout(() => {
      // Structure de base du guide
      const guide = {
        ville: cityName,
        introduction: `${cityName} est une ville fascinante du Maroc, mêlant traditions ancestrales et modernité. Ses ruelles animées, son architecture caractéristique et son ambiance unique en font une destination incontournable pour les voyageurs en quête d'authenticité.`,
        activites: [
          {
            titre: "Visite de la Médina",
            description: "Explorez les ruelles étroites de la médina pour découvrir l'artisanat local.",
            images: [MOROCCO_PHOTOS.fes, MOROCCO_PHOTOS.jemaaElFna],
            difficulte: "facile",
            prix: "100-200 MAD"
          },
          {
            titre: "Tour gastronomique",
            description: "Découvrez la cuisine marocaine authentique à travers un parcours gustatif.",
            images: [MOROCCO_PHOTOS.tagine],
            difficulte: "facile",
            prix: "300-500 MAD"
          },
          {
            titre: "Randonnée dans les environs",
            description: "Profitez des paysages naturels à couper le souffle en périphérie de la ville.",
            images: [MOROCCO_PHOTOS.highAtlas],
            difficulte: "moyen",
            prix: "200-400 MAD"
          },
          {
            titre: "Cours d'artisanat local",
            description: "Apprenez les techniques traditionnelles auprès d'artisans locaux.",
            images: [MOROCCO_PHOTOS.chouaraTannery],
            difficulte: "facile",
            prix: "400-600 MAD"
          },
          {
            titre: "Excursion dans le désert",
            description: "Partez à la découverte du désert marocain lors d'une excursion d'une journée.",
            images: [MOROCCO_PHOTOS.ergChebbi],
            difficulte: "sport",
            prix: "800-1200 MAD"
          }
        ],
        securite: [
          "Conservez toujours une copie de vos documents d'identité dans votre téléphone ou cloud.",
          "Privilégiez les taxis officiels et négociez le prix avant de monter.",
          "Restez hydraté et protégez-vous du soleil, surtout en été où les températures peuvent être très élevées."
        ],
        formulaireHTML: `<form class="space-y-4 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
          <h3 class="text-xl font-bold text-center mb-4">Réservez votre aventure à ${cityName}</h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-1">Nom</label>
              <input type="text" class="w-full p-2 border rounded" required />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Prénom</label>
              <input type="text" class="w-full p-2 border rounded" required />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input type="email" class="w-full p-2 border rounded" required />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Téléphone</label>
            <input type="tel" class="w-full p-2 border rounded" required />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-1">Participants</label>
              <input type="number" min="1" value="2" class="w-full p-2 border rounded" />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Date de départ</label>
              <input type="date" class="w-full p-2 border rounded" required />
            </div>
          </div>
          <button type="submit" class="w-full py-2 px-4 bg-morocco-blue text-white font-medium rounded hover:bg-morocco-blue/80 transition-colors">
            Valider mon inscription
          </button>
        </form>`,
        dashboardStats: {
          totalInscrits: Math.floor(Math.random() * 500) + 100,
          tauxConversion: Math.floor(Math.random() * 10) + 5 + "%",
          chiffreAffaires: Math.floor(Math.random() * 500000) + 100000 + " MAD",
          topActivites: [
            "Visite de la Médina",
            "Excursion dans le désert",
            "Tour gastronomique"
          ]
        },
        guides: [
          {
            titre: "Circuit essentiel - 3 jours",
            programme: [
              {
                jour: 1,
                activites: [
                  { activite: "Visite guidée de la médina", horaire: "9h-12h" },
                  { activite: "Déjeuner traditionnel", horaire: "12h30-14h" },
                  { activite: "Découverte des souks et artisans", horaire: "14h30-17h" }
                ]
              },
              {
                jour: 2,
                activites: [
                  { activite: "Excursion aux environs", horaire: "8h-16h" },
                  { activite: "Dîner et spectacle folklorique", horaire: "19h-22h" }
                ]
              },
              {
                jour: 3,
                activites: [
                  { activite: "Atelier de cuisine marocaine", horaire: "10h-13h" },
                  { activite: "Temps libre et shopping", horaire: "14h-18h" }
                ]
              }
            ],
            cout: "2500 MAD",
            inclus: ["Hébergement", "Petits-déjeuners", "Transferts", "Guide francophone"],
            nonInclus: ["Vols internationaux", "Déjeuners et dîners", "Pourboires", "Dépenses personnelles"]
          },
          {
            titre: "Immersion culturelle - 5 jours",
            programme: [
              {
                jour: 1,
                activites: [
                  { activite: "Accueil et installation", horaire: "14h-16h" },
                  { activite: "Promenade d'orientation", horaire: "17h-19h" }
                ]
              },
              {
                jour: 2,
                activites: [
                  { activite: "Visite des monuments historiques", horaire: "9h-12h" },
                  { activite: "Déjeuner dans un palais", horaire: "12h30-14h" },
                  { activite: "Visite des jardins", horaire: "15h-17h" }
                ]
              },
              {
                jour: 3,
                activites: [
                  { activite: "Excursion à la journée", horaire: "8h-18h" }
                ]
              },
              {
                jour: 4,
                activites: [
                  { activite: "Cours d'artisanat local", horaire: "10h-13h" },
                  { activite: "Hammam et spa traditionnel", horaire: "15h-17h" }
                ]
              },
              {
                jour: 5,
                activites: [
                  { activite: "Marché local et souvenirs", horaire: "9h-12h" },
                  { activite: "Déjeuner d'adieu", horaire: "13h-15h" }
                ]
              }
            ],
            cout: "4200 MAD",
            inclus: ["Hébergement en riad", "Tous les petits-déjeuners", "3 dîners", "Entrées aux sites", "Transferts", "Guide francophone"],
            nonInclus: ["Vols internationaux", "Certains repas", "Pourboires", "Dépenses personnelles"]
          }
        ]
      };
      
      resolve(guide);
    }, 1500);
  });
};

const GenerateurGuide = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedGuide, setGeneratedGuide] = useState(null);
  
  // Liste des villes du Maroc pour l'autocomplétion
  const villesMarocaines = ['Marrakech', 'Casablanca', 'Fès', 'Chefchaouen', 'Essaouira', 'Merzouga', 'Rabat', 'Tanger', 'Agadir'];
  
  const form = useForm({
    defaultValues: {
      ville: ""
    }
  });

  const onSubmit = async (data) => {
    setIsGenerating(true);
    try {
      const guide = await generateCityGuide(data.ville);
      setGeneratedGuide(guide);
      toast({
        title: "Guide généré avec succès",
        description: `Le guide pour ${data.ville} est prêt à être consulté.`,
      });
    } catch (error) {
      console.error("Erreur lors de la génération du guide:", error);
      toast({
        variant: "destructive",
        title: "Erreur de génération",
        description: "Une erreur est survenue lors de la génération du guide.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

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
          <h1 className="text-3xl md:text-4xl font-bold mb-4 morocco-title">Générateur de guides touristiques</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Créez un guide de voyage personnalisé pour n'importe quelle ville du Maroc. Notre système génère des informations complètes sur les activités, la sécurité, et propose des circuits sur mesure.
          </p>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 mb-16">
        {!generatedGuide ? (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Générer un guide de ville</CardTitle>
              <CardDescription>
                Entrez le nom d'une ville marocaine pour générer un guide touristique complet
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="ville"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nom de la ville</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Ex: Marrakech, Fès, Casablanca..." 
                            list="villes-maroc" 
                            required
                            {...field}
                          />
                        </FormControl>
                        <datalist id="villes-maroc">
                          {villesMarocaines.map((ville, index) => (
                            <option key={index} value={ville} />
                          ))}
                        </datalist>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Génération en cours...
                      </>
                    ) : (
                      <>
                        Générer le guide
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <GuideResultat guide={generatedGuide} onRetour={() => setGeneratedGuide(null)} />
        )}
      </div>
    </div>
  );
};

const GuideResultat = ({ guide, onRetour }) => {
  const [activeTab, setActiveTab] = useState('presentation');
  
  const tabs = [
    { id: 'presentation', label: 'Présentation', icon: <FileText size={16} /> },
    { id: 'activites', label: 'Activités', icon: <FileText size={16} /> },
    { id: 'securite', label: 'Sécurité', icon: <AlertCircle size={16} /> },
    { id: 'formulaire', label: 'Formulaire', icon: <FileText size={16} /> },
    { id: 'statistiques', label: 'Statistiques', icon: <FileText size={16} /> },
    { id: 'circuits', label: 'Circuits', icon: <FileText size={16} /> },
    { id: 'json', label: 'Format JSON', icon: <FileText size={16} /> }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copié !",
      description: "Le contenu a été copié dans le presse-papier.",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Guide touristique : {guide.ville}</h2>
        <Button variant="outline" onClick={onRetour}>
          Générer un autre guide
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b overflow-x-auto">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-2 border-b-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent hover:border-muted-foreground/30'
              }`}
            >
              {tab.icon}
              <span className="ml-2">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="py-4">
        {activeTab === 'presentation' && (
          <Card>
            <CardHeader>
              <CardTitle>Présentation de {guide.ville}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{guide.introduction}</p>
            </CardContent>
          </Card>
        )}

        {activeTab === 'activites' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Activités incontournables</h3>
            {guide.activites.map((activite, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <div className="aspect-video rounded-md overflow-hidden mb-2">
                        <img 
                          src={activite.images[0]} 
                          alt={activite.titre} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {activite.images[1] && (
                        <div className="aspect-video rounded-md overflow-hidden">
                          <img 
                            src={activite.images[1]} 
                            alt={`${activite.titre} - vue alternative`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="text-lg font-semibold mb-2">{activite.titre}</h4>
                      <p className="text-muted-foreground mb-3">{activite.description}</p>
                      <div className="flex flex-wrap gap-3 mt-auto">
                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                          activite.difficulte === 'facile' 
                            ? 'bg-green-100 text-green-800' 
                            : activite.difficulte === 'moyen'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          Difficulté: {activite.difficulte}
                        </span>
                        <span className="rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium">
                          Prix: {activite.prix}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'securite' && (
          <Card>
            <CardHeader>
              <CardTitle>Conseils de sécurité</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 list-disc pl-5">
                {guide.securite.map((conseil, index) => (
                  <li key={index} className="text-muted-foreground">{conseil}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {activeTab === 'formulaire' && (
          <Card>
            <CardHeader>
              <CardTitle>Formulaire d'inscription</CardTitle>
              <CardDescription>
                Code HTML du formulaire que vous pouvez intégrer sur votre site
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 p-4 rounded-md mb-4">
                <pre className="text-xs overflow-x-auto whitespace-pre-wrap">
                  {guide.formulaireHTML}
                </pre>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => copyToClipboard(guide.formulaireHTML)}
              >
                Copier le code
              </Button>
              
              <div className="mt-6">
                <h4 className="text-sm font-medium mb-3">Aperçu du formulaire :</h4>
                <div className="border rounded-lg p-4" 
                  dangerouslySetInnerHTML={{ __html: guide.formulaireHTML }} 
                />
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'statistiques' && (
          <Card>
            <CardHeader>
              <CardTitle>Statistiques</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-blue-800 font-medium mb-1">Nombre d'inscrits</div>
                  <div className="text-2xl font-bold">{guide.dashboardStats.totalInscrits}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-green-800 font-medium mb-1">Taux de conversion</div>
                  <div className="text-2xl font-bold">{guide.dashboardStats.tauxConversion}</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-sm text-purple-800 font-medium mb-1">Chiffre d'affaires</div>
                  <div className="text-2xl font-bold">{guide.dashboardStats.chiffreAffaires}</div>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg">
                  <div className="text-sm text-amber-800 font-medium mb-1">Top 3 activités</div>
                  <ul className="text-sm">
                    {guide.dashboardStats.topActivites.map((activite, index) => (
                      <li key={index} className="mb-0.5">{index + 1}. {activite}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'circuits' && (
          <div className="space-y-6">
            {guide.guides.map((circuit, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{circuit.titre}</CardTitle>
                  <CardDescription>Coût par personne: {circuit.cout}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {circuit.programme.map((jour) => (
                      <div key={jour.jour} className="border-l-2 border-primary pl-4 pb-2">
                        <h4 className="font-medium">Jour {jour.jour}</h4>
                        <ul className="space-y-2 mt-2">
                          {jour.activites.map((activite, actIndex) => (
                            <li key={actIndex} className="flex text-sm">
                              <span className="text-muted-foreground w-20">{activite.horaire}</span>
                              <span>{activite.activite}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col items-start space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-1">Ce qui est inclus:</h4>
                    <ul className="text-sm list-disc pl-5">
                      {circuit.inclus.map((item, i) => (
                        <li key={i} className="text-muted-foreground">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-1">Ce qui n'est pas inclus:</h4>
                    <ul className="text-sm list-disc pl-5">
                      {circuit.nonInclus.map((item, i) => (
                        <li key={i} className="text-muted-foreground">{item}</li>
                      ))}
                    </ul>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'json' && (
          <Card>
            <CardHeader>
              <CardTitle>Données au format JSON</CardTitle>
              <CardDescription>
                Format compatible pour intégration API
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 p-4 rounded-md mb-4">
                <pre className="text-xs overflow-x-auto">
                  {JSON.stringify(guide, null, 2)}
                </pre>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => copyToClipboard(JSON.stringify(guide, null, 2))}
              >
                Copier le JSON
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );
};

export default GenerateurGuide;
