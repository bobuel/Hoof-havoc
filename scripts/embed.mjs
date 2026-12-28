import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
const files={}
for(const name of readdirSync('web')){
 const type={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',woff2:'font/woff2',txt:'text/plain',css:'text/css'}[name.split('.').pop()]
 if(type)files['/'+name]=[type,readFileSync('web/'+name).toString('base64')]
}
writeFileSync('dist/server/index.js',readFileSync('worker/arena.js','utf8')+'\nconst files='+JSON.stringify(files)+'\n'+readFileSync('worker/index.js','utf8'))
