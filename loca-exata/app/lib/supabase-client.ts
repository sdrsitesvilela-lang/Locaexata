import {createClient} from '@supabase/supabase-js';
import {supabaseUrl,supabaseKey} from './supabase-config';
export const supabase=createClient(supabaseUrl,supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storage:typeof window==='undefined'?undefined:window.sessionStorage}});
export function loginIdentity(login:string){return login.trim().toLowerCase()==='loca.2027'?'loca.2027@admin.locaexata.invalid':`${login.trim().toLowerCase().replace(/[^a-z0-9.]/g,'')}@admin.locaexata.invalid`}
