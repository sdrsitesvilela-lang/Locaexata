import 'server-only';
import {cache} from 'react';
import {supabaseUrl,supabaseKey} from './supabase-config';
import type {Product} from '../data';
export const getCatalog=cache(async():Promise<Product[]>=>{const r=await fetch(supabaseUrl+'/rest/v1/catalog_items?status=eq.published&order=sort_order.asc,name.asc&select=*',{headers:{apikey:supabaseKey},cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)throw new Error('Catálogo temporariamente indisponível');const rows=await r.json();return rows.map((r:any)=>({...r.details,slug:r.slug,name:r.name,description:r.description,category:r.category,kind:r.kind,image:r.photo_url,photoNote:r.photo_note,photoOriginal:r.photo_original,features:r.details.features||[],specs:r.details.specs||{},dimensions:r.details.dimensions||null,source:r.details.source||'',sourceNote:r.details.sourceNote||'',illustrative:r.details.illustrative||false}));});
