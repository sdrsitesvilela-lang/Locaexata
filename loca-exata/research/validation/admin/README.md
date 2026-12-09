# Validação do painel — 9 de dezembro de 2026

- Banco separado na organização santsdrsites; criação cotada em US$ 0/mês. Nenhum upgrade contratado.
- 144 cadastros importados como publicados. URLs e detalhes originais preservados.
- Instalação limpa com npm ci; npm audit: zero vulnerabilidades. Typecheck e build de produção aprovados.
- Servidor Next real: 150 rotas originais, 36 URLs de imagens renderizadas, 166 links internos; HTTP, h1, descrição, canonical, sitemap, robots, 404 e noindex do painel verificados. Não usa o antigo export como evidência.
- Navegador Chromium: login por nome, primeiro acesso, confirmação de senha, troca de senha exigindo senha atual, login após troca, cadastro de gerador, foto enviada ao Storage real, nova URL pública, seletor de geradores, rascunho oculto, logout.
- Primeiro acesso: fragmento de ativação removido da barra antes de qualquer formulário; tags comerciais não carregam em /admin, inclusive com consentimento previamente aceito.
- RLS: gravação anônima bloqueada; usuário autenticado sem vínculo administrativo vê 144 publicados e zero rascunhos; não pode atribuir privilégios. Ativação inválida/repetida bloqueada. Revisão antiga não sobrescreve edição recente.
- Site público: busca aproximada, filtros, ordenação, paginação, seleção de gerador, ampliação de foto, mensagem de orçamento, consentimento e um evento de conversão por interação. As tags foram interceptadas, sem conversões reais nem mensagens enviadas.
- Acessibilidade automatizada axe WCAG A/AA em 390 e 1440 px, sem violações nas telas testadas. Sem overflow horizontal nem erros JavaScript de página. Isso não substitui uma auditoria manual completa com leitores de tela.
- Os dois vídeos existentes reproduzem; nenhum MP4 é carregado antes da interação.

## Limitações e operação

O projeto usa runtime Node, Supabase Auth, Postgres e Storage. Alterações de publicação refletem em novas consultas ao site e sitemap. Uma aba pública já aberta pode precisar ser atualizada. O plano gratuito tem cotas e políticas de disponibilidade; não foi contratado serviço pago.

O advisor Supabase apontou INFO para admin_bootstrap sem políticas: bloqueio intencional de acesso público, pois somente a Edge Function privilegiada lê/escreve essa tabela. Também apontou WARN por proteção contra senhas vazadas desabilitada (recurso gerenciado do Auth, não vulnerabilidade de pacote). Não foi contratado upgrade; a aplicação exige 12 caracteres para definir/trocar senha. Referências: https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy e https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection.

Recuperação sem e-mail exige atendimento do responsável técnico via Supabase Auth. Não há exclusão definitiva no painel. Fotos de Storage são públicas; arquivos enviados e depois substituídos permanecem até limpeza técnica. Os 44 itens originalmente sem fotografia continuam com indicação de foto sob consulta; o painel permite preenchê-los. Nenhuma imagem ilustrativa nova foi criada nesta etapa.

Os registros e arquivos de QA e a conta temporária são removidos antes da entrega. O administrador final define sua própria senha por um token privado, de uso único e com expiração; nenhum token ou senha integra este repositório.
