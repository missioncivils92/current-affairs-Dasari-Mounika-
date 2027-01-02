// node recr.js <page?query> <startFrame> <endFrame> <out.mp4> [v]
const { chromium } = require('playwright');const {spawn}=require('child_process');
(async()=>{const [,,page,s0,s1,out,v]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']});
const p=await b.newPage({viewport:v?{width:1080,height:1920}:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+process.cwd()+'/'+page);await p.waitForFunction('window.ready',null,{timeout:60000});
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','25','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18',out]);
for(let i=+s0;i<+s1;i++){await p.evaluate(t=>window.frame(t),i/25);ff.stdin.write(await p.screenshot({type:'jpeg',quality:92}));}ff.stdin.end();ff.on('close',()=>b.close());})();
