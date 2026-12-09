# Loca Exata

Next.js 15, React 19 e TypeScript. Site com catálogo dinâmico e 144 fichas iniciais de equipamentos, catálogo pesquisável, seletor de geradores e solicitação pelo WhatsApp. As URLs anteriores são preservadas.

## Desenvolvimento e validação

```sh
npm ci
npm run dev
npm run typecheck
npm audit
npm run build
npm test
```

O build gera `.next/`. A hospedagem precisa do runtime Node.js (22 ou superior), com `npm run build` e `npm start`; export estático não suporta o painel e novas URLs. Após iniciar o servidor, `npm test` audita as 150 rotas originais, metadados, imagens, links, sitemap, robots e 404 no servidor real.

`npm run test:browser` exige o servidor Next iniciado em http://localhost:3000 e Chromium em `/usr/bin/chromium`. Valida filtros, busca, orçamento (sem envio), consentimento, conversão, navegação mobile, imagens e acessibilidade. As chamadas externas de rastreamento são interceptadas nesse teste para não gerar conversões reais. O Lighthouse foi executado separadamente; evidências em `research/validation`.

## Publicação

O projeto permanece na branch main do repositório original. A integração Hostinger é administrada externamente. Uma publicação Git não comprova que a implantação foi concluída; conferir o domínio após o deploy.

## Dados e fotografias

`app/catalog.json` preserva os 144 itens e respectivas referências. `research/catalog-audit.json` registra cada ficha e sua associação de imagem. Não foram acrescentadas capacidades nem preços. Uma referência genérica ao Instagram não é comprovação individual do modelo; especificações e disponibilidade devem ser confirmadas comercialmente.

A pasta `public/images/reais` contém 24 imagens já reduzidas, incluindo imagens de catálogo de furadeira e rosqueadeira. Os catálogos oficiais integrais continuam pendentes. Dois vídeos públicos do Instagram oficial foram obtidos e integrados na atualização seguinte. As imagens de produto preexistentes são identificadas como ilustrativas. Há 44 itens sem imagem associada, explicitamente sinalizados; não se deve considerar o catálogo fotográfico finalizado. A revisão de mídia seguinte tratou 41 imagens com assistência de IA, usando fundo branco nas apresentações de equipamentos e mantendo o ambiente nas cenas institucionais. Os originais permanecem intactos e acessíveis pelas fichas. Ilustrações continuam identificadas. Versões responsivas WebP em 480, 768 e 1000 px. Consulte research/validation/media/README.md para método, revisão e exceções.

## Medição e privacidade

Preservados AW-18609808649, AW-18609808649/jBQkCKHkkcgdEInK7KlF e GTM-P8R3X2CT. Scripts opcionais carregam somente após consentimento; sem consentimento, orçamento e navegação funcionam normalmente. A conversão mede a intenção de contato, não uma mensagem enviada ou contrato. Revisões futuras do contêiner GTM podem alterar os disparos e exigem nova validação. A política de privacidade descreve o funcionamento implementado e não substitui a revisão dos procedimentos internos da empresa.


## Painel administrativo

Acesse `/admin` com login `Loca.2027`. O primeiro acesso usa um link privado, temporário e de uso único para definir a senha (mínimo 12 caracteres). Não há senha padrão, senha no repositório nem envio de e-mail. O Supabase Auth utiliza internamente um identificador técnico; a interface pede somente login e senha. Recuperação sem e-mail deve ser feita pelo responsável técnico via Supabase Auth, com validação da identidade do administrador.

Os 144 itens originais foram importados como publicados, preservando URLs, descrições, fontes, fotos e especificações. Use **Novo equipamento** ou **Novo gerador**, preencha nome e descrição, envie foto JPG/PNG/WebP de até 5 MB e escolha **Publicado** ou **Rascunho**. Potência do gerador é opcional. Alterações aparecem na próxima consulta pública, sem novo deploy. Rascunhos saem do catálogo e sitemap. Não existe exclusão definitiva na interface. Conflitos entre edições simultâneas são detectados por revisão.

Banco e Storage: projeto Supabase `bmurpntzsolbrlylubqn`, organização santsdrsites, plano gratuito. A disponibilidade continua sujeita às cotas e políticas do plano gratuito. RLS bloqueia gravações de visitantes e usuários sem vínculo em `catalog_admins`. O navegador usa apenas chave publicável; a chave privilegiada fica no ambiente da Edge Function. Fotos são arquivos públicos; não enviar documentos ou conteúdo privado.

`database/schema.sql` registra a migração inicial; `database/seed.sql` registra a importação original (não executar para sobrescrever edições futuras). `database/admin-activate.ts.txt` é a função de ativação; seu token deve ser aleatório, armazenado apenas como SHA-256 em `admin_bootstrap`, com expiração. Essa tabela não tem políticas públicas por design: somente a função privilegiada acessa o token. Nunca colocar token, senha ou chave de serviço no Git. Após a ativação, o link deixa de funcionar.

`ADMIN_TEST_CREDENTIALS=/caminho/privado.json node scripts/check-admin.cjs` executa o fluxo real de login, cadastro, upload, publicação, rascunho e logout. O arquivo privado contém `testPassword` de uma conta de QA; não usar uma conta de produção sem preparar a limpeza dos registros `qa-*`. Testes públicos de navegador não enviam mensagens reais nem registram conversões de teste.
