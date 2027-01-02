export default (K)=>{const {T,mk,clay,shiny,rb,grp,cl,oe,io,eb,pop,V,inr}=K;
const seats=(par,n,cols,rows,col,gap=.55)=>{const a=[];for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols;a.push(mk(new T.SphereGeometry(.2,12,10),clay(col),[(c-(cols-1)/2)*gap,.2,(r-(rows-1)/2)*gap],par))}return a};
return [
// 1 +50% seats
{id:'seats',sec:'Section 1 · More seats',dur:8.5,bg:'blue',kick:'Constitution 107th Amendment Act · assent 12 Dec 2026',title:'EVERY STATE GETS <span>+50% SEATS</span>',cam:[[0,12,15],[0,0,0]],build(S){
 const g=grp(S,[0,0,-.5]);const base=seats(g,100,20,8,0x4cc9f0),add=[];for(let i=100;i<150;i++){const r=Math.floor(i/20),c=i%20;add.push(mk(new T.SphereGeometry(.2,12,10),clay(0xF5C542),[(c-9.5)*.55,.2,(r-3.5)*.55],g))}
 const women=[];return (L,api)=>{let n=0;base.forEach((s,i)=>{const t0=.3+i*.012;s.visible=L>t0;s.scale.setScalar(Math.max(.001,eb((L-t0)/.3)));if(L>t0)n++});add.forEach((s,i)=>{const t0=2.4+i*.03;s.visible=L>t0;s.position.y=.2+(1-Math.min(1,eb((L-t0)/.35)))*3;if(L>t0)n++});
  const w=cl((L-4.8)/1);[...base,...add].forEach((s,i)=>{if(i%3==0&&w>0)s.material=s.userData.m||(s.userData.m=clay(0xff5fa2))});api.ctr(`${n} seats for every 100`);
  api.lab(V(0,1,3.2),'+50% for every state','gold',cl((L-3)/.3));api.key('One-third seats for women, <span>after the next delimitation</span>',4.8)}}},
// 2 bill vs act, ratify, Art 329
{id:'ratify',sec:'Section 1 · How it passed',dur:9,bg:'lilac',kick:'Proviso to Article 368(2)',title:'132nd BILL → <span>107th ACT</span>',cam:[[0,9,16],[0,1,0]],build(S){
 const tag=(txt,bg)=>K.face(3.4,1.7,.2,0xffffff,K.textTex(txt,{bg,w:340,h:170,font:46}));const b=tag('132nd BILL','#4361ee'),a=tag('107th ACT','#2BB3A3');b.position.set(-4.5,1.6,0);a.position.set(-4.5,1.6,0);S.add(b,a);
 const st=[];for(let i=0;i<28;i++){const r=Math.floor(i/7),c=i%7;st.push(mk(rb(.8,.3,.8,.1),clay(0xdddddd),[1.5+c*.95,.15,(r-1.5)*.95],S))}
 const court=K.building(S,[-2,0,4],0xffffff,0xcccccc,1.4,1.8);const bar=mk(rb(2.6,.25,.25,.1),clay(0xE63946),[-2,1,5.3],S,[0,0,.6]);
 return (L,api)=>{const f=cl((L-1)/.6);b.rotation.x=f*Math.PI;a.rotation.x=(f-1)*Math.PI;b.visible=f<.5;a.visible=f>=.5;let k=0;st.forEach((s,i)=>{const on=L>2.4+i*.08&&i<14;s.material=on?(s.userData.g||(s.userData.g=clay(0x2BB3A3))):s.material;if(on)k++});
  pop(court,L,5);pop(bar,L,5.6);api.ctr(L>2.4?'Needs at least 14 of 28 states':'');api.lab(V(4.35,1,2.2),'Half the states must ratify','teal',cl((L-3.6)/.3));api.lab(V(-5.6,.6,4.4),'Article 329<small>courts cannot question delimitation</small>','red',cl((L-5.8)/.3));
  api.key('<b>Trap:</b> Bill number ≠ Act number',7)}}},
// 3 AP TG seats
{id:'ap-tg',sec:'Section 1 · Telugu States Lens',dur:8,bg:'mint',kick:'APRA 2014, Section 26 · subject to Article 170',title:'ASSEMBLY SEATS <span>GROW</span>',cam:[[0,6.5,17],[0,2.4,0]],build(S){
 const bars=[[-5.5,175,225,0x2BB3A3],[-3,175,225,0x2BB3A3],[3,119,153,0xF5C542],[5.5,119,153,0xF5C542]].map(([x],i)=>K.bar(S,[x,0,0],2,2,i%2?(i<2?0x2BB3A3:0xE0A81E):(i<2?0x8fd9cf:0xf7dc8b)));
 return (L,api)=>{const g=oe(cl((L-2.4)/1.2));const v=[175,175+50*g,119,119+34*g];bars.forEach((b,i)=>b.userData.set(Math.max(.01,v[i]/45*oe(cl((L-.3)/.8)))));
  api.lab(V(-5.5,v[0]/45+.2,0),'175<small>now</small>','',cl((L-1)/.3));api.lab(V(-3,v[1]/45+.2,0),`${Math.round(v[1])}<small>AP</small>`,'teal',cl((L-1)/.3));api.lab(V(3,v[2]/45+.2,0),'119<small>now</small>','',cl((L-1)/.3));api.lab(V(5.5,v[3]/45+.2,0),`${Math.round(v[3])}<small>Telangana</small>`,'gold',cl((L-1)/.3));
  api.key('Section 26 is <span>subject to Article 170</span>',4.4)}}},
// 4 budget
{id:'budget',sec:'Section 2 · Union Budget',dur:7.5,bg:'peach',kick:'Union Budget 2026-27 · 1 February',title:'FISCAL DEFICIT <span>4.3%</span>',cam:[[0,6,16],[0,2.2,0]],build(S){
 const tank=K.tank(S,[-3.5,0,0],1.8,4,0xE63946);const book=grp(S,[4,0,0]);mk(rb(3.2,.5,4.2,.1),clay(0x1B2A4A),[0,.25,0],book);mk(rb(3,.45,4,.08),clay(0xfff8e7),[0,.62,0],book);const lbl=K.face(2.4,1.2,.05,0xffffff,K.textTex('Art 112',{bg:'#F5C542',fg:'#1B2A4A'}));lbl.position.set(0,.88,0);lbl.rotation.set(-Math.PI/2,0,Math.PI);book.add(lbl);
 return (L,api)=>{const f=oe(cl((L-.4)/2));tank.userData.set(f*.43);api.ctr(`${(4.3*f).toFixed(1)}% of GDP`);pop(book,L,2.6);
  api.lab(V(-3.5,4.6,0),'Fiscal deficit<small>4.3% of GDP</small>','red',cl((L-1)/.3));api.lab(V(4,2,0),'Annual Financial Statement<small>the word "budget" is not in the Constitution</small>','gold',cl((L-3)/.3))}}},
// 5 new rulers
{id:'rulers',sec:'Section 2 · New rulers',dur:9,bg:'lemon',kick:'Income-tax Act, 2025 · new base years',title:'INDIA CHANGED <span>ITS RULERS</span>',cam:[[0,7,17],[0,1.5,0]],build(S){
 const ruler=(z,col)=>{const g=grp(S,[0,0,z]);mk(rb(12,.3,1.2,.1),clay(col),[0,.3,0],g);for(let i=0;i<=24;i++)mk(new T.BoxGeometry(.06,.05,i%4?.35:.6),clay(0x1B2A4A),[-5.75+i*.48,.47,-.25],g);return g};
 const r1=ruler(-1.6,0xF5C542),r2=ruler(1.6,0x90e0ef);const m1=mk(new T.ConeGeometry(.35,.7,16),clay(0xE63946),[0,1.2,-1.6],S,[Math.PI,0,0]),m2=mk(new T.ConeGeometry(.35,.7,16),clay(0xE63946),[0,1.2,1.6],S,[Math.PI,0,0]);
 return (L,api)=>{pop(r1,L,.3);pop(r2,L,.6);const a=io(cl((L-1.4)/1.2)),b=io(cl((L-3.2)/1.2));m1.position.x=-4+a*6;m2.position.x=-4+b*6;m1.visible=L>1;m2.visible=L>1;
  api.lab(V(m1.position.x,2,-1.6),a<.5?'GDP base 2011-12':'GDP base 2022-23','gold',cl((L-1)/.3));api.lab(V(m2.position.x,2,1.6),b<.5?'CPI base 2012':'CPI base 2024','teal',cl((L-1)/.3));
  api.key('Income-tax Act, 2025: one <span>"tax year"</span> from 1 April 2026',5.2)}}},
// 6 repo
{id:'repo',sec:'Section 2 · Money policy',dur:7.5,bg:'rose',kick:'RBI · 4 December 2026',title:'REPO RATE UP TO <span>6%</span>',cam:[[0,6,16],[0,2.4,0]],build(S){
 const inf=K.tank(S,[-3.5,0,0],1.4,4,0xff7b00),line=mk(rb(3.6,.08,.08,.03),K.glow(0xE63946),[-3.5,0,1.5],S);line.position.y=.1+.6*4*.95;const rep=K.bar(S,[3.5,0,0],2,2,0x4361ee);const ar=mk(new T.ConeGeometry(.6,1,20),clay(0x2BB3A3),[3.5,0,0],S);
 return (L,api)=>{inf.userData.set(.5+.14*oe(cl((L-.3)/1.6)));const h=5.5+.5*oe(cl((L-2.6)/1));rep.userData.set(h*.6);ar.position.y=h*.6+.9+Math.sin(api.t*4)*.1;ar.visible=L>2.6;api.ctr(`Repo ${h.toFixed(2)}%`);
  api.lab(V(-3.5,2.6,1.5),'6% upper limit','red',cl((L-.8)/.3));api.lab(V(-3.5,4.5,0),'Inflation above the band','',cl((L-1.8)/.3));api.lab(V(3.5,4.9,0),'+0.5 point','teal',cl((L-3.4)/.3));
  api.key('Inflation target is set by the <span>Central Government</span>',4.4)}}},
// 7 Keralam
{id:'keralam',sec:'Section 3 · A new name',dur:7.5,bg:'mint',kick:'Kerala Alteration of Name · August 2026',title:'KERALA → <span>KERALAM</span>',cam:[[0,5.5,15],[0,2.4,0]],build(S){
 const g=grp(S,[0,0,0]);mk(new T.CylinderGeometry(.12,.12,3),clay(0x8b5e3c),[-2.4,1.5,0],g);mk(new T.CylinderGeometry(.12,.12,3),clay(0x8b5e3c),[2.4,1.5,0],g);
 const s1=K.face(5.6,1.6,.2,0x2a9d8f,K.textTex('KERALA',{bg:'#2a9d8f',w:560,h:160,font:100})),s2=K.face(5.6,1.6,.2,0x2a9d8f,K.textTex('KERALAM',{bg:'#F5C542',fg:'#1B2A4A',w:560,h:160,font:96}));[s1,s2].forEach(s=>{s.position.set(0,3.4,0);g.add(s)});
 for(let i=0;i<6;i++)K.tree(S,[-8+i*3.2,0,-3],1.1,0x2d6a4f);const bu=K.burst(S);
 return (L,api)=>{pop(g,L,.2);const f=cl((L-1.8)/.7);s1.rotation.x=f*Math.PI/2;s2.rotation.x=(f-1)*Math.PI/2;s1.visible=f<1;s2.visible=f>0;bu(L,2.5,V(0,3.4,1));
  api.lab(V(-5.5,2.5,1),'Article 3<small>state\'s view is not binding</small>','navy',cl((L-3.2)/.3));api.lab(V(5.5,2.5,1),'Simple majority<small>First Schedule changes</small>','teal',cl((L-3.8)/.3));api.key('<b>Trap:</b> renaming is <span>not</span> an Art 368 amendment',4.8)}}},
// 8 EWS + Art 22
{id:'ews',sec:'Section 3 · Two rulings',dur:9,bg:'sky',kick:'Supreme Court · Nov and Dec 2026',title:'EWS 10% COMES FROM <span>OPEN 50%</span>',cam:[[0,12,15],[0,0,0]],build(S){
 const cells=[];for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;cells.push(mk(rb(.5,.3,.5,.08),clay(0xdddddd),[(c-4.5)*.6-3.5,.15,(r-4.5)*.6],S))}
 const clock=grp(S,[4.5,0,-.5]);mk(new T.CylinderGeometry(2,2,.4,48),clay(0xffffff),[0,2.2,0],clock,[Math.PI/2,0,0]);mk(new T.TorusGeometry(2,.15,10,48),clay(0x1B2A4A),[0,2.2,.05],clock);const hand=mk(rb(.15,1.6,.1,.05),clay(0xE63946),[0,2.2,.3],clock);hand.geometry.translate(0,.8,0);
 return (L,api)=>{cells.forEach((c,i)=>{const open=i<50,ews=i>=40&&i<50;const t=ews?2.6:1;if(L>.3+i*.01)c.material=c.userData[ews&&L>t?'e':open?'o':'r']||(c.userData[ews&&L>t?'e':open?'o':'r']=clay(ews&&L>t?0xF5C542:open?0x90e0ef:0xcdb4db))});
  pop(clock,L,4.5);hand.rotation.z=-cl((L-5)/2.5)*Math.PI*2;
  api.lab(V(-3.5,.5,-3.2),'Open category 50','',cl((L-1.4)/.3));api.lab(V(-3.5,.5,.8),'EWS 10 · inside open','gold',cl((L-2.8)/.3));api.lab(V(4.5,-.2,2.2),'Art 22(2): 24 hours<small>count from the moment of detention</small>','red',cl((L-5)/.3));
  api.key('EWS: <span>103rd Amendment</span>, Art 15(6) and 16(6)',3.2)}}},
