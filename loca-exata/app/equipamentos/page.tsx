import EquipmentIndex from '../EquipmentIndex';
import {pageMetadata} from '../seo';
import Catalog from '../Catalog';
export const metadata = pageMetadata("Aluguel de Máquinas e Equipamentos para Obras em BH", "Encontre betoneiras, andaimes, marteletes, compactadores e outras máquinas para construção civil. Consulte a locação com a Loca Exata.", "/equipamentos");
export default function Page(){return <main id="conteudo"><section className="page-intro"><p className="eyebrow">CATÁLOGO DE EQUIPAMENTOS</p><h1>Uma solução para<br/><em>cada etapa.</em></h1><p>Máquinas e ferramentas para construir, reformar e fazer acontecer.</p></section><section className="section catalog-page"><Catalog/></section><EquipmentIndex/></main>}
