/**
 * MLV Agency — Traductions FR / EN / ES
 * - dict : textes fixes de la page (éléments avec data-i18n)
 * - ui   : textes générés par app.js (boutons, messages, devis…)
 * Les textes du catalogue (activités, packs, logements…) sont dans i18n-content.js
 */
(function () {
  'use strict';
  window.MLV = window.MLV || {};

  const dict = {
    fr: {
      brandSub: 'Voyages · Découvertes · Expériences',
      navDest: 'Destinations', navLodg: 'Logements', navActs: 'Activités', navQuote: 'Devis',
      navSpaces: 'Mon espace', navClient: 'Espace client', navPartner: 'Propriétaires', navAdmin: 'Administration',
      navBook: 'Mon devis', navServices: 'Prestations', navContact: 'Contact', navPacks: 'Packs séjour',
      heroTitle: 'Voyagez, explorez, profitez… <em>en toute sérénité</em>',
      heroDesc: 'Votre partenaire de confiance en Colombie : excursions, beach clubs, chauffeur privé, traduction et logement, avec une équipe francophone sur place.',
      ctaLodgings: 'Voir les hébergements', ctaActivities: 'Voir les activités', ctaServices: 'Nos prestations',
      eyebrow: 'Cartagena · Santa Marta · Medellín · Cali · Barranquilla',
      trust1: '<strong id="hero-acts">39</strong> activités',
      trust2: '<strong>Guide</strong> francophone',
      trust3: '<strong>Service</strong> personnalisé',
      trust4: '<strong>Assistance</strong> 24h/24, 7j/7',
      lblDest: 'Destination', optAll: 'Toutes', lblIn: 'Arrivée', lblOut: 'Départ', lblGuests: 'Voyageurs',
      lblBudget: 'Budget / nuit', optAny: 'Tous', btnSearch: 'Rechercher',
      secDest: 'Nos destinations', destSub: 'Nos villes d’opération, avec une équipe sur place.',
      secActivities: 'Nos activités', actsSub: 'Les tarifs de nos flyers, par personne sauf mention contraire. Ajoutez-les à votre devis en un geste.',
      secPacks: 'Nos packs séjour · 2 semaines', packsSub: 'Des séjours sur mesure pour découvrir la Colombie selon vos envies.',
      secServices: 'Nos prestations', svcSub: 'Tout ce qu\'il faut pour un séjour sans souci. Tarif sur devis, réponse rapide sur WhatsApp.',
      secLodgings: 'Logements', onlyFree: 'Seulement disponibles sur mes dates',
      plusTitle: 'Nos +, ce qui fait la différence',
      plus1t: 'Logement', plus1: 'On vous accompagne dans la location d\'appartements et de villas : on trouve pour vous le logement idéal.',
      plus2t: 'Toutes les activités', plus2: 'Excursions, visites, sorties, sports, culture : nous organisons tout et vous accompagnons.',
      plus3t: 'Sécurité', plus3: 'Tout au long du voyage, avec un guide francophone à vos côtés.',
      plus4t: '100 % sérénité', plus4: 'Nous nous occupons de tout, vous profitez. Assistance 24h/24, 7j/7.',
      secCalc: 'Votre devis en direct', calcSub: 'Activités, logement et prestations : votre total en direct, puis recevez votre devis sur WhatsApp en un clic.',
      lblLodging: 'Hébergement', lblSeason: 'Saison', svcLegend: 'Prestations à ajouter (sur devis, précisées sur WhatsApp)',
      lblPromo: 'Code promo', btnApply: 'Appliquer', promoHint: 'Vous avez un code ? Saisissez-le ici.',
      summary: 'Récapitulatif', sDuration: 'Durée', sLodging: 'Hébergement', sSeason: 'dont saison',
      sActs: 'Expériences (<span id="s-act-count">0</span>)', sServices: 'Prestations sur devis', sTotal: 'Total estimé',
      payCard: 'Réserver et payer', payWa: 'Recevoir ce devis sur WhatsApp',
      secure: 'Gratuit et sans engagement · réponse rapide de notre équipe francophone',
      contactTitle: 'Contactez-nous dès maintenant',
      contactLead: 'Une question, une demande sur mesure ? Notre équipe francophone vous répond rapidement.',
      prom1: 'Guide francophone', prom2: 'Service personnalisé', prom3: 'Sécurité garantie', prom4: 'Expérience inoubliable',
      footAbout: 'Voyages · Découvertes · Expériences. Votre concierge de voyage à votre service.',
      footExplore: 'Explorer', footQuote: 'Devis en ligne', footFollow: 'Nous suivre',
      rnt: 'Registro Nacional de Turismo : n° en cours d\'obtention'
    },
    en: {
      brandSub: 'Travel · Discovery · Experiences',
      navDest: 'Destinations', navLodg: 'Stays', navActs: 'Activities', navQuote: 'Quote',
      navSpaces: 'My account', navClient: 'Client area', navPartner: 'Owners', navAdmin: 'Admin',
      navBook: 'My quote', navServices: 'Services', navContact: 'Contact', navPacks: 'Holiday packs',
      heroTitle: 'Travel, explore, enjoy… <em>completely stress-free</em>',
      heroDesc: 'Your trusted partner in Colombia: tours, beach clubs, private driver, interpreting and accommodation, with a French-speaking team on site.',
      ctaLodgings: 'See the stays', ctaActivities: 'See activities', ctaServices: 'Our services',
      eyebrow: 'Cartagena · Santa Marta · Medellín · Cali · Barranquilla',
      trust1: '<strong id="hero-acts">39</strong> activities',
      trust2: '<strong>French-speaking</strong> guide',
      trust3: '<strong>Tailor-made</strong> service',
      trust4: '<strong>Support</strong> 24/7',
      lblDest: 'Destination', optAll: 'All', lblIn: 'Check-in', lblOut: 'Check-out', lblGuests: 'Travellers',
      lblBudget: 'Budget / night', optAny: 'Any', btnSearch: 'Search',
      secDest: 'Our destinations', destSub: 'The cities where we operate, with a team on site.',
      secActivities: 'Our activities', actsSub: 'Prices from our flyers, per person unless stated otherwise. Add them to your quote in one tap.',
      secPacks: 'Our 2-week holiday packs', packsSub: 'Tailor-made trips to discover Colombia your way.',
      secServices: 'Our services', svcSub: 'Everything you need for a worry-free stay. Price on request, quick reply on WhatsApp.',
      secLodgings: 'Stays', onlyFree: 'Only available on my dates',
      plusTitle: 'What makes us different',
      plus1t: 'Accommodation', plus1: 'We help you rent apartments and villas: we find the ideal place for you.',
      plus2t: 'Every activity', plus2: 'Tours, visits, outings, sports, culture: we organise everything and come with you.',
      plus3t: 'Safety', plus3: 'Throughout your trip, with a French-speaking guide by your side.',
      plus4t: '100% peace of mind', plus4: 'We take care of everything, you enjoy. Support 24/7.',
      secCalc: 'Your live quote', calcSub: 'Activities, accommodation and services: see your total live, then get your quote on WhatsApp in one click.',
      lblLodging: 'Accommodation', lblSeason: 'Season', svcLegend: 'Services to add (price on request, confirmed on WhatsApp)',
      lblPromo: 'Promo code', btnApply: 'Apply', promoHint: 'Have a code? Enter it here.',
      summary: 'Summary', sDuration: 'Length of stay', sLodging: 'Accommodation', sSeason: 'incl. season',
      sActs: 'Experiences (<span id="s-act-count">0</span>)', sServices: 'Services on request', sTotal: 'Estimated total',
      payCard: 'Book and pay', payWa: 'Get this quote on WhatsApp',
      secure: 'Free, no commitment · quick reply from our French-speaking team',
      contactTitle: 'Contact us now',
      contactLead: 'A question or a special request? Our team will get back to you quickly.',
      prom1: 'French-speaking guide', prom2: 'Tailor-made service', prom3: 'Guaranteed safety', prom4: 'Unforgettable experience',
      footAbout: 'Travel · Discovery · Experiences. Your travel concierge at your service.',
      footExplore: 'Explore', footQuote: 'Online quote', footFollow: 'Follow us',
      rnt: 'Registro Nacional de Turismo: number pending'
    },
    es: {
      brandSub: 'Viajes · Descubrimientos · Experiencias',
      navDest: 'Destinos', navLodg: 'Alojamiento', navActs: 'Actividades', navQuote: 'Cotización',
      navSpaces: 'Mi espacio', navClient: 'Área cliente', navPartner: 'Propietarios', navAdmin: 'Administración',
      navBook: 'Mi cotización', navServices: 'Servicios', navContact: 'Contacto', navPacks: 'Paquetes',
      heroTitle: 'Viaje, explore, disfrute… <em>con total tranquilidad</em>',
      heroDesc: 'Su aliado de confianza en Colombia: excursiones, beach clubs, conductor privado, traducción y alojamiento, con un equipo francófono en el lugar.',
      ctaLodgings: 'Ver alojamientos', ctaActivities: 'Ver actividades', ctaServices: 'Nuestros servicios',
      eyebrow: 'Cartagena · Santa Marta · Medellín · Cali · Barranquilla',
      trust1: '<strong id="hero-acts">39</strong> actividades',
      trust2: '<strong>Guía</strong> francófono',
      trust3: '<strong>Servicio</strong> personalizado',
      trust4: '<strong>Asistencia</strong> 24/7',
      lblDest: 'Destino', optAll: 'Todos', lblIn: 'Llegada', lblOut: 'Salida', lblGuests: 'Viajeros',
      lblBudget: 'Presupuesto / noche', optAny: 'Todos', btnSearch: 'Buscar',
      secDest: 'Nuestros destinos', destSub: 'Las ciudades donde operamos, con un equipo en el lugar.',
      secActivities: 'Nuestras actividades', actsSub: 'Precios de nuestros flyers, por persona salvo indicación. Agréguelas a su cotización con un toque.',
      secPacks: 'Nuestros paquetes de 2 semanas', packsSub: 'Viajes a medida para descubrir Colombia a su manera.',
      secServices: 'Nuestros servicios', svcSub: 'Todo lo necesario para una estadía sin preocupaciones. Precio a consultar, respuesta rápida por WhatsApp.',
      secLodgings: 'Alojamiento', onlyFree: 'Solo disponibles en mis fechas',
      plusTitle: 'Lo que nos hace diferentes',
      plus1t: 'Alojamiento', plus1: 'Le acompañamos en el alquiler de apartamentos y villas: encontramos para usted el lugar ideal.',
      plus2t: 'Todas las actividades', plus2: 'Excursiones, visitas, salidas, deportes, cultura: lo organizamos todo y le acompañamos.',
      plus3t: 'Seguridad', plus3: 'Durante todo el viaje, con un guía francófono a su lado.',
      plus4t: '100 % tranquilidad', plus4: 'Nosotros nos encargamos de todo, usted disfruta. Asistencia 24/7.',
      secCalc: 'Su cotización en vivo', calcSub: 'Actividades, alojamiento y servicios: vea su total en vivo y reciba su cotización por WhatsApp con un clic.',
      lblLodging: 'Alojamiento', lblSeason: 'Temporada', svcLegend: 'Servicios para agregar (precio a consultar, confirmado por WhatsApp)',
      lblPromo: 'Código promocional', btnApply: 'Aplicar', promoHint: '¿Tiene un código? Escríbalo aquí.',
      summary: 'Resumen', sDuration: 'Duración', sLodging: 'Alojamiento', sSeason: 'incl. temporada',
      sActs: 'Experiencias (<span id="s-act-count">0</span>)', sServices: 'Servicios a consultar', sTotal: 'Total estimado',
      payCard: 'Reservar y pagar', payWa: 'Recibir esta cotización por WhatsApp',
      secure: 'Gratis y sin compromiso · respuesta rápida de nuestro equipo',
      contactTitle: 'Contáctenos ahora',
      contactLead: '¿Una pregunta o una solicitud especial? Nuestro equipo le responde rápidamente.',
      prom1: 'Guía francófono', prom2: 'Servicio personalizado', prom3: 'Seguridad garantizada', prom4: 'Experiencia inolvidable',
      footAbout: 'Viajes · Descubrimientos · Experiencias. Su concierge de viaje a su servicio.',
      footExplore: 'Explorar', footQuote: 'Cotización en línea', footFollow: 'Síganos',
      rnt: 'Registro Nacional de Turismo: número en trámite'
    }
  };

  // Textes générés par app.js. Les fonctions reçoivent des valeurs (nombres, noms…).
  const ui = {
    fr: {
      photoNote: 'Photo d\'illustration', svcOnQuote: 'sur devis', perNight: '€/nuit', noLodging: 'Sans logement (activités seules)',
      nActs: n => `${n} activité${n > 1 ? 's' : ''} →`, onRequest: 'Prestations sur demande →',
      perPerson: '/ personne', inQuote: '✓ Dans mon devis', choosePack: 'Choisir ce pack',
      inRequest: '✓ Dans ma demande', addRequest: '+ Ajouter à ma demande',
      excTitle: 'Excursions', excText: n => `Plages, îles, culture et aventure : ${n} activités à ajouter à votre devis.`, excLink: 'Voir les activités →',
      svcAdded: 'Prestation ajoutée à votre demande. Le tarif vous sera confirmé sur WhatsApp.',
      favorite: 'Coup de cœur', added: '✓ Ajoutée', add: 'Ajouter',
      lodgCount: (n, dest, a, b) => `${n} hébergement${n > 1 ? 's' : ''}${dest ? ' à ' + dest : ''}${a ? ` du ${a} au ${b}` : ''}`,
      noLodgingMatch: 'Aucun hébergement ne correspond. Élargissez la recherche ou écrivez-nous sur WhatsApp : nous avons aussi des biens hors catalogue.',
      available: 'Disponible', fullOnDates: 'Complet sur vos dates', isNew: 'Nouveau', travellers: 'voyageurs',
      photos: 'Photos', video: 'Vidéo', availability: 'Disponibilités', reviews: 'Avis', perNightShort: '/ nuit', choose: 'Choisir',
      prevPhoto: 'Photo précédente', nextPhoto: 'Photo suivante', galleryNote: 'Illustration en attendant les photos du bien.',
      videoTitle: 'Visite vidéo', videoSoon: 'Vidéo bientôt disponible', videoHint: 'Demandez une visite vidéo en direct à votre concierge sur WhatsApp.',
      videoAsk: 'Demander une visite', videoMsg: t => `Bonjour, je voudrais une visite vidéo de ${t}.`,
      prevMonth: 'Mois précédent', nextMonth: 'Mois suivant', days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'], free: 'Libre', booked: 'Réservé',
      noReviews: 'Pas encore d’avis pour ce bien.', verified: 'Séjour vérifié',
      all: 'Toutes', moreActs: n => `Voir les ${n} autres activités`,
      motoIncl: ' par moto · casque, assurance passager, guide et transfert hôtel inclus',
      addQuote: '+ Ajouter au devis', actAdded: t => `« ${t} » ajouté au devis.`,
      from: 'dès ', units: { groupe: 'groupe', pers: 'pers.', moto: 'moto', jetcar: 'jetcar', bateau: 'bateau' },
      nights: n => `${n} nuit${n > 1 ? 's' : ''}`,
      seasonNames: { low: 'basse saison', mid: 'moyenne saison (+15 %)', high: 'haute saison (+35 %)' },
      seasonAuto: 'Calculée selon vos dates', remove: 'Retirer',
      noActs: 'Aucune activité ajoutée. <a href="#experiences">Voir les activités</a>', onQuoteN: n => `${n} · sur devis`,
      promoOk: (c, p) => `Code ${c} appliqué : −${p} %.`, promoBad: 'Code inconnu ou expiré.', lodgAdded: 'Hébergement ajouté à votre devis.',
      waHello: 'Bonjour MLV Agency, je souhaite organiser mon séjour en Colombie.',
      wa: {
        intro: 'Bonjour MLV Agency, je souhaite recevoir un devis :', lodging: 'Logement', none: 'aucun', noneF: 'aucune',
        dates: (a, b, n) => `du ${a} au ${b} (${n} nuits)`, datesL: 'Dates', guests: 'Voyageurs', acts: 'Activités',
        svcs: 'Prestations sur devis', promo: 'Code promo', estimate: 'Estimation (hors prestations sur devis)', check: 'À vérifier'
      },
      locale: 'fr-FR'
    },
    en: {
      photoNote: 'Illustrative photo', svcOnQuote: 'on request', perNight: '€/night', noLodging: 'No accommodation (activities only)',
      nActs: n => `${n} activit${n > 1 ? 'ies' : 'y'} →`, onRequest: 'Services on request →',
      perPerson: '/ person', inQuote: '✓ In my quote', choosePack: 'Choose this pack',
      inRequest: '✓ In my request', addRequest: '+ Add to my request',
      excTitle: 'Tours', excText: n => `Beaches, islands, culture and adventure: ${n} activities to add to your quote.`, excLink: 'See activities →',
      svcAdded: 'Service added to your request. The price will be confirmed on WhatsApp.',
      favorite: 'Our favourite', added: '✓ Added', add: 'Add',
      lodgCount: (n, dest, a, b) => `${n} stay${n > 1 ? 's' : ''}${dest ? ' in ' + dest : ''}${a ? ` from ${a} to ${b}` : ''}`,
      noLodgingMatch: 'No stay matches your search. Widen your search or message us on WhatsApp: we also have properties not listed here.',
      available: 'Available', fullOnDates: 'Booked on your dates', isNew: 'New', travellers: 'guests',
      photos: 'Photos', video: 'Video', availability: 'Availability', reviews: 'Reviews', perNightShort: '/ night', choose: 'Choose',
      prevPhoto: 'Previous photo', nextPhoto: 'Next photo', galleryNote: 'Illustrative photo until we receive photos of the property.',
      videoTitle: 'Video tour', videoSoon: 'Video coming soon', videoHint: 'Ask your concierge for a live video tour on WhatsApp.',
      videoAsk: 'Request a tour', videoMsg: t => `Hello, I would like a video tour of ${t}.`,
      prevMonth: 'Previous month', nextMonth: 'Next month', days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], free: 'Available', booked: 'Booked',
      noReviews: 'No reviews for this property yet.', verified: 'Verified stay',
      all: 'All', moreActs: n => `See the other ${n} activities`,
      motoIncl: ' per motorbike · helmet, passenger insurance, guide and hotel transfer included',
      addQuote: '+ Add to quote', actAdded: t => `“${t}” added to your quote.`,
      from: 'from ', units: { groupe: 'group', pers: 'pers.', moto: 'motorbike', jetcar: 'jetcar', bateau: 'boat' },
      nights: n => `${n} night${n > 1 ? 's' : ''}`,
      seasonNames: { low: 'low season', mid: 'mid season (+15%)', high: 'high season (+35%)' },
      seasonAuto: 'Calculated from your dates', remove: 'Remove',
      noActs: 'No activity added yet. <a href="#experiences">See activities</a>', onQuoteN: n => `${n} · on request`,
      promoOk: (c, p) => `Code ${c} applied: −${p}%.`, promoBad: 'Unknown or expired code.', lodgAdded: 'Accommodation added to your quote.',
      waHello: 'Hello MLV Agency, I would like to plan my trip to Colombia.',
      wa: {
        intro: 'Hello MLV Agency, I would like a quote:', lodging: 'Accommodation', none: 'none', noneF: 'none',
        dates: (a, b, n) => `from ${a} to ${b} (${n} nights)`, datesL: 'Dates', guests: 'Travellers', acts: 'Activities',
        svcs: 'Services on request', promo: 'Promo code', estimate: 'Estimate (excluding services on request)', check: 'To check'
      },
      locale: 'en-GB'
    },
    es: {
      photoNote: 'Foto ilustrativa', svcOnQuote: 'a consultar', perNight: '€/noche', noLodging: 'Sin alojamiento (solo actividades)',
      nActs: n => `${n} actividad${n > 1 ? 'es' : ''} →`, onRequest: 'Servicios a pedido →',
      perPerson: '/ persona', inQuote: '✓ En mi cotización', choosePack: 'Elegir este paquete',
      inRequest: '✓ En mi solicitud', addRequest: '+ Agregar a mi solicitud',
      excTitle: 'Excursiones', excText: n => `Playas, islas, cultura y aventura: ${n} actividades para agregar a su cotización.`, excLink: 'Ver actividades →',
      svcAdded: 'Servicio agregado a su solicitud. El precio se le confirmará por WhatsApp.',
      favorite: 'Favorito', added: '✓ Agregada', add: 'Agregar',
      lodgCount: (n, dest, a, b) => `${n} alojamiento${n > 1 ? 's' : ''}${dest ? ' en ' + dest : ''}${a ? ` del ${a} al ${b}` : ''}`,
      noLodgingMatch: 'Ningún alojamiento coincide. Amplíe la búsqueda o escríbanos por WhatsApp: también tenemos propiedades fuera del catálogo.',
      available: 'Disponible', fullOnDates: 'Ocupado en sus fechas', isNew: 'Nuevo', travellers: 'viajeros',
      photos: 'Fotos', video: 'Video', availability: 'Disponibilidad', reviews: 'Opiniones', perNightShort: '/ noche', choose: 'Elegir',
      prevPhoto: 'Foto anterior', nextPhoto: 'Foto siguiente', galleryNote: 'Foto ilustrativa mientras recibimos las fotos de la propiedad.',
      videoTitle: 'Visita en video', videoSoon: 'Video disponible pronto', videoHint: 'Pida una visita en video en directo a su concierge por WhatsApp.',
      videoAsk: 'Pedir una visita', videoMsg: t => `Hola, quisiera una visita en video de ${t}.`,
      prevMonth: 'Mes anterior', nextMonth: 'Mes siguiente', days: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], free: 'Libre', booked: 'Reservado',
      noReviews: 'Aún no hay opiniones para esta propiedad.', verified: 'Estadía verificada',
      all: 'Todas', moreActs: n => `Ver las otras ${n} actividades`,
      motoIncl: ' por moto · casco, seguro de pasajero, guía y traslado al hotel incluidos',
      addQuote: '+ Agregar a la cotización', actAdded: t => `« ${t} » agregada a la cotización.`,
      from: 'desde ', units: { groupe: 'grupo', pers: 'pers.', moto: 'moto', jetcar: 'jetcar', bateau: 'bote' },
      nights: n => `${n} noche${n > 1 ? 's' : ''}`,
      seasonNames: { low: 'temporada baja', mid: 'temporada media (+15 %)', high: 'temporada alta (+35 %)' },
      seasonAuto: 'Calculada según sus fechas', remove: 'Quitar',
      noActs: 'Ninguna actividad agregada. <a href="#experiences">Ver actividades</a>', onQuoteN: n => `${n} · a consultar`,
      promoOk: (c, p) => `Código ${c} aplicado: −${p} %.`, promoBad: 'Código desconocido o vencido.', lodgAdded: 'Alojamiento agregado a su cotización.',
      waHello: 'Hola MLV Agency, quisiera organizar mi viaje a Colombia.',
      wa: {
        intro: 'Hola MLV Agency, quisiera recibir una cotización:', lodging: 'Alojamiento', none: 'ninguno', noneF: 'ninguna',
        dates: (a, b, n) => `del ${a} al ${b} (${n} noches)`, datesL: 'Fechas', guests: 'Viajeros', acts: 'Actividades',
        svcs: 'Servicios a consultar', promo: 'Código promocional', estimate: 'Estimación (sin servicios a consultar)', check: 'Por revisar'
      },
      locale: 'es-CO'
    }
  };

  window.MLV.i18n = {
    current: 'fr',
    /** Texte d'interface : t('clé') ou t('clé', arguments…) si c'est une fonction. */
    t(key, ...args) {
      const v = (ui[this.current] && ui[this.current][key] !== undefined) ? ui[this.current][key] : ui.fr[key];
      return typeof v === 'function' ? v(...args) : v;
    },
    apply(lang) {
      const d = dict[lang] || dict.fr;
      this.current = dict[lang] ? lang : 'fr';
      document.documentElement.lang = this.current;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        // Chaînes fixes écrites dans ce fichier : innerHTML est sûr ici.
        if (d[key]) el.innerHTML = d[key];
      });
      document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === this.current));
      try { localStorage.setItem('mlv-lang', this.current); } catch (e) { /* ignore */ }
    },
    saved() {
      try {
        const s = localStorage.getItem('mlv-lang');
        if (s) return s;
      } catch (e) { /* ignore */ }
      // Première visite : langue du navigateur (espagnol, anglais, sinon français)
      const nav = (navigator.language || 'fr').slice(0, 2);
      return ['es', 'en'].includes(nav) ? nav : 'fr';
    }
  };
})();