// 9 census
{id:'census',sec:'Section 3 · Census 2027',dur:8,bg:'lemon',kick:'Registrar General · Home Ministry · Census Act 1948',title:"INDIA'S FIRST <span>DIGITAL CENSUS</span>",cam:[[0,9,16],[0,1,0]],build(S){
 const hs=[];for(let i=0;i<12;i++){const r=Math.floor(i/6),c=i%6;const g=grp(S,[(c-2.5)*2.2,0,(r-.5)*2.6-1]);mk(rb(1.2,1,1.2,.12),clay([0xffd6a5,0xbde0fe,0xffc8dd,0xcaffbf][i%4]),[0,.5,0],g);mk(new T.ConeGeometry(1,.7,4),clay(0xE76F51),[0,1.35,0],g,[0,Math.PI/4,0]);
  const tk=mk(new T.SphereGeometry(.3,12,10),clay(0x2BB3A3),[0,2.2,0],g);hs.push([g,tk])}
 const ph=grp(S,[0,0,3.5]);mk(rb(1.4,2.6,.2,.2),clay(0x1B2A4A),[0,1.6,0],ph);mk(rb(1.2,2.2,.05,.15),K.glow(0x4cc9f0),[0,1.6,.11],ph);
 return (L,api)=>{let n=0;hs.forEach(([g,tk],i)=>{pop(g,L,.2+i*.08);const on=L>2.4+i*.15;tk.visible=on;tk.scale.setScalar(Math.max(.001,eb((L-2.4-i*.15)/.3)));if(on)n++});pop(ph,L,1.6);ph.rotation.y=Math.sin(api.t*2)*.3;
  api.ctr(L>2.4?`${n} / 12 houses listed`:'');api.lab(V(0,3.4,3.5),'Self-enumeration','teal',cl((L-1.9)/.3));api.key('Reference date: <span>1 March 2027</span>',4.6)}}},
