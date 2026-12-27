import {link} from '../data.js';
export function GET({site}) {
 const text='User-agent: *\nAllow: /\n'+(site?'Sitemap: '+new URL(link('sitemap.xml'),site).href+'\n':'');
 return new Response(text,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
