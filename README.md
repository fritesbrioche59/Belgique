# Plateforme de révision — Concours Médecine Belgique (ARES)

Plateforme collaborative d'entraînement au concours d'entrée en médecine et dentisterie en Belgique.

## Matières couvertes
- **Partie 1 (Sciences)** : Mathématiques, Physique, Chimie, Biologie
- **Partie 2 (Analyse & Humain)** : Communication (raisonnement, empathie, éthique)

## Ressources partagées (Cours, annales, design)
Tous les cours PDF, annales brutes et exports de maquettes Stitch sont centralisés ici :
[Accéder au dossier Google Drive du projet](https://drive.google.com/drive/folders/1uEqzK7Oz05WGD58kvQYfbnksSGDuDfiR?usp=drive_link)

## Organisation des branches Git
- `main` : version stable et prête pour la mise en ligne (aucun push direct).
- `develop` : branche d'intégration où toutes les fonctionnalités sont fusionnées et testées.

### Branches de développement (fonctionnalités)
- `feat/setup-project` : socle technique (framework, design system, base de données)
- `feat/auth-users` : inscription, connexion et profil étudiant
- `feat/dashboard-student` : tableau de bord et suivi de progression
- `feat/qcm-engine` : moteur de QCM, chronomètre et corrections détaillées
- `feat/exam-blanc` : mode examen blanc chronométré aux conditions ARES

### Branches de contenu (banques de QCM)
- `data/maths` : questions et corrections de Mathématiques
- `data/physique` : questions et corrections de Physique
- `data/chimie` : questions et corrections de Chimie
- `data/biologie` : questions et corrections de Biologie
- `data/communication` : scénarios, QCM et corrections de Communication

## Règles pour l'équipe et les agents Antigravity
1. Toujours créer ou mettre à jour sa branche à partir de `develop`.
2. Ne jamais coder directement sur `main`.
3. Passer par une **Pull Request** vers `develop` avant toute fusion.
4. Ne pas stocker de fichiers PDF lourds dans GitHub : les mettre sur le Google Drive partagé.