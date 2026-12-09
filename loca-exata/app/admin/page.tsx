import AdminPanel from './AdminPanel';
export const metadata={title:'Painel administrativo | Loca Exata',robots:{index:false,follow:false},referrer:'no-referrer' as const};
export default function Page(){return <main id="conteudo" className="section admin-shell"><AdminPanel/></main>}
