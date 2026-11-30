# Loca Exata

Site em Next.js e TypeScript. Identidade preta e laranja, início com fachada ilustrativa, catálogo, página de geradores, apresentação institucional, contato e 59 fichas de equipamentos.

## Executar

```sh
npm ci
npm run dev
```

## Gerar versão estática

```sh
npm run build
```

A pasta `out/` contém a versão exportada. Sirva-a com suporte a rotas HTML sem extensão. Não houve publicação no domínio original.

## Navegação e orçamento

- Catálogo com quatro equipamentos iniciais, expandir/ocultar, categorias e busca.
- Geradores separados por faixas de potência, seleção de kVA e tensão necessária.
- Tensões confirmadas para compactos e cabinados vêm das fontes abaixo. Onde não há correspondência publicada por potência, a tensão escolhida é uma solicitação sujeita a confirmação, não garantia de disponibilidade.
- A troca da potência limpa a tensão escolhida para evitar pedidos com configuração anterior.
- Orçamento direcionado ao WhatsApp comercial com os dados escolhidos.
- Visualização aberta apenas pelo botão “Explorar em 360°”, em diálogo acessível. Sem reprodução automática ou links de MP4.

## Imagens e especificações

As sequências são 16 vistas ilustrativas geradas por IA; não são modelos GLB técnicos. O visitante controla a troca de vistas, por arraste, teclado ou botões, e o zoom. A representação da categoria é compartilhada pelas potências de geradores. Mantida uma identificação discreta de imagem ilustrativa. A fachada do início é uma perspectiva ilustrativa baseada na foto original; a foto real permanece na página institucional.

As especificações existentes foram preservadas e os dados de tensão complementados conforme as fontes. Dimensões não publicadas não foram inventadas e não ocupam linhas vazias na ficha comercial.

Fontes consultadas em 30/11/2026:
- https://www.locaexata.com.br/geradores
- https://locaexata.com.br/gerador%2055kva.html
- https://locaexata.com.br/gerador-10kva.html
- https://www.locaexata.com.br/

## Verificação

```sh
node scripts/check-redesign.cjs
npm run build
```

Testes de componentes em DOM simulado: catálogo 4/17/4, categorias, faixas de potência, opções de tensão, limpeza da seleção, link WhatsApp, abertura/fechamento do visualizador, ausência de rotação automática, avanço manual, zoom e presença de arquivos para 59 produtos. Build e TypeScript aprovados.

A revisão visual final em navegador continua pendente: o preview gerenciado falhou por timeout do relay. Os testes em DOM simulado não validam composição visual, gestos reais no iPhone ou performance de renderização. Nenhuma alegação de 3D fotorrealista em tempo real é feita.
