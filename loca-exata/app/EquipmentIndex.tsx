import Link from 'next/link';
import type {Product} from './data';

export default function EquipmentIndex({generators = false,products}: {generators?: boolean;products:Product[]}) {
  const items = products.filter(p => generators ? p.kind==='generator' : p.kind!=='generator');
  return <section className="section equipment-index" aria-labelledby="equipment-index-title">
    <h2 id="equipment-index-title">{generators ? 'Geradores por potência' : 'Todas as categorias de equipamentos'}</h2>
    <p>Consulte a ficha de cada equipamento e peça um orçamento de locação.</p>
    <ul>{items.map(p => <li key={p.slug}><Link href={'/equipamentos/'+p.slug}>{p.name}</Link></li>)}</ul>
  </section>;
}
