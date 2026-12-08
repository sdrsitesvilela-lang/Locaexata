import type { MetadataRoute } from 'next';
import {products} from './data';
import {siteUrl} from './seo';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/equipamentos', '/geradores', '/sobre', '/contato', '/privacidade', ...products.map(p=>'/equipamentos/'+p.slug)];
  return Array.from(new Set(routes)).map(path => ({url: siteUrl + path}));
}