// 10 BRICS
{id:'brics',sec:'Section 4 · BRICS',dur:8.5,bg:'sand',kick:'18th BRICS Summit · New Delhi · 12–13 Sep 2026',title:'THE CHAIR PASSES <span>TO CHINA</span>',cam:[[0,6.5,16],[0,2,0]],build(S){
 const table=mk(new T.CylinderGeometry(4.2,4.2,.4,64),clay(0xffffff),[0,1.2,0],S);mk(new T.CylinderGeometry(.5,.8,1.2,24),clay(0xdddddd),[0,.6,0],S);
 const chairs=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const c=grp(S,[Math.cos(a)*5,0,Math.sin(a)*5]);mk(rb(.9,.9,.9,.15),clay(0x4a90c2),[0,.45,0],c);chairs.push(c)}
 const baton=mk(new T.CylinderGeometry(.25,.25,1.8,20),shiny(0xF5C542),[0,0,0],S,[0,0,Math.PI/2]);
 return (L,api)=>{chairs.forEach((c,i)=>pop(c,L,.3+i*.08));const f=io(cl((L-2.6)/1.6));baton.position.set(-3+f*6,1.9+Math.sin(f*Math.PI)*2,1.5);baton.rotation.x=f*Math.PI*2;
  api.lab(V(-3,3.2,1.5),'India · chair 2026','gold',cl((L-1.4)/.3)*cl((4.4-L)/.3));api.lab(V(3,3.2,1.5),'China · chair 2027','gold',cl((L-4.2)/.3));api.lab(V(0,1.5,4.6),'New Delhi Declaration','navy',cl((L-1.8)/.3));
  api.key('No charter · no secretariat · NDB in <span>Shanghai</span>',5)}}},
