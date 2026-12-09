'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <main id="conteudo" className="section"><h1>Não foi possível carregar esta página.</h1><p>Por favor, tente novamente. Você também pode falar com a equipe pelo telefone (31) 3452-5956.</p><button className="button" onClick={reset}>Tentar novamente</button></main>}
