export interface SkillLogo {
  color: string;
  bg: string;
  viewBox?: string;
  isStroke?: boolean;
  svg: string;
}

const DEFAULT_STROKE_LOGO: SkillLogo = {
  color: '#475569',
  bg: 'bg-slate-100',
  isStroke: true,
  svg: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
};

export const SKILL_LOGOS: Record<string, SkillLogo> = {
  // Programming Languages
  'Java': {
    color: '#EA2D2E',
    bg: 'bg-red-50',
    isStroke: true,
    svg: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>',
  },
  'Python': {
    color: '#3776AB',
    bg: 'bg-sky-50',
    svg: '<path d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H5.9S3 6.2 3 10.6c0 4.4 2.5 4.2 2.5 4.2h1.5v-2s-.1-2.5 2.5-2.5h4.2s2.4 0 2.4-2.3V4.3S16.5 2 11.9 2zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/><path d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6.1s2.9.3 2.9-4.1c0-4.4-2.5-4.2-2.5-4.2H17v2s.1 2.5-2.5 2.5h-4.2s-2.4 0-2.4 2.3v3.7S7.5 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/>',
  },
  'TypeScript': {
    color: '#3178C6',
    bg: 'bg-blue-50',
    svg: '<path d="M3 3h18v18H3V3zm10.7 13.7c.4.3 1 .5 1.7.5 1.1 0 1.8-.6 1.8-1.5 0-.8-.5-1.2-1.5-1.6l-.5-.2c-.6-.2-.9-.4-.9-.8 0-.4.3-.6.8-.6.5 0 .9.2 1.2.4l.7-1c-.5-.4-1.1-.6-1.9-.6-1.2 0-2 .7-2 1.6 0 .9.6 1.3 1.6 1.7l.5.2c.6.2.8.4.8.8 0 .4-.4.7-1 .7-.6 0-1.2-.3-1.6-.6l-.7 1.1zm-5.2.4h1.3v-5.3h1.8v-1.1H6.7v1.1h1.8v5.3z"/>',
  },
  'JavaScript': {
    color: '#D97706',
    bg: 'bg-amber-50',
    svg: '<path d="M3 3h18v18H3V3zm10.8 13.8c.4.6 1 1 1.9 1 1.1 0 1.8-.5 1.8-1.4 0-.8-.5-1.2-1.5-1.6l-.5-.2c-.6-.2-.9-.4-.9-.8 0-.3.3-.6.7-.6.5 0 .8.2 1.1.5l.8-.9c-.4-.5-1-.8-1.9-.8-1.1 0-1.9.7-1.9 1.6 0 .8.5 1.3 1.5 1.7l.5.2c.6.2.8.4.8.8 0 .4-.4.7-.9.7-.6 0-1-.3-1.3-.8l-1.1.6zm-4.1.1c.3.6.9.9 1.6.9 1.1 0 1.7-.6 1.7-1.7v-4.8h-1.3v4.7c0 .5-.2.7-.6.7-.4 0-.6-.2-.8-.6l-1.1.6z"/>',
  },
  'C++': {
    color: '#00599C',
    bg: 'bg-blue-50',
    svg: '<path d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2zm-1.5 13.5a3.5 3.5 0 1 1 0-7c1.2 0 2.3.6 2.9 1.6l-1.5.9a1.8 1.8 0 0 0-1.4-.8 1.8 1.8 0 1 0 0 3.6c.6 0 1.1-.3 1.4-.8l1.5.9c-.6 1-1.7 1.6-2.9 1.6zm4.8-2.8h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1zm3.2 0h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1z"/>',
  },
  'C': {
    color: '#283593',
    bg: 'bg-indigo-50',
    svg: '<path d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2zm0 14.5a4.5 4.5 0 1 1 0-9c1.6 0 3 .8 3.8 2.1l-2 1.2a2.2 2.2 0 0 0-1.8-1 2.2 2.2 0 1 0 0 4.4c.8 0 1.4-.4 1.8-1l2 1.2c-.8 1.3-2.2 2.1-3.8 2.1z"/>',
  },
  'SQL': {
    color: '#0284C7',
    bg: 'bg-sky-50',
    isStroke: true,
    svg: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  },
  'PL/SQL': {
    color: '#DC2626',
    bg: 'bg-red-50',
    isStroke: true,
    svg: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  },
  'PHP': {
    color: '#777BB4',
    bg: 'bg-indigo-50',
    svg: '<ellipse cx="12" cy="12" rx="10" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6.8 14.5V9.5h2c.9 0 1.4.5 1.4 1.3 0 .9-.6 1.4-1.5 1.4H8v2.3H6.8zm1.2-3.3h.6c.4 0 .6-.2.6-.5s-.2-.4-.6-.4H8v.9zm3.1 3.3V9.5h1.2v1.8h1.3V9.5h1.2v5h-1.2v-2.1h-1.3v2.1h-1.2zm4.8 0V9.5h2c.9 0 1.4.5 1.4 1.3 0 .9-.6 1.4-1.5 1.4h-.7v2.3h-1.2zm1.2-3.3h.6c.4 0 .6-.2.6-.5s-.2-.4-.6-.4h-.6v.9z"/>',
  },
  'Scala': {
    color: '#DC322F',
    bg: 'bg-rose-50',
    svg: '<path d="M5 5.5c5 0 10-1 14-2.5v3.5c-4 1.5-9 2.5-14 2.5V5.5zm0 5.5c5 0 10-1 14-2.5V12c-4 1.5-9 2.5-14 2.5V11zm0 5.5c5 0 10-1 14-2.5v3.5c-4 1.5-9 2.5-14 2.5v-3.5z"/>',
  },

  // Frontend & UI
  'React': {
    color: '#06B6D4',
    bg: 'bg-cyan-50',
    svg: '<circle cx="12" cy="12" r="2.1"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(120 12 12)"/>',
  },
  'Astro': {
    color: '#FF5D01',
    bg: 'bg-orange-50',
    svg: '<path d="M8.5 16.5c-.9-.9-1.1-2.6-.7-3.8l3-8.7c.2-.6.6-1 1.2-1s1 .4 1.2 1l3 8.7c.4 1.2.2 2.9-.7 3.8l-1.9-5.3h-3.2l-1.9 5.3z"/><path d="M9.7 17.5c.7.7 1.6 1 2.3 1s1.6-.3 2.3-1c-.5 1.8-1.4 2.9-2.3 3.5-.9-.6-1.8-1.7-2.3-3.5z"/>',
  },
  'Vite': {
    color: '#646CFF',
    bg: 'bg-indigo-50',
    svg: '<path d="M21 4.5 12.5 20a.6.6 0 0 1-1 0L3 4.5a.6.6 0 0 1 .7-.8l8.3 1.5 8.3-1.5a.6.6 0 0 1 .7.8z"/><path d="M14.8 3.2 10.6 4l-.6 6.2 2-.4-.5 3.6 3.5-5.1-1.9.4 1.7-5.5z" fill="#FACC15"/>',
  },
  'Tailwind CSS': {
    color: '#06B6D4',
    bg: 'bg-cyan-50',
    svg: '<path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C13.4 10.8 14.5 12 17 12c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C8.4 16.8 9.5 18 12 18c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z"/>',
  },
  'Redux': {
    color: '#764ABC',
    bg: 'bg-purple-50',
    svg: '<path d="M15.4 16.2a1.6 1.6 0 1 0 1.6 1.6 1.6 1.6 0 0 0-1.6-1.6zm-6.8 0a1.6 1.6 0 1 0 1.6 1.6 1.6 1.6 0 0 0-1.6-1.6zM12 5.4a1.6 1.6 0 1 0 1.6 1.6A1.6 1.6 0 0 0 12 5.4z"/><path d="M7.5 15.5c-2.3-1.8-3.1-4.8-1.9-7.4 1-2.1 3.1-3.3 5.4-3.2m5.5 2c1.9 2.2 2 5.4.3 7.7-1.4 1.9-3.7 2.8-6 2.3m-1.6-4.7c-.2-2.9 1.3-5.6 3.9-6.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  },
  'HTML5 Canvas': {
    color: '#E34F26',
    bg: 'bg-orange-50',
    svg: '<path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3zm3.6 4.2.3 3.3h6.4l-.2 2.2-2.1.6-2.1-.6-.1-1.3H7.7l.2 2.9L12 16l4.1-1.1.5-5.7H9.8l-.2-2h7.1l.2-2H7.6z"/>',
  },
  'PWA': {
    color: '#5A0FC8',
    bg: 'bg-purple-50',
    isStroke: true,
    svg: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  },
  'Bootstrap': {
    color: '#7952B3',
    bg: 'bg-violet-50',
    svg: '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9.5 8.5h3.2c1.1 0 1.9.6 1.9 1.6 0 .7-.4 1.3-1.1 1.5.9.2 1.4.8 1.4 1.7 0 1.1-.9 1.8-2.2 1.8H9.5V8.5zm1.4 2.7h1.5c.6 0 1-.3 1-.8s-.4-.8-1-.8h-1.5v1.6zm0 2.8h1.7c.7 0 1.1-.3 1.1-.9 0-.6-.4-.9-1.1-.9h-1.7V14z" fill="white"/>',
  },
  'SASS': {
    color: '#CC6699',
    bg: 'bg-pink-50',
    isStroke: true,
    svg: '<path d="M12 3a9 9 0 1 0 9 9"/><path d="M15 5c-4 0-7 2.5-7 5.5 0 2.5 2 3.8 4 4.5"/><path d="M9 17c2.5 0 5-1.5 5-4"/>',
  },
  'Thymeleaf': {
    color: '#005F0F',
    bg: 'bg-emerald-50',
    isStroke: true,
    svg: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  },

  // Backend & Databases
  'Node.js': {
    color: '#339933',
    bg: 'bg-emerald-50',
    svg: '<path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3 6.5 3.8v7.8L12 19.7l-6.5-3.8V8.1L12 4.3z"/>',
  },
  'Express': {
    color: '#111827',
    bg: 'bg-gray-100',
    isStroke: true,
    svg: '<path d="M4 12h16"/><path d="M4 6h10"/><path d="M4 18h14"/>',
  },
  'Spring Boot': {
    color: '#6DB33F',
    bg: 'bg-lime-50',
    svg: '<path d="M12 2.5 3.5 7.4v9.2L12 21.5l8.5-4.9V7.4L12 2.5zm0 14.3a4.8 4.8 0 1 1 0-9.6 4.8 4.8 0 0 1 0 9.6zm0-7.2a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z"/>',
  },
  'Spring Framework': {
    color: '#6DB33F',
    bg: 'bg-lime-50',
    isStroke: true,
    svg: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  },
  'Hibernate': {
    color: '#59666C',
    bg: 'bg-slate-100',
    svg: '<path d="m7 4 4 7-4 7-4-7 4-7zm10 0 4 7-4 7-4-7 4-7z"/>',
  },
  'Jakarta EE': {
    color: '#F98200',
    bg: 'bg-amber-50',
    isStroke: true,
    svg: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  },
  'REST APIs': {
    color: '#0EA5E9',
    bg: 'bg-sky-50',
    isStroke: true,
    svg: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  },
  'SQLite': {
    color: '#003B57',
    bg: 'bg-sky-50',
    isStroke: true,
    svg: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  },
  'Cloudflare D1': {
    color: '#F38020',
    bg: 'bg-orange-50',
    isStroke: true,
    svg: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  },
  'JDBC': {
    color: '#0284C7',
    bg: 'bg-sky-50',
    isStroke: true,
    svg: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  },

  // Cloud, Edge & DevOps
  'Cloudflare Workers': {
    color: '#F38020',
    bg: 'bg-orange-50',
    svg: '<path d="M18.2 14.8c.2-.7-.2-1.4-1-1.6l-7.8-.2c-.3 0-.5-.3-.4-.5.1-.2.3-.4.6-.4l7.9-.2c1-.1 2-.9 2.3-1.9l.4-1.2a.5.5 0 0 0-.1-.4A6.2 6.2 0 0 0 14 4.5c-2.6 0-4.9 1.6-5.8 4-.6-.4-1.3-.6-2-.5-1.5.2-2.7 1.4-2.8 2.9 0 .3 0 .6.1.9A3.6 3.6 0 0 0 1 15.2c0 .2 0 .4.1.6 0 .2.2.3.4.3h16.1c.2 0 .4-.1.5-.3l.1-1z"/>',
  },
  'Cloudflare Pages': {
    color: '#F38020',
    bg: 'bg-orange-50',
    svg: '<path d="M18.2 14.8c.2-.7-.2-1.4-1-1.6l-7.8-.2c-.3 0-.5-.3-.4-.5.1-.2.3-.4.6-.4l7.9-.2c1-.1 2-.9 2.3-1.9l.4-1.2a.5.5 0 0 0-.1-.4A6.2 6.2 0 0 0 14 4.5c-2.6 0-4.9 1.6-5.8 4-.6-.4-1.3-.6-2-.5-1.5.2-2.7 1.4-2.8 2.9 0 .3 0 .6.1.9A3.6 3.6 0 0 0 1 15.2c0 .2 0 .4.1.6 0 .2.2.3.4.3h16.1c.2 0 .4-.1.5-.3l.1-1z"/>',
  },
  'CI/CD': {
    color: '#2563EB',
    bg: 'bg-blue-50',
    isStroke: true,
    svg: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  },
  'GitHub': {
    color: '#181717',
    bg: 'bg-gray-100',
    svg: '<path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69c-2.67.6-3.22-1.29-3.22-1.29-.44-1.11-1.08-1.4-1.08-1.4-.88-.6.07-.59.07-.59.97.07 1.48 1 1.48 1 .87 1.5 2.3 1.07 2.86.82.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2z"/>',
  },
  'GitLab': {
    color: '#FC6D26',
    bg: 'bg-orange-50',
    svg: '<path d="m21.5 14.1-1-3.1-2-6.1a.5.5 0 0 0-.9 0l-2 6.1H8.4l-2-6.1a.5.5 0 0 0-.9 0l-2 6.1-1 3.1a1 1 0 0 0 .4 1.1L12 21.8l9.1-6.6a1 1 0 0 0 .4-1.1z"/>',
  },
  'Linux': {
    color: '#B45309',
    bg: 'bg-amber-50',
    isStroke: true,
    svg: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  },
  'Postman': {
    color: '#FF6C37',
    bg: 'bg-orange-50',
    isStroke: true,
    svg: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
  },
  'XML / JSON': {
    color: '#4F46E5',
    bg: 'bg-indigo-50',
    isStroke: true,
    svg: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
  },

  // Mobile & AI Engineering
  'Android': {
    color: '#3DDC84',
    bg: 'bg-emerald-50',
    svg: '<path d="M17.6 9.5 19.3 6.5a.4.4 0 0 0-.7-.4l-1.7 3a8.8 8.8 0 0 0-9.8 0l-1.7-3a.4.4 0 0 0-.7.4l1.7 3A8.2 8.2 0 0 0 3 16h18a8.2 8.2 0 0 0-3.4-6.5zM8.5 13.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm7 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/>',
  },
  'In-Memory SQLite': {
    color: '#0D9488',
    bg: 'bg-teal-50',
    isStroke: true,
    svg: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  },
  'Biometrics': {
    color: '#059669',
    bg: 'bg-emerald-50',
    isStroke: true,
    svg: '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
  },
  'Machine Learning': {
    color: '#7C3AED',
    bg: 'bg-violet-50',
    isStroke: true,
    svg: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
  },
  'AI Automation': {
    color: '#6366F1',
    bg: 'bg-indigo-50',
    isStroke: true,
    svg: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  },
  'Telegram Bots': {
    color: '#26A5E4',
    bg: 'bg-sky-50',
    svg: '<path d="m20.7 4.4-17.2 6.6c-1.2.5-1.2 1.1-.2 1.4l4.4 1.4 10.2-6.4c.5-.3.9-.1.6.2l-8.3 7.5-.3 4.5c.4 0 .6-.2.9-.5l2.2-2.1 4.5 3.3c.8.5 1.4.2 1.6-.8l3-14.1c.3-1.2-.5-1.8-1.4-1.4z"/>',
  },

  // Core CS & Architecture
  'Data Structures': {
    color: '#0F766E',
    bg: 'bg-teal-50',
    isStroke: true,
    svg: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  },
  'Algorithms': {
    color: '#2563EB',
    bg: 'bg-blue-50',
    isStroke: true,
    svg: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><path d="M11 18H8a2 2 0 0 1-2-2V9"/>',
  },
  'Object-Oriented Programming (OOP)': {
    color: '#7C3AED',
    bg: 'bg-purple-50',
    isStroke: true,
    svg: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  },
  'Offline-First Architecture': {
    color: '#D97706',
    bg: 'bg-amber-50',
    isStroke: true,
    svg: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 12h10"/><path d="M12 7v10"/>',
  },
  'Privacy-First Design': {
    color: '#059669',
    bg: 'bg-emerald-50',
    isStroke: true,
    svg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  },
};

export function getSkillLogo(name: string): SkillLogo {
  return SKILL_LOGOS[name] || DEFAULT_STROKE_LOGO;
}
