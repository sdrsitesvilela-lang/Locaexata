# Loca Exata

Next.js 15, React 19 e TypeScript. Site estático com 144 fichas de equipamentos, catálogo pesquisável, seletor de geradores e solicitação pelo WhatsApp. As URLs anteriores são preservadas.

## Desenvolvimento e validação

```sh
npm ci
npm run dev
npm run typecheck
npm audit
npm run build
npm test
```

O build exporta `out/`. A hospedagem deve resolver `/equipamentos/nome` para o HTML correspondente; não substituir páginas inexistentes pela home. `npm test` audita todos os HTML exportados, metadados, imagens, links e quantidade de itens.

`npm run test:browser` exige o export servido em http://localhost:3000 e Chromium em `/usr/bin/chromium`. Valida filtros, busca, orçamento (sem envio), consentimento, conversão, navegação mobile, imagens e acessibilidade. As chamadas externas de rastreamento são interceptadas nesse teste para não gerar conversões reais. O Lighthouse foi executado separadamente; evidências em `research/validation`.

## Publicação

O projeto permanece na branch main do repositório original. A integração Hostinger é administrada externamente. Uma publicação Git não comprova que a implantação foi concluída; conferir o domínio após o deploy.

## Dados e fotografias

`app/catalog.json` preserva os 144 itens e respectivas referências. `research/catalog-audit.json` registra cada ficha e sua associação de imagem. Não foram acrescentadas capacidades nem preços. Uma referência genérica ao Instagram não é comprovação individual do modelo; especificações e disponibilidade devem ser confirmadas comercialmente.

A pasta `public/images/reais` contém 24 imagens já reduzidas, incluindo imagens de catálogo de furadeira e rosqueadeira. Os catálogos oficiais integrais continuam pendentes. Dois vídeos públicos do Instagram oficial foram obtidos e integrados na atualização seguinte. As imagens de produto preexistentes são identificadas como ilustrativas. Há 44 itens sem imagem associada, explicitamente sinalizados; não se deve considerar o catálogo fotográfico finalizado. A revisão de mídia seguinte tratou 41 imagens com assistência de IA, usando fundo branco nas apresentações de equipamentos e mantendo o ambiente nas cenas institucionais. Os originais permanecem intactos e acessíveis pelas fichas. Ilustrações continuam identificadas. Versões responsivas WebP em 480, 768 e 1000 px. Consulte research/validation/media/README.md para método, revisão e exceções.

## Medição e privacidade

Preservados AW-18609808649, AW-18609808649/jBQkCKHkkcgdEInK7KlF e GTM-P8R3X2CT. Scripts opcionais carregam somente após consentimento; sem consentimento, orçamento e navegação funcionam normalmente. A conversão mede a intenção de contato, não uma mensagem enviada ou contrato. Revisões futuras do contêiner GTM podem alterar os disparos e exigem nova validação. A política de privacidade descreve o funcionamento implementado e não substitui a revisão dos procedimentos internos da empresa.
