# Plan de réalisation

Traiter une phase à la fois. Cocher uniquement ce qui est effectivement terminé et vérifié. Maintenir le français et l'anglais équivalents dans les phases 1–2; pour les fiches détaillées, intégrer d'abord la version française puis sa traduction anglaise. Ne pas bloquer sur les médias.

## 0 — Préparation (10 min)
- [x] Vérifier git status, branche de travail et version Node/npm; préserver main.
- [x] Lire CONSTITUTION.md, CONTENT.md et instructions Copilot; identifier les conflits avec les fichiers existants (index.html notamment).
- [x] Proposer liste précise des fichiers historiques à retirer/remplacer; attendre accord avant suppression ou remplacement.

## 1 — Socle (20 min)
- [x] Initialiser Vite React TS sans écraser les documents de référence; Tailwind, Lucide, HashRouter; lockfile, .gitignore et Node 20.19.5.
- [x] Scripts dev, build, preview, lint, typecheck; vérifier build.
- [x] Structure src/components, src/pages, src/data, src/i18n; navigation FR/EN et fiches par slug.

## 2 — Accueil et design (30 min)
- [x] Présentation factuelle sans grand bandeau, slogan ni schéma générique; navigation claire FR/EN.
- [x] Afficher les 7 réalisations professionnelles et 5 projets académiques, sans sélection limitée; cartes sobres avec média réel facultatif.
- [x] Parcours, compétences, contact, fiches résumées et 404; distinguer les projets collectifs.
- [x] Vérifier navigation clavier, desktop et mobile dès 360 px, sans débordement horizontal.

## 3 — Contenu (40 min)
- [x] Intégrer les 12 fiches détaillées FR/EN depuis le nouveau CONTENT.md; ne pas ajouter d'affirmations.
- [x] Vérifier les repositories publics et leur correspondance avant ajout des liens; à défaut lien général GitHub.
- [x] Utiliser uniquement le GitHub confirmé dans CONTENT.md; omettre e-mail, LinkedIn et CV non confirmés.

## 4 — Médias (30 min, non bloquant)
- [x] Créer MEDIA.md et lister les médias candidats, sources intégrées et exclusions.
- [x] Intégrer les médias retenus, optimiser sans perte les schémas/captures et en WebP haute qualité les photos, conserver proportions.
- [ ] Confirmer les droits des photos intégrées au tableau IDEX et la confidentialité de la capture de calibration avant déploiement.
- [x] Ne pas créer d'illustrations génériques ni d'emplacements vides; un schéma n'est envisageable que s'il représente fidèlement un fonctionnement confirmé et porte une légende explicite.

## 5 — Qualité (20 min)
- [ ] npm ci.
- [x] npm run lint, npm run typecheck, npm run build; corriger erreurs.
- [x] Tester navigation, filtres éventuels, langue, URL directes et rechargement, liens, images, mobile 360/390 px et desktop.
- [ ] Vérifier titre, description, favicon, accessibilité et console navigateur; vérifier dist sans documents internes ni médias non validés.
- [ ] README avec commandes et procédure d'ajout de projet/média.

## 6 — Publication (20 min)
- [ ] Préparer workflow validation PR et publication main; vérifier YAML.
- [ ] Présenter diff et liste des fichiers à supprimer; accord explicite avant commit/push/merge.
- [ ] Propriétaire : Settings > Pages > Source > GitHub Actions, puis fusion vers main et contrôle du workflow.
- [ ] Vérifier https://alutulu.github.io/ en navigation privée, mobile, liens directs et langue anglaise. Ne déclarer publié qu'après vérification.

## Après lancement
- [ ] Enrichir les fiches, ajouter médias autorisés et projets secondaires (association, algorithmique, station météo) après validation du contenu.
