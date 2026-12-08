import type { Metadata } from 'next';

export const siteUrl = 'https://locaexata.com';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + ' | Loca Exata',
      description,
      url: path,
      siteName: 'Loca Exata',
      locale: 'pt_BR',
      type: 'website',
      images: [{ url: '/images/fachada.jpg', alt: 'Fachada da Loca Exata' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/fachada.jpg'] },
  };
}
