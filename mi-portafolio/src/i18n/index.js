import es from './es.js';
import en from './en.js';

export const languages = { es, en };
export const defaultLang = 'es';

export function getT(lang) {
  return languages[lang] ?? languages[defaultLang];
}

// Prefijo de ruta: español en la raíz, inglés bajo /en
export function localePath(lang, path = '/') {
  if (lang !== 'en') return path;
  return path === '/' ? '/en' : `/en${path}`;
}
