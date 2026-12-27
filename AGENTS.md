# Règles du projet — Concours Médecine Belgique (ARES)

## Présentation
Plateforme collaborative de révision et d'entraînement au concours d'entrée en médecine et dentisterie en Belgique (ARES) :
- **Partie 1 (Sciences)** : Mathématiques, Physique, Chimie, Biologie
- **Partie 2 (Analyse & Humain)** : Communication (raisonnement, empathie, éthique)

## Organisation des branches
- `main` : version stable et prête pour la mise en ligne (**ne jamais pousser directement sur `main`**).
- `develop` : branche d'intégration par défaut où les fonctionnalités et contenus sont fusionnés et testés.
- `feat/*` : branches de fonctionnalités (`setup-project`, `auth-users`, `dashboard-student`, `qcm-engine`, `exam-blanc`).
- `data/*` : branches de contenu QCM (`maths`, `physique`, `chimie`, `biologie`, `communication`).

## Workflow obligatoire
1. Toujours créer ou mettre à jour sa branche à partir de `develop`.
2. Ne jamais coder ni pousser directement sur `main`.
3. Passer systématiquement par une **Pull Request** vers `develop`.
4. Seule la branche `develop` peut être fusionnée dans `main` (releases).

## Fichiers lourds & ressources partagées
- **Ne jamais committer de fichiers `.pdf`** ni de fichiers de plus de **5 Mo** dans GitHub.
- Centraliser tous les cours PDF, annales brutes et exports de maquettes Stitch sur le Google Drive partagé :
  https://drive.google.com/drive/folders/1uEqzK7Oz05WGD58kvQYfbnksSGDuDfiR?usp=drive_link

## Arborescence
- `src/` : code source de l'application.
- `data/qcm/<matière>/` : banques de QCM et corrections (`maths`, `physique`, `chimie`, `biologie`, `communication`).
- `docs/design/` : documentation et spécifications de design.

## Sécurité
- Ne jamais committer de fichiers `.env` (hors `.env.example` / `.env.sample`), clés API, tokens ou identifiants.