// 11 India-EU FTA
{id:'fta',sec:'Section 4 · India–EU trade deal',dur:8.5,bg:'sea',kick:'Signed in Brussels · 16 Dec 2026',title:'INDIA–EU <span>FREE TRADE DEAL</span>',cam:[[0,7,17],[0,1.5,0]],build(S){
 const L1=mk(rb(6,1.4,6,.3),clay(0xffb703),[-7,.2,0],S),L2=mk(rb(6,1.4,6,.3),clay(0x4a90c2),[7,.2,0],S);const br=mk(rb(8,.3,1.6,.1),clay(0xffffff),[0,1,0],S);
 const box=[];for(let i=0;i<6;i++)box.push(mk(rb(.8,.8,.8,.1),clay([0xE63946,0x2BB3A3,0xF5C542][i%3]),[0,0,0],S));const wall=mk(rb(.5,2.4,3,.1),clay(0x6c757d),[6,1.2,0],S);
 return (L,api)=>{br.scale.x=Math.max(.001,oe(cl((L-.6)/1.2)));box.forEach((b,i)=>{const u=(api.t*.35+i/6)%1,dir=i%2?1:-1;b.visible=L>2;b.position.set(dir*(-4+u*8),1.55,dir*.3)});pop(wall,L,4.6);
  api.lab(V(-7,1.6,0),'India','gold',cl((L-.3)/.3));api.lab(V(7,1.6,0),'European Union','navy',cl((L-.3)/.3));api.lab(V(0,2.6,0),'Concluded 27 Jan 2026 · signed 16 Dec','',cl((L-2.2)/.3));
  api.lab(V(6,3.2,0),'CBAM still applies','red',cl((L-5)/.3));api.key('Next step: consent of the <span>European Parliament</span>',5.8)}}},
