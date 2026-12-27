# Seu Progresso Local

Site estático em Astro com código para o GitHub e configuração de produção para a Netlify.

## Publicação pelo navegador

1. Crie um repositório para este site no GitHub.
2. Extraia o ZIP e envie à raiz do repositório o conteúdo extraído, incluindo a pasta src, a pasta public, netlify.toml, astro.config.mjs, package.json e package-lock.json. Confirme na branch principal.
3. Na Netlify, importe o novo repositório. O netlify.toml define o comando npm run build e a pasta de publicação dist. A URL oficial é obtida automaticamente da Netlify em produção, ou pode ser definida em SITE_URL para outro provedor.
4. Publique e confira a página inicial, o formulário de WhatsApp e o sitemap.xml na URL final.

Para outra hospedagem estática, defina SITE_URL como a origem pública e SITE_BASE como o prefixo do projeto, se houver. Sem URL oficial, o HTML fica com noindex e o sitemap não é emitido.

## Desenvolvimento

Instale Node.js 24. Rode npm ci e npm run dev. Para compilar, use npm run build.

## Antes de lançar

- Confirme se a lista de bairros sugeridos está correta para seu atendimento. Ela aparece como cobertura sob consulta.
- Envie a fotografia oficial de Marcos Lopes para inserção. A página inicial usa uma ilustração cartográfica decorativa. O símbolo azul atual foi criado para este projeto.
- Cadastre BLOG_PUBLICATION_DATE na hospedagem como a data real da primeira publicação, em formato AAAA-MM-DD. Os artigos estão identificados como autoria institucional, com link para Marcos como responsável editorial. Revise os textos antes de assinar autoria individual.
- Confirme a vigência do desconto de R$ 1.000,00 na manutenção opcional e o escopo da panfletagem.
- Revise a Política de Privacidade e os Termos de Uso conforme a operação real. O formulário abre uma mensagem no WhatsApp. O visitante confirma o envio no aplicativo.
- Confirme casos e depoimentos autorizados antes de publicá-los. As páginas estão disponíveis para edição e excluídas do sitemap até receberem conteúdo verificável.
- Envie o link oficial do Perfil da Empresa, se houver, e os identificadores de Analytics e ferramentas de verificação. Nenhuma tag de medição foi ativada. Defina o tratamento de dados e o consentimento antes de ativar a medição.
