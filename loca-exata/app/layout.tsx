import type {Metadata} from 'next';
import './style.css';
export const metadata:Metadata={title:{default:'Loca Exata | Equipamentos para construir mais',template:'%s | Loca Exata'},description:'Locação de betoneiras, compactadores, geradores e andaimes em Belo Horizonte e região metropolitana. Desde 2009.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><a className="skip" href="#conteudo">Pular para o conteúdo</a>{children}</body></html>}
