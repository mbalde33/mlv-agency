/**
 * MLV Agency — Stockage des données (démo)
 * ---------------------------------------------------------------
 * Les données sont gardées dans le localStorage du navigateur : chaque
 * visiteur a sa propre copie. En production, remplacez ces fonctions par
 * des appels à une base de données (Supabase, Vercel Postgres, etc.).
 */
(function () {
  'use strict';
  window.MLV = window.MLV || {};
  const { catalog } = window.MLV;

  const KEY = 'mlv-agency-v7';
  const PENDING_KEY = 'mlv-agency-pending-checkout';
  const clone = o => JSON.parse(JSON.stringify(o));

  function seed() {
    return {
      lodgings: clone(catalog.LODGINGS),
      activities: clone(catalog.ACTIVITIES),
      promos: clone(catalog.PROMOS),
      bookings: [
        {
          id: 'MLV-DEMO-0001',
          client: 'Client démo',
          email: 'demo@exemple.com',
          lodgingId: 'L1',
          lodging: 'Villa Coloniale Santa Clara (Carthagène)',
          checkIn: '2026-12-24',
          checkOut: '2026-12-30',
          nights: 6,
          acts: '#6 Wala Beach Club, #30 Moto · Route de la liberté (Palenque)',
          total: 3490,
          status: 'Exemple démo'
        }
      ]
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (Array.isArray(s.lodgings) && Array.isArray(s.activities) && Array.isArray(s.bookings) && s.promos) return s;
      }
    } catch (e) { /* stockage indisponible */ }
    return seed();
  }

  let state = load();

  window.MLV.store = {
    get state() { return state; },

    save() {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    },

    reset() {
      state = seed();
      this.save();
    },

    /** Réservation en attente pendant la redirection vers Stripe. */
    setPending(booking) {
      try { sessionStorage.setItem(PENDING_KEY, JSON.stringify(booking)); } catch (e) { /* ignore */ }
    },

    takePending() {
      try {
        const raw = sessionStorage.getItem(PENDING_KEY);
        sessionStorage.removeItem(PENDING_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    }
  };
})();

