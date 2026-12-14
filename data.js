// Única fuente de verdad del Rebobinado 2026.
// Números sacados de `git log` de mis repos locales (01/01 → 14/12/2026, sin el vault)
// y de la API de GitHub. Si cambia un número, cambia acá y los tests lo validan.

export const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export const YEAR = {
  year: 2026,
  author: 'Tomás Orella',
  role: 'Full-stack dev',
  city: 'Tandil',

  commits: 249,
  activeDays: 72,
  projects: 20,
  newRepos: 36,
  commitsByMonth: [7, 2, 2, 5, 46, 6, 14, 22, 30, 34, 78, 3],

  peakHour: 14,
  peakDay: 'viernes',
  recordDay: {
    label: '27 de noviembre',
    commits: 22,
    story: 'Salió la web de servicios nueva y arrancó la demo de cabañas.',
  },

  notes: 796,
  videos: 36,

  clients: [
    {
      name: 'Serapio',
      kind: 'Resto bar · Azul',
      what: 'Carta digital con 136 productos que se actualiza sin reimprimir.',
      stat: '136',
      statLabel: 'productos en la carta',
    },
    {
      name: 'Lo de Fran',
      kind: 'Kiosco · Azul',
      what: 'Catálogo que el dueño carga desde el celu y pedidos por WhatsApp.',
      stat: '1',
      statLabel: 'link para cargar todo',
    },
  ],

  apps: [
    { name: 'Mi diario', what: 'Diario personal cifrado. Ni yo puedo leerlo desde el servidor.', tag: 'React · TS · AES-256' },
    { name: 'Mi plata', what: 'Gastos, presupuestos y cuánto vale mi hora de trabajo.', tag: 'Node · Express · Mongo' },
    { name: 'Taskflow', what: 'Gestor de tareas full-stack con API propia y tests.', tag: 'Node · React · JWT' },
  ],

  stack: [
    { name: 'JavaScript', detail: '15 repos' },
    { name: 'Node + Express', detail: 'todas mis APIs' },
    { name: 'React', detail: 'mis apps con estado' },
    { name: 'HTML + CSS', detail: '7 webs a mano' },
    { name: 'TypeScript', detail: 'el nuevo del año' },
  ],

  quality: { lighthouse: 100, site: 'web de servicios' },

  links: {
    services: 'https://tomasorella-web.vercel.app',
    portfolio: 'https://portfolio-pied-one-4hquhnqev3.vercel.app',
    github: 'https://github.com/Tojohtml98',
  },
};

export const totalFromMonths = (months) => months.reduce((a, b) => a + b, 0);
export const bestMonthIndex = (months) => months.indexOf(Math.max(...months));
