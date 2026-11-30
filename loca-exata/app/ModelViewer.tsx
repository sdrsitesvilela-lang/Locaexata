import AiTurntable from './AiTurntable';
export default function ModelViewer({slug,name}:{slug:string;cell:number|null;name:string}){
 const asset=slug==='betoneiras'?'betoneira':slug.startsWith('gerador-')?(Number(slug.match(/gerador-(\d+)/)?.[1])<=15?'geradores':'geradores-cabinados'):slug;
 return <div><AiTurntable key={asset} asset={asset} name={name}/>{slug.startsWith('gerador-')&&<p className="fine">Animação genérica da categoria, compartilhada entre potências. Não reproduz o modelo específico ou suas dimensões.</p>}</div>;
}
