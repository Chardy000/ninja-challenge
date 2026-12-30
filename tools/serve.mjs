// Serves the game folder on port 8000 with caching off, so a reload always shows the newest change.
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','game');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg','.css':'text/css'};
export const serve=port=>new Promise((ok,no)=>{
  const s=http.createServer(async(q,r)=>{
    try{
      let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';
      const f=path.join(root,p);if(!f.startsWith(root+path.sep))throw 0;
      const b=await readFile(f);r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});r.end(b);
    }catch{r.writeHead(404);r.end('Not found')}
  });
  s.once('error',no);s.listen(port,()=>ok(s));
});
if(process.argv[1]===fileURLToPath(import.meta.url)){const port=+process.env.PORT||8000;await serve(port);console.log(`Ninja Challenge: http://localhost:${port}`)}
