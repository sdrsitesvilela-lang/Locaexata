import catalog from './catalog.json';
export type Product={slug:string;kind?:string;photoNote?:string;photoOriginal?:string;name:string;category:string;cell:number|null;image:string;description:string;features:string[];specs:Record<string,string>;dimensions:string|null;source:string;sourceNote:string;illustrative:boolean};
export const products=catalog as Product[];
export const whatsapp='https://wa.me/5531984966377';
