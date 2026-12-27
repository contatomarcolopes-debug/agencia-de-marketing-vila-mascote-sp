# Auditoria do Seu Progresso Local

Verificação em 27/12/2026. Projeto Astro da agência de marketing na Vila Mascote, Zona Sul de São Paulo, voltada a comércios e prestadores de serviços que buscam clientes da região por meio do Perfil da Empresa no Google e SEO local. Conversão principal pelo WhatsApp para diagnóstico.

## Diagnóstico e alterações

| Prioridade | Verificação na Cloudflare | Alteração preparada |
|---|---|---|
| P0 | 57 páginas de conteúdo retornaram HTTP 200, todas com noindex. A página inicial estava sem canônica e sem X-Robots-Tag observado no cabeçalho consultado. | A URL pública passa a ser o endereço padrão da compilação. As 55 páginas incluídas no sitemap saem com index, follow e canônicas próprias. |
| P0 | sitemap.xml retornava 404. Robots.txt permitia rastreamento, mas não indicava o sitemap. | Sitemap recriado automaticamente pelo Astro a cada compilação e anunciado no robots.txt. |
| P1 | A ausência da URL base também suprimia Open Graph de imagem e URL no HTML da página inicial. | A mesma URL configura as canônicas, URLs do Open Graph e identificadores absolutos do JSON-LD. Alterar SITE_URL quando houver domínio definitivo. |
| P2 | O texto de entrada repetia o H1 e o primeiro botão tinha um rótulo longo. | Abertura mais curta, chamada “Agendar diagnóstico pelo WhatsApp” e link secundário “Faça o teste no Google”. |
| P2 | As imagens acessíveis junto ao material eram capturas do GitHub da doceria. | Mantida a ilustração do bairro na inicial. Uma foto profissional do Marcos na seção de equipe é o próximo encaixe, quando a imagem correta estiver disponível. |
| P3 | llms.txt retornava 404. | Arquivo gerado com links oficiais do site para serviços, processo, blog, FAQ e contato. Sua presença não é indicador de citação. |

## Visual e conversão

O fundo branco e o azul bem claro (#F4F8FC) alternam as seções. Títulos em azul-marinho (#142B46) têm contraste calculado de 13,44:1 sobre azul claro. Links secundários em azul (#215A98) têm contraste de 6,60:1 nesse fundo. O verde escuro (#146447) fica nos botões de WhatsApp, com contraste de 7,13:1 com texto branco. O rótulo do botão indica o destino. O formulário existente monta uma mensagem para revisão no WhatsApp.

## Validação local

- npm run build compilou 58 páginas HTML, incluindo a página 404, em 682 ms no ambiente de trabalho. Esse número mede a geração do site, não a velocidade para o visitante.
- As 55 URLs do sitemap coincidiram com as 55 páginas marcadas para indexação. A página 404 e as páginas de resultados e depoimentos mantêm noindex.
- Cada HTML gerado teve um H1 e JSON-LD válido sintaticamente. Sem títulos ou descrições duplicados no conjunto compilado. Não foram encontrados destinos internos ausentes no HTML nem páginas de conteúdo órfãs no conjunto gerado.
- A presença do JSON-LD não comprova elegibilidade para resultados enriquecidos. Core Web Vitals, testes visuais em dispositivos e navegadores, dados de conversão e acessibilidade completa ainda precisam de validação.
- O robots.txt continua permitindo acesso aos robôs pela regra geral. Isso é distinto de permissões na Cloudflare, que exigem inspeção das configurações da conta. OpenAI diferencia OAI-SearchBot (busca) e GPTBot (treinamento). O Google documenta separadamente os controles de pesquisa e uso por seus produtos generativos.

## Concorrência, conteúdo e autoridade

A busca exploratória foi “agencia marketing Vila Mascote SEO local Google Meu Negócio concorrentes Zona Sul São Paulo”. A FerAds destaca análise do perfil e lista de correções. A LAARO apresenta atendimento na Zona Sul e captação presencial. A Data Local apresenta diagnóstico de posição no Google Maps. São referências orgânicas retornadas na consulta, sem inferência de posição no Google Maps.

A oportunidade para o Seu Progresso Local é mostrar uma amostra real do diagnóstico, com autorização e sem dados pessoais do cliente, explicando o que se mede antes e depois dos 30 dias e o que o cliente recebe. Vincular os guias existentes à página de serviço ou diagnóstico correspondente. Para autoridade externa, priorizar referências de parceiros locais e estudos de caso autorizados que tenham utilidade editorial.

Termos candidatos por intenção: “agência de marketing Vila Mascote” para a inicial; “otimização de Perfil da Empresa no Google” e “SEO local Zona Sul SP” para serviços; “como aparecer no Google Maps” para o guia existente. A consulta exploratória confirmou pertinência temática, sem dados de volume, dificuldade ou posição.

## Plano de 30, 60 e 90 dias

| Prazo | Ação | Medida |
|---|---|---|
| 30 dias | Publicar o ZIP no repositório existente, conferir HTML e sitemap públicos, verificar propriedade no Search Console e no Bing Webmaster Tools e enviar o sitemap. Confirmar link oficial do Perfil da Empresa e imagens. | URLs enviadas, status de indexação e primeira base de impressões e cliques. |
| 60 dias | Analisar consultas reais, sobreposição entre páginas de serviços, dados de experiência mobile e eventos de WhatsApp. Publicar um exemplo de diagnóstico autorizado. | Consultas por página, cliques no WhatsApp e contatos qualificados. |
| 90 dias | Comparar períodos equivalentes, atualizar guias com dúvidas reais e buscar menções de parceiros. Repetir consultas sem marca nas plataformas de IA acessíveis, registrando data, localização e fontes. | Tráfego orgânico, conversões e citações efetivamente observadas. |

## Publicação e pendências

Os arquivos modificados são astro.config.mjs, src/site.css e src/pages/index.astro. O pacote inclui src/pages/llms.txt.js e a configuração wrangler.jsonc correspondente ao Worker informado. Extraia o ZIP e coloque seu conteúdo dentro da pasta já existente seu-progresso-local-astro do repositório, onde está o package.json. Preserve configurações do repositório que tenham sido atualizadas após a cópia de origem. O deploy continua com npm run build e npx wrangler deploy.

A versão pública não foi modificada nesta execução. Para aplicar e validar em produção é necessário acesso de escrita ao repositório ou que o código seja enviado pelo titular. Search Console, Bing, Ahrefs, GA4/GTM e Cloudflare exigem acesso às propriedades pertinentes. Faltam dados para afirmar indexação real, métricas históricas, volumes, backlinks, desempenho de campo ou recomendações de IAs. Não foram executadas consultas externas a assistentes nem configurados rastreadores de analytics.

## Referências consultadas

- https://developers.google.com/search/docs/crawling-indexing/block-indexing
- https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- https://developers.openai.com/api/docs/bots
- https://www.feradscompany.com.br/
- https://www.laaro.digital/agencia-de-marketing-zona-sul/
- https://www.datalocal.com.br/
