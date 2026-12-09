import type {Metadata} from 'next';
import {Header,Footer,QuickContact} from './SiteChrome';
import './style.css';
import Consent from './Consent';
import {siteUrl} from './seo';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Aluguel de Geradores e Equipamentos em BH | Loca Exata', template: '%s | Loca Exata' },
  description: 'Aluguel de geradores de 3 a 1000 kVA, máquinas e equipamentos para construção em Belo Horizonte, Pará de Minas e Triângulo Mineiro. Solicite um orçamento.',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { siteName: 'Loca Exata', locale: 'pt_BR', type: 'website' },
};
const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': siteUrl + '/#empresa',
  name: 'Loca Exata',
  url: siteUrl,
  image: siteUrl + '/images/reais/fachada-placa.webp',
  description: 'Locação de geradores, máquinas e equipamentos para construção civil.',
  telephone: '+55 31 3452-5956',
  email: 'comercial01.locaexata@gmail.com',
  address: {
    '@type': 'PostalAddress', streetAddress: 'Rua Joaquim Pereira, 550, Santa Branca',
    addressLocality: 'Belo Horizonte', addressRegion: 'MG', postalCode: '31565-370', addressCountry: 'BR'
  },
  areaServed: [
    {'@type': 'City', name: 'Belo Horizonte'},
    {'@type': 'City', name: 'Pará de Minas'},
    {'@type': 'Place', name: 'Triângulo Mineiro'}
  ]
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><head><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(business).replace(/</g, "\\u003c")}}/><script id="google-tag-init" dangerouslySetInnerHTML={{__html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
window.loadCommercialTags = function(){
 if(location.pathname.startsWith('/admin'))return;
 if(window.commercialTagsLoaded)return;window.commercialTagsLoaded=true;
 gtag('js', new Date());
 ['https://www.googletagmanager.com/gtag/js?id=AW-18609808649','https://www.googletagmanager.com/gtm.js?id=GTM-P8R3X2CT'].forEach(function(src){var script=document.createElement('script');script.src=src;script.async=true;document.head.appendChild(script)});
 dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
};
try{if(!location.pathname.startsWith('/admin')&&localStorage.getItem('loca-consent')==='accepted'){gtag('consent','update',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'});window.loadCommercialTags()}}catch(e){}

gtag('config', 'AW-18609808649', {allow_ad_personalization_signals:false});

// Record only deliberate commercial WhatsApp interactions, not page views.
window.gtag_report_conversion = function(url) {
  var consent=false;try{consent=localStorage.getItem('loca-consent')==='accepted'}catch(e){}
  if(!consent){if(url)window.location.href=url;return false;}
  var finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    if (url) window.location.href = url;
  }
  if (url) window.setTimeout(finish, 900);
  try {
    gtag('event', 'conversion', {
      send_to: 'AW-18609808649/jBQkCKHkkcgdEInK7KlF',
      event_callback: finish,
      event_timeout: 800
    });
  } catch (error) {
    finish();
  }
  return false;
};
document.addEventListener('click', function(event) {
  if (event.defaultPrevented || event.button !== 0) return;
  var anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!anchor) return;
  var destination;
  try { destination = new URL(anchor.href, window.location.href); } catch (error) { return; }
  if (destination.protocol !== 'https:' || destination.hostname !== 'wa.me' ||
      (destination.pathname !== '/5531984966377' && destination.pathname !== '/5531984966377/')) return;
  if (anchor.target && anchor.target !== '_self' || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey) {
    window.gtag_report_conversion();
    return;
  }
  event.preventDefault();
  window.gtag_report_conversion(anchor.href);
});`}}/></head><body><a className="skip" href="#conteudo">Pular para o conteúdo</a><Header/>{children}<Footer/><QuickContact/><Consent/></body></html>}
