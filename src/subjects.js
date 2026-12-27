// Données de maquette strictement vides — Med Concours BE (ARES)
// Aucune ressource médicale réelle n'est incluse : l'utilisateur fournira le contenu.

(function () {
  "use strict";

  function buildMockQuestions() {
    return ["01", "02", "03"].map(function (num) {
      return {
        number: num,
        statement: "[Énoncé de la question QCM à insérer ici — emplacement maquette]",
        media: "[Schéma / Image à insérer si besoin]",
        options: [
          { letter: "A", text: "[Proposition A à insérer]" },
          { letter: "B", text: "[Proposition B à insérer]" },
          { letter: "C", text: "[Proposition C à insérer]" },
          { letter: "D", text: "[Proposition D à insérer]" }
        ]
      };
    });
  }

  var DEFAULT_COURS_ITEMS = [
    { id: "c1", title: "Chapitre 01 — [Titre du cours à insérer]", badge: "Emplacement vide" },
    { id: "c2", title: "Chapitre 02 — [Titre du cours à insérer]", badge: "Emplacement vide" },
    { id: "c3", title: "Chapitre 03 — [Titre du cours à insérer]", badge: "Emplacement vide" }
  ];

  var DEFAULT_COURS_STATS = [
    { label: "Chapitres", value: "0" },
    { label: "Fiches PDF", value: "0" },
    { label: "Temps estimé", value: "—" },
    { label: "Progression", value: "0%" },
    { label: "Dernière visite", value: "—" },
    { label: "Favoris", value: "0" }
  ];

  var DEFAULT_QCM_ITEMS = [
    { id: "q1", title: "Série QCM 01 — [Intitulé à insérer]", badge: "0 questions · À remplir" },
    { id: "q2", title: "Série QCM 02 — [Intitulé à insérer]", badge: "0 questions · À remplir" },
    { id: "q3", title: "Examen blanc ARES — [Intitulé à insérer]", badge: "0 questions · À remplir" }
  ];

  var DEFAULT_QCM_STATS = [
    { label: "Séries QCM", value: "0" },
    { label: "Questions", value: "0" },
    { label: "Meilleur score", value: "—" },
    { label: "Chrono moyen", value: "—" },
    { label: "À revoir", value: "0" },
    { label: "Tentatives", value: "0" }
  ];

  window.MED_SUBJECTS = [
    {
      id: "maths",
      kind: "subject",
      number: "1",
      name: "Mathématiques",
      shortWatermark: "Maths",
      subtitle: "Partie Cours · Partie QCM",
      badge: "0 ressource · À compléter",
      gradientStart: "#2563EB",
      gradientEnd: "#1E40AF",
      shadowRgba: "rgba(30, 64, 175, 0.35)",
      modalShadowRgba: "rgba(30, 64, 175, 0.45)",
      coursItems: DEFAULT_COURS_ITEMS,
      coursStats: DEFAULT_COURS_STATS,
      qcmItems: DEFAULT_QCM_ITEMS,
      qcmStats: DEFAULT_QCM_STATS,
      qcmMockQuestions: buildMockQuestions()
    },
    {
      id: "physique",
      kind: "subject",
      number: "2",
      name: "Physique",
      shortWatermark: "Physique",
      subtitle: "Partie Cours · Partie QCM",
      badge: "0 ressource · À compléter",
      gradientStart: "#D9480F",
      gradientEnd: "#B91C1C",
      shadowRgba: "rgba(185, 28, 28, 0.35)",
      modalShadowRgba: "rgba(185, 28, 28, 0.45)",
      coursItems: DEFAULT_COURS_ITEMS,
      coursStats: DEFAULT_COURS_STATS,
      qcmItems: DEFAULT_QCM_ITEMS,
      qcmStats: DEFAULT_QCM_STATS,
      qcmMockQuestions: buildMockQuestions()
    },
    {
      id: "biologie",
      kind: "subject",
      number: "3",
      name: "Biologie",
      shortWatermark: "Biologie",
      subtitle: "Partie Cours · Partie QCM",
      badge: "0 ressource · À compléter",
      gradientStart: "#047857",
      gradientEnd: "#064E3B",
      shadowRgba: "rgba(6, 78, 59, 0.35)",
      modalShadowRgba: "rgba(6, 78, 59, 0.45)",
      coursItems: DEFAULT_COURS_ITEMS,
      coursStats: DEFAULT_COURS_STATS,
      qcmItems: DEFAULT_QCM_ITEMS,
      qcmStats: DEFAULT_QCM_STATS,
      qcmMockQuestions: buildMockQuestions()
    },
    {
      id: "chimie",
      kind: "subject",
      number: "4",
      name: "Chimie",
      shortWatermark: "Chimie",
      subtitle: "Partie Cours · Partie QCM",
      badge: "0 ressource · À compléter",
      gradientStart: "#0E7490",
      gradientEnd: "#0369A1",
      shadowRgba: "rgba(3, 105, 161, 0.35)",
      modalShadowRgba: "rgba(3, 105, 161, 0.45)",
      coursItems: DEFAULT_COURS_ITEMS,
      coursStats: DEFAULT_COURS_STATS,
      qcmItems: DEFAULT_QCM_ITEMS,
      qcmStats: DEFAULT_QCM_STATS,
      qcmMockQuestions: buildMockQuestions()
    },
    {
      id: "communication",
      kind: "subject",
      number: "5",
      name: "Raisonnement & Communication",
      shortWatermark: "Comm.",
      subtitle: "Partie Cours · Partie QCM",
      badge: "0 ressource · À compléter",
      gradientStart: "#E11D48",
      gradientEnd: "#9F1239",
      shadowRgba: "rgba(159, 18, 57, 0.35)",
      modalShadowRgba: "rgba(159, 18, 57, 0.45)",
      coursItems: DEFAULT_COURS_ITEMS,
      coursStats: DEFAULT_COURS_STATS,
      qcmItems: DEFAULT_QCM_ITEMS,
      qcmStats: DEFAULT_QCM_STATS,
      qcmMockQuestions: buildMockQuestions()
    },
    {
      id: "infos",
      kind: "info",
      number: "i",
      name: "Infos Concours",
      shortWatermark: "ARES",
      subtitle: "Dates · Modalités · Barème",
      badge: "Informations · À compléter",
      gradientStart: "#7C3AED",
      gradientEnd: "#4C1D95",
      shadowRgba: "rgba(76, 29, 149, 0.35)",
      modalShadowRgba: "rgba(76, 29, 149, 0.45)",
      infoItems: [
        { id: "i1", title: "Modalités & dates — [Information à insérer]", badge: "Emplacement vide" },
        { id: "i2", title: "Programme officiel ARES — [Information à insérer]", badge: "Emplacement vide" },
        { id: "i3", title: "Barème & conseils pratiques — [Information à insérer]", badge: "Emplacement vide" }
      ],
      infoStats: [
        { label: "Date du concours", value: "—" },
        { label: "Durée totale", value: "—" },
        { label: "Nombre de QCM", value: "—" },
        { label: "Seuil de réussite", value: "—" },
        { label: "Inscription", value: "—" },
        { label: "Universités", value: "—" }
      ]
    }
  ];

  // Illustrations 3D SVG avec contour noir marqué (#11131B) pour une lisibilité optimale
  window.getSubjectSvg = function (subjectId, prefix) {
    var p = prefix || "svg-";
    var outline = "#11131B";

    switch (subjectId) {
      case "maths":
        return (
          '<svg viewBox="-10 -10 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
          "<defs>" +
          '<linearGradient id="' + p + 'cubeTop" x1="30" y1="20" x2="140" y2="85" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#DBEAFE"/><stop offset="1" stop-color="#60A5FA"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + p + 'cubeLeft" x1="25" y1="60" x2="90" y2="155" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#3B82F6"/><stop offset="1" stop-color="#1E3A8A"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + p + 'cubeRight" x1="90" y1="60" x2="155" y2="155" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#93C5FD"/><stop offset="1" stop-color="#1D4ED8"/>' +
          "</linearGradient>" +
          '<radialGradient id="' + p + 'mathOrb" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(132 38) rotate(130) scale(36)">' +
          '<stop stop-color="#FFFFFF"/><stop offset="0.45" stop-color="#93C5FD"/><stop offset="1" stop-color="#1D4ED8"/>' +
          "</radialGradient>" +
          "</defs>" +
          '<circle cx="136" cy="44" r="22" fill="url(#' + p + 'mathOrb)" stroke="' + outline + '" stroke-width="5"/>' +
          '<polygon points="90,26 146,58 90,90 34,58" fill="url(#' + p + 'cubeTop)" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<polygon points="34,58 90,90 90,152 34,120" fill="url(#' + p + 'cubeLeft)" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<polygon points="146,58 90,90 90,152 146,120" fill="url(#' + p + 'cubeRight)" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<path d="M52 54 L90 33 L128 54" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="3.2" stroke-linecap="round"/>' +
          '<text x="90" y="132" text-anchor="middle" fill="#FFFFFF" stroke="' + outline + '" stroke-width="5" paint-order="stroke fill" font-family="Fredoka, sans-serif" font-size="40" font-weight="700">π</text>' +
          "</svg>"
        );

      case "physique":
        return (
          '<svg viewBox="-10 -10 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
          "<defs>" +
          '<radialGradient id="' + p + 'atomCore" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(82 78) rotate(50) scale(42)">' +
          '<stop stop-color="#FEF08A"/><stop offset="0.45" stop-color="#FB923C"/><stop offset="1" stop-color="#B91C1C"/>' +
          "</radialGradient>" +
          '<linearGradient id="' + p + 'ringGrad" x1="20" y1="30" x2="160" y2="150" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#FFFFFF" stop-opacity="0.98"/><stop offset="1" stop-color="#FDBA74" stop-opacity="0.88"/>' +
          "</linearGradient>" +
          "</defs>" +
          '<ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(-32 90 90)" stroke="' + outline + '" stroke-width="12"/>' +
          '<ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(32 90 90)" stroke="' + outline + '" stroke-width="12"/>' +
          '<ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(90 90 90)" stroke="' + outline + '" stroke-width="11"/>' +
          '<ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(-32 90 90)" stroke="url(#' + p + 'ringGrad)" stroke-width="5"/>' +
          '<ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(32 90 90)" stroke="url(#' + p + 'ringGrad)" stroke-width="5"/>' +
          '<ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(90 90 90)" stroke="#FFEDD5" stroke-width="4.2"/>' +
          '<circle cx="90" cy="90" r="24" fill="url(#' + p + 'atomCore)" stroke="' + outline + '" stroke-width="5"/>' +
          '<circle cx="82" cy="82" r="7" fill="#FFFFFF" fill-opacity="0.72"/>' +
          '<circle cx="144" cy="54" r="10" fill="#FEF08A" stroke="' + outline + '" stroke-width="4.5"/>' +
          '<circle cx="38" cy="126" r="9" fill="#FED7AA" stroke="' + outline + '" stroke-width="4.5"/>' +
          "</svg>"
        );

      case "biologie":
        return (
          '<svg viewBox="-10 -10 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
          "<defs>" +
          '<radialGradient id="' + p + 'cellSphere" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(116 48) rotate(125) scale(48)">' +
          '<stop stop-color="#D1FAE5"/><stop offset="0.45" stop-color="#34D399"/><stop offset="1" stop-color="#064E3B"/>' +
          "</radialGradient>" +
          '<linearGradient id="' + p + 'helixA" x1="40" y1="25" x2="115" y2="155" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#ECFDF5"/><stop offset="1" stop-color="#34D399"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + p + 'helixB" x1="115" y1="25" x2="40" y2="155" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#A7F3D0"/><stop offset="1" stop-color="#047857"/>' +
          "</linearGradient>" +
          "</defs>" +
          '<circle cx="122" cy="54" r="28" fill="url(#' + p + 'cellSphere)" stroke="' + outline + '" stroke-width="5"/>' +
          '<circle cx="114" cy="46" r="8" fill="#FFFFFF" fill-opacity="0.72"/>' +
          '<line x1="64" y1="48" x2="94" y2="48" stroke="' + outline + '" stroke-width="11" stroke-linecap="round"/>' +
          '<line x1="60" y1="74" x2="96" y2="74" stroke="' + outline + '" stroke-width="11" stroke-linecap="round"/>' +
          '<line x1="64" y1="102" x2="92" y2="102" stroke="' + outline + '" stroke-width="11" stroke-linecap="round"/>' +
          '<line x1="62" y1="130" x2="94" y2="130" stroke="' + outline + '" stroke-width="11" stroke-linecap="round"/>' +
          '<line x1="64" y1="48" x2="94" y2="48" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>' +
          '<line x1="60" y1="74" x2="96" y2="74" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>' +
          '<line x1="64" y1="102" x2="92" y2="102" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>' +
          '<line x1="62" y1="130" x2="94" y2="130" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>' +
          '<path d="M52 28 C108 55, 42 90, 98 118 C118 128, 86 146, 62 156" stroke="' + outline + '" stroke-width="17" stroke-linecap="round"/>' +
          '<path d="M104 28 C48 55, 114 90, 58 118 C38 128, 70 146, 94 156" stroke="' + outline + '" stroke-width="17" stroke-linecap="round"/>' +
          '<path d="M52 28 C108 55, 42 90, 98 118 C118 128, 86 146, 62 156" stroke="url(#' + p + 'helixA)" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M104 28 C48 55, 114 90, 58 118 C38 128, 70 146, 94 156" stroke="url(#' + p + 'helixB)" stroke-width="9" stroke-linecap="round"/>' +
          "</svg>"
        );

      case "chimie":
        return (
          '<svg viewBox="-10 -10 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
          "<defs>" +
          '<linearGradient id="' + p + 'flaskGlass" x1="55" y1="30" x2="135" y2="155" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#E0F2FE" stop-opacity="0.98"/><stop offset="1" stop-color="#38BDF8" stop-opacity="0.72"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + p + 'flaskLiquid" x1="40" y1="95" x2="140" y2="155" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#22D3EE"/><stop offset="1" stop-color="#0284C7"/>' +
          "</linearGradient>" +
          '<radialGradient id="' + p + 'chemOrb" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(132 46) rotate(130) scale(24)">' +
          '<stop stop-color="#FFFFFF"/><stop offset="0.5" stop-color="#67E8F9"/><stop offset="1" stop-color="#0369A1"/>' +
          "</radialGradient>" +
          "</defs>" +
          '<circle cx="134" cy="48" r="14" fill="url(#' + p + 'chemOrb)" stroke="' + outline + '" stroke-width="4.5"/>' +
          '<circle cx="46" cy="56" r="11" fill="url(#' + p + 'chemOrb)" stroke="' + outline + '" stroke-width="4.5"/>' +
          '<circle cx="116" cy="28" r="7.5" fill="#CFFAFE" stroke="' + outline + '" stroke-width="4"/>' +
          '<path d="M74 34 H106 V68 L142 136 C146 144 140 154 130 154 H50 C40 154 34 144 38 136 L74 68 V34 Z" fill="url(#' + p + 'flaskGlass)" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<path d="M53 106 L127 106 L140 134 C143 141 138 150 129 150 H51 C42 150 37 141 40 134 Z" fill="url(#' + p + 'flaskLiquid)" stroke="' + outline + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<rect x="68" y="25" width="44" height="12" rx="6" fill="#E0F2FE" stroke="' + outline + '" stroke-width="4.5"/>' +
          '<circle cx="78" cy="128" r="6" fill="#FFFFFF" fill-opacity="0.82"/>' +
          '<circle cx="102" cy="136" r="4.5" fill="#FFFFFF" fill-opacity="0.82"/>' +
          "</svg>"
        );

      case "communication":
        return (
          '<svg viewBox="-10 -10 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
          "<defs>" +
          '<linearGradient id="' + p + 'bubbleBack" x1="55" y1="25" x2="145" y2="120" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#FFE4E6"/><stop offset="1" stop-color="#FB7185"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + p + 'bubbleFront" x1="25" y1="50" x2="115" y2="148" gradientUnits="userSpaceOnUse">' +
          '<stop stop-color="#FFFFFF"/><stop offset="1" stop-color="#FDA4AF"/>' +
          "</linearGradient>" +
          "</defs>" +
          '<path d="M86 34 H126 C138 34 148 44 148 56 V76 C148 88 138 98 126 98 H129 L142 114 L112 98 H86 C74 98 64 88 64 76 V56 C64 44 74 34 86 34 Z" fill="url(#' + p + 'bubbleBack)" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<path d="M54 64 H96 C109 64 120 75 120 88 V108 C120 121 109 132 96 132 H70 L40 148 L52 132 C39 131 30 121 30 108 V88 C30 75 41 64 54 64 Z" fill="url(#' + p + 'bubbleFront)" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<circle cx="56" cy="98" r="6.5" fill="#E11D48" stroke="' + outline + '" stroke-width="3.2"/>' +
          '<circle cx="75" cy="98" r="6.5" fill="#E11D48" stroke="' + outline + '" stroke-width="3.2"/>' +
          '<circle cx="94" cy="98" r="6.5" fill="#E11D48" stroke="' + outline + '" stroke-width="3.2"/>' +
          "</svg>"
        );

      case "infos":
      default:
        return (
          '<svg viewBox="-10 -10 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
          "<defs>" +
          '<radialGradient id="' + p + 'infoBadge" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(70 62) rotate(50) scale(96)">' +
          '<stop stop-color="#F3E8FF"/><stop offset="0.45" stop-color="#A78BFA"/><stop offset="1" stop-color="#5B21B6"/>' +
          "</radialGradient>" +
          '<radialGradient id="' + p + 'infoOrb" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(136 42) rotate(130) scale(28)">' +
          '<stop stop-color="#FFFFFF"/><stop offset="0.5" stop-color="#DDD6FE"/><stop offset="1" stop-color="#6D28D9"/>' +
          "</radialGradient>" +
          "</defs>" +
          '<circle cx="140" cy="44" r="16" fill="url(#' + p + 'infoOrb)" stroke="' + outline + '" stroke-width="4.5"/>' +
          '<circle cx="88" cy="94" r="56" fill="url(#' + p + 'infoBadge)" stroke="' + outline + '" stroke-width="5.5"/>' +
          '<path d="M58 62 C68 50 86 44 102 47" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="88" y="119" text-anchor="middle" fill="#FFFFFF" stroke="' + outline + '" stroke-width="6" paint-order="stroke fill" font-family="Fredoka, sans-serif" font-size="76" font-weight="700">i</text>' +
          "</svg>"
        );
    }
  };
})();
