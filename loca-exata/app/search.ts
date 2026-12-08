import type {Product} from './data';
export const normalize=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function distance(a:string,b:string){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=old}}return row[b.length]}
export function matches(p:Product,q:string){const text=normalize([p.name,p.category,p.description,...Object.values(p.specs)].join(' '));const words=text.split(/\W+/);return normalize(q).trim().split(/\s+/).every(token=>(/\d/.test(token)?text.split(/[^a-z0-9.,]+/).includes(token):text.includes(token))||(token.length>=4&&!/\d/.test(token)&&words.some(w=>Math.abs(w.length-token.length)<=1&&distance(w,token)<=1)))}
export function specification(p:Product,kind:string){return Object.entries(p.specs).filter(([key])=>normalize(key).includes(kind)).map(([,v])=>v).join(' / ')}
