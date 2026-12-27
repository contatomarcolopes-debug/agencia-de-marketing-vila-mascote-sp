import {link,services} from '../data.js';
import {pages} from '../pages-data.js';
import {articles} from '../articles.js';
export function GET({site}) {
 if(!site) return new Response(null,{status:404});
 const routes=['','servicos/','investimento/','diagnostico-gratuito/','blog/','perguntas-frequentes/','contato/',...pages.filter(([s])=>!['resultados','depoimentos'].includes(s)).map(([s])=>s+'/'),...services.map(([s])=>'servicos/'+s+'/'),...articles.map(([s])=>'blog/'+s+'/')];
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(p=>'<url><loc>'+new URL(link(p),site).href+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
}
