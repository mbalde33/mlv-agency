/**
 * MLV Agency — Catalogue & règles de prix
 * ---------------------------------------------------------------
 * Ce fichier est PARTAGÉ entre le navigateur et les fonctions API Vercel :
 *  - navigateur : chargé en <script>, disponible via window.MLV.catalog
 *  - serveur    : require('../js/catalog.js') dans /api
 *
 * Le serveur recalcule TOUJOURS le prix avec ces règles avant de créer
 * le paiement Stripe : un client ne peut donc pas modifier le montant.
 */
(function (root, factory) {
  const catalog = factory();
  if (typeof module === 'object' && module.exports) module.exports = catalog;
  else {
    root.MLV = root.MLV || {};
    root.MLV.catalog = catalog;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const WHATSAPP_NUMBER = '573203102362';
  const WHATSAPP_DISPLAY = '+57 320 3102362';
  const CURRENCY = 'eur';
  const MAX_NIGHTS = 60;
  const MAX_GUESTS = 25;

  // Coordonnées officielles (reprises des flyers de l'agence)
  const CONTACT = {
    email: 'Sydney.mapou@ikmail.com',
    instagram: [
      { handle: 'mlvagency_cartagena', label: 'Carthagène & Medellín' },
      { handle: 'mlvagency_santamarta', label: 'Santa Marta' }
    ],
    tiktok: 'mlvagency_cartagena'
  };

  // Illustration par défaut selon la ville
  const DEST_INFO = {
    'Carthagène': { scene: 'colonial' }, 'Îles du Rosaire': { scene: 'island' }, 'Santa Marta': { scene: 'sierra' },
    'Medellín': { scene: 'hills' }, 'Guatapé': { scene: 'lake' }, 'Cali': { scene: 'tower' }, 'Barranquilla': { scene: 'tower' }
  };

  // Diaporama animé de l'accueil (photos Unsplash, libres de droits)
  const HERO_SLIDES = [
    'https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1637560550470-4dbd48112d11?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1764815685159-b3b5b371a687?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1612815867823-85cf0957890b?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1548397968-8790c49522db?auto=format&fit=crop&w=1920&q=80'
  ];

  // Villes d'opération (filtres et formulaires)
  const DESTINATIONS = ['Carthagène', 'Îles du Rosaire', 'Santa Marta', 'Medellín', 'Guatapé', 'Cali', 'Barranquilla'];

  // Cartes de la section « Destinations » (cat = catégorie d'activités liée)
  const DEST_CARDS = [
    { name: 'Carthagène des Indes', scene: 'colonial', photo: 'https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/lieu-colonial.jpg', cat: 'Carthagène', line: 'Vieille ville, îles, beach clubs, jetcar et tours à moto' },
    { name: 'Santa Marta', scene: 'sierra', photo: 'https://images.unsplash.com/photo-1549027184-939b3b809970?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-17.jpg', cat: 'Santa Marta', line: 'Parc Tayrona, Palomino, Minca : entre mer et montagne' },
    { name: 'Medellín & Guatapé', scene: 'hills', photo: 'https://images.unsplash.com/photo-1548397968-8790c49522db?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/lieu-medellin.jpg', cat: 'Medellín & Guatapé', line: 'Comuna 13, parapente, et le rocher d’El Peñol' },
    { name: 'Cali & Barranquilla', scene: 'tower', photo: 'https://images.unsplash.com/photo-1767749995458-b0927324e4d0?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-chauffeur.jpg', cat: null, line: 'Chauffeur, traduction et logement sur demande' }
  ];

  // Catégories affichées dans la grille d'activités (les packs ont leur propre section)
  const CATEGORIES = {
    'Carthagène': 'Carthagène',
    'Moto Adventures': 'Moto Adventures',
    'Santa Marta': 'Santa Marta',
    'Medellín & Guatapé': 'Medellín & Guatapé'
  };
  const PACK_CATEGORY = 'Packs 2 semaines';
  const PACK_SEASON = 'Octobre → janvier';

  // Prestations de conciergerie : tarif sur devis (price: null)
  const SERVICES = [
    { id: 'traduction', photo: 'https://images.unsplash.com/photo-1776200816705-b7c2206e8447?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-traduction.jpg', label: 'Accompagnement & traduction', icon: 'chat', price: null, desc: 'Un interprète à vos côtés pour vos échanges en français, espagnol et plus.' },
    { id: 'chauffeur', photo: 'https://images.unsplash.com/photo-1767749995458-b0927324e4d0?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-chauffeur.jpg', label: 'Chauffeur privé', icon: 'car', price: null, desc: 'Un chauffeur à disposition pour vos déplacements, en toute sécurité.' },
    { id: 'aeroport', photo: 'https://images.unsplash.com/photo-1780053385821-b4817d4e4fa6?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-aeroport.jpg', label: 'Accompagnement à l’aéroport', icon: 'plane', price: null, desc: 'Accueil à l’arrivée ou accompagnement au départ, sans stress.' },
    { id: 'logement', photo: 'https://images.unsplash.com/photo-1776876648949-63ccabf63b10?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-logement.jpg', label: 'Recherche d’appartement', icon: 'home', price: null, desc: 'Nous trouvons et réservons le logement idéal au meilleur prix.' },
    { id: 'coiffeur', photo: 'https://images.unsplash.com/photo-1647140655214-e4a2d914971f?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-coiffeur.jpg', label: 'Rendez-vous coiffeur', icon: 'scissors', price: null, desc: 'Une coupe ou un soin dans les meilleurs salons de la ville.' },
    { id: 'tatoueur', photo: 'https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-tatoueur.jpg', label: 'Rendez-vous tatoueur', icon: 'pen', price: null, desc: 'Votre projet réalisé par des tatoueurs reconnus.' }
  ];
  const VIP_OPTIONS = SERVICES; // nom gardé pour l'API

  // Codes promo valides côté serveur (en production : à stocker en base)
  const PROMOS = { MLV10: 10, COLOMBIE15: 15, VIP20: 20 };

  // Avis d'exemple : sample = true → affichés avec l'étiquette « Exemple ».
  // À remplacer par de vrais avis clients avant la mise en ligne.
  const LODGINGS = [
    {
      id: 'L1', photo: 'https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/lieu-colonial.jpg', scene: 'colonial', title: 'Villa Coloniale Santa Clara', dest: 'Carthagène', price: 590, capacity: 10, alt: false,
      specs: '5 chambres • Piscine privée & Rooftop',
      desc: 'Demeure coloniale d’exception dans le centre historique fortifié avec piscine intérieure, jacuzzi sur toit et personnel de maison.',
      photos: [
        { title: 'Patio & Piscine Coloniale', bg: 'linear-gradient(135deg,#38bdf8,#0e7490)' },
        { title: 'Suite Royale Balcon Fleuri', bg: 'linear-gradient(135deg,#7dd3fc,#c08a2b)' },
        { title: 'Rooftop Panoramique Vieille Ville', bg: 'linear-gradient(135deg,#5eead4,#0369a1)' }
      ],
      bookedRanges: [{ start: '2026-12-24', end: '2026-12-30' }],
      reviews: [
        { author: 'Sophie D. (Paris)', stars: 5, text: 'Villa sublime en plein cœur de Carthagène, personnel aux petits soins.', sample: true },
        { author: 'Karim B. (Lyon)', stars: 5, text: 'Organisation irréprochable du transfert aéroport au rooftop.', sample: true }
      ]
    },
    {
      id: 'L2', photo: 'https://images.unsplash.com/photo-1777017246552-8b0e36b92d52?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/lieu-skyline.jpg', scene: 'tower', title: 'Penthouse Bocagrande Horizon', dest: 'Carthagène', price: 380, capacity: 6, alt: true,
      specs: '3 chambres • Vue Mer 270° & Plage',
      desc: 'Penthouse moderne en front de mer avec terrasse panoramique, piscine à débordement dans la résidence et sécurité 24/7.',
      photos: [
        { title: 'Terrasse Vue Mer Caraïbes', bg: 'linear-gradient(135deg,#0ea5e9,#6366f1)' },
        { title: 'Salon Panoramique Baies Vitrées', bg: 'linear-gradient(135deg,#22d3ee,#16a34a)' },
        { title: 'Master Suite Océan', bg: 'linear-gradient(135deg,#60a5fa,#1d4ed8)' }
      ],
      bookedRanges: [{ start: '2026-12-18', end: '2026-12-21' }],
      reviews: [
        { author: 'Lucas M. (Genève)', stars: 5, text: 'Vue incroyable sur toute la baie au coucher du soleil.', sample: true }
      ]
    },
    {
      id: 'L3', photo: 'https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/lieu-medellin.jpg', scene: 'hills', title: 'Villa Provenza Sky & Pool', dest: 'Medellín', price: 520, capacity: 8, alt: true,
      specs: '4 chambres • Piscine Chauffée & Vue Vallée',
      desc: 'Villa d’architecte sur les hauteurs d’El Poblado à 3 min de Provenza, piscine chauffée, cinéma privé et conciergerie.',
      photos: [
        { title: 'Piscine à Débordement Nocturne', bg: 'linear-gradient(135deg,#0284c7,#0f766e)' },
        { title: 'Espace Lounge & Bar Privé', bg: 'linear-gradient(135deg,#818cf8,#f472b6)' },
        { title: 'Suite Panoramique El Poblado', bg: 'linear-gradient(135deg,#38bdf8,#1e3a8a)' }
      ],
      bookedRanges: [],
      reviews: [
        { author: 'Thomas R. (Bruxelles)', stars: 5, text: 'Emplacement parfait et sécurité totale.', sample: true }
      ]
    },
    {
      id: 'L4', photo: 'https://images.unsplash.com/photo-1784686439459-68bba6282d95?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-logement.jpg', scene: 'loft', title: 'Loft Design El Poblado', dest: 'Medellín', price: 210, capacity: 4, alt: false,
      specs: '2 chambres • Jacuzzi Privé & Fibre',
      desc: 'Loft contemporain tout équipé au cœur du quartier chic d’El Poblado avec jacuzzi extérieur privé et vue verdure.',
      photos: [
        { title: 'Terrasse Jacuzzi Privé', bg: 'linear-gradient(135deg,#0ea5e9,#f97316)' },
        { title: 'Séjour Design & Cuisine ouverte', bg: 'linear-gradient(135deg,#14b8a6,#b91c1c)' }
      ],
      bookedRanges: [],
      reviews: [
        { author: 'Inès K. (Marseille)', stars: 5, text: 'Parfait pour un séjour à Medellín, proche de tous les restaurants.', sample: true }
      ]
    },
    {
      id: 'L5', photo: 'https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-6.jpg', scene: 'island', title: 'Villa Privée Isla Grande', dest: 'Îles du Rosaire', price: 780, capacity: 12, alt: true,
      specs: '6 chambres • Ponton & Plage Privée',
      desc: 'Propriété insulaire privée entourée d’eaux cristallines avec ponton privé, chef cuisinier, kayaks et personnel dédié.',
      photos: [
        { title: 'Lagon Turquoise & Ponton Privé', bg: 'linear-gradient(135deg,#22d3ee,#0284c7)' },
        { title: 'Deck Bord de Mer & Transats', bg: 'linear-gradient(135deg,#2dd4bf,#4ade80)' }
      ],
      bookedRanges: [],
      reviews: [
        { author: 'Antoine V. (Paris)', stars: 5, text: 'Le paradis absolu, service digne d’un palace.', sample: true }
      ]
    },
    {
      id: 'L6', photo: 'https://images.unsplash.com/photo-1633017681597-43efd1c8afe6?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/lieu-guatape.jpg', scene: 'lake', title: 'Chalet Panoramique El Peñol', dest: 'Guatapé', price: 340, capacity: 6, alt: false,
      specs: '3 chambres • Vue Lac & Rocher',
      desc: 'Chalet verre et bois face à la lagune de Guatapé avec filet suspendu, brasero extérieur et accès privé au lac.',
      photos: [
        { title: 'Vue Directe sur la Lagune de Guatapé', bg: 'linear-gradient(135deg,#0891b2,#15803d)' },
        { title: 'Terrasse Suspendue & Brasero', bg: 'linear-gradient(135deg,#3b82f6,#7c3aed)' }
      ],
      bookedRanges: [],
      reviews: [
        { author: 'Claire P. (Nice)', stars: 5, text: 'Réveil magique face au lac de Guatapé.', sample: true }
      ]
    }
  ];

  // Activités et prix des flyers MLV Agency.
  // Par défaut : prix par personne. perGroup = prix fixe (bateau, jetcar…).
  // unit = libellé affiché après le prix, from = « à partir de », cop = prix en pesos.
  const ACTIVITIES = [
    // ---------- Carthagène ----------
    { id: 1, photo: 'https://images.unsplash.com/photo-1533518280131-f16fb5540413?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-1.jpg', cat: 'Carthagène', scene: 'colonial', dest: 'San Basilio de Palenque', price: 120, title: 'Village africain de Palenque', desc: 'Transport compris, séance de boxe, histoire du premier village libre d’Amérique, repas et cuisine afro-colombienne.' },
    { id: 2, photo: 'https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-2.jpg', cat: 'Carthagène', scene: 'colonial', dest: 'Carthagène', price: 50, title: 'Visite du centre historique', desc: 'La magie de la vieille ville fortifiée : places, balcons fleuris et ruelles colorées.' },
    { id: 3, photo: 'https://images.unsplash.com/photo-1604343403128-932fdf2a395b?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-3.jpg', cat: 'Carthagène', scene: 'island', dest: 'Barú', price: 100, title: 'Île de Barú', desc: 'Transport et repas compris. Détente et paradis tropical aux portes de Carthagène.' },
    { id: 4, photo: 'https://images.unsplash.com/photo-1660487932973-6f8350906899?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-4.jpg', cat: 'Carthagène', scene: 'island', dest: 'Îles de Cholón', price: 120, title: 'Île de Cholón', desc: 'Transport et repas complet. Le beach club en pleine mer, les pieds dans l’eau.' },
    { id: 5, photo: 'https://images.unsplash.com/photo-1698073176073-2259484c87b4?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-5.jpg', cat: 'Carthagène', scene: 'tower', dest: 'Baie de Carthagène', price: 150, title: 'Hélicoptère + yacht dans la baie', desc: 'Cocktail de bienvenue, déjeuner buffet, DJ, vol panoramique de 15 min au-dessus de la ville et croisière dans la baie. Réservation obligatoire.' },
    { id: 6, photo: 'https://images.unsplash.com/photo-1525088299396-2417f1366edd?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-6.jpg', cat: 'Carthagène', scene: 'island', dest: 'Îles du Rosaire', price: 120, title: 'Wala Beach Club', desc: 'Cocktail de bienvenue, serviette, piscine et DJ. Jet-ski disponible en supplément.' },
    { id: 7, photo: 'https://images.unsplash.com/photo-1687622675019-2f2c5aaebe38?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-7.jpg', cat: 'Carthagène', scene: 'island', dest: 'Tierra Bomba', price: 50, title: 'Tierra Bomba · Apple Beach', desc: 'Transport et repas complet, cocktail de bienvenue, lit et installations privés.' },
    { id: 8, photo: 'https://images.unsplash.com/photo-1713965591727-8bde8b3da24a?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-8.jpg', cat: 'Carthagène', scene: 'island', dest: 'Bora Bora Beach Club', price: 120, title: 'Bora Bora Beach Club', desc: 'Formule VIP : 45 min de bateau, lit et cocktail de bienvenue.' },
    { id: 13, photo: 'https://images.unsplash.com/photo-1635079552384-dd8adecd8a7c?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-3.jpg', cat: 'Carthagène', scene: 'island', dest: 'Punta Arena', price: 50, title: 'Île de Punta Arena', desc: 'Transport et repas complet sur une plage de sable blanc face à Carthagène.' },
    { id: 9, photo: 'https://images.unsplash.com/photo-1515007507252-fc11563a273e?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-9.jpg', cat: 'Carthagène', scene: 'island', dest: 'Tierra Bomba', price: 150, title: 'Tour de quad à Tierra Bomba', desc: '1 heure de balade en quad sur l’île, transport en bateau compris.' },
    { id: 10, photo: 'https://images.unsplash.com/photo-1689825199899-c57cc46c2a9a?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-10.jpg', cat: 'Carthagène', scene: 'island', dest: 'Carthagène', price: 120, title: 'Makani Beach Club', desc: 'Journée beach club, transport en bateau compris.' },
    { id: 11, photo: 'https://images.unsplash.com/photo-1508094902356-db488e227d75?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-11.jpg', cat: 'Carthagène', scene: 'island', dest: 'Carthagène', price: 100, title: 'Île des Pirates', desc: 'Transport et repas compris, île avec banc de sable.' },
    { id: 12, photo: 'https://images.unsplash.com/photo-1613069552490-dbb6cb30cd90?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-12.jpg', cat: 'Carthagène', scene: 'colonial', dest: 'Carthagène', price: 30, title: 'Visite des musées & du fort', desc: 'Histoire de la vieille ville et visite du fort de Carthagène des Indes.' },
    { id: 14, photo: 'https://images.unsplash.com/photo-1577905027675-fcbe1521b1c8?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-43.jpg', cat: 'Carthagène', scene: 'sierra', dest: 'Carthagène · le dimanche', price: 30, from: true, title: 'Stand de tir en plein air', desc: 'Uniquement le dimanche. Instructeurs professionnels, pratique sportive, équipement inclus.' },
    { id: 15, photo: 'https://images.unsplash.com/photo-1505867798796-639ec7e8cdf5?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-excursions.jpg', cat: 'Carthagène', scene: 'tower', dest: 'Baie de Carthagène', price: 55, perGroup: true, unit: 'jetcar', cop: '240 000 COP', title: 'Jetcar · 20 minutes', desc: 'Pilotez une voiture-jet dans la baie de Carthagène. Réservation obligatoire.' },
    { id: 16, photo: 'https://images.unsplash.com/photo-1554132267-d06483b00adc?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/svc-excursions.jpg', cat: 'Carthagène', scene: 'tower', dest: 'Baie de Carthagène', price: 100, perGroup: true, unit: 'jetcar', cop: '435 000 COP', title: 'Jetcar · 40 minutes', desc: 'La version longue pour profiter de la baie et des remparts vus de la mer.' },

    // ---------- Moto Adventures (Carthagène, guidés en français) ----------
    { id: 30, photo: 'https://images.unsplash.com/photo-1749453841347-2cda97af2526?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-23.jpg', cat: 'Moto Adventures', scene: 'colonial', dest: 'Palenque · 6 à 7 h', price: 64, unit: 'moto', cop: '280 000 COP', title: 'Moto · Route de la liberté (Palenque)', desc: 'Immersion culturelle : village authentique, musique et danse, artisanat, nature tropicale.' },
    { id: 31, photo: 'https://images.unsplash.com/photo-1582092722992-b2f960bafbfb?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-23.jpg', cat: 'Moto Adventures', scene: 'sierra', dest: 'El Totumo · 5 à 6 h', price: 57, unit: 'moto', cop: '250 000 COP', title: 'Moto · Volcan El Totumo & mer rose', desc: 'Bain de boue au volcan, salines de Galerazamba, flottaison dans la mer rose et plages.' },
    { id: 32, photo: 'https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-3.jpg', cat: 'Moto Adventures', scene: 'island', dest: 'Playa Blanca · 6 à 7 h', price: 57, unit: 'moto', cop: '250 000 COP', title: 'Moto · Isla Barú & Playa Blanca', desc: 'Eaux turquoise, sable blanc, baignade et détente.' },
    { id: 33, photo: 'https://images.unsplash.com/photo-1714686495394-73e2bb1bbd39?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-2.jpg', cat: 'Moto Adventures', scene: 'colonial', dest: 'Carthagène · 3 h', price: 27, unit: 'moto', cop: '120 000 COP', title: 'Moto · Les essentiels de Carthagène', desc: 'La Popa, château San Felipe, Getsemaní, lettres géantes et Bocagrande.' },
    { id: 34, photo: 'https://images.unsplash.com/photo-1690540293162-bfb097e68a34?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-23.jpg', cat: 'Moto Adventures', scene: 'tower', dest: 'Crespo & La Boquilla · 4 h', price: 16, unit: 'moto', cop: '70 000 COP', title: 'Moto · Coucher de soleil', desc: 'Route en bord de mer, ambiance locale, street food. Snacks et boissons inclus.' },

    // ---------- Santa Marta ----------
    { id: 17, photo: 'https://images.unsplash.com/photo-1612815867823-85cf0957890b?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-17.jpg', cat: 'Santa Marta', scene: 'sierra', dest: 'Parc Tayrona', price: 100, title: 'Parc Tayrona · journée complète', desc: 'Plage privée, balade à cheval, repas sur place, jus naturels avec les communautés locales, randonnée d’1 h et guide francophone.' },
    { id: 18, photo: 'https://images.unsplash.com/photo-1783685710094-6de1f0ddbfd3?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-18.jpg', cat: 'Santa Marta', scene: 'sierra', dest: 'Palomino', price: 70, title: 'Palomino · tubing & village', desc: 'Descente de la rivière en bouée jusqu’à la plage, balade dans le village et repas.' },
    { id: 19, photo: 'https://images.unsplash.com/photo-1701602078164-89eaa64496db?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-19.jpg', cat: 'Santa Marta', scene: 'sierra', dest: 'Santa Marta', price: 100, title: 'Sortie quad (1 h)', desc: 'Une heure d’aventure dans des paysages à couper le souffle.' },
    { id: 20, photo: 'https://images.unsplash.com/photo-1693685403446-996fd69c0a97?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-20.jpg', cat: 'Santa Marta', scene: 'colonial', dest: 'Santa Marta', price: 50, title: 'Visite historique et culturelle', desc: 'Le centre historique, son patrimoine et son histoire.' },
    { id: 21, photo: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-21.jpg', cat: 'Santa Marta', scene: 'island', dest: 'Santa Marta', price: 60, title: 'Plongée sous-marine', desc: 'Explorez les fonds marins de Santa Marta.' },
    { id: 22, photo: 'https://images.unsplash.com/photo-1649509906219-2f7ce71e938f?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-22.jpg', cat: 'Santa Marta', scene: 'island', dest: 'Santa Marta', price: 100, title: 'Visite des îles de Santa Marta', desc: 'Journée en bateau autour des îles, repas compris.' },
    { id: 23, photo: 'https://images.unsplash.com/photo-1781900589073-d3bbf312d713?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-23.jpg', cat: 'Santa Marta', scene: 'sierra', dest: 'Minca', price: 60, title: 'Minca · café & balade en moto', desc: 'Production du café colombien avec dégustation, puis balade en moto dans la nature de Minca.' },

    // ---------- Medellín & Guatapé ----------
    { id: 40, photo: 'https://images.unsplash.com/photo-1693669029454-ab14dd80faaa?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-40.jpg', cat: 'Medellín & Guatapé', scene: 'loft', dest: 'Medellín', price: 30, title: 'Comuna 13 & match solidaire', desc: 'Visite historique du quartier et match de foot avec les habitants.' },
    { id: 41, photo: 'https://images.unsplash.com/photo-1767567296123-4b23c137e3ce?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-41.jpg', cat: 'Medellín & Guatapé', scene: 'hills', dest: 'Medellín', price: 60, title: 'Histoire & Barrio Escobar', desc: 'Visite de la tombe et du lieu de sa mort, du musée Pablo Escobar et du Barrio Escobar.' },
    { id: 42, photo: 'https://images.unsplash.com/photo-1694811401930-8c827ce2342c?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-42.jpg', cat: 'Medellín & Guatapé', scene: 'hills', dest: 'Medellín', price: 100, title: 'Baptême de parapente VIP', desc: 'Vol en tandem au-dessus de Medellín et de sa vallée.' },
    { id: 43, photo: 'https://images.unsplash.com/photo-1687384475723-6a1c70a91920?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-43.jpg', cat: 'Medellín & Guatapé', scene: 'loft', dest: 'Medellín', price: 70, title: 'Stand de tir', desc: 'Testez votre précision dans un stand sécurisé, encadré par des professionnels.' },
    { id: 44, photo: 'https://images.unsplash.com/photo-1764815685159-b3b5b371a687?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-44.jpg', cat: 'Medellín & Guatapé', scene: 'lake', dest: 'Guatapé', price: 200, title: 'Survol de Guatapé en hélicoptère', desc: 'Vol panoramique de 30 minutes au-dessus du rocher d’El Peñol et de la lagune.' },
    { id: 45, photo: 'https://images.unsplash.com/photo-1525156213668-a56a04ea9300?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-45.jpg', cat: 'Medellín & Guatapé', scene: 'hills', dest: 'Guarne', price: 100, title: 'Quad à Guarne (1 h)', desc: 'Randonnée tout-terrain en quad automatique dans les montagnes.' },
    { id: 46, photo: 'https://images.unsplash.com/photo-1678554833430-bd114af70304?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-46.jpg', cat: 'Medellín & Guatapé', scene: 'hills', dest: 'Guarne', price: 150, title: 'Quad à Guarne (2 h)', desc: 'La version longue : deux heures de pistes en montagne.' },
    { id: 47, photo: 'https://images.unsplash.com/photo-1764815708450-b5bbbed251cc?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-47.jpg', cat: 'Medellín & Guatapé', scene: 'lake', dest: 'Guatapé', price: 50, title: 'Excursion premium à Guatapé', desc: 'Visite du village coloré et balade en bateau sur le lac.' },
    { id: 48, photo: 'https://images.unsplash.com/photo-1598028060898-c117093edfcb?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-48.jpg', cat: 'Medellín & Guatapé', scene: 'lake', dest: 'Guatapé', price: 500, perGroup: true, unit: 'bateau', title: 'Bateau privé à Guatapé', desc: 'Privatisation d’un bateau sur la lagune. Jet-ski en option.' },
    { id: 49, photo: 'https://images.unsplash.com/photo-1649291390039-3d5640328a5a?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-49.jpg', cat: 'Medellín & Guatapé', scene: 'lake', dest: 'Guatapé', price: 750, perGroup: true, unit: 'groupe', title: 'Pack bateau + jet-ski + wakeboard', desc: 'Pack 4 h tout compris : bateau privé, 2 h de jet-ski et wakeboard sur la lagune.' },
    { id: 50, photo: 'https://images.unsplash.com/photo-1512250431446-d0b4b57b27ec?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-50.jpg', cat: 'Medellín & Guatapé', scene: 'hills', dest: 'Medellín', price: 50, title: 'Visite de la ville de Medellín', desc: 'Centre-ville, place Botero, Mirador El Cielo, jardin botanique, téléphérique et dégustation.' },

    // ---------- Packs séjour 2 semaines (octobre → janvier) ----------
    { id: 60, photo: 'https://images.unsplash.com/photo-1536308037887-165852797016?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-2.jpg', cat: 'Packs 2 semaines', pack: 'teal', scene: 'colonial', dest: 'Carthagène & Medellín', price: 1090, title: 'Pack Découverte', tagline: 'Culture & histoire', note: 'Parfait pour une première immersion',
      includes: ['Carthagène des Indes : centre historique et forteresse', 'Excursion à la plage de Barú', 'Medellín : street art, culture et histoire', 'Balade dans le quartier de Getsemaní', 'Soirées locales et ambiance colombienne'], desc: '14 jours pour découvrir la Colombie, culture et histoire.' },
    { id: 61, photo: 'https://images.unsplash.com/photo-1626837539054-aed20229a83d?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-17.jpg', cat: 'Packs 2 semaines', pack: 'orange', scene: 'sierra', dest: 'Cocora, Ciudad Perdida…', price: 1390, title: 'Pack Aventure', tagline: 'Nature & sensations', note: 'Pour les amoureux de nature et de sensations',
      includes: ['Trek dans la vallée de Cocora', 'Visite d’une finca de café avec dégustation', 'Excursion à la Ciudad Perdida (selon niveau)', 'Rafting ou tubing', 'Baignade dans les cascades', 'Rencontre avec les communautés locales'], desc: '14 jours de nature et d’aventure.' },
    { id: 62, photo: 'https://images.unsplash.com/photo-1637560550470-4dbd48112d11?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-6.jpg', cat: 'Packs 2 semaines', pack: 'pink', scene: 'island', dest: 'Tayrona, Rosaire, Medellín', price: 1790, title: 'Pack Premium', tagline: 'Luxe & évasion', note: 'Le parfait équilibre entre découverte et détente',
      includes: ['Séjour à Tayrona, plage et nature', 'Excursion aux îles du Rosaire', 'Medellín et Guatapé, village coloré', 'Expérience culinaire, plats typiques', 'Soirée salsa et ambiance locale', 'Activités bien-être : yoga, spa, plage'], desc: '14 jours entre découverte et détente.' },
    { id: 63, photo: 'https://images.unsplash.com/photo-1694967832949-09984640b143?auto=format&fit=crop&w=1200&q=80', photoFb: 'images/act-5.jpg', cat: 'Packs 2 semaines', pack: 'navy', scene: 'hills', dest: 'Sur mesure', price: 2490, title: 'Pack VIP', tagline: 'Exclusivité & prestige', note: 'Un séjour d’exception, 100 % personnalisé',
      includes: ['Villa privée avec piscine (ou hôtel 5★)', 'Service de conciergerie sur place', 'Excursions privées : îles, nature, ville', 'Chef cuisinier, cuisine typique et internationale', 'Guide francophone dédié', 'Expériences sur mesure, sur demande'], desc: '14 jours d’exception, entièrement personnalisés.' }
  ];

  /* ------------------------- Dates ------------------------- */
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  function parseDate(str) {
    if (!DATE_RE.test(str || '')) return null;
    const [y, m, d] = str.split('-').map(Number);
    const t = Date.UTC(y, m - 1, d);
    const dt = new Date(t);
    return dt.getUTCDate() === d ? t : null; // refuse 2026-02-31
  }

  function toDateStr(t) {
    return new Date(t).toISOString().slice(0, 10);
  }

  function nightsList(checkIn, checkOut) {
    const a = parseDate(checkIn), b = parseDate(checkOut);
    if (a === null || b === null || b <= a) return [];
    const out = [];
    for (let t = a; t < b; t += 86400000) out.push(toDateStr(t));
    return out;
  }

  function isRangeAvailable(ranges, checkIn, checkOut) {
    return !(ranges || []).some(r => checkIn < r.end && checkOut > r.start);
  }

  /* ---------------------- Saisonnalité ---------------------- */
  // Appliquée automatiquement nuit par nuit (le client ne peut pas la choisir).
  const SEASONS = [
    { id: 'high', label: 'Haute saison / Fêtes (15 déc. – 15 janv.)', mult: 1.35, test: md => md >= '12-15' || md <= '01-15' },
    { id: 'mid', label: 'Moyenne saison (15 juin – 31 août)', mult: 1.15, test: md => md >= '06-15' && md <= '08-31' },
    { id: 'low', label: 'Basse saison', mult: 1.0, test: () => true }
  ];

  function seasonFor(dateStr) {
    const md = dateStr.slice(5);
    return SEASONS.find(s => s.test(md));
  }

  /* ---------------------- Calcul du devis ---------------------- */
  /**
   * @param {object} p
   * @param {object|null} p.lodging      objet hébergement (ou null)
   * @param {string} p.checkIn / p.checkOut  'YYYY-MM-DD'
   * @param {number} p.guests
   * @param {Array}  p.activities       objets activité sélectionnés
   * @param {Array}  p.vipIds           ids d'options VIP
   * @param {number} p.promoPct         % de remise (0 si aucun)
   * @param {string} p.today            'YYYY-MM-DD'
   */
  function computeQuote(p) {
    const errors = [];
    const guests = Math.floor(Number(p.guests));
    if (!(guests >= 1 && guests <= MAX_GUESTS)) errors.push(`Nombre de voyageurs invalide (1 à ${MAX_GUESTS}).`);
    const g = guests >= 1 ? guests : 1;

    const nights = nightsList(p.checkIn, p.checkOut);
    let lodgingBase = 0, lodgingTotal = 0;
    const seasonBreakdown = {};

    if (p.lodging) {
      if (!nights.length) errors.push('Dates invalides : la date de départ doit être postérieure à l’arrivée.');
      else {
        if (nights.length > MAX_NIGHTS) errors.push(`Séjour limité à ${MAX_NIGHTS} nuits en ligne. Contactez-nous sur WhatsApp.`);
        if (p.today && p.checkIn < p.today) errors.push('La date d’arrivée est déjà passée.');
        if (!isRangeAvailable(p.lodging.bookedRanges, p.checkIn, p.checkOut)) {
          errors.push('Conflit calendrier : cet hébergement est déjà réservé sur une partie de ces dates.');
        }
        nights.forEach(n => {
          const s = seasonFor(n);
          lodgingBase += p.lodging.price;
          lodgingTotal += p.lodging.price * s.mult;
          seasonBreakdown[s.id] = (seasonBreakdown[s.id] || 0) + 1;
        });
        lodgingTotal = Math.round(lodgingTotal);
      }
      if (g > p.lodging.capacity) errors.push(`Capacité dépassée : ${p.lodging.title} accueille ${p.lodging.capacity} voyageurs maximum.`);
    }

    const acts = p.activities || [];
    const actsTotal = acts.reduce((s, a) => s + (a.perGroup ? a.price : a.price * g), 0);

    const vipIds = p.vipIds || [];
    const vipTotal = VIP_OPTIONS.filter(v => vipIds.includes(v.id)).reduce((s, v) => s + (typeof v.price === 'number' ? v.price : 0), 0);
    const servicesOnQuote = VIP_OPTIONS.filter(v => vipIds.includes(v.id) && typeof v.price !== 'number').length;

    let longStay = 0, longStayPct = 0;
    if (lodgingTotal > 0 && nights.length >= 14) longStayPct = 18;
    else if (lodgingTotal > 0 && nights.length >= 7) longStayPct = 10;
    longStay = Math.round(lodgingTotal * longStayPct / 100);

    const subTotal = lodgingTotal + actsTotal + vipTotal - longStay;
    const promoPct = Number(p.promoPct) || 0;
    const promoDisc = Math.round(subTotal * promoPct / 100);
    const total = Math.max(0, subTotal - promoDisc);

    if (!p.lodging && !acts.length) errors.push('Ajoutez un hébergement ou au moins une activité pour payer en ligne (les prestations sur devis passent par WhatsApp).');

    return {
      nights: nights.length, guests: g, lodgingBase, lodgingTotal, seasonExtra: lodgingTotal - lodgingBase,
      seasonBreakdown, actsTotal, vipTotal, servicesOnQuote, longStay, longStayPct, promoPct, promoDisc, total, errors
    };
  }

  return {
    WHATSAPP_NUMBER, WHATSAPP_DISPLAY, CURRENCY, MAX_NIGHTS, MAX_GUESTS,
    CONTACT, HERO_SLIDES, DESTINATIONS, DEST_INFO, DEST_CARDS, CATEGORIES, PACK_CATEGORY, PACK_SEASON, SERVICES, VIP_OPTIONS, PROMOS, LODGINGS, ACTIVITIES, SEASONS,
    parseDate, toDateStr, nightsList, isRangeAvailable, seasonFor, computeQuote
  };
});

