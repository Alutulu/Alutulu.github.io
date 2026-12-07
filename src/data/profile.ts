import type { Locale } from './projects'

type Localized = Record<Locale, string>

export type CareerEntry = {
  organization: string
  period: Localized
  role: Localized
  kind: 'work' | 'education'
}

export const career: readonly CareerEntry[] = [
  {
    organization: 'IKOS Consulting',
    period: { fr: 'Depuis sept. 2025', en: 'Since Sep 2025' },
    role: {
      fr: 'Ingénieur consultant informatique',
      en: 'IT consultant engineer',
    },
    kind: 'work',
  },
  {
    organization: 'IKOS Consulting',
    period: { fr: 'Mars – août 2025', en: 'Mar – Aug 2025' },
    role: { fr: 'Stage de fin d’études', en: 'Final-year internship' },
    kind: 'work',
  },
  {
    organization: 'BCN3D',
    period: { fr: 'Avr. – août 2024', en: 'Apr – Aug 2024' },
    role: {
      fr: 'Stage en développement embarqué',
      en: 'Embedded software internship',
    },
    kind: 'work',
  },
  {
    organization: 'BizzDev',
    period: { fr: 'Mai – août 2023', en: 'May – Aug 2023' },
    role: {
      fr: 'Stage en développement logiciel',
      en: 'Software development internship',
    },
    kind: 'work',
  },
  {
    organization: 'Dagoma',
    period: { fr: 'Mai – juil. 2022', en: 'May – Jul 2022' },
    role: {
      fr: 'Stage en développement logiciel',
      en: 'Software development internship',
    },
    kind: 'work',
  },
  {
    organization: 'IMT Nord Europe',
    period: { fr: '2020 – 2025', en: '2020 – 2025' },
    role: {
      fr: 'Diplôme d’ingénieur · informatique et systèmes embarqués',
      en: 'Engineering degree · computer science and embedded systems',
    },
    kind: 'education',
  },
]

export type SkillGroup = {
  title: Localized
  items: readonly string[]
}

export const skillGroups: readonly SkillGroup[] = [
  {
    title: { fr: 'Langages', en: 'Languages' },
    items: ['C', 'C++', 'Python', 'C#', 'Java'],
  },
  {
    title: { fr: 'Interfaces et applications', en: 'Interfaces and applications' },
    items: ['Qt / QML', '.NET', 'React', 'TypeScript', 'Electron'],
  },
  {
    title: { fr: 'Systèmes et outils', en: 'Systems and tools' },
    items: ['Linux', 'ROS 2', 'Git', 'CMake', 'qmake', 'Tests', 'CI/CD'],
  },
  {
    title: { fr: 'Vision et données', en: 'Vision and data' },
    items: ['OpenCV', 'OpenGL', 'SQL Server'],
  },
  {
    title: { fr: 'Embarqué · pratique académique', en: 'Embedded · academic practice' },
    items: ['dsPIC', 'Arduino', 'UART', 'SPI', 'ADC', 'PWM', 'GPIO'],
  },
]