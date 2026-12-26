# 1. Créer la structure des dossiers (et .gitkeep pour que Git les conserve)
mkdir -p data/qcm/maths data/qcm/physique data/qcm/chimie data/qcm/biologie data/qcm/communication
mkdir -p docs/design .antigravity src
touch data/qcm/maths/.gitkeep data/qcm/physique/.gitkeep data/qcm/chimie/.gitkeep data/qcm/biologie/.gitkeep data/qcm/communication/.gitkeep docs/design/.gitkeep .antigravity/.gitkeep src/.gitkeep

# 2. Initialiser Git sur la branche main et faire le premier commit
git init -b main
git add .
git commit -m "chore: initialisation du projet, arborescence des matières et README"

# 3. Relier au dépôt GitHub
git remote add origin [https://github.com/fritesbrioche59/Belgique]

# 4. Créer la branche develop depuis main
git checkout -b develop

# 5. Créer les branches de fonctionnalités depuis develop
for branch in feat/setup-project feat/auth-users feat/dashboard-student feat/qcm-engine feat/exam-blanc; do
  git checkout -b "$branch" develop
done

# 6. Créer les branches par matière depuis develop
for subject in data/maths data/physique data/chimie data/biologie data/communication; do
  git checkout -b "$subject" develop
done

# 7. Revenir sur develop et tout envoyer sur GitHub d'un coup
git checkout develop
git push --all origin