// 12 HDI
{id:'hdi',sec:'Section 5 · Report card',dur:8,bg:'lilac',kick:'UNDP · Human Development Report 2026',title:'INDIA ENTERS <span>"HIGH"</span> HDI',cam:[[0,6,16],[0,2.4,0]],build(S){
 const bands=[[.55,0xffadad,'Low'],[.15,0xffd6a5,'Medium'],[.1,0xcaffbf,'High'],[.2,0x9bf6ff,'Very high']];let y=0;const bs=bands.map(([h,c])=>{const m=mk(rb(1.6,h*6,1.6,.05),clay(c),[-4,y+h*3,0],S);y+=h*6;return m});
 const ball=mk(new T.SphereGeometry(.4,20,16),shiny(0xF5C542),[-4,0,1],S);const ih=K.bar(S,[2,0,0],1.6,1.6,0xcdb4db),hd=K.bar(S,[4.5,0,0],1.6,1.6,0xF5C542);
 return (L,api)=>{const v=.7*oe(cl((L-.4)/2));ball.position.y=v*6;api.ctr(`HDI ${v.toFixed(3)}`);hd.userData.set(Math.max(.01,.7*6*oe(cl((L-3)/1))));ih.userData.set(Math.max(.01,.49*6*oe(cl((L-3.4)/1))));
  api.lab(V(-4,4.6,1),'Rank 127 of 193','gold',cl((L-2.2)/.3));api.lab(V(4.5,4.6,0),'HDI 0.700','gold',cl((L-3.6)/.3));api.lab(V(2,3.3,0),'IHDI 0.490','',cl((L-4)/.3));
  api.key('<b>Trap:</b> published by <span>UNDP</span>, not the World Bank',4.8)}}},
