const { chromium } = require('playwright');const {spawn}=require('child_process');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto('file://'+__dirname+'/'+(process.argv[3]||'scene.html')+'');await p.waitForFunction('window.ready');
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','25','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18',process.argv[4]||'sample.mp4']);
const N=+process.argv[2]||200;for(let i=0;i<N;i++){await p.evaluate(t=>window.frame(t),i/25);ff.stdin.write(await p.screenshot({type:'jpeg',quality:92}));}
ff.stdin.end();ff.on('close',()=>b.close());})();
