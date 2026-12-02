# Página de vendas — experiência guiada | 02/12/2026

Página inicial em index.html, com experiencia.css e flow.js. Prévia comercial: node preview-publicacao.cjs, http://localhost:4199/. Checkout real configurado. Meta e Cakto mantêm carregamento automático, respeitando desativação salva. A navegação conserva a query de campanha e o CTA recebe UTMs e identificadores.

# Mãe da Guarda | Página, políticas e rastreamento

Atualização de 26/11/2026. Projeto estático em HTML, CSS e JavaScript, publicado pela integração GitHub/Vercel.

## Arquivos

- index.html e styles.css: oferta de guia adaptável para conversas difíceis. CTA inicial leva à oferta final, único bloco com preço e compra.
- amostra.html e amostra.js: seis cenas ilustrativas e três faixas etárias, sem cadastro ou persistência das escolhas.
- termos.html, privacidade.html e reembolso.html: políticas e identificação fornecida pelo proprietário.
- config.js: checkout Cakto, contato da responsável, garantia de sete dias, acesso vitalício e Pixel ID. Vendas ativadas por instrução expressa do proprietário.
- page.js: validação das condições de abertura das vendas.
- marketing.js: consentimento, script Cakto e Meta Pixel. Meta PageView e Cakto iniciam na abertura, salvo desativação salva. Preferências podem ser alteradas pelo rodapé.
- COPY-FINAL.txt: texto atual da página e da amostra.
- STATUS.md e PENDENCIAS-PARA-PUBLICAR.md: estado real e verificações restantes.
- preview-local.cjs: servidor de prévia restrito ao computador local.

## Prévia local

Execute `node preview-local.cjs` e abra http://127.0.0.1:4184/ . Encerre com Ctrl+C.

## Integrações

- Checkout: https://pay.cakto.com.br/anjwoj4_1363309 . O resumo aberto no navegador confirmou total de R$ 19,90. Nenhuma transação foi executada.
- Metatag de verificação Meta inserida estaticamente no head do index.html. A confirmação no painel Meta será feita pelo proprietário.
- CNAME pixels.maedaguarda.com.br → pixels.cakto.com.br, TTL 300, configurado na Hostinger e confirmado em consulta pública ao DNS.
- Script oficial da Cakto incluído em template inerte e instanciado automaticamente na abertura, salvo desativação salva. Oferta identificada por data-offer=anjwoj4_1363309.
- Meta Pixel 1407725847226768: código-base PageView na abertura, respeitando desativação salva. Purchase e InitiateCheckout ficam na integração do checkout Cakto, sem disparos de compra pela página de apresentação.

## Estado comercial

O proprietário confirmou produto pronto, entrega por e-mail e redirecionamento após confirmação do pagamento, acesso vitalício e garantia de sete dias. Forneceu os dados da responsável e o e-mail de atendimento. As políticas incorporam essas condições.

Na conferência pública, app.maedaguarda.com.br ainda exibe rótulo de demonstração e sac.maedaguarda.com.br informa que não envia mensagens. O proprietário informou que está finalizando o SAC. O e-mail de atendimento foi incluído nas políticas, sem criar uma seção adicional de suporte na página principal.

Em nova instrução de 24/11/2026, o proprietário autorizou a abertura das vendas e a retirada dos avisos de indisponibilidade para iniciar o tráfego. O CTA de compra usa o checkout real já fornecido e funciona como link no HTML, inclusive sem JavaScript. CTAs anteriores levam à seção final ou à amostra. A validação de configuração continua verificando checkout HTTPS, produto e dados comerciais. Os flags purchaseFlowTested, deliveryFlowTested e refundFlowTested permanecem false como registro dos testes ainda não executados; não são usados para contradizer esta autorização de abertura.

Backups, fontes auditadas, evidências e relatório ficam em backup-integracoes-2026-11-24/ e auditoria-integracoes-2026-11-24/, somente na pasta local.

Ao trocar a oferta, atualizar config.js, o href data-buy em index.html e o data-offer do tracker Cakto, mantendo preço e políticas coerentes. O checkout atual é o fornecido pelo proprietário; não foi criado link provisório.
