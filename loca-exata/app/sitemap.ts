import type { MetadataRoute } from 'next';
import {getCatalog} from './lib/catalog';
import {siteUrl} from './seo';
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products=await getCatalog();
  const routes = ['/', '/equipamentos', '/geradores', '/sobre', '/contato', '/privacidade', ...products.map(p=>'/equipamentos/'+p.slug)];
  return Array.from(new Set(routes)).map(path => ({url: siteUrl + path}));
}
