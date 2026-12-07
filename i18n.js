/** MLV Agency — Traductions FR / EN / ES (éléments avec data-i18n) */
(function () {
  'use strict';
  window.MLV = window.MLV || {};

  const dict = {
    fr: {
      brandSub: 'Voyages · Découvertes · Expériences',
      navDest: 'Destinations', navLodg: 'Logements', navActs: 'Activités', navQuote: 'Devis',
      navSpaces: 'Mon espace', navClient: 'Espace client', navPartner: 'Propriétaires', navAdmin: 'Administration',
      navBook: 'Mon devis',
      heroTitle: 'Voyagez, explorez, profitez… <em>en toute sérénité</em>',
      heroDesc: 'Votre partenaire de confiance en Colombie : excursions, beach clubs, chauffeur privé, traduction et logement, avec une équipe francophone sur place.',
      ctaLodgings: 'Voir les hébergements', ctaActivities: 'Voir les activités',
      secDest: 'Nos destinations', secLodgings: 'Logements',
      secActivities: 'Nos activités', secCalc: 'Votre devis en direct',
      payCard: 'Réserver et payer', payWa: 'Recevoir ce devis sur WhatsApp',
      navServices: 'Prestations',
      navContact: 'Contact',
      ctaServices: 'Nos prestations',
      secServices: 'Nos prestations',
      navPacks: 'Packs séjour',
      secPacks: 'Nos packs séjour · 2 semaines'
    },
    en: {
      brandSub: 'Travel · Discovery · Experiences',
      navDest: 'Destinations', navLodg: 'Stays', navActs: 'Activities', navQuote: 'Quote',
      navSpaces: 'My account', navClient: 'Client area', navPartner: 'Owners', navAdmin: 'Admin',
      navBook: 'Get a quote',
      heroTitle: 'Travel, explore, enjoy… <em>completely stress-free</em>',
      heroDesc: 'Your trusted partner in Colombia: tours, beach clubs, private driver, translation and housing, with a French-speaking team on site.',
      ctaLodgings: 'See the stays', ctaActivities: 'See activities',
      secDest: 'Our destinations', secLodgings: 'Stays',
      secActivities: 'Our activities', secCalc: 'Your live quote',
      payCard: 'Book and pay', payWa: 'Send my request on WhatsApp',
      navServices: 'Services',
      navContact: 'Contact',
      ctaServices: 'Our services',
      secServices: 'Our services',
      navPacks: 'Holiday packs',
      secPacks: 'Our 2-week holiday packs'
    },
    es: {
      brandSub: 'Viajes · Descubrimientos · Experiencias',
      navDest: 'Destinos', navLodg: 'Alojamiento', navActs: 'Actividades', navQuote: 'Presupuesto',
      navSpaces: 'Mi espacio', navClient: 'Área cliente', navPartner: 'Propietarios', navAdmin: 'Administración',
      navBook: 'Presupuesto',
      heroTitle: 'Viaje, explore, disfrute… <em>con total tranquilidad</em>',
      heroDesc: 'Su aliado de confianza en Colombia: excursiones, beach clubs, conductor privado, traducción y alojamiento, con un equipo francófono en el lugar.',
      ctaLodgings: 'Ver alojamientos', ctaActivities: 'Ver actividades',
      secDest: 'Nuestros destinos', secLodgings: 'Alojamiento',
      secActivities: 'Nuestras actividades', secCalc: 'Su presupuesto en vivo',
      payCard: 'Reservar y pagar', payWa: 'Enviar mi solicitud por WhatsApp',
      navServices: 'Servicios',
      navContact: 'Contacto',
      ctaServices: 'Nuestros servicios',
      secServices: 'Nuestros servicios',
      navPacks: 'Paquetes',
      secPacks: 'Nuestros paquetes de 2 semanas'
    }
  };

  window.MLV.i18n = {
    current: 'fr',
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
      try { return localStorage.getItem('mlv-lang') || 'fr'; } catch (e) { return 'fr'; }
    }
  };
})();

