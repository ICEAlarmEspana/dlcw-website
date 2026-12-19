export type Lang = 'es' | 'en';

/** Every page has a key; each key has a path in each language. */
export const routes = {
  home: { es: '/', en: '/en/' },
  services: { es: '/servicios/', en: '/en/services/' },
  about: { es: '/quienes-somos/', en: '/en/about/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  legal: { es: '/aviso-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
  cookies: { es: '/cookies/', en: '/en/cookies/' },
} as const;

export type RouteKey = keyof typeof routes;

export const serviceSlugs = {
  review: { es: 'diagnostico-del-negocio', en: 'business-review' },
  platform: { es: 'plataforma-de-gestion-a-medida', en: 'custom-business-platform' },
  lease: { es: 'plataforma-en-alquiler', en: 'platform-lease' },
  ai: { es: 'inteligencia-artificial-y-automatizacion', en: 'ai-and-automation' },
  management: { es: 'direccion-bajo-demanda', en: 'management-on-demand' },
} as const;

export type ServiceId = keyof typeof serviceSlugs;
export const serviceIds = Object.keys(serviceSlugs) as ServiceId[];

export function servicePath(id: ServiceId, lang: Lang): string {
  return `${routes.services[lang]}${serviceSlugs[id][lang]}/`;
}

export function contactPath(lang: Lang, service?: ServiceId): string {
  return service ? `${routes.contact[lang]}?servicio=${service}` : routes.contact[lang];
}
