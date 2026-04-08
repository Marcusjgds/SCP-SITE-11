import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const ROLES = {
  VISITEUR: 'Visiteur',
  MOD_TEST: 'Modérateur Test',
  MODERATEUR: 'Modérateur',
  MOD_AVANCE: 'Modérateur Avancé',
  ANIMATEUR_TEST: 'Animateur Test',
  ANIMATEUR: 'Animateur',
  ANIM_AVANCE: 'Animateur Avancé',
  CO_FONDATEUR: 'Co-Fondateur',
  FONDATEUR: 'Fondateur',
};

export const ROLE_COLORS = {
  [ROLES.VISITEUR]: 'gray',
  [ROLES.MOD_TEST]: 'blue',
  [ROLES.MODERATEUR]: 'blue',
  [ROLES.MOD_AVANCE]: 'blue',
  [ROLES.ANIMATEUR_TEST]: 'orange',
  [ROLES.ANIMATEUR]: 'orange',
  [ROLES.ANIM_AVANCE]: 'orange',
  [ROLES.CO_FONDATEUR]: 'yellow',
  [ROLES.FONDATEUR]: 'red',
};

const STORAGE_KEY = 'scp_site11_data';

const defaultData = {
  rapportsStaff: [
    {
      id: 1,
      nomStaff: 'CommandantZero',
      categorie: 'Avertissement',
      date: '2026-01-15',
      description: 'Non-respect du protocole d\'accueil lors d\'une mission sensible.',
      fonction: ROLES.MODERATEUR,
    },
    {
      id: 2,
      nomStaff: 'AlphaUnit',
      categorie: 'Félicitation',
      date: '2026-02-03',
      description: 'Excellente gestion de la crise du secteur D-7, intervention rapide et efficace.',
      fonction: ROLES.MOD_AVANCE,
    },
  ],
  rapportsAnimation: [
    {
      id: 1,
      nomAnimateur: 'ArchitectGamma',
      titre: 'Brèche de confinement SCP-096',
      description: 'Simulation d\'une brèche majeure dans le secteur lourd. Tous les agents D-class évacués.',
      categorie: 'Brèche de confinement',
      date: '2026-01-20',
    },
    {
      id: 2,
      nomAnimateur: 'ShadowDirector',
      titre: 'Infiltration du Serpent et l\'Arc-en-ciel',
      description: 'Attaque simulée par le Serpent et l\'Arc-en-ciel. 3 SCP récupérés.',
      categorie: 'Attaque GOI',
      date: '2026-02-10',
    },
  ],
  recrutements: [
    {
      id: 1,
      titre: 'Recrutement — Modérateur',
      description: 'Nous cherchons des modérateurs sérieux et disponibles pour renforcer notre équipe. Vous devrez assurer la sécurité du site et gérer les conflits entre joueurs.',
      image: '',
      lien: 'https://discord.gg/example',
      statut: 'ouvert',
    },
    {
      id: 2,
      titre: 'Recrutement — Animateur',
      description: 'Vous avez de l\'imagination et voulez créer des événements immersifs ? Rejoignez notre équipe d\'animation SCP.',
      image: '',
      lien: 'https://discord.gg/example',
      statut: 'ferme',
    },
  ],
  majJeu: [
    {
      id: 1,
      version: 'v2.4.1',
      titre: 'Patch de sécurité & nouveaux SCPs',
      date: '2026-03-01',
      type: 'Mise à jour majeure',
      contenu: [
        'Ajout de SCP-682 dans le secteur lourd',
        'Refonte complète du système de confinement',
        'Nouveau protocole de sécurité Omega-7',
        'Correction de 47 bugs critiques',
        'Optimisation des performances serveur',
      ],
    },
    {
      id: 2,
      version: 'v2.3.0',
      titre: 'Refonte des rangs & nouvelles zones',
      date: '2026-01-15',
      type: 'Mise à jour majeure',
      contenu: [
        'Nouveau système de rangs pour le personnel',
        'Zone de quarantaine biologique ajoutée',
        'Interface de contrôle rénovée',
        'SCP-049 déplacé en secteur médical',
      ],
    },
    {
      id: 3,
      version: 'v2.2.5',
      titre: 'Hotfix — Brèches involontaires',
      date: '2025-12-20',
      type: 'Correctif',
      contenu: [
        'Correction d\'une faille permettant les brèches non intentionnelles',
        'Stabilisation des portes de confinement',
      ],
    },
  ],
  rapportsIncident: [
    {
      id: 1,
      nomIncident: 'Incident Sigma-7',
      heure: '14:32',
      date: '2026-02-15',
      typeIncident: 'Brèche de confinement',
      description: 'SCP-173 a déclenché une brèche de niveau 2 dans le couloir E. 3 agents neutralisés. Reconfinement effectué en 8 minutes.',
    },
    {
      id: 2,
      nomIncident: 'Incident Delta-4',
      heure: '21:15',
      date: '2026-01-30',
      typeIncident: 'Intrusion externe',
      description: 'Détection d\'une tentative d\'infiltration par un groupe de la CI. Repoussés au périmètre extérieur. Aucune perte côté Fondation.',
    },
  ],
  recs: [
    {
      id: 1,
      joueur: 'NovicePlayer42',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'Candidature pour le poste de modérateur. Voici ma façon de gérer les situations conflictuelles.',
      statut: 'en_attente',
      prisEnChargepar: '',
      date: '2026-03-05',
    },
    {
      id: 2,
      joueur: 'ShadowRunner',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'Candidature animateur. Exemple d\'animation menée sur un autre serveur.',
      statut: 'pris_en_charge',
      prisEnChargePar: 'CommandantZero',
      date: '2026-03-01',
    },
  ],
};

const loadData = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {}
  return defaultData;
};

export function AppProvider({ children }) {
  const [data, setData] = useState(loadData);
  const [currentUser, setCurrentUser] = useState({ pseudo: 'Visiteur', role: ROLES.VISITEUR });
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }, [data]);

  const updateData = (key, value) => setData(prev => ({ ...prev, [key]: value }));

  const addItem = (key, item) => {
    setData(prev => ({
      ...prev,
      [key]: [{ ...item, id: Date.now() }, ...prev[key]],
    }));
  };

  const deleteItem = (key, id) => {
    setData(prev => ({ ...prev, [key]: prev[key].filter(i => i.id !== id) }));
  };

  const updateItem = (key, id, updates) => {
    setData(prev => ({
      ...prev,
      [key]: prev[key].map(i => (i.id === id ? { ...i, ...updates } : i)),
    }));
  };

  const canModerate = () => {
    const mods = [ROLES.MODERATEUR, ROLES.MOD_AVANCE, ROLES.MOD_TEST, ROLES.CO_FONDATEUR, ROLES.FONDATEUR];
    return mods.includes(currentUser.role);
  };

  const canAnimate = () => {
    const anim = [ROLES.ANIMATEUR, ROLES.ANIM_AVANCE, ROLES.ANIMATEUR_TEST, ROLES.CO_FONDATEUR, ROLES.FONDATEUR];
    return anim.includes(currentUser.role);
  };

  const isAdmin = () => [ROLES.CO_FONDATEUR, ROLES.FONDATEUR].includes(currentUser.role);
  const isStaff = () => currentUser.role !== ROLES.VISITEUR;

  return (
    <AppContext.Provider value={{
      data, currentUser, setCurrentUser, isLoginOpen, setIsLoginOpen,
      addItem, deleteItem, updateItem, updateData,
      canModerate, canAnimate, isAdmin, isStaff,
      ROLES, ROLE_COLORS,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
