# Contenu du portfolio

## Règles d'intégration

Ce fichier remplace les anciennes descriptions. Conserver les titres, le sens et les rubriques ci-dessous. Les textes français sont la référence ; produire une traduction anglaise fidèle, sans enrichissement promotionnel. Chaque réalisation possède sa propre fiche. Les indications de sources et de médias servent à préparer le site, pas à afficher des notes de travail au public. Ne publier que les illustrations autorisées et les liens vérifiés. Ne pas inventer de résultats, de dates ou de contributions. Conserver la structure d'accueil actuellement validée.

## Présentation

Arthur Mata — Ingénieur logiciel

Systèmes embarqués · Robotique · Logiciels industriels

Diplômé d’IMT Nord Europe en 2025, spécialisation informatique et systèmes embarqués. Actuellement ingénieur consultant informatique chez IKOS Consulting.

Ce portfolio présente mes réalisations professionnelles et mes projets académiques.

GitHub : https://github.com/Alutulu

## Réalisations professionnelles

### Pilotage d’une imprimante industrielle
- Entreprise : BCN3D
- Période : avril – août 2024
- Sous-titre : Omega I60 · Stage en développement embarqué
- Résumé : Refonte des routines de début, de fin et de changement de tête d’impression.

**Contexte** : Deux têtes indépendantes et cinq modes d’impression IDEX.

**Contributions** : Refonte des routines de début, de fin et de changement de tête.

**Intégration** : Débogage sur machine, analyse du firmware Marlin et échanges G-code.

Technologies : C++, Qt, Linux embarqué, D-Bus, Marlin.

Média à préparer : illustration issue de la soutenance BCN3D.

### Calibration XY assistée par caméra
- Entreprise : BCN3D
- Période : avril – août 2024
- Sous-titre : Alignement des deux têtes d’impression
- Résumé : Interface QML et logique C++ permettant d’ajuster l’alignement mécanique à partir d’une image caméra.

**Problème** : Compenser le décalage mécanique entre les têtes.

**Solution** : Interface QML et logique C++ permettant à l’utilisateur d’ajuster la position.

**Validation** : Essais sur imprimante réelle, déplacement précis à l’aide de l’image caméra.

Technologies : C++, Qt / QML, Linux, intégration matériel / logiciel.

Média à préparer : soutenance BCN3D, diapositive 17.

### Simulation ferroviaire BOO-YA
- Entreprise : IKOS Consulting
- Période : mars – août 2025
- Sous-titre : Projet de fin d’études · Modularité logicielle
- Résumé : Refonte modulaire en Python du simulateur et de sa communication interne.

**Objectif** : Limiter les effets de bord lors de l’ajout de fonctionnalités.

**Contributions** : Refonte modulaire en Python, interfaces métier et communication publish/subscribe.

**Application** : Interface graphique, supervision de simulation et distribution du logiciel.

Technologies : Python, CustomTkinter, Linux, Git.

Média à préparer : soutenance IKOS.

### Interopérabilité avec ROS2
- Entreprise : IKOS Consulting
- Période : mars – août 2025
- Sous-titre : Communication entre composants de simulation
- Résumé : Adaptateurs entre les messages BOO-YA et les topics ROS2.

**Architecture** : Système interne de publication et d’abonnement aux messages.

**Adaptation** : Interfaces logicielles entre les messages BOO-YA et les topics ROS2.

**Évaluation** : Étude de faisabilité et essais de performance de communication.

Technologies : Python, ROS2, Pub/sub, simulation.

Média à préparer : soutenance IKOS.

### Validation de systèmes ferroviaires
- Entreprise : IKOS / Siemens Mobility
- Sous-titre : CBTC · Environnement de développement critique SIL4
- Résumé : Développement et maintenance d’outils de validation de systèmes CBTC.

**Outils** : Développement et maintenance d’outils C++ et Java.

**Automatisation** : Tests de non-régression et analyse d’anomalies en Python et C++.

**Fiabilité** : Intégration des outils de validation dans les pipelines CI/CD.

Technologies : C++, Java, Python, tests, CI/CD.

### Reconnaissance de plaques et vision
- Entreprise : BizzDev
- Période : mai – août 2023
- Sous-titre : SmartWaste · Stage en développement logiciel
- Résumé : Intégration d’une API de reconnaissance de plaques et essais de modèles de vision avec caméra.

**Objectif** : Intégrer une API de reconnaissance de plaques à une application existante.

**Contributions** : Backend C#/.NET, interfaces Angular et données SQL Server.

**Vision et tests** : Entraînement de modèles en Python et essais fonctionnels avec caméra.

Technologies : C#, ASP.NET, Angular, SQL Server, Python.

Média à préparer : poster de stage BizzDev.

### Modernisation de Cura by Dagoma
- Entreprise : Dagoma
- Période : mai – juillet 2022
- Sous-titre : Logiciel open source de préparation d’impression 3D
- Résumé : Contribution à la migration de Python 2 vers Python 3 et à la maintenance de Cura by Dagoma.

