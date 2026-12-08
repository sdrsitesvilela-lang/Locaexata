import approved from './processed-images.json';
const selected=new Set(approved);
export function imageAsset(src:string){src=src.replace('/reais/../products/','/products/');return selected.has(src)?src.replace('/images/','/images/processed/'):src}
export function imageSrcSet(src:string){const resolved=imageAsset(src);return resolved.startsWith('/images/processed/')?`${resolved.replace('.webp','-480.webp')} 480w, ${resolved.replace('.webp','-768.webp')} 768w, ${resolved} 1000w`:undefined}

export function catalogAsset(src:string){return imageAsset(src)}
