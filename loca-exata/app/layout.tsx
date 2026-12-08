import type {Metadata} from 'next';
import {Header,Footer} from './SiteChrome';
import './style.css';
export const metadata:Metadata={title:{default:'Loca Exata | Locação de equipamentos e geradores',template:'%s | Loca Exata'},description:'Locação de máquinas, ferramentas e geradores em Belo Horizonte, com filial em Pará de Minas e atendimento ao Triângulo Mineiro. Consulte equipamentos, escolha potência e tensão e solicite seu orçamento.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><head><script id="google-tag-init" dangerouslySetInnerHTML={{__html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js', new Date());
gtag('config', 'AW-18609808649', {allow_ad_personalization_signals:false});

// Record only deliberate commercial WhatsApp interactions, not page views.
window.gtag_report_conversion = function(url) {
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
});`}}/><script async src="https://www.googletagmanager.com/gtag/js?id=AW-18609808649"/><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P8R3X2CT"/></head><body><a className="skip" href="#conteudo">Pular para o conteúdo</a><Header/>{children}<Footer/></body></html>}