**Contexte** : Application existante de slicing et de visualisation 3D.

**Contribution** : Migration de Python 2 vers Python 3 et maintenance du logiciel.

**Méthode** : Travail collaboratif et application de Scrum.

Technologies : Python, Git, OpenGL.

Média à préparer : soutenance Dagoma.

## Projets académiques

### Programmation bas niveau sur dsPIC
- Établissement : IMT Nord Europe
- Sous-titre : Carte Microchip dsPIC30F4013 · Travail en binôme
- Résumé : Configuration de périphériques et communications sur microcontrôleur.

**Registres et interruptions** : Configuration des périphériques, timers et interruptions matérielles.

**Communications** : UART, SPI, acquisition analogique et commande d’un afficheur LCD.

**Validation** : Lecture de datasheets, compilation et débogage sur carte avec MPLAB.

Technologies : C, dsPIC, UART, SPI, ADC, MPLAB.

Médias à préparer : photos du TP (carte et IDE).

### Suivi de visage sur Raspberry Pi
- Établissement : IMT Nord Europe
- Sous-titre : Asservissement de l’orientation d’une caméra
- Résumé : Détection de visage par cascade de Haar et commande de l’orientation d’une caméra.

**Perception** : Acquisition d’images et détection de visage avec une cascade de Haar.

**Commande** : Pilotage de la vitesse par PWM et du sens de rotation par GPIO.

**Intégration** : Moteur, pont en H, caméra et logiciel C/Python compilé avec CMake.

Technologies : C, Python, OpenCV, GPIO, PWM, CMake.

Lien à préparer : dépôt GitHub correspondant, après vérification.

### Télécommunication avec un drone
- Établissement : IMT Nord Europe
- Sous-titre : Commande à distance d’une charge utile · Projet collectif
- Résumé : Commande à distance d’électrovannes depuis une station au sol.

**Besoin** : Commander des électrovannes depuis une station au sol.

**Architecture** : Interface web locale, Raspberry Pi et liaison radio vers le microcontrôleur.

**Intégration** : Étude et mise en œuvre du système de commande, essais pneumatiques.

Technologies : Arduino, Raspberry Pi, XBee, interface web.

Média à préparer : présentation Drone-Payload.

### Navigation autonome — TARS
- Établissement : IMT Nord Europe
- Sous-titre : Projet ROS2 · Contribution technique majeure
- Résumé : Cartographie SLAM et navigation autonome avec ROS2.

**Perception** : Exploitation du LiDAR et détection d’objets par caméra.

**Navigation** : Cartographie SLAM et navigation autonome avec Nav2.

**Intégration** : Nœuds ROS2, topics et configurations de simulation et robot réel.

Technologies : ROS2, Python, OpenCV, LiDAR, SLAM, Nav2.

Lien à préparer : dépôt GitHub correspondant, après vérification.

### Challenge CHROBOT
- Établissement : IMT Nord Europe
- Sous-titre : Projet collectif · Contribution technique majeure
- Résumé : Navigation d’un TurtleBot, pilotage d’un bras Niryo et coordination des actions robotiques.

**Mobilité** : Navigation d’un TurtleBot dans son environnement.

**Manipulation** : Pilotage d’un bras Niryo à six axes.

**Perception** : Vision par ordinateur et coordination des actions robotiques.

Technologies : ROS2, Python, OpenCV, Nav2.

Lien à préparer : dépôt GitHub correspondant, après vérification. La présentation originale mentionne https://arts.wp.imt.fr pour une illustration ; ne pas la republier sans vérifier les droits.

## Complément à valider avant publication

KMS (IKOS) ne figure pas dans le PDF corrigé. Préparer une fiche distincte, mais ne pas la publier avant validation de son contenu : application interactive de visualisation de compétences et de consultants, React, TypeScript, D3.js, Electron, Capacitor. Ne pas inventer de dates ni de résultats.

## Parcours professionnel et formation

Conserver le parcours de l’accueil validé :
- Depuis septembre 2025 : IKOS Consulting — Ingénieur consultant informatique.
- Mars – août 2025 : IKOS Consulting — Stage de fin d’études.
- Avril – août 2024 : BCN3D — Stage en développement embarqué.
- Mai – août 2023 : BizzDev — Stage en développement logiciel.
- Mai – juillet 2022 : Dagoma — Stage en développement logiciel.
- 2020–2025 : IMT Nord Europe — Diplôme d’ingénieur, informatique et systèmes embarqués.

## Compétences techniques

- Langages : C, C++, Python, C#, Java.
- Interfaces et applications : Qt / QML, .NET, React, TypeScript, Electron.
- Systèmes et outils : Linux, ROS2, Git, CMake, qmake, tests, CI/CD.
- Vision et données : OpenCV, OpenGL, SQL Server.
- Embarqué (pratique académique) : dsPIC, Arduino, UART, SPI, ADC, PWM, GPIO.

## Contact

GitHub : https://github.com/Alutulu

Ajouter LinkedIn et une adresse de contact uniquement après confirmation des coordonnées à publier.
