import {getCatalog} from '../lib/catalog';
export const dynamic='force-dynamic';
import OperationVideos from '../OperationVideos';
import EquipmentIndex from '../EquipmentIndex';
import {pageMetadata} from '../seo';
import GeneratorPicker from '../GeneratorPicker';
export const metadata = pageMetadata("Aluguel de Geradores de Energia de 3 a 1000 kVA em BH", "Locação de geradores para obras, eventos e indústrias. Consulte as potências disponíveis e solicite um orçamento em Minas Gerais.", "/geradores");
export default async function Page(){const products=await getCatalog();return <main id="conteudo"><section className="page-intro"><p className="eyebrow">LOCAÇÃO DE GERADORES</p><h1>Locação de geradores de energia</h1><p>Potências de 3 a 1000 kVA. Escolha a configuração para sua obra, evento ou operação.</p></section><section className="section picker-section"><GeneratorPicker products={products}/></section><section className="section help-section"><h2>Não sabe qual escolher?</h2><p>Informe os equipamentos que serão ligados, o local e o período de uso. Nossa equipe orienta a escolha da potência e verifica a tensão adequada.</p><a className="button secondary" href="/contato#orcamento">Receber orientação</a></section><OperationVideos generatorsOnly/><EquipmentIndex generators products={products}/></main>}
