/** MLV Agency — Fonctions utilitaires (navigateur) */
(function () {
  'use strict';
  window.MLV = window.MLV || {};

  const pad = n => String(n).padStart(2, '0');

  window.MLV.utils = {
    /** Échappe le texte avant insertion dans le HTML (protection XSS). */
    esc(s) {
      return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },

    eur(n) {
      return Math.round(n).toLocaleString('fr-FR') + ' €';
    },

    pad,

    /** Date locale au format YYYY-MM-DD (évite le décalage UTC de toISOString). */
    localDate(d = new Date()) {
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },

    addDays(d, n) {
      const x = new Date(d);
      x.setDate(x.getDate() + n);
      return x;
    },

    frDate(str) {
      if (!str) return '—';
      const [y, m, d] = str.split('-');
      return `${d}/${m}/${y}`;
    },

    isEmail(s) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s || '');
    },

    $(sel, root = document) { return root.querySelector(sel); },
    $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); },

    toast(msg) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(window.MLV._toastTimer);
      window.MLV._toastTimer = setTimeout(() => el.classList.remove('show'), 3800);
    }
  };
})();

