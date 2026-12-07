# Portfolio — constitution

## Objectif
Portfolio technique public d'Arthur Mata, destiné aux entreprises qui demandent un portfolio pendant un recrutement. Il complète le CV en présentant les réalisations professionnelles et les projets académiques. Ce site ne vend pas de prestations et ne sert pas à construire une marque personnelle.

## Références et exactitude
- Le nouveau CONTENT.md remplace les anciennes descriptions et constitue la source de vérité pour les 12 fiches. En conserver les titres, rubriques, descriptions et technologies; le français fait foi pour la traduction anglaise.
- KMS (IKOS) n'est pas publié tant que son contenu n'a pas été validé séparément.
- Ne pas inventer de faits, métriques, résultats, motivations, qualités, dates, liens ou responsabilités. Les formulations FR et EN doivent rester équivalentes.
- Distinguer explicitement les stages, l'expérience professionnelle, les travaux en binôme et les projets collectifs. Pour TARS et CHROBOT, conserver la mention de contribution technique majeure sans attribuer seul le résultat collectif.
- Ne pas présenter les essais de communication comme une garantie de latence temps réel, ni l'environnement SIL4 comme une certification personnelle. Ne pas revendiquer STM32; le TP documenté utilise un dsPIC.
- E-mail, LinkedIn, CV et tout autre renseignement non confirmé restent absents.

## Contenu
La page d'accueil commence par cette présentation : Arthur Mata; Ingénieur logiciel; Systèmes embarqués · Robotique · Logiciels industriels; diplôme d'IMT Nord Europe en 2025 avec spécialisation informatique et systèmes embarqués; poste actuel d'ingénieur consultant informatique chez IKOS Consulting; objet du portfolio.

Elle comporte ensuite cinq sections, dans cet ordre :
1. Réalisations professionnelles : BCN3D — Pilotage d'une imprimante industrielle; BCN3D — Calibration XY assistée par caméra; IKOS — Simulation ferroviaire BOO-YA; IKOS — Interopérabilité avec ROS 2; IKOS / Siemens Mobility — Validation de systèmes ferroviaires; BizzDev — Reconnaissance de plaques et vision; Dagoma — Modernisation de Cura by Dagoma.
2. Projets académiques : Programmation bas niveau sur dsPIC; Suivi de visage sur Raspberry Pi; Télécommunication avec un drone; Navigation autonome — TARS; Challenge CHROBOT.
3. Parcours professionnel et formation.
4. Compétences techniques, sans jauges ni niveaux chiffrés.
5. Contact, limité aux coordonnées validées; GitHub public peut être utilisé.
- Afficher ces 12 entrées comme deux groupes exhaustifs, sans sélection de trois projets. D'autres projets ne seront ajoutés qu'après validation de leur contenu.
- Les 12 fiches reprennent les rubriques détaillées de CONTENT.md; ne pas ajouter d'informations aux textes fournis. KMS reste absent du site jusqu'à validation séparée.

## Architecture
- React, TypeScript strict, Vite, Tailwind CSS, Lucide React, npm et lockfile. Node.js 20.19.5 est la version de développement et de build; sélectionner des dépendances compatibles.
- Site statique, base Vite `/`, aucun backend, aucune API et aucun tracking.
- Utiliser HashRouter pour les URL GitHub Pages (`/#/fr`, `/#/en`, `/#/fr/projects/bcn3d-printer-control`). La racine affiche le français. Les liens directs, rechargements et ancres doivent fonctionner; ne pas ajouter de routes History API sans génération statique.
- Données de projets typées et séparées du rendu; identifiant stable, catégorie professionnelle/académique, organisation, période si connue, rôle, textes FR/EN, technologies et média facultatif. Ne pas dupliquer les pages par langue. Le sélecteur conserve la fiche courante et met à jour l'attribut `html lang`.
- Composants de cartes conçus pour recevoir une vraie photo ou capture approuvée. Aucun emplacement vide, fausse illustration ou visuel décoratif.

## Interface et accessibilité
- Langage simple, descriptif et factuel; titres explicites. Aucun slogan, argumentaire commercial, appel à vendre, statistique promotionnelle ou animation décorative.
- Supprimer les grands bandeaux, schémas génériques et décorations techniques non informatives. Palette actuelle bleu nuit/turquoise/fond clair conservable si elle sert la lisibilité.
- Réduire les espacements verticaux, harmoniser marges et alignements, permettre un accès rapide aux informations. Cartes sobres, denses et adaptables aux médias réels.
- Responsive dès 360 px, navigation clavier, focus visible, titres sémantiques, textes alternatifs, images responsives et respect de `prefers-reduced-motion`.
- Aucun formulaire factice, lien vide ou contenu placeholder visible. Pas de photo de profil obligatoire.

## Médias, confidentialité et historique
- Ne récupérer aucune image externe. Publier uniquement des médias explicitement approuvés; tenir MEDIA.md (fichier, provenance, titulaire/licence, attribution, autorisation, statut). En cas de doute, omettre le média.
- Ne jamais publier rapports de stage, présentations complètes, CV privés, coordonnées non autorisées, données clients, secrets, captures internes ou plaques identifiables, y compris hors de `dist`.
- Conserver les anciens fichiers HTML/CSS/JS/Sass, images et polices jusqu'à validation du nouveau site et accord explicite de nettoyage. Ne pas réutiliser leur code ou leurs médias sans validation des droits; ne pas les copier dans `public/`.

## GitHub Pages et opérations
- GitHub Actions : `npm ci`, typecheck, lint, build, upload de `dist`, déploiement Pages. Les PR et branches de travail valident sans publier; seuls `main` ou un déclenchement manuel autorisé depuis `main` déploient.
- Permissions minimales (`pages: write`, `id-token: write`) et environnement `github-pages`; le réglage Pages Source = GitHub Actions est manuel.
- Aucun commit, push, merge, déploiement, changement de réglage distant ou suppression de fichier historique sans accord explicite. Ne jamais écraser les changements locaux.
- Traiter une phase à la fois, mettre à jour TODO.md uniquement pour des contrôles réellement terminés et rapporter les commandes et résultats observés.
