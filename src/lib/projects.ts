export interface ProjectMeta {
  iconSvg: string;
  iconImage?: string;
  category: string;
  gradient: string;
  accentBg: string;
  accentText: string;
  badge: string;
}

/**
 * Splits a full SEO project title (e.g. "FlowRupee – Free & Privacy-First...")
 * into a clean short display name and an optional subtitle.
 */
export function splitProjectTitle(fullTitle: string): { name: string; subtitle?: string } {
  const separators = [' – ', ' - ', ': '];
  for (const sep of separators) {
    const idx = fullTitle.indexOf(sep);
    if (idx > 0) {
      return {
        name: fullTitle.slice(0, idx).trim(),
        subtitle: fullTitle.slice(idx + sep.length).trim(),
      };
    }
  }
  return { name: fullTitle };
}

/**
 * Returns Lucide SVG paths, optional app icon image, category, and color tokens for a project.
 */
export function getProjectMeta(id: string): ProjectMeta {
  switch (id) {
    case 'flowrupee':
      return {
        iconImage: '/flowrupee-icon.png',
        iconSvg: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
        category: 'Personal Finance',
        gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
        accentBg: 'bg-emerald-50 border-emerald-200/80',
        accentText: 'text-emerald-700',
        badge: 'Android App',
      };
    case 'statusgrid':
      return {
        iconImage: '/statusgrid-icon.png',
        iconSvg: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
        category: 'Design & PWA',
        gradient: 'from-orange-500 via-rose-500 to-pink-600',
        accentBg: 'bg-orange-50 border-orange-200/80',
        accentText: 'text-orange-700',
        badge: 'Web App / PWA',
      };
    case 'leadpluck':
      return {
        iconImage: '/leadpluck/icon-512.png',
        iconSvg: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        category: 'Lead Generation',
        gradient: 'from-purple-600 via-violet-700 to-indigo-800',
        accentBg: 'bg-violet-50 border-violet-200/80',
        accentText: 'text-violet-700',
        badge: 'Chrome Extension',
      };
    case 'cleanupload':
      return {
        iconSvg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        category: 'Privacy & Security',
        gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
        accentBg: 'bg-teal-50 border-teal-200/80',
        accentText: 'text-teal-700',
        badge: 'Privacy Tool',
      };
    case 'monitoro':
      return {
        iconSvg: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/>',
        category: 'Monitoring & Bots',
        gradient: 'from-blue-600 via-indigo-600 to-sky-700',
        accentBg: 'bg-blue-50 border-blue-200/80',
        accentText: 'text-blue-700',
        badge: 'Automation',
      };
    case 'bitqr':
      return {
        iconSvg: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
        category: 'Utilities & QR',
        gradient: 'from-indigo-600 via-purple-600 to-pink-600',
        accentBg: 'bg-indigo-50 border-indigo-200/80',
        accentText: 'text-indigo-700',
        badge: 'Productivity',
      };
    case 'cartext-ai':
      return {
        iconSvg: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
        category: 'AI & Automation',
        gradient: 'from-cyan-600 via-blue-700 to-slate-900',
        accentBg: 'bg-cyan-50 border-cyan-200/80',
        accentText: 'text-cyan-700',
        badge: 'AI Tool',
      };
    case 'shuddhainbox':
      return {
        iconSvg: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
        category: 'Productivity & Email',
        gradient: 'from-violet-600 via-purple-600 to-fuchsia-700',
        accentBg: 'bg-purple-50 border-purple-200/80',
        accentText: 'text-purple-700',
        badge: 'Web App',
      };
    case 'finance-flow':
      return {
        iconSvg: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
        category: 'Finance & Tools',
        gradient: 'from-rose-500 via-orange-500 to-amber-600',
        accentBg: 'bg-rose-50 border-rose-200/80',
        accentText: 'text-rose-700',
        badge: 'Finance',
      };
    default:
      return {
        iconSvg: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
        category: 'Software',
        gradient: 'from-gray-700 via-gray-800 to-gray-900',
        accentBg: 'bg-gray-100 border-gray-200',
        accentText: 'text-gray-700',
        badge: 'Project',
      };
  }
}
