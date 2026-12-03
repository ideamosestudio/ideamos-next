import { articles, services } from './site';

export type PageDef = { slug: string; kind: 'service'|'portfolio'|'cases'|'testimonials'|'contact'|'blog'|'article'; title: string; intro: string; service?: typeof services[number]; article?: typeof articles[number] };

export const pages: PageDef[] = [
  ...services.map(service => ({ slug: service.slug, kind: 'service' as const, title: service.title, intro: service.description, service })),
  { slug: 'portfolio', kind: 'portfolio', title: 'Trabajo real. Ambición real.', intro: 'Una selección de identidades, sitios, tiendas y productos digitales creados para negocios muy distintos.' },
  { slug: 'casos-de-exito', kind: 'cases', title: 'Cuando la web cambia el negocio', intro: 'Historias donde una mejor experiencia digital abrió nuevas conversaciones, ordenó una propuesta o hizo más simple vender.' },
  { slug: 'testimonios', kind: 'testimonials', title: 'La parte que no escribimos nosotros', intro: 'Clientes que cuentan qué cambió cuando empezamos a trabajar juntos.' },
  { slug: 'contacto', kind: 'contact', title: 'Hagamos que tu próximo cliente te encuentre', intro: 'Contanos dónde está hoy tu negocio y qué necesitás mover. Te respondemos con una mirada clara y próximos pasos concretos.' },
  { slug: 'blog', kind: 'blog', title: 'Ideas para decidir mejor', intro: 'Guías breves sobre diseño web, ecommerce, SEO y adquisición. Sin humo; con criterio para accionar.' },
  { slug: 'blog/diseno-web-profesional', kind: 'blog', title: 'Diseño web profesional', intro: 'Estrategia, contenido y experiencia para que un sitio no sólo se vea bien: que trabaje.' },
  { slug: 'blog/tiendas-online', kind: 'blog', title: 'Tiendas online', intro: 'Decisiones de producto, operación y conversión para vender mejor online.' },
  ...articles.map(article => ({ slug: article.slug, kind: 'article' as const, title: article.title, intro: article.excerpt, article }))
];
