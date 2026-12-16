// Run with Node.js before publishing. Keep the loading screen ahead of the bundle.
import {readFileSync,writeFileSync} from 'node:fs';
const read=name=>readFileSync(new URL(name,import.meta.url));
const styles=['style.css','awards.css','welcome.css','reader.css','return.css'];
const scripts=['art.js','welcome.js','stories.js','awards.js','site.js','reader.js','return.js'];
function inline(names,tag){
  return names.map(name=>{
    const text=read(name).toString();
    if(text.toLowerCase().includes('</'+tag))throw Error('Unexpected closing tag in '+name);
    return '<'+tag+' data-source="'+name+'">\n'+text+'\n</'+tag+'>';
  }).join('\n');
}
const html=read('page.template.html').toString()
  .replace('<!-- styles -->',()=>inline(styles,'style'))
  .replace('__PORTRAIT__',()=> 'data:image/webp;base64,'+read('avatar-web.webp').toString('base64'))
  .replace('<!-- scripts -->',()=>inline(scripts,'script'));
writeFileSync(new URL('index.html',import.meta.url),html);
