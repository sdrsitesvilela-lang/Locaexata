import {getCatalog} from '../lib/catalog';
export const dynamic='force-dynamic';
import EquipmentIndex from '../EquipmentIndex';
import {pageMetadata} from '../seo';
import Catalog from '../Catalog';
export const metadata = pageMetadata("Aluguel de Máquinas e Equipamentos para Obras em BH", "Encontre betoneiras, andaimes, marteletes, compactadores e outras máquinas para construção civil. Consulte a locação com a Loca Exata.", "/equipamentos");
export default async function Page(){const products=await getCatalog();return <main id="conteudo"><section className="page-intro"><p className="eyebrow">CATÁLOGO DE EQUIPAMENTOS</p><h1>Catálogo de equipamentos</h1><p>Máquinas e ferramentas para construir, reformar e fazer acontecer.</p></section><section className="section catalog-page"><Catalog full products={products}/></section><EquipmentIndex products={products}/></main>}
