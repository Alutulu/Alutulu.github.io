# Médias et dépôts

Les sources de `media-candidates/` sont ignorées par Git. Seules les copies listées ci-dessous sont servies depuis `public/media/`. Les photos et captures proviennent du PowerPoint corrigé communiqué par le propriétaire; les autorisations tierces restent à confirmer lorsque la provenance interne d’une image incorporée n’est pas précisée.

## Médias intégrés

| Projet | Fichier publié | Traitement |
| --- | --- | --- |
| BCN3D — Pilotage d’une imprimante industrielle | `public/media/bcn3d-idex-modes.png` | PNG sans perte; tableau des modes IDEX. Le titulaire des petites photos d’outils intégrées au tableau reste à confirmer avant déploiement. |
| BCN3D — Calibration XY assistée par caméra | `public/media/bcn3d-calibration-camera.webp`, `public/media/bcn3d-xy-calibration.png` | Photo WebP qualité 90 et capture PNG sans perte; dimensions conservées. La capture montre une image caméra et des coordonnées de réglage; confirmer qu’elles ne sont pas confidentielles. |
| Programmation bas niveau sur dsPIC | `public/media/dspic-board.webp` | Photo WebP qualité 90; dimensions conservées. |
| Suivi de visage sur Raspberry Pi | `public/media/raspberry-pi-camera.webp`, `public/media/raspberry-pi-electronics.webp` | Photos WebP qualité 90; dimensions conservées. |
| Navigation autonome — TARS | `public/media/tars-robot.webp` | Photo WebP qualité 90; dimensions conservées. |
| Challenge CHROBOT | `public/media/chrobot-installation.webp` | Photo WebP qualité 90; dimensions conservées; aucun visage identifiable visible. |

Les légendes, textes alternatifs FR/EN et aperçus des cartes sont définis dans `src/data/projects.ts`. Cliquer une image ouvre un dialogue natif agrandi; Échap et le bouton de fermeture permettent de le fermer.

## Médias exclus

| Source candidate | Motif d’exclusion |
| --- | --- |
| `bcn3d-printing/routines-impression.png` | La photo identifie une imprimante Intamsys FUNMAT PRO, pas l’Omega I60 de la fiche. |
| `ikos-booya/schema-ferroviaire.png` | Schéma détaillé de voies et signaux; risque de divulguer une topologie ferroviaire interne. |
| `ikos-ros2/integration-ros2.png` | Capture de supervision avec identifiant de train, position GNSS et données de circulation visibles. |
| `ikos-ros2/mesures-performance.png` | Graphique de mesures et seuils chiffrés non présents dans le contenu validé; résultats à confirmer avant publication. |
| `bizzdev/reconnaissance-plaque.png` | Plaque d’immatriculation lisible dans l’image. |
| `bizzdev/architecture-smartwaste.png` | Logos Angular, Angular Material, .NET et SQL Server intégrés; droits de réutilisation non documentés. |
| `dagoma/interface-cura.png` | Logos Dagoma/IMT et modèle de personnage Pokémon reconnaissable; droits non confirmés. |
| `drone/schema-communication.png` | Cliparts tiers sans provenance; le schéma mentionne aussi LoRa, absent des technologies validées. |
| `dspic/code-mplab.png` | Capture de code source et de l’espace projet IDE; autorisation de publication non confirmée. |

Les sources candidates restent localement disponibles pour validation; aucune de ces images exclues n’est copiée dans `public/media/`.

## Points restant à confirmer

- Confirmer les droits de republication des photos intégrées au tableau des modes IDEX BCN3D. Si l’autorisation n’est pas disponible, retirer `bcn3d-idex-modes.png` du site.
- Confirmer que la capture de calibration XY et les photographies d’équipements issues du PowerPoint sont publiables dans un portfolio public.
- Les autres exclusions ci-dessus restent hors du build tant que leurs problèmes de droits, de confidentialité ou de cohérence ne sont pas résolus.

## Dépôts publics vérifiés

| Projet | Dépôt | Vérification |
| --- | --- | --- |
| Suivi de visage sur Raspberry Pi | [Alutulu/ASEAI_PI](https://github.com/Alutulu/ASEAI_PI) | Public; README décrit le suivi d’un visage par caméra et le contrôle moteur par PWM. |
| Navigation autonome — TARS | [Alutulu/uvlarm-tars](https://github.com/Alutulu/uvlarm-tars) | Public; README décrit le TurtleBot, SLAM par LiDAR et détection d’objets par OpenCV. |
| Challenge CHROBOT | [Alutulu/challenge_CHROBOT](https://github.com/Alutulu/challenge_CHROBOT) | Public; README décrit le challenge TurtleBot et bras Niryo en équipe. |

Le dépôt public [Alutulu/uvamse](https://github.com/Alutulu/uvamse) a été vérifié mais n’est pas associé à une fiche : son README décrit un jeu de Taquin mobile. Aucun dépôt public correspondant n’a été identifié pour les autres projets. Le profil général reste [github.com/Alutulu](https://github.com/Alutulu).