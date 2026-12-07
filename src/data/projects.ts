export type Locale = 'fr' | 'en'
export type ProjectSection = 'professional' | 'academic'
export type LocalizedText = Record<Locale, string>
export type ProjectMedia = {
  src: string
  alt: LocalizedText
  caption: LocalizedText
}

export type Project = {
  slug: string
  section: ProjectSection
  title: LocalizedText
  organization: string
  period?: LocalizedText
  subtitle: LocalizedText
  summary: LocalizedText
  details: readonly {
    heading: LocalizedText
    body: LocalizedText
  }[]
  technologies: readonly LocalizedText[]
  repositoryUrl?: string
  media?: readonly ProjectMedia[]
}

export const projects: readonly Project[] = [
  {
    slug: 'bcn3d-printer-control',
    section: 'professional',
    title: { fr: 'Pilotage d’une imprimante industrielle', en: 'Control of an industrial 3D printer' },
    organization: 'BCN3D',
    period: { fr: 'avril – août 2024', en: 'April – August 2024' },
    subtitle: { fr: 'Omega I60 · Stage en développement embarqué', en: 'Omega I60 · Embedded software internship' },
    summary: {
      fr: 'Refonte des routines de début, de fin et de changement de tête d’impression.',
      en: 'Refactored print start, end and toolhead-change routines.',
    },
    details: [
      {
        heading: { fr: 'Contexte', en: 'Context' },
        body: { fr: 'Deux têtes indépendantes et cinq modes d’impression IDEX.', en: 'Two independent toolheads and five IDEX printing modes.' },
      },
      {
        heading: { fr: 'Contributions', en: 'Contributions' },
        body: { fr: 'Refonte des routines de début, de fin et de changement de tête.', en: 'Refactored the start, end and toolhead-change routines.' },
      },
      {
        heading: { fr: 'Intégration', en: 'Integration' },
        body: { fr: 'Débogage sur machine, analyse du firmware Marlin et échanges G-code.', en: 'Debugging on the machine, analysis of the Marlin firmware and G-code exchanges.' },
      },
    ],
    technologies: [
      { fr: 'C++', en: 'C++' },
      { fr: 'Qt', en: 'Qt' },
      { fr: 'Linux embarqué', en: 'Embedded Linux' },
      { fr: 'D-Bus', en: 'D-Bus' },
      { fr: 'Marlin', en: 'Marlin' },
    ],
    media: [
      {
        src: '/media/bcn3d-idex-modes.png',
        alt: {
          fr: 'Tableau des cinq modes d’impression IDEX avec schémas et photos des têtes.',
          en: 'Table of the five IDEX printing modes with diagrams and photos of the print heads.',
        },
        caption: {
          fr: 'Modes d’impression de l’Omega I60.',
          en: 'Omega I60 printing modes.',
        },
      },
    ],
  },
  {
    slug: 'bcn3d-xy-calibration',
    section: 'professional',
    title: { fr: 'Calibration XY assistée par caméra', en: 'Camera-assisted XY calibration' },
    organization: 'BCN3D',
    period: { fr: 'avril – août 2024', en: 'April – August 2024' },
    subtitle: { fr: 'Alignement des deux têtes d’impression', en: 'Alignment of the two print heads' },
    summary: {
      fr: 'Interface QML et logique C++ permettant d’ajuster l’alignement mécanique à partir d’une image caméra.',
      en: 'A QML interface and C++ logic for adjusting mechanical alignment from a camera image.',
    },
    details: [
      {
        heading: { fr: 'Problème', en: 'Problem' },
        body: { fr: 'Compenser le décalage mécanique entre les têtes.', en: 'Compensate for the mechanical offset between the print heads.' },
      },
      {
        heading: { fr: 'Solution', en: 'Solution' },
        body: { fr: 'Interface QML et logique C++ permettant à l’utilisateur d’ajuster la position.', en: 'A QML interface and C++ logic allowing the user to adjust the position.' },
      },
      {
        heading: { fr: 'Validation', en: 'Validation' },
        body: { fr: 'Essais sur imprimante réelle, déplacement précis à l’aide de l’image caméra.', en: 'Tests on a physical printer, with precise movement using the camera image.' },
      },
    ],
    technologies: [
      { fr: 'C++', en: 'C++' },
      { fr: 'Qt / QML', en: 'Qt / QML' },
      { fr: 'Linux', en: 'Linux' },
      { fr: 'Intégration matériel / logiciel', en: 'Hardware / software integration' },
    ],
    media: [
      {
        src: '/media/bcn3d-calibration-camera.webp',
        alt: {
          fr: 'Caméra installée près des têtes d’impression.',
          en: 'Camera mounted near the print heads.',
        },
        caption: {
          fr: 'Caméra utilisée pour la calibration XY.',
          en: 'Camera used for XY calibration.',
        },
      },
      {
        src: '/media/bcn3d-xy-calibration.png',
        alt: {
          fr: 'Interface de réglage XY affichant l’image de la caméra.',
          en: 'XY adjustment interface showing the camera image.',
        },
        caption: {
          fr: 'Interface de calibration XY.',
          en: 'XY calibration interface.',
        },
      },
    ],
  },
  {
    slug: 'ikos-booya-simulation',
    section: 'professional',
    title: { fr: 'Simulation ferroviaire BOO-YA', en: 'BOO-YA rail simulation' },
    organization: 'IKOS Consulting',
    period: { fr: 'mars – août 2025', en: 'March – August 2025' },
    subtitle: { fr: 'Projet de fin d’études · Modularité logicielle', en: 'Final-year project · Software modularity' },
    summary: {
      fr: 'Refonte modulaire en Python du simulateur et de sa communication interne.',
      en: 'Modular redesign of the simulator and its internal communication in Python.',
    },
    details: [
      {
        heading: { fr: 'Objectif', en: 'Objective' },
        body: { fr: 'Limiter les effets de bord lors de l’ajout de fonctionnalités.', en: 'Limit side effects when adding features.' },
      },
      {
        heading: { fr: 'Contributions', en: 'Contributions' },
        body: { fr: 'Refonte modulaire en Python, interfaces métier et communication publish/subscribe.', en: 'Modular redesign in Python, domain interfaces and publish/subscribe communication.' },
      },
      {
        heading: { fr: 'Application', en: 'Application' },
        body: { fr: 'Interface graphique, supervision de simulation et distribution du logiciel.', en: 'Graphical interface, simulation supervision and software distribution.' },
      },
    ],
    technologies: [
      { fr: 'Python', en: 'Python' },
      { fr: 'CustomTkinter', en: 'CustomTkinter' },
      { fr: 'Linux', en: 'Linux' },
      { fr: 'Git', en: 'Git' },
    ],
  },
  {
    slug: 'ikos-booya-ros2',
    section: 'professional',
    title: { fr: 'Interopérabilité avec ROS2', en: 'ROS 2 interoperability' },
    organization: 'IKOS Consulting',
    period: { fr: 'mars – août 2025', en: 'March – August 2025' },
    subtitle: { fr: 'Communication entre composants de simulation', en: 'Communication between simulation components' },
    summary: {
      fr: 'Adaptateurs entre les messages BOO-YA et les topics ROS2.',
      en: 'Adapters between BOO-YA messages and ROS 2 topics.',
    },
    details: [
      {
        heading: { fr: 'Architecture', en: 'Architecture' },
        body: { fr: 'Système interne de publication et d’abonnement aux messages.', en: 'Internal publish/subscribe messaging system.' },
      },
      {
        heading: { fr: 'Adaptation', en: 'Adaptation' },
        body: { fr: 'Interfaces logicielles entre les messages BOO-YA et les topics ROS2.', en: 'Software interfaces between BOO-YA messages and ROS 2 topics.' },
      },
      {
        heading: { fr: 'Évaluation', en: 'Evaluation' },
        body: { fr: 'Étude de faisabilité et essais de performance de communication.', en: 'Feasibility study and communication performance tests.' },
      },
    ],
    technologies: [
      { fr: 'Python', en: 'Python' },
      { fr: 'ROS2', en: 'ROS 2' },
      { fr: 'Pub/sub', en: 'Pub/sub' },
      { fr: 'Simulation', en: 'Simulation' },
    ],
  },
  {
    slug: 'siemens-rail-validation',
    section: 'professional',
    title: { fr: 'Validation de systèmes ferroviaires', en: 'Railway systems validation' },
    organization: 'IKOS / Siemens Mobility',
    subtitle: { fr: 'CBTC · Environnement de développement critique SIL4', en: 'CBTC · SIL4 critical development environment' },
    summary: {
      fr: 'Développement et maintenance d’outils C++ et Java pour la validation de systèmes CBTC, avec tests de non-régression.',
      en: 'Development and maintenance of tools for validating CBTC systems.',
    },
    details: [
      {
        heading: { fr: 'Outils', en: 'Tools' },
        body: { fr: 'Développement et maintenance d’outils C++ et Java.', en: 'Development and maintenance of C++ and Java tools.' },
      },
      {
        heading: { fr: 'Automatisation', en: 'Automation' },
        body: { fr: 'Tests de non-régression et analyse d’anomalies en Python et C++.', en: 'Regression testing and anomaly analysis in Python and C++.' },
      },
      {
        heading: { fr: 'Fiabilité', en: 'Reliability' },
        body: { fr: 'Intégration des outils de validation dans les pipelines CI/CD.', en: 'Integration of validation tools into CI/CD pipelines.' },
      },
    ],
    technologies: [
      { fr: 'C++', en: 'C++' },
      { fr: 'Java', en: 'Java' },
      { fr: 'Python', en: 'Python' },
      { fr: 'Tests', en: 'Testing' },
      { fr: 'CI/CD', en: 'CI/CD' },
    ],
  },
  {
    slug: 'bizzdev-smartwaste-vision',
    section: 'professional',
    title: { fr: 'Reconnaissance de plaques et vision', en: 'Plate recognition and computer vision' },
    organization: 'BizzDev',
    period: { fr: 'mai – août 2023', en: 'May – August 2023' },
    subtitle: { fr: 'SmartWaste · Stage en développement logiciel', en: 'SmartWaste · Software development internship' },
    summary: {
      fr: 'Intégration d’une API de reconnaissance de plaques et essais de modèles de vision avec caméra.',
      en: 'Integration of a plate-recognition API and testing of computer-vision models with a camera.',
    },
    details: [
      {
        heading: { fr: 'Objectif', en: 'Objective' },
        body: { fr: 'Intégrer une API de reconnaissance de plaques à une application existante.', en: 'Integrate a plate-recognition API into an existing application.' },
      },
      {
        heading: { fr: 'Contributions', en: 'Contributions' },
        body: { fr: 'Backend C#/.NET, interfaces Angular et données SQL Server.', en: 'C#/.NET backend, Angular interfaces and SQL Server data.' },
      },
      {
        heading: { fr: 'Vision et tests', en: 'Computer vision and testing' },
        body: { fr: 'Entraînement de modèles en Python et essais fonctionnels avec caméra.', en: 'Model training in Python and functional tests with a camera.' },
      },
    ],
    technologies: [
      { fr: 'C#', en: 'C#' },
      { fr: 'ASP.NET', en: 'ASP.NET' },
      { fr: 'Angular', en: 'Angular' },
      { fr: 'SQL Server', en: 'SQL Server' },
      { fr: 'Python', en: 'Python' },
    ],
  },
  {
    slug: 'dagoma-cura',
    section: 'professional',
    title: { fr: 'Modernisation de Cura by Dagoma', en: 'Modernising Cura by Dagoma' },
    organization: 'Dagoma',
    period: { fr: 'mai – juillet 2022', en: 'May – July 2022' },
    subtitle: { fr: 'Logiciel open source de préparation d’impression 3D', en: 'Open-source 3D-print preparation software' },
    summary: {
      fr: 'Contribution à la migration de Python 2 vers Python 3 et à la maintenance de Cura by Dagoma.',
      en: 'Contributed to the Python 2 to Python 3 migration and maintenance of Cura by Dagoma.',
    },
    details: [
      {
        heading: { fr: 'Contexte', en: 'Context' },
        body: { fr: 'Application existante de slicing et de visualisation 3D.', en: 'Existing application for slicing and 3D visualisation.' },
      },
      {
        heading: { fr: 'Contribution', en: 'Contribution' },
        body: { fr: 'Migration de Python 2 vers Python 3 et maintenance du logiciel.', en: 'Python 2 to Python 3 migration and software maintenance.' },
      },
      {
        heading: { fr: 'Méthode', en: 'Method' },
        body: { fr: 'Travail collaboratif et application de Scrum.', en: 'Collaborative work using Scrum.' },
      },
    ],
    technologies: [
      { fr: 'Python', en: 'Python' },
      { fr: 'Git', en: 'Git' },
      { fr: 'OpenGL', en: 'OpenGL' },
      { fr: 'Scrum', en: 'Scrum' },
    ],
  },
  {
    slug: 'dspic-low-level',
    section: 'academic',
    title: { fr: 'Programmation bas niveau sur dsPIC', en: 'Low-level programming on dsPIC' },
    organization: 'IMT Nord Europe',
    subtitle: { fr: 'Carte Microchip dsPIC30F4013 · Travail en binôme', en: 'Microchip dsPIC30F4013 board · Pair work' },
    summary: {
      fr: 'Configuration de périphériques et communications sur microcontrôleur.',
      en: 'Configuration of microcontroller peripherals and communications.',
    },
    details: [
      {
        heading: { fr: 'Registres et interruptions', en: 'Registers and interrupts' },
        body: { fr: 'Configuration des périphériques, timers et interruptions matérielles.', en: 'Configuration of peripherals, timers and hardware interrupts.' },
      },
      {
        heading: { fr: 'Communications', en: 'Communications' },
        body: { fr: 'UART, SPI, acquisition analogique et commande d’un afficheur LCD.', en: 'UART, SPI, analogue acquisition and control of an LCD.' },
      },
      {
        heading: { fr: 'Validation', en: 'Validation' },
        body: { fr: 'Lecture de datasheets, compilation et débogage sur carte avec MPLAB.', en: 'Reading datasheets, compiling and debugging on the board with MPLAB.' },
      },
    ],
    technologies: [
      { fr: 'C', en: 'C' },
      { fr: 'dsPIC', en: 'dsPIC' },
      { fr: 'UART', en: 'UART' },
      { fr: 'SPI', en: 'SPI' },
      { fr: 'ADC', en: 'ADC' },
      { fr: 'MPLAB', en: 'MPLAB' },
    ],
    media: [
      {
        src: '/media/dspic-board.webp',
        alt: {
          fr: 'Carte Microchip dsPIC30F4013 utilisée pour les travaux pratiques.',
          en: 'Microchip dsPIC30F4013 board used for the practical coursework.',
        },
        caption: {
          fr: 'Carte dsPIC30F4013.',
          en: 'dsPIC30F4013 board.',
        },
      },
    ],
  },
  {
    slug: 'raspberry-pi-face-tracking',
    section: 'academic',
    title: { fr: 'Suivi de visage sur Raspberry Pi', en: 'Face tracking on Raspberry Pi' },
    organization: 'IMT Nord Europe',
    subtitle: { fr: 'Asservissement de l’orientation d’une caméra', en: 'Camera orientation control' },
    summary: {
      fr: 'Détection de visage par cascade de Haar et commande de l’orientation d’une caméra.',
      en: 'Face detection using a Haar cascade and camera orientation control.',
    },
    details: [
      {
        heading: { fr: 'Perception', en: 'Perception' },
        body: { fr: 'Acquisition d’images et détection de visage avec une cascade de Haar.', en: 'Image acquisition and face detection using a Haar cascade.' },
      },
      {
        heading: { fr: 'Commande', en: 'Control' },
        body: { fr: 'Pilotage de la vitesse par PWM et du sens de rotation par GPIO.', en: 'Speed control using PWM and rotation direction using GPIO.' },
      },
      {
        heading: { fr: 'Intégration', en: 'Integration' },
        body: { fr: 'Moteur, pont en H, caméra et logiciel C/Python compilé avec CMake.', en: 'Motor, H-bridge, camera and C/Python software built with CMake.' },
      },
    ],
    technologies: [
      { fr: 'C', en: 'C' },
      { fr: 'Python', en: 'Python' },
      { fr: 'OpenCV', en: 'OpenCV' },
      { fr: 'CMake', en: 'CMake' },
    ],
    repositoryUrl: 'https://github.com/Alutulu/ASEAI_PI',
    media: [
      {
        src: '/media/raspberry-pi-camera.webp',
        alt: {
          fr: 'Montage d’une caméra avec un Raspberry Pi.',
          en: 'Camera assembly with a Raspberry Pi.',
        },
        caption: {
          fr: 'Caméra reliée au Raspberry Pi.',
          en: 'Camera connected to the Raspberry Pi.',
        },
      },
      {
        src: '/media/raspberry-pi-electronics.webp',
        alt: {
          fr: 'Moteur et composants électroniques du système.',
          en: 'Motor and electronic components of the system.',
        },
        caption: {
          fr: 'Moteur et électronique de commande.',
          en: 'Motor and control electronics.',
        },
      },
    ],
  },
  {
    slug: 'drone-telecommunication',
    section: 'academic',
    title: { fr: 'Télécommunication avec un drone', en: 'Drone telecommunications' },
    organization: 'IMT Nord Europe',
    subtitle: { fr: 'Commande à distance d’une charge utile · Projet collectif', en: 'Remote payload control · Team project' },
    summary: {
      fr: 'Commande à distance d’électrovannes depuis une station au sol.',
      en: 'Remote control of solenoid valves from a ground station.',
    },
    details: [
      {
        heading: { fr: 'Besoin', en: 'Requirement' },
        body: { fr: 'Commander des électrovannes depuis une station au sol.', en: 'Control solenoid valves from a ground station.' },
      },
      {
        heading: { fr: 'Architecture', en: 'Architecture' },
        body: { fr: 'Interface web locale, Raspberry Pi et liaison radio vers le microcontrôleur.', en: 'Local web interface, Raspberry Pi and radio link to the microcontroller.' },
      },
      {
        heading: { fr: 'Intégration', en: 'Integration' },
        body: { fr: 'Étude et mise en œuvre du système de commande, essais pneumatiques.', en: 'Study and implementation of the control system, with pneumatic tests.' },
      },
    ],
    technologies: [
      { fr: 'Arduino', en: 'Arduino' },
      { fr: 'Raspberry Pi', en: 'Raspberry Pi' },
      { fr: 'XBee', en: 'XBee' },
      { fr: 'Interface web', en: 'Web interface' },
    ],
  },
  {
    slug: 'tars-autonomous-navigation',
    section: 'academic',
    title: { fr: 'Navigation autonome — TARS', en: 'Autonomous navigation — TARS' },
    organization: 'IMT Nord Europe',
    subtitle: { fr: 'Projet ROS2 · Contribution technique majeure', en: 'ROS 2 project · Major technical contribution' },
    summary: {
      fr: 'Cartographie SLAM et navigation autonome avec ROS2.',
      en: 'SLAM mapping and autonomous navigation with ROS 2.',
    },
    details: [
      {
        heading: { fr: 'Perception', en: 'Perception' },
        body: { fr: 'Exploitation du LiDAR et détection d’objets par caméra.', en: 'Use of LiDAR and camera-based object detection.' },
      },
      {
        heading: { fr: 'Navigation', en: 'Navigation' },
        body: { fr: 'Cartographie SLAM et navigation autonome avec Nav2.', en: 'SLAM mapping and autonomous navigation with Nav2.' },
      },
      {
        heading: { fr: 'Intégration', en: 'Integration' },
        body: { fr: 'Nœuds ROS2, topics et configurations de simulation et robot réel.', en: 'ROS 2 nodes, topics and configurations for simulation and the physical robot.' },
      },
    ],
    technologies: [
      { fr: 'ROS 2', en: 'ROS 2' },
      { fr: 'Python', en: 'Python' },
      { fr: 'OpenCV', en: 'OpenCV' },
      { fr: 'Nav2 / SLAM', en: 'Nav2 / SLAM' },
    ],
    repositoryUrl: 'https://github.com/Alutulu/uvlarm-tars',
    media: [
      {
        src: '/media/tars-robot.webp',
        alt: {
          fr: 'Robot mobile TARS avec un ordinateur portable installé sur sa plateforme.',
          en: 'TARS mobile robot with a laptop mounted on its platform.',
        },
        caption: {
          fr: 'Robot utilisé pour le projet TARS.',
          en: 'Robot used for the TARS project.',
        },
      },
    ],
  },
  {
    slug: 'chrobot-challenge',
    section: 'academic',
    title: { fr: 'Challenge CHROBOT', en: 'CHROBOT challenge' },
    organization: 'IMT Nord Europe',
    subtitle: { fr: 'Projet collectif · Contribution technique majeure', en: 'Team project · Major technical contribution' },
    summary: {
      fr: 'Navigation d’un TurtleBot, pilotage d’un bras Niryo et coordination des actions robotiques.',
      en: 'TurtleBot navigation, Niryo arm control and coordination of robotic actions.',
    },
    details: [
      {
        heading: { fr: 'Mobilité', en: 'Mobility' },
        body: { fr: 'Navigation d’un TurtleBot dans son environnement.', en: 'Navigation of a TurtleBot in its environment.' },
      },
      {
        heading: { fr: 'Manipulation', en: 'Manipulation' },
        body: { fr: 'Pilotage d’un bras Niryo à six axes.', en: 'Control of a six-axis Niryo arm.' },
      },
      {
        heading: { fr: 'Perception', en: 'Perception' },
        body: { fr: 'Vision par ordinateur et coordination des actions robotiques.', en: 'Computer vision and coordination of robotic actions.' },
      },
    ],
    technologies: [
      { fr: 'ROS 2', en: 'ROS 2' },
      { fr: 'Python', en: 'Python' },
      { fr: 'OpenCV', en: 'OpenCV' },
      { fr: 'Nav2', en: 'Nav2' },
    ],
    repositoryUrl: 'https://github.com/Alutulu/challenge_CHROBOT',
    media: [
      {
        src: '/media/chrobot-installation.webp',
        alt: {
          fr: 'Installation de robotique mobile dans une salle de travaux pratiques.',
          en: 'Mobile robotics setup in a practical teaching room.',
        },
        caption: {
          fr: 'Installation de robotique du challenge CHROBOT.',
          en: 'Robotics setup for the CHROBOT challenge.',
        },
      },
    ],
  },
]

export function findProject(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}