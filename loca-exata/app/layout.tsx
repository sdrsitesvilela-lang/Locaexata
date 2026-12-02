import type {Metadata} from 'next';
import {Header,Footer} from './SiteChrome';
import './style.css';
export const metadata:Metadata={title:{default:'Loca Exata | Locação de equipamentos e geradores',template:'%s | Loca Exata'},description:'Locação de máquinas, ferramentas e geradores em Belo Horizonte, com filial em Pará de Minas e atendimento ao Triângulo Mineiro. Consulte equipamentos, escolha potência e tensão e solicite seu orçamento.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><a className="skip" href="#conteudo">Pular para o conteúdo</a><Header/>{children}<Footer/></body></html>}
