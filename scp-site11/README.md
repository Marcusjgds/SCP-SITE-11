# SCP Site-11 — Portail Officiel

Site web officiel du **SCP Site-11** — Fondation SCP.

## Fonctionnalités

| Page | Contenu |
|------|---------|
| 🏠 Accueil | Logo, stats 2026, liens rapides, dernières news |
| 🔄 Mises à jour | Journal de versions du jeu |
| 👥 Recrutement | Offres avec titre, description, image, lien, statut ouvert/fermé |
| 📋 Rapports Staff | Nom, catégorie, date, description, fonction |
| 🎬 Rapports Animation | Animateur, titre, description, catégorie, date |
| ⚠️ Rapports Incident | Nom, heure, type, description |
| 🎥 REC | Soumission vidéo, tags En attente / Pris en charge |

## Rôles disponibles

- Visiteur *(accès lecture)*
- Modérateur Test / Modérateur / Modérateur Avancé
- Animateur Test / Animateur / Animateur Avancé
- Co-Fondateur / Fondateur

---

## Déploiement — GitHub + Render

### Étape 1 — Mettre sur GitHub

```bash
# Initialiser le repo
git init
git add .
git commit -m "Initial commit — SCP Site-11"

# Créer un repo GitHub (via github.com), puis :
git remote add origin https://github.com/TON_PSEUDO/scp-site11.git
git branch -M main
git push -u origin main
```

### Étape 2 — Déployer sur Render

1. Va sur **[render.com](https://render.com)** et connecte ton compte GitHub
2. Clique **"New +"** → **"Static Site"**
3. Sélectionne ton repo `scp-site11`
4. Remplis les champs :
   - **Name** : `scp-site11`
   - **Build Command** : `npm install && npm run build`
   - **Publish Directory** : `build`
5. Clique **"Create Static Site"**
6. Render build automatiquement et te donne une URL `https://scp-site11.onrender.com`

> **Auto-deploy** : Chaque `git push` sur `main` redéploie automatiquement le site.

---

## Développement local

```bash
npm install
npm start
# Ouvre http://localhost:3000
```

## Comptes de démo (pour tester les rôles)

| Pseudo | Mot de passe | Rôle |
|--------|-------------|------|
| Fondateur | fondateur | Fondateur |
| CoFounder | cofondateur | Co-Fondateur |
| ModAlpha | moderateur | Modérateur |
| ModOmega | modavance | Modérateur Avancé |
| AnimBeta | animateur | Animateur |

---

*Fondation SCP — Site-11 · Sécuriser. Contenir. Protéger.*
