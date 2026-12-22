import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root=resolve('dist');
const port=Number(process.env.PORT || 4321);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.pdf':'application/pdf','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2'};
const server=http.createServer(async (req,res)=>{
  try{
    let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let file=resolve(root,`.${pathname}`);
    if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}
    try{if((await stat(file)).isDirectory()) file=resolve(file,'index.html');}catch{}
    let content;
    try{content=await readFile(file);}catch{file=resolve(root,'404.html');content=await readFile(file);res.statusCode=404;}
    res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.end(content);
  }catch{res.writeHead(400);res.end('Bad request');}
});
server.listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}`));
process.on('SIGINT',()=>server.close(()=>process.exit()));