// 13 ICJ + BBNJ
{id:'seas',sec:'Section 5 · Courts and the planet',dur:9,bg:'sea',kick:'ICJ · COP31 · High Seas Treaty',title:'BEYOND <span>200 NAUTICAL MILES</span>',cam:[[0,10,17],[0,0,0]],build(S){
 mk(rb(5,.8,12,.2),clay(0xe9c46a),[-9,0,0],S);const eez=mk(rb(6,.2,12,.1),clay(0x48cae4),[-3.5,-.1,0],S);const hs=mk(rb(10,.2,12,.1),clay(0x1d3557),[4.5,-.12,0],S);
 const fish=[];for(let i=0;i<8;i++)fish.push(mk(new T.ConeGeometry(.2,.6,10),clay(0xffb703),[0,0,0],S,[0,0,Math.PI/2]));
 const judges=[];for(let i=0;i<15;i++)judges.push(mk(new T.SphereGeometry(.22,12,10),clay(0x1B2A4A),[-7.6+(i%5)*.6-1.2,.7,2+Math.floor(i/5)*.6],S));
 return (L,api)=>{pop(eez,L,.3);pop(hs,L,1.2);fish.forEach((f,i)=>{const u=(api.t*.15+i/8)%1;f.visible=L>1.6;f.position.set(1+u*8,.3,-3+i*.9)});judges.forEach((j,i)=>{j.visible=L>4.2+i*.05});
  api.lab(V(-3.5,.5,4),'EEZ · up to 200 nm','teal',cl((L-.6)/.3));api.lab(V(4.5,.5,4),'High seas · BBNJ · nodal: MoES','navy',cl((L-1.6)/.3));api.lab(V(-6.5,1.3,4.4),'ICJ · 15 judges<small>Myanmar genocide ruling · 19 Nov</small>','gold',cl((L-4.6)/.3));
  api.key('COP31 Antalya · COP32 <span>Ethiopia</span>',6)}}},
