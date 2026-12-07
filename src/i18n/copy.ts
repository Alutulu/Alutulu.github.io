import type { Locale } from '../data/projects'

type LocaleCopy = {
  presentation: {
    name: string
    role: string
    specialties: string
    education: string
    currentRole: string
    portfolioDescription: string
  }
  navigation: {
    professionalWork: string
    academicProjects: string
    journey: string
    skills: string
    contact: string
    openMenu: string
    closeMenu: string
    language: string
    skip: string
  }
  sections: {
    professionalWork: string
    academicProjects: string
    journey: string
    skills: string
    contact: string
  }
  projectDetail: {
    backProfessional: string
    backAcademic: string
    professional: string
    academic: string
    technologies: string
    viewProject: string
    media: string
    enlarge: string
    closeMedia: string
    repository: string
  }
  notFound: {
    title: string
    introduction: string
    action: string
  }
  footer: {
    github: string
  }
}

export const copy = {
  fr: {
    presentation: {
      name: 'Arthur Mata',
      role: 'Ingénieur logiciel',
      specialties: 'Systèmes embarqués · Robotique · Logiciels industriels',
      education: 'Diplômé d’IMT Nord Europe en 2025, spécialisation informatique et systèmes embarqués.',
      currentRole: 'Actuellement ingénieur consultant informatique chez IKOS Consulting.',
      portfolioDescription: 'Ce portfolio présente mes réalisations professionnelles et mes projets académiques.',
    },
    navigation: {
      professionalWork: 'Réalisations professionnelles',
      academicProjects: 'Projets académiques',
      journey: 'Parcours',
      skills: 'Compétences',
      contact: 'Contact',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      language: 'Choisir la langue',
      skip: 'Aller au contenu',
    },
    sections: {
      professionalWork: 'Réalisations professionnelles',
      academicProjects: 'Projets académiques',
      journey: 'Parcours professionnel et formation',
      skills: 'Compétences techniques',
      contact: 'Contact',
    },
    projectDetail: {
      backProfessional: 'Retour aux réalisations professionnelles',
      backAcademic: 'Retour aux projets académiques',
      professional: 'Réalisation professionnelle',
      academic: 'Projet académique',
      technologies: 'Technologies',
      viewProject: 'Voir le projet',
      media: 'Médias du projet',
      enlarge: 'Agrandir l’image',
      closeMedia: 'Fermer l’image agrandie',
      repository: 'Dépôt GitHub public',
    },
    notFound: {
      title: 'Cette page n’existe pas.',
      introduction:
        'Le lien demandé ne correspond à aucune page de ce portfolio.',
      action: 'Revenir à l’accueil',
    },
    footer: { github: 'GitHub' },
  },
  en: {
    presentation: {
      name: 'Arthur Mata',
      role: 'Software Engineer',
      specialties: 'Embedded systems · Robotics · Industrial software',
      education: 'Graduated from IMT Nord Europe in 2025, specialising in computer science and embedded systems.',
      currentRole: 'Currently an IT consultant engineer at IKOS Consulting.',
      portfolioDescription: 'This portfolio presents my professional work and academic projects.',
    },
    navigation: {
      professionalWork: 'Professional work',
      academicProjects: 'Academic projects',
      journey: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Choose language',
      skip: 'Skip to content',
    },
    sections: {
      professionalWork: 'Professional work',
      academicProjects: 'Academic projects',
      journey: 'Professional experience and education',
      skills: 'Technical skills',
      contact: 'Contact',
    },
    projectDetail: {
      backProfessional: 'Back to professional work',
      backAcademic: 'Back to academic projects',
      professional: 'Professional work',
      academic: 'Academic project',
      technologies: 'Technologies',
      viewProject: 'View project',
      media: 'Project media',
      enlarge: 'Enlarge image',
      closeMedia: 'Close enlarged image',
      repository: 'Public GitHub repository',
    },
    notFound: {
      title: 'This page does not exist.',
      introduction: 'The requested link does not match a page in this portfolio.',
      action: 'Return to the homepage',
    },
    footer: { github: 'GitHub' },
  },
} satisfies Record<Locale, LocaleCopy>