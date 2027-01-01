const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),http=require('http'),path=require('path');
(async()=>{const TL=JSON.parse(fs.readFileSync("plan.json")),N=Math.round(TL.T*TL.fps);
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,'.',decodeURI(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',{'.html':'text/html','.js':'text/javascript'}[path.extname(f)]||'application/octet-stream');r.end(b)})}).listen(0,'127.0.0.1');
await new Promise(r=>srv.once('listening',r));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e));await p.goto(`http://127.0.0.1:${srv.address().port}/scene.html`);
 await p.evaluate(c=>{window.CTA=c},process.env.CTA);await p.waitForFunction(()=>window.ready,null,{timeout:90000});return p};
const shot=async(p,i)=>Buffer.from((await p.evaluate(i=>{render(i);return document.getElementById("o").toDataURL('image/jpeg',.96)},i)).split(',')[1],'base64');
const still=process.argv[2];
if(still==='seg'){const a=+process.argv[3],z=Math.min(N,+process.argv[4]),p=await open();
 const ffs=['Y','F'].map(x=>spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',''+TL.fps,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-threads','1','-crf','16','-maxrate','28M','-bufsize','28M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`s${process.argv[5]}${x}.mp4`],{stdio:['pipe','inherit','inherit']}));
 for(let i=a;i<z;i++){const two=await p.evaluate(i=>['Subscribe','Follow'].map((c,k)=>{window.CTA=c;render(i,0,k);return document.getElementById('o').toDataURL('image/jpeg',.95).split(',')[1]}),i);
  for(const k of[0,1])if(!ffs[k].stdin.write(Buffer.from(two[k],'base64')))await new Promise(r=>ffs[k].stdin.once('drain',r))}
 await Promise.all(ffs.map(f=>{f.stdin.end();return new Promise(r=>f.on('close',r))}))}
else if(still==='thumb'){const p=await open();fs.writeFileSync(process.argv[3],Buffer.from((await p.evaluate(i=>{render(i,1);return document.getElementById('o').toDataURL('image/jpeg',.95)},Math.round(TL.thumb*TL.fps))).split(',')[1],'base64'))}
else if(still){const p=await open();for(const s of still.split(',')){const t0=Date.now();fs.writeFileSync(`${process.argv[3]}/s${s}.jpg`,await shot(p,Math.round(s*TL.fps)));console.log(s,Date.now()-t0,'ms')}}
await b.close();srv.close()})();
