import {imageAsset,catalogAsset} from './imageAssets';
export function assetFor(slug:string){return slug==='betoneiras'?'betoneira':slug.startsWith('gerador-')?(Number(slug.match(/gerador-(\d+)/)?.[1])<=15?'geradores':'geradores-cabinados'):slug}
export type EquipmentPhoto = {src:string; originalSrc?:string; note:string; contain?:boolean};
const real=(file:string,note='Foto da linha de equipamentos da Loca Exata'):EquipmentPhoto=>{const originalSrc='/images/reais/'+file+'.webp';const src=catalogAsset(originalSrc);return {src,originalSrc,note:note+(src!==originalSrc?' · tratamento digital':'')}};
const illustration=(file:string):EquipmentPhoto=>({src:imageAsset('/images/products/'+file+'.webp'),note:'Imagem ilustrativa — modelo sujeito a confirmação',contain:true});
export function photoFor(slug:string):EquipmentPhoto|null {
 const exact:Record<string,EquipmentPhoto>={
  'gerador-20kva':real('gerador-20kva','Foto publicada pela Loca Exata: gerador 20 kVA'),
  'gerador-55kva':real('gerador-55kva','Foto publicada pela Loca Exata: gerador 55 kVA'),
  'geradores-cabinados':real('geradores-stemac'),
  'betoneiras':real('betoneiras'),'compactadores':real('compactadores'),'andaimes':real('andaimes'),
  'marteletes':real('marteletes'),'lavadoras':real('lavadora'),'lavadora-industrial-220v':real('lavadora-industrial'),
  'serra-clipper':real('serra-clipper'),'aspirador-po':real('aspirador'),'rocadeira':real('rocadeira','Detalhe fotografado na Loca Exata'),
  'rosqueadeira-eletrica':{...real('rosqueadeira','Imagem de catálogo publicada pela Loca Exata'),contain:true},
  'furadeira-encaixe-28':{...real('furadeira','Imagem de catálogo publicada pela Loca Exata'),contain:true},
 };
 if(exact[slug])return exact[slug];
 if(slug.startsWith('gerador-'))return Number(slug.match(/gerador-(\d+)/)?.[1])>15?real('geradores-stemac','Foto da frota; não identifica a potência selecionada'):illustration('geradores');
 if(slug==='geradores')return illustration('geradores');
 if(slug.startsWith('betoneira-'))return real('betoneiras','Foto da linha de betoneiras; capacidade a confirmar');
 if(slug.startsWith('compactador-'))return real('compactadores','Foto da linha de compactadores');
 if(slug.startsWith('escora-'))return real('escoras','Foto da linha de escoras metálicas');
 if(slug.startsWith('elemento-metalico-'))return real('andaimes','Foto da linha de elementos metálicos');
 if(slug.startsWith('piso-metalico-'))return real('pisos-metalicos','Foto da linha de pisos metálicos');
 if(slug.startsWith('martelo-rompedor-'))return real('marteletes','Foto da linha de rompedores; peso a confirmar');
 if(slug.startsWith('escada-')||slug==='escadas')return illustration('escadas');
 if(slug.startsWith('motobomba')||slug==='motobombas')return illustration('motobombas');
 if(slug.startsWith('placa-')||slug==='placas-vibratorias')return illustration('placas-vibratorias');
 if(slug.startsWith('compressor-')||slug==='compressores')return illustration('compressores');
 if(slug.startsWith('esmerilhadeira-')||slug==='esmerilhadeiras')return illustration('esmerilhadeiras');
 if(slug.startsWith('solda-')||slug==='solda')return illustration('solda');
 if(['hidrojet','enceradeiras','transformadores','furadeiras'].includes(slug))return illustration(slug);
 return null;
}
