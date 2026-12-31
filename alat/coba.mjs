// Server kecil untuk mencoba game di PC sebelum dikirim. http://localhost:5173
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'
const akar=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),pub=path.join(akar,'public')
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'}
http.createServer((q,r)=>{let u='/';try{u=decodeURIComponent(q.url.split('?')[0])}catch{}
  const f=u==='/'||u==='/index.html'?path.join(akar,'index.html'):path.join(pub,path.normalize(u))
  if(f!==path.join(akar,'index.html')&&!f.startsWith(pub+path.sep)){r.writeHead(403);return r.end()}
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end('404')}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});r.end(d)})
}).listen(5173,'127.0.0.1',()=>console.log('http://localhost:5173'))
