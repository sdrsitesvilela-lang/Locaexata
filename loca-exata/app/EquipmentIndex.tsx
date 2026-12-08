import Link from 'next/link';
import {products} from './data';

export default function EquipmentIndex({generators = false}: {generators?: boolean}) {
  const items = products.filter(p => generators ? p.slug.startsWith('gerador-') : !p.slug.startsWith('gerador-'));
  return <section className="section equipment-index" aria-labelledby="equipment-index-title">
    <h2 id="equipment-index-title">{generators ? 'Geradores por potência' : 'Todas as categorias de equipamentos'}</h2>
    <p>Consulte a ficha de cada equipamento e peça um orçamento de locação.</p>
    <ul>{items.map(p => <li key={p.slug}><Link href={'/equipamentos/'+p.slug}>{p.name}</Link></li>)}</ul>
  </section>;
}
