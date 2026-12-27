import { link } from '../data.js';

export function GET({ site }) {
  const resources = [
    ['Serviços de visibilidade local', 'servicos/'],
    ['Como funciona o projeto de 30 dias', 'como-funciona/'],
    ['Guias para negócios locais', 'blog/'],
    ['Perguntas frequentes', 'perguntas-frequentes/'],
    ['Contato', 'contato/'],
  ];

  const content = [
    '# Seu Progresso Local',
    '',
    '> Agência de marketing na Vila Mascote, Zona Sul de São Paulo, com foco em Perfil da Empresa no Google e SEO local.',
    '',
    '## Páginas principais',
    '',
    ...resources.map(([label, path]) => `- [${label}](${new URL(link(path), site)})`),
    '',
  ].join('\n');

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