// 14 Farakka
{id:'farakka',sec:'Section 6 · Neighbours',dur:8.5,bg:'sky',kick:'Ganga Water Treaty 1996 · expired 12 Dec 2026',title:'FARAKKA: <span>30 YEARS UP</span>',cam:[[0,9,16],[0,0,0]],build(S){
 K.ground(S,0xa7c957,28,14);const rt=K.tex(64,256,(g,w,h)=>{g.fillStyle='#3a86ff';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.5)';for(let y=0;y<h;y+=32)g.fillRect(8,y,w-16,6)});rt.wrapS=rt.wrapT=T.RepeatWrapping;rt.repeat.set(4,1);
 mk(new T.PlaneGeometry(28,3),new T.MeshStandardMaterial({map:rt,roughness:.2}),[0,.02,0],S,[-Math.PI/2,0,0]);const bar=grp(S,[-1,0,0]);for(let i=0;i<8;i++)mk(rb(.5,1.2,3.4,.08),clay(0xdedede),[i*.7-2.45,.6,0],bar);mk(rb(6,.3,3.6,.08),clay(0xbdbdbd),[0,1.3,0],bar);
 const scroll=grp(S,[6,0,3.2]);mk(rb(3,.08,2,.03),clay(0xf8f1e5),[0,1.8,0],scroll,[Math.PI/2.4,0,0]);const rip=mk(rb(.1,2.2,.12,.02),clay(0xE63946),[0,1.8,.05],scroll,[Math.PI/2.4,0,0]);
 return (L,api)=>{rt.offset.x=-api.t*.4;pop(bar,L,.3);pop(scroll,L,1.6);const y=Math.min(30,Math.round(30*oe(cl((L-1.8)/2.2))));api.ctr(`${y} / 30 years`);rip.visible=L>4.2;
  api.lab(V(-1,2.2,0),'Farakka Barrage<small>Murshidabad, West Bengal</small>','navy',cl((L-.7)/.3));api.lab(V(6,2.9,3.2),L>4.2?'Treaty expired':'Treaty 1996',L>4.2?'red':'gold',cl((L-1.8)/.3));
  api.key('<b>Trap:</b> there is <span>no Teesta treaty</span>',5.2)}}},
// 15 T20
{id:'t20',sec:'Section 7 · Sports',dur:8,bg:'lemon',kick:'ICC Men\'s T20 World Cup · Ahmedabad · 8 Mar 2026',title:'INDIA WINS IT <span>3 TIMES</span>',cam:[[0,6,16],[0,2.6,0]],build(S){
 const tr=grp(S,[0,0,0]);mk(rb(2,.7,2,.15),clay(0x1B2A4A),[0,.35,0],tr);mk(new T.CylinderGeometry(.25,.4,1.4,20),shiny(0xF5C542),[0,1.4,0],tr);mk(new T.SphereGeometry(.9,24,18),shiny(0xF5C542),[0,2.9,0],tr);
 const stars=['2007','2024','2026'].map((y,i)=>{const s=mk(K.starGeo(),shiny(0xF5C542),[-4+i*4,5.2,0],S);s.scale.setScalar(.6);return s});const bu=K.burst(S);
 return (L,api)=>{pop(tr,L,.3,.7);tr.rotation.y=api.t*.8;stars.forEach((s,i)=>{pop(s,L,1.6+i*.6);s.scale.multiplyScalar(.6);s.rotation.y=Math.sin(api.t*2)*.5});bu(L,2.8,V(4,5.2,0));
  ['2007','2024','2026'].forEach((y,i)=>api.lab(V(-4+i*4,4.2,0),y,i==2?'gold':'',cl((L-1.8-i*.6)/.3)));api.lab(V(0,.2,1.6),'Beat NZ by 96 runs · first back-to-back','navy',cl((L-3.6)/.3));
  api.key('Asian Games <span>Aichi–Nagoya</span> · CWG <span>Glasgow</span> · 2030 Ahmedabad',4.8)}}}
];};
