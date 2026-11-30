# Estado atual — animações IA em todo o catálogo

Atualização de 30/11/2026. Esta seção substitui os estados históricos abaixo.

Todas as 59 páginas de equipamentos usam o visualizador local AiTurntable. Há 17 sequências ilustrativas geradas por IA, com 16 vistas por família, arraste, teclado, reprodução/pausa, seletor de vista, zoom e download MP4. As 42 variações de potência compartilham as sequências de geradores compactos/cabinados. Não representam o modelo exato de cada potência.

São animações de imagens, não geometria 3D GLB/GLTF nem rotação contínua calculada em tempo real. Detalhes podem variar entre quadros. Não há animação mecânica ou vista explodida. A interface informa essas limitações. Medidas desconhecidas continuam explicitamente não publicadas; não foram deduzidas das imagens.

Os visualizadores Sketchfab históricos foram substituídos. Os 17 sprites WebP e 17 MP4 são servidos localmente, sob demanda, sem reprodução automática. Galeria independente: public/animations/index.html. Fontes das artes: research/animation-sources.json. Exportação: scripts/package-animations.cjs.

Validação: build Next.js com TypeScript aprovado, 59 páginas de produto exportadas. Os 17 MP4 passaram por verificação ffprobe. Playwright/Chromium validou carregamento e avanço de vista nas 59 páginas, além de reprodução, zoom, teclado e ausência de overflow em 390 px. Teste executado contra a exportação estática, com arquivos locais interceptados pelo Playwright (scripts/check-animations.cjs). Capturas desktop/mobile em research/animations-*.png. Projeto não publicado no domínio original.

## Histórico de desenvolvimento

# Loca Exata

Implementação parcial em Next.js 15, TypeScript, GSAP/ScrollTrigger e Lenis.

## Executar

npm install
npm run dev
npm run build

Build estático em out/. A prévia usa a porta 4173 por padrão.

## Implementado

Página inicial, catálogo filtrável, quatro páginas de categorias, institucional, diferenciais, contato, localização via Google Maps e orçamento que prepara mensagem no WhatsApp. Conteúdo extraído de https://locaexata.com.br em 27/11/2026. Imagens obtidas do mesmo site, sem verificação independente dos direitos de terceiros. Não são informadas capacidades ou modelos específicos que a fonte não confirma.

## Referência

Capturas e texto extraído em research/. Tec2D: fundo escuro, alto contraste, imagem de produto dominante, navegação discreta, revelações por scroll, composição espaçada. Capturas completas iniciais incluem áreas ainda ocultas por animações; tec2d-revealed.png registra conteúdo após scroll.

## Pendências importantes

Não há modelos GLB/GLTF licenciados no projeto. Three.js, R3F e Drei estão instalados, mas a experiência 3D NÃO foi implementada. Não estão disponíveis rotação 360°, HDRI/PBR, hotspots, animação mecânica, vista explodida ou compressão 3D. Não substituir fotografias por geometria simplificada. Solicitar arquivos licenciados e especificações verificadas antes dessa fase.

O build e a verificação TypeScript passaram. Testes visuais e funcionais do novo site ainda pendentes: sites-preview falhou por timeout do relay de navegador após correção dos argumentos de inicialização do Next.js. Nenhuma publicação realizada, nenhum contato enviado e nenhum arquivo alterado no site original.

Metadados usam noindex durante desenvolvimento. Alterar somente após revisão e configuração do domínio final. Não há backend de leads: o visitante revisa e envia a mensagem no WhatsApp. Não há persistência local dos dados do formulário.

## Atualização do catálogo — 27/11/2026

Pesquisa ampliada: o domínio com www apresenta outras linhas e potências não presentes nos quatro destaques da página inicial antiga. Agora são 17 famílias e 42 entradas de potência de geradores (59 páginas de catálogo). Não é garantia de estoque, nem confirmação de que todas as variantes sejam equipamentos distintos disponíveis. O serviço público usado pelo catálogo antigo retornou Access Denied; não foi possível garantir exaustividade.

Fontes por item em app/catalog.json. Fontes principais:
- https://www.locaexata.com.br/
- https://www.locaexata.com.br/geradores
- https://locaexata.com.br/gerador%2055kva.html
- https://locaexata.com.br/gerador-10kva.html

Imagens geradas por IA em estilo render 3D, explicitamente ilustrativas e sem correspondência garantida a marcas/modelos reais. Atlas WebP compartilhado (~197 KB) para 16 categorias, mais imagem do transformador. Não constituem desenhos técnicos nem evidência de proteções/certificações. Zoom e perspectiva CSS são interações de imagem 2D: não há modelo GLB, rotação 360° ou animação mecânica. Dimensões apenas onde publicadas pela fonte; valores da ficha de 10 kVA são aproximados. Nenhuma dimensão genérica de fabricante foi atribuída a equipamento não identificado.

Nova tentativa da prévia falhou novamente no relay da infraestrutura. Build Next.js e TypeScript aprovados; testes visuais interativos continuam pendentes.

## Rotação 3D real — integração atual

Adicionados visualizadores Sketchfab para betoneira, andaime móvel e gerador portátil, além do showroom na página inicial. Cada um carrega geometria real em iframe após ativação pelo visitante, com controles nativos de órbita/zoom. Modelos ilustrativos, sem correspondência garantida à frota. Licenças CC BY 4.0 confirmadas pela API pública e registradas em research/3d; créditos e links exibidos junto ao visualizador. Não são arquivos GLB locais nem renderização R3F local. O funcionamento depende de Sketchfab, conexão e WebGL.

Build Next.js e TypeScript passaram após integração. Tentativa de teste direto do visualizador da betoneira com Playwright/Chromium headless retornou “Something went wrong with the 3D viewer”; portanto carregamento visual e rotação NÃO foram validados neste ambiente. Capturas em research/3d. Outras categorias mantêm imagens 2D explicitamente identificadas; rotação real para toda a frota permanece pendente de modelos adequados.

## Ampliação e bloqueios da cobertura 3D

Integrações ampliadas para 8 famílias: betoneira, andaime, gerador portátil, motobomba (referência elétrica), compressor, esmerilhadeira, solda e gerador cabinado (referência de obra sobre reboque). Licenças CC BY verificadas pela API; miniaturas inspecionadas. Modelos de referência não descrevem a frota ou as medidas publicadas. Funcionamento interativo continua NÃO validado; a falha anterior do visualizador não foi resolvida. Acrescentados links para abrir o original e indicação explícita onde só há imagem.

Permanecem sem modelos adequados: compactador de percussão, escada extensível de fibra, lavadora, hidrojet, placa vibratória, martelete, furadeira industrial, enceradeira industrial e transformador. Também faltam correspondências dos modelos para cada potência de gerador. Foram rejeitados candidatos incompatíveis: escada de abrir curta, transformador de parede, enceradeira de museu, compactor de lixo. A lavadora encontrada tinha miniatura indisponível e 1,8 milhão de triângulos; não foi integrada sem validação visual. Modelos pagos encontrados para compactador não foram adquiridos.

Para cumprir 100% do escopo original, são necessários modelos licenciados adequados (arquivos GLB/GLTF ou modelagem dedicada a partir de referências suficientes), além de um ambiente no qual o carregamento e os controles possam ser testados. Não basta multiplicar iframes nem girar uma imagem plana.
