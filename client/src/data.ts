export const hobbies = ["Programación", "Tecnología", "Ajedrez", "Gym", "Fútbol"]
export const skills = ["GE iFIX 5.8", "Historian", "VBA", "Python", "HTML", "CSS", "JavaScript", "React", "TypeScript", "SQL"]

export type TimelineEntry = {
  title: string
  details: string
  badge?: { label: string; muted?: boolean }
  description?: string
}

export const experience: TimelineEntry[] = [
  {
    title: 'Mantenimiento de aplicaciones HMI/SCADA',
    details: 'SEIP - Innovision S.A. · Comodoro Rivadavia · Enero 2022 – Actualidad',
    badge: { label: 'Actual' },
    description: 'Mantenimiento de aplicaciones HMI/SCADA y de servidores, modificaciones y desarrollo de pantallas, y trabajos en la base de datos de proceso. Uso Proficy HMI/SCADA - iFIX 5.8 de GE.',
  },
    {
    title: 'Ejecutivo de ventas',
    details: 'AEG Soluciones Tecnológicas · Comodoro Rivadavia',
  },
    {
    title: 'Operario en línea de montaje',
    details: 'ProGlove - Workaround GmbH · Alemania · 2018 – 2019',
  },
  {
    title: 'Instrumentista calibrador',
    details: 'Instrumental CR · Comodoro Rivadavia',
  },
]

export const education: TimelineEntry[] = [
  {
    title: 'Certified Tech Developer (Professional Developer)',
    details: 'Digital House · 2022',    
  },
  {
    title: 'Desarrollo Web con Python',
    details: 'UTN · 2021',
  },
    {
    title: 'Tecnicatura en Mecatrónica',
    details: 'Escuela Manuel Belgrano · Comodoro Rivadavia',
    badge: { label: 'Incompleta', muted: true },
  },
  {
    title: 'Bachillerato en Administración de Empresas',
    details: 'Abraham Lincoln School · Comodoro Rivadavia',
  },
]