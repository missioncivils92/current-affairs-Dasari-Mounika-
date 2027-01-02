export default (K)=>{const {T,mk,clay,shiny,rb,grp,cl,oe,io,eb,pop,V,inr}=K;return [
// 1 capital star
{id:'capital',sec:'Section 1 · Amaravati',dur:8.5,bg:'blue',kick:'AP Reorganisation Act, 2014 · Section 5',title:'AMARAVATI, <span>CAPITAL BY LAW</span>',build(S){
 const isl=(x,seed)=>{const g=grp(S,[x,0,0]);mk(new T.CylinderGeometry(3.2,2.6,1.2,6),clay(0xc9a27e),[0,-.6,0],g);mk(new T.CylinderGeometry(3.25,3.25,.25,6),clay(0x8fd18a),[0,.05,0],g);const cs=[0xffffff,0xffd6a5,0xbde0fe,0xffc8dd,0xcdb4db];
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2+seed,r=1.2+(i%3)*.5,h=.8+((i*7+seed*10)%5)*.35;mk(rb(.7,h,.7,.12),clay(cs[i%5]),[Math.cos(a)*r,h/2+.15,Math.sin(a)*r],g)}for(let i=0;i<5;i++){const a=i*1.3+seed;mk(new T.SphereGeometry(.35,16,12),clay(0x52b788),[Math.cos(a)*2.6,.5,Math.sin(a)*2.6],g)}return g};
 const A=isl(-5.2,.3),B=isl(5.2,1.1);const star=mk(K.starGeo(),shiny(0xF5C542),[0,0,0],S);const arc=u=>V(-5.2+10.4*u,3.2+Math.sin(u*Math.PI)*2.2,0);
 const dots=[];for(let i=0;i<20;i++)dots.push(mk(new T.SphereGeometry(.09,8,6),clay(0xffffff),[0,0,0],S));const bu=K.burst(S);
 return (L,api)=>{A.position.y=Math.sin(api.t*1.5)*.15;B.position.y=Math.sin(api.t*1.5+1)*.15;const f=io(cl((L-4.3)/1.6));star.position.copy(L<4.3?V(-5.2,3.2+Math.sin(api.t*3)*.15,0):arc(f));star.rotation.y=api.t*2+f*6;
  star.scale.setScalar((L<.6?eb(L/.6):1)*(1+(L>5.9&&L<6.3?Math.sin((L-5.9)/.4*Math.PI)*.4:0)));dots.forEach((d,i)=>{d.position.copy(arc(i/19));d.visible=L>3.6;d.scale.setScalar(Math.max(.001,cl((L-3.6-i*.03)*4)))});bu(L,5.9,V(5.2,3.2,0));
  api.ctr(`${L<1?0:L<3.6?Math.round((L-1)/2.6*10):10} / 10 YEARS`);api.lab(V(-5.2,0,2.8),'HYDERABAD<small>common capital till 2 June 2024</small>','',cl((L-.6)/.4));api.lab(V(5.2,0,2.8),'AMARAVATI<small>capital by law, deemed from 2 June 2024</small>',L>6?'gold':'',cl((L-.9)/.4));api.key('Ordinary Act, <span>not Art 368</span>',6.3)}}},
// 2 court
{id:'court',sec:'Section 1 · High Court',dur:7,bg:'lilac',kick:'25 April 2026',title:'FIRST WOMAN <span>CHIEF JUSTICE</span>',cam:[[0,6.5,19],[0,2.8,0]],build(S){
 mk(rb(9,.5,5,.2),clay(0xf1e3d3),[0,.25,0],S);const b=K.building(S,[0,.5,0],0xfff3e0,0xe8c39e,3.2,5.2);b.scale.setScalar(1.1);
 const med=grp(S,[0,4.6,1.6]);mk(new T.CylinderGeometry(1,1,.25,48),shiny(0xF5C542),[0,0,0],med,[Math.PI/2,0,0]);mk(new T.TorusGeometry(.85,.07,8,48),shiny(0xffffff),[0,0,.14],med);
 const g1=grp(S,[-6,0,1]),g2=grp(S,[6,0,1]);for(const [g,tx] of[[g1,'Art 217'],[g2,'Art 219']]){const f=K.face(2.6,1.6,.3,0x1B2A4A,K.textTex(tx,{bg:'#1B2A4A',fg:'#F5C542',w:256,h:160,font:60}));f.position.set(0,2.2,0);f.castShadow=true;g.add(f);mk(new T.CylinderGeometry(.08,.08,1.4),clay(0x8b5e3c),[0,.7,0],g)}
 return (L,api)=>{const e=pop(med,L,.6,.6);med.position.y=4.6+Math.sin(api.t*2)*.12;med.rotation.y=api.t*1.2;pop(g1,L,2.4);pop(g2,L,3.4);
  api.lab(V(0,5.8,1.6),'Justice Lisa Gill<small>AP High Court</small>','gold',cl((L-1)/.4));api.lab(V(-6,3.3,1.2),'Article 217<small>President appoints</small>','navy',cl((L-2.6)/.4));api.lab(V(6,3.3,1.2),'Article 219<small>Governor gives the oath</small>','navy',cl((L-3.6)/.4))}}},
// 3 districts
{id:'districts',sec:'Section 1 · Districts',dur:8,bg:'lemon',kick:'From 1 January 2026',title:'AP NOW HAS <span>28 DISTRICTS</span>',cam:[[0,13,14],[0,0,0]],build(S){
 const tiles=[];for(let i=0;i<28;i++){const r=Math.floor(i/7),c=i%7;const gold=i>=26;const t=mk(rb(1.5,.5,1.5,.15),clay(gold?0xF5C542:0x2BB3A3),[(c-3)*1.8,.25,(r-1.5)*1.8],S);tiles.push(t)}
 const ghost=mk(rb(1.5,.5,1.5,.15),new T.MeshStandardMaterial({color:0xaaaaaa,transparent:true,opacity:.4}),[(7-3)*1.8+.4,.25,(3-1.5)*1.8],S);
 return (L,api)=>{let n=0;tiles.forEach((t,i)=>{const t0=i<26?.3+i*.07:2.8+(i-26)*.5;const e=eb((L-t0)/.35);t.visible=L>=t0;t.position.y=.25+(1-Math.min(1,e))*3;if(L>=t0+.2)n++});
  ghost.visible=L>4.6;ghost.material.opacity=.4*cl((L-4.6)/.4);api.ctr(`${n} districts`);
  api.lab(V((5-3)*1.8,.8,(3-1.5)*1.8),'Polavaram','gold',cl((L-3.2)/.3));api.lab(V((6-3)*1.8,.8,(3-1.5)*1.8+1.5),'Markapuram','gold',cl((L-3.7)/.3));api.key('<b>Trap:</b> Madanapalle was proposed, <span>not created</span>',4.6)}}},
// 4 budget
{id:'budget',sec:"Section 2 · The state's money",dur:9,bg:'peach',kick:'AP Budget 2026-27 · ₹3,32,205 crore',title:'WHO FILLS THE <span>GAP?</span>',cam:[[0,6.5,20],[0,2.4,0]],build(S){
 const inc=K.bar(S,[-3.2,0,0],2.6,2.6,0x2BB3A3),sp=K.bar(S,[3.2,0,0],2.6,2.6,0xF5C542),gap=K.bar(S,[-3.2,0,0],2.6,2.6,0xE63946);
 return (L,api)=>{inc.userData.set(.01+4*oe(cl((L-.4)/1)));sp.userData.set(.01+5.4*oe(cl((L-1.2)/1)));const g=oe(cl((L-3)/.8));gap.position.y=4+(1-g)*4;gap.visible=L>3;gap.userData.set(1.4*Math.max(.01,g>0?1:0));
  api.lab(V(-3.2,0,1.6),'Income','teal',cl((L-.6)/.3));api.lab(V(3.2,0,1.6),'Spending','gold',cl((L-1.4)/.3));api.lab(V(-7.6,4.2,0),'Borrowing = fiscal deficit<small>3.8% of GSDP (was 4.6%)</small>','red',cl((L-3.8)/.4));
  api.ctr(L>.2?'₹3,32,205 cr':'');api.key('Revenue deficit = only the <span>day-to-day</span> gap',5.6)}}},
// 5 vizag belt
{id:'vizag',sec:'Section 3 · Vizag–Anakapalli belt',dur:9,bg:'sea',kick:'One coastal belt, three big bets',title:'DATA, STEEL & <span>RARE EARTHS</span>',cam:[[0,9,19],[0,1.5,0]],build(S){
 mk(rb(26,.6,9,.3),clay(0xf3d9a4),[0,-.3,-1],S);mk(rb(26,.3,5,.3),clay(0x4fa3d9),[0,-.35,6],S);
 const dc=grp(S,[-7,0,-1]);for(let i=0;i<3;i++){mk(rb(1.1,2.4,2.2,.1),clay(0x2f3e5c),[i*1.3-1.3,1.2,0],dc);for(let j=0;j<5;j++)mk(rb(.3,.12,.05,.03),K.glow(j%2?0x5ef38c:0x56ccf2),[i*1.3-1.3,.5+j*.38,1.12],dc)}
 const dc2=grp(S,[-2,0,-1.5]);for(let i=0;i<4;i++)mk(rb(1.2,1.6+i*.2,1.8,.1),clay(0x3a4f7a),[i*1.35-2,.8+i*.1,0],dc2);
 const st=grp(S,[6,0,-1]);mk(rb(3.2,1.8,2.4,.15),clay(0x9aa5b1),[0,.9,0],st);const ch=mk(new T.CylinderGeometry(.35,.45,3.6,20),clay(0xc44536),[1,1.8,0],st);const puffs=[];for(let i=0;i<6;i++)puffs.push(mk(new T.SphereGeometry(.4,12,10),clay(0xf1f1f1),[1,3.8,0],st));
 return (L,api)=>{pop(dc,L,.5);pop(dc2,L,2.4);pop(st,L,4.3);puffs.forEach((p,i)=>{const u=((api.t*.6+i/6)%1);p.position.set(1+u*1.5,3.8+u*2.5,0);p.scale.setScalar((.4+u)*(L>4.6?1:0.001))});
  dc.children.forEach((c,i)=>{if(c.material.emissive&&c.material.emissiveIntensity!==undefined)c.material.emissiveIntensity=.6+.6*Math.sin(api.t*6+i)});
  api.lab(V(-7,2.8,-1),'Google AI hub<small>Visakhapatnam · 28 Apr 2026</small>','navy',cl((L-.9)/.3));api.lab(V(-1.5,2.6,-1.5),'AirTrunk 1,800 MW<small>Rambilli, Thutipala · Anakapalli</small>','teal',cl((L-2.8)/.3));api.lab(V(6,2.6,1),'AM/NS India steel<small>Rajayyapeta · 23 Mar 2026</small>','gold',cl((L-4.8)/.3));
  api.key('<b>Trap:</b> AirTrunk is in <span>Anakapalli</span>, not Vizag city',6.5)}}},
// 6 rare earths
{id:'rare',sec:'Section 3 · Rare earths',dur:8,bg:'lilac',kick:'Union Budget 2026-27',title:'FOUR <span>CORRIDOR</span> STATES',cam:[[0,6.5,18],[0,2.2,0]],build(S){
 const pile=mk(new T.ConeGeometry(2.4,1.6,32),clay(0xe9c46a),[-6,.8,0],S);const at=[];for(let i=0;i<6;i++){const g=grp(S);mk(new T.SphereGeometry(.22,16,12),K.glow(0xb388ff),[0,0,0],g);mk(new T.TorusGeometry(.5,.03,8,32),K.glow(0xffffff),[0,0,0],g,[1.2,0,i]);at.push(g)}
 const names=['Odisha','Kerala','Andhra Pradesh','Tamil Nadu','Gujarat'];const cs=names.map((n,i)=>{const g=grp(S,[-1+i*2.4,0,0]);const c=K.coin(g,i==4?0xbbbbbb:0xF5C542);c.rotation.x=Math.PI/2;c.position.y=1.6;return g});
 return (L,api)=>{at.forEach((a,i)=>{const u=cl((L-.5-i*.15)/1.5);a.position.set(-6+Math.sin(i*2)*.8*u,1.6+u*2.5,Math.cos(i*2)*.6*u);a.visible=L>.5+i*.15;a.rotation.y=api.t*2});
  cs.forEach((g,i)=>{const t0=2.2+i*.5;pop(g,L,t0);if(i==4&&L>5){g.rotation.z=Math.min(1.5,(L-5)*2);g.position.y=-Math.max(0,(L-5.3))*3}});
  api.lab(V(-6,4.6,0),'Monazite sands<small>rare earths + thorium</small>','navy',cl((L-1)/.3));names.forEach((n,i)=>api.lab(V(-1+i*2.4,2.8,0),n,i==4?'red':'gold',cl((L-2.4-i*.5)/.3)*(i==4?cl((5.5-L)/.3):1)));
  api.key('<b>Trap:</b> Gujarat is <span>not</span> a corridor state',5.2)}}},
// 7 SPR
{id:'spr',sec:'Section 3 · Static fact',dur:8,bg:'sand',kick:'Strategic Petroleum Reserves',title:'OIL STORED <span>UNDERGROUND</span>',cam:[[0,5.5,17],[0,1.5,0]],build(S){
 mk(rb(20,1,6,.3),clay(0x8fbf6a),[0,4.2,-1],S);mk(rb(20,4,6,.3),clay(0xc89f6d),[0,1.7,-1],S);
 const caves=[-5,0,5].map((x,i)=>{const g=grp(S,[x,0,2.3]);const t=K.tank(g,[0,0,0],1.1,3,0x1d1d1d,0xffffff);return t});
 return (L,api)=>{caves.forEach((c,i)=>c.userData.set(oe(cl((L-.8-i*.9)/1.4))*(i==0?1:.85)));
  api.lab(V(-5,3.6,2.3),'Visakhapatnam<small>first SPR cavern · 1.33 MT</small>','gold',cl((L-1)/.3));api.lab(V(0,3.6,2.3),'Mangaluru<small>Karnataka</small>','',cl((L-1.9)/.3));api.lab(V(5,3.6,2.3),'Padur<small>Karnataka</small>','',cl((L-2.8)/.3));api.key('Two of three SPRs are in <span>Karnataka</span>',4.2)}}},
// 8 pension
{id:'pension',sec:'Section 4 · Who pays how much',dur:8.5,bg:'mint',kick:'NTR Bharosa old-age pension',title:'WHO PAYS <span>₹4,000?</span>',cam:[[0,7,17],[0,1.8,0]],build(S){
 const st=K.building(S,[-6,0,-1],0x2BB3A3,0x1b7f74,2.6),ce=K.building(S,[6,0,-1],0xF5C542,0xc99a1a,2.2);
 const nt=c=>K.textTex('₹200',{bg:c});const tT=nt('#2BB3A3'),tG=nt('#E0A81E');const notes=[];for(let i=0;i<20;i++){const n=K.face(2.6,.12,1.3,i==19?0xE0A81E:0x2BB3A3,i==19?tG:tT);n.castShadow=true;S.add(n);notes.push(n)}
 return (L,api)=>{let amt=0;notes.forEach((n,i)=>{const gold=i==19,t0=gold?3.6:.5+i*.14,e=cl((L-t0)/(gold?1.2:.35)),yT=.08+i*.13;const a=gold?V(6,3.2,-1):V(-6,3,-1);n.position.copy(a).lerp(V(0,yT,0),gold?io(e):oe(e));n.position.y+=Math.sin(e*Math.PI)*(gold?3:2);n.rotation.y=(1-e)*(gold?Math.PI*2:1.5);n.visible=L>=t0;if(e>=1)amt+=200});
  api.ctr(inr(amt));api.lab(V(-6,4.2,-1),'STATE<small>₹3,800</small>','teal',cl((L-.2)/.4));api.lab(V(6,4,-1),'CENTRE (NSAP)<small>₹200, credited directly</small>','gold',cl((L-3.2)/.4));api.key('Direct credit to about <span>9.34 lakh</span> beneficiaries',5.2)}}},
// 9 talliki
{id:'talliki',sec:'Section 4 · Talliki Vandanam',dur:7.5,bg:'rose',kick:'Class 1 to 12 · 75% attendance',title:'₹15,000 FOR <span>EVERY CHILD</span>',cam:[[0,6,16],[0,1.8,0]],build(S){
 const cols=[0xe76f51,0x4361ee,0x2a9d8f];const bags=cols.map((c,i)=>{const g=grp(S,[-4.5+i*4.5,0,0]);mk(rb(2,2.4,1.1,.35),clay(c),[0,1.2,0],g);mk(rb(1.4,.9,.3,.15),clay(new T.Color(c).offsetHSL(0,0,.1)),[0,.9,.65],g);mk(new T.TorusGeometry(.5,.1,8,24,Math.PI),clay(0x333333),[0,2.4,0],g);return g});
 const coins=bags.map((b,i)=>{const c=K.coin(S,0xF5C542);c.rotation.x=Math.PI/2;return c});
 return (L,api)=>{bags.forEach((b,i)=>pop(b,L,.3+i*.3));let n=0;coins.forEach((c,i)=>{const t0=1.8+i*.8,e=cl((L-t0)/.6);c.visible=L>=t0;c.position.set(-4.5+i*4.5,6-e*3.2,0);c.rotation.z=api.t*3;if(e>=1)n++});api.ctr(inr(n*15000));
  bags.forEach((b,i)=>api.lab(V(-4.5+i*4.5,0,1),`Child ${i+1}<small>₹15,000 a year</small>`,'',cl((L-2.2-i*.8)/.3)));api.key('<b>Trap:</b> per <span>child</span>, not per family',4.6)}}},
// 10 annadata
{id:'annadata',sec:'Section 4 · Annadata Sukhibhava',dur:8.5,bg:'peach',kick:'Annadata Sukhibhava',title:'₹20,000 FOR FARMERS: <span>WHO PAYS?</span>',cam:[[0,7.5,18],[0,2.6,0]],build(S){
 const A=[],B=[];for(let i=0;i<14;i++)A.push(K.coin(S,0x2BB3A3));for(let i=0;i<6;i++)B.push(K.coin(S,0xE0A81E));for(const x of[-5,5])mk(rb(2.6,.4,2.6,.15),clay(0xffffff),[x,.2,0],S);
 return (L,api)=>{const m=io(cl((L-4.2)/1.3));let a=0,b=0;A.forEach((q,i)=>{const t0=.4+i*.12,e=cl((L-t0)/.3);q.visible=L>=t0;q.position.set(-5*(1-m),.55+i*.3+(1-eb(e))*3,0);q.rotation.y=api.t;if(e>=1)a+=1000});
  B.forEach((q,i)=>{const t0=2.4+i*.14,e=cl((L-t0)/.3);q.visible=L>=t0;q.position.set(5*(1-m),.55+i*.3+(1-eb(e))*3+m*4.2,0);q.rotation.y=-api.t;if(e>=1)b+=1000});api.ctr(inr(a+b));
  if(m<.5){api.lab(V(-5,.2,2.2),'AP STATE<small>₹14,000</small>','teal',cl((L-.3)/.4)*(1-m*2));api.lab(V(5,.2,2.2),'PM-KISAN<small>₹6,000</small>','gold',cl((L-2.3)/.4)*(1-m*2))}
  api.lab(V(0,.2,2.4),'₹20,000 a year<small>per farmer family · 3 instalments</small>','big',cl((L-5.6)/.4));api.key('State share: <span>₹14,000</span>',6.2)}}},
// 11 shakti
{id:'shakti',sec:'Section 4 · Free travel and gas',dur:8,bg:'lemon',kick:'Stree Shakti · Divyang Shakti · Deepam-2.0',title:'FREE <span>BUS</span> & FREE <span>GAS</span>',cam:[[0,7,18],[0,1.6,0]],build(S){
 mk(rb(30,.2,3.4,.1),clay(0x555b66),[0,.1,1],S);for(let i=-6;i<=6;i++)mk(rb(1,.05,.2,.02),clay(0xffffff),[i*2.2,.22,1],S);
 const bus=grp(S,[0,0,1]);mk(rb(6,2.2,2.2,.4),clay(0xe63946),[0,1.5,0],bus);for(let i=0;i<4;i++)mk(rb(1,.8,.05,.1),clay(0xbde0fe),[-2+i*1.35,1.9,1.12],bus);for(const x of[-1.8,1.8])for(const z of[-1.05,1.05])mk(new T.CylinderGeometry(.45,.45,.3,20),clay(0x222222),[x,.45,z],bus,[Math.PI/2,0,0]);
 const sign=K.face(2.4,.9,.1,0xF5C542,K.textTex('FREE',{bg:'#F5C542',fg:'#1B2A4A'}));sign.position.set(0,3.1,0);bus.add(sign);
 const cyl=[0,1,2].map(i=>{const g=grp(S,[3.5+i*2,0,-3]);mk(new T.CapsuleGeometry(.6,1.2,8,20),clay(0xd62828),[0,1.2,0],g);mk(new T.CylinderGeometry(.25,.25,.4,16),clay(0x999999),[0,2.3,0],g);return g});
 return (L,api)=>{bus.position.x=-16+oe(cl(L/2.2))*11.5;bus.position.y=Math.abs(Math.sin(api.t*10))*.05;cyl.forEach((c,i)=>pop(c,L,3.8+i*.35));
  api.lab(V(bus.position.x,3.9,1),'Stree Shakti<small>free APSRTC travel for women</small>','',cl((L-1.8)/.3));api.lab(V(bus.position.x+4.2,2.2,1.5),'Divyang Shakti<small>40%+ disability · 18 Mar 2026</small>','teal',cl((L-2.6)/.3));
  api.lab(V(5.5,3.2,-3),'Deepam-2.0<small>3 free LPG cylinders a year</small>','red',cl((L-4.8)/.3));api.key('40% = benchmark disability, <span>RPwD Act 2016</span>',5.6)}}},
// 12 p4
{id:'p4',sec:'Section 4 · The big idea',dur:7.5,bg:'sky',kick:'Swarna Andhra 2047',title:'P4: <span>PUBLIC · PRIVATE · PEOPLE</span>',cam:[[0,6.5,18],[0,2,0]],build(S){
 const bars=[];for(let i=0;i<10;i++){const b=K.bar(S,[-6.75+i*1.5,0,0],1.1,1.1,i==9?0xF5C542:i<2?0x4cc9f0:0xcdb4db);bars.push(b)}
 const beams=[0,1].map(i=>mk(new T.CylinderGeometry(.08,.08,1,8),K.glow(0xF5C542),[0,0,0],S));
 return (L,api)=>{bars.forEach((b,i)=>{const h=.5+i*.55;const lift=i<2?1.2*oe(cl((L-3.6)/1)):0;b.userData.set(Math.max(.01,h*oe(cl((L-.3-i*.08)/.5))+lift))});
  beams.forEach((bm,i)=>{const a=V(-6.75+9*1.5,5.5,0),b=V(-6.75+i*1.5,1.8,0);const e=cl((L-2.6)/.8);bm.visible=L>2.6;const mid=a.clone().lerp(b,.5*e);const d=b.clone().sub(a).multiplyScalar(e);bm.position.copy(a.clone().add(d.clone().multiplyScalar(.5)));bm.scale.y=Math.max(.01,d.length());bm.lookAt(b);bm.rotateX(Math.PI/2)});
  api.lab(V(6.75,5.8,0),'Top 10%<small>support</small>','gold',cl((L-1.6)/.3));api.lab(V(-6,2.6,0),'Bottom 20%','',cl((L-3)/.3))}}},
// 13 vbgramg
{id:'vbg',sec:'Section 4 · Rural jobs',dur:8,bg:'mint',kick:'VB-G RAM G Act replaced MGNREGA · 1 July 2026',title:'100 → <span>125 DAYS</span> OF WORK',cam:[[0,8,17],[0,1.5,0]],build(S){
 const cells=[];for(let i=0;i<125;i++){const r=Math.floor(i/25),c=i%25;cells.push(mk(rb(.46,.25,.46,.08),clay(i<100?0x2BB3A3:0xF5C542),[(c-12)*.55,.15,(r-2)*.6-1],S))}
 const A=[],B=[];for(let i=0;i<6;i++)A.push(K.coin(S,0x4361ee));for(let i=0;i<4;i++)B.push(K.coin(S,0xF5C542));
 return (L,api)=>{let n=0;cells.forEach((c,i)=>{const t0=i<100?.3+i*.018:2.4+(i-100)*.04;c.visible=L>=t0;c.scale.setScalar(Math.max(.001,eb((L-t0)/.3)));if(L>=t0)n++});api.ctr(`${n} days`);
  A.forEach((q,i)=>{q.visible=L>4.4+i*.1;q.position.set(-3,.5+i*.3,4.6)});B.forEach((q,i)=>{q.visible=L>4.4+i*.1;q.position.set(3,.5+i*.3,4.6)});
  api.lab(V(-3,2.6,4.6),'Centre 60','navy',cl((L-5)/.3));api.lab(V(3,2,4.6),'State 40','gold',cl((L-5)/.3));api.key('NE and hill states: <span>90 : 10</span>',6)}}},
// 14 polavaram
{id:'polavaram',sec:'Section 5 · Rivers',dur:9,bg:'sky',kick:'Moving Godavari floodwater',title:'POLAVARAM & THE <span>NEW LINK</span>',cam:[[0,11,19],[0,0,0]],build(S){
 K.ground(S,0xa7c957,28,14);const rt=K.tex(64,256,(g,w,h)=>{g.fillStyle='#3a86ff';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.5)';for(let y=0;y<h;y+=32)g.fillRect(8,y,w-16,6)});rt.wrapS=rt.wrapT=T.RepeatWrapping;rt.repeat.set(1,4);
 const river=mk(new T.PlaneGeometry(2.2,16),new T.MeshStandardMaterial({map:rt,roughness:.2}),[-6,.02,0],S,[-Math.PI/2,0,0]);
 const dam=mk(rb(3.4,1.2,.8,.15),clay(0xdedede),[-6,.6,-1],S);const canal=mk(new T.PlaneGeometry(12,.9),new T.MeshStandardMaterial({map:rt,roughness:.2}),[0,.03,-1],S,[-Math.PI/2,0,Math.PI/2]);canal.material=canal.material.clone();
 const res=K.tank(S,[7,0,-1],2,1.4,0x3a86ff);const drops=[];for(let i=0;i<14;i++)drops.push(mk(new T.SphereGeometry(.2,10,8),clay(0x90e0ef),[0,0,0],S));for(let i=0;i<6;i++)K.tree(S,[-10+i*3.6,0,5],.9);
 return (L,api)=>{rt.offset.y=-api.t*.6;pop(dam,L,.8);canal.visible=L>2.6;canal.scale.x=Math.max(.001,oe(cl((L-2.6)/1.2)));res.userData.set(oe(cl((L-4)/2.5)));
  drops.forEach((d,i)=>{const u=(api.t*.35+i/14)%1;d.visible=L>3.6;d.position.set(-5+u*12,.35+Math.sin(u*Math.PI)*.6,-1)});api.ctr(L>4?`${Math.round(200*oe(cl((L-4)/2.5)))} TMC`:'');
  api.lab(V(-6,1.4,-1),'Polavaram<small>national project · APRA s.90</small>','navy',cl((L-1.1)/.3));api.lab(V(0,1,-1),'Polavaram–Nallamala Sagar link','teal',cl((L-3)/.3));api.lab(V(7,2,-1),'Nallamala Sagar<small>towards Rayalaseema</small>','gold',cl((L-4.4)/.3));
  api.key("Telangana objects: its <span>stated position</span>",6.5)}}},
// 15 boards
{id:'boards',sec:'Section 5 · River boards',dur:7.5,bg:'sea',kick:'KRMB · December 2026',title:'4.4 TMC <span>EACH</span>',cam:[[0,6,16],[0,2,0]],build(S){
 const big=K.tank(S,[0,0,-2.5],2.2,3.4,0x3a86ff);const a=K.tank(S,[-4.5,0,2],1.2,2.6,0x3a86ff),b=K.tank(S,[4.5,0,2],1.2,2.6,0x3a86ff);
 const drops=[];for(let i=0;i<16;i++)drops.push(mk(new T.SphereGeometry(.18,10,8),clay(0x90e0ef),[0,0,0],S));
 return (L,api)=>{const f=oe(cl((L-1.2)/2.6));big.userData.set(.9-.35*f);a.userData.set(.8*f);b.userData.set(.8*f);drops.forEach((d,i)=>{const s=i%2?1:-1,u=(api.t*.8+i/16)%1;d.visible=L>1.2&&L<4;d.position.set(s*u*4.5,3.6+Math.sin(u*Math.PI)*1.2-u*1.2,-2.5+u*4.5)});
  api.lab(V(0,4.2,-2.5),'Nagarjuna Sagar','navy',cl((L-.4)/.3));api.lab(V(-4.5,3,2),'Andhra Pradesh<small>4.4 TMC · drinking water</small>','teal',cl((L-3.2)/.3));api.lab(V(4.5,3,2),'Telangana<small>4.4 TMC · drinking water</small>','gold',cl((L-3.2)/.3));
  api.key('Boards: <span>APRA 2014, s.85</span>, not Art 262 tribunals',4.5)}}},
// 16 cyclones
{id:'cyclone',sec:'Section 6 · Cyclones',dur:9,bg:'storm',kick:'Two storms, two names',title:'ARNAB & <span>AKVAN</span>',cam:[[0,10,20],[0,1,0]],build(S){
 mk(rb(30,.4,12,.2),clay(0x3a7bd5),[0,-.2,-2],S);mk(rb(30,.6,5,.2),clay(0xe9c46a),[0,-.1,6],S);for(let i=0;i<8;i++)K.tree(S,[-12+i*3.4,0,6.5],.9,0x2d6a4f);
 const spiral=()=>{const g=grp(S);for(let i=0;i<46;i++){const a=i*.42,r=.3+i*.09;mk(new T.SphereGeometry(.35+i*.012,10,8),clay(0xf8f9fa),[Math.cos(a)*r,1.5+Math.sin(i)*.1,Math.sin(a)*r],g)}return g};
 const c1=spiral(),c2=spiral();c1.scale.setScalar(.8);c2.scale.setScalar(.8);
 return (L,api)=>{const e1=io(cl((L-.3)/3));c1.position.set(-3,0,-6+e1*7);c1.rotation.y=api.t*2.5;c1.scale.setScalar(.8*(L<3.6?1:Math.max(.001,1-(L-3.6)/.8)));c1.visible=L<4.4;
  const e2=io(cl((L-4.4)/3));c2.visible=L>4.4;c2.position.set(5,0,-6+e2*7);c2.rotation.y=api.t*2.5;
  api.lab(V(c1.position.x,4,c1.position.z),'Arnab · 28 Oct<small>name: Bangladesh · near Kakinada–Yanam</small>','navy',cl((L-.6)/.3)*cl((4.2-L)/.3));api.lab(V(c2.position.x,4,c2.position.z),'Akvan · 20 Nov<small>name: Iran · near Gopalpur, Odisha</small>','navy',cl((L-4.8)/.3));
  api.key('<b>Trap:</b> Yanam is in <span>Puducherry</span>',2.6);if(L>7)api.key('169 names · 13 countries · <span>RSMC New Delhi</span>',7)}}},
// 17 drought
{id:'drought',sec:'Section 6 · Drought',dur:7,bg:'sand',kick:'Kharif 2026 · October',title:'388 MANDALS <span>DROUGHT-HIT</span>',cam:[[0,13,13],[0,0,0]],build(S){
 const tiles=[];for(let i=0;i<180;i++){const r=Math.floor(i/18),c=i%18;tiles.push(mk(rb(.9,.3,.9,.1),clay(0x80b918),[(c-8.5)*1,.15,(r-4.5)*1],S))}
 const green=new T.Color(0x80b918),brown=new T.Color(0xb5835a);
 return (L,api)=>{let n=0;tiles.forEach((t,i)=>{const t0=.5+((i*37)%180)/180*3;const e=cl((L-t0)/.4);t.material.color.copy(green).lerp(brown,e);t.position.y=.15-e*.08;if(e>.5)n++});api.ctr(`${Math.round(n/180*388)} mandals`);
  api.key('Declared by the <span>state</span>, under the Drought Manual',4.2)}}},
// 18 wetlands
{id:'wetlands',sec:'Section 7 · Wetlands',dur:9,bg:'sea',kick:'Teach it as one set',title:'FRESH OR <span>BRACKISH?</span>',cam:[[0,5.5,17],[0,1.8,0]],build(S){
 const names=[['Kolleru','freshwater · Ramsar 2002',0x48cae4,false],['Pulicat','brackish · AP–TN border',0x2a9d8f,true],['Chilika','brackish · Odisha',0x2a9d8f,true],['Coringa','mangroves · Godavari estuary',0x2a9d8f,false]];
 const bk=names.map((n,i)=>{const t=K.tank(S,[-6.6+i*4.4,0,0],1.3,2.8,0x48cae4);return t});const salt=[];for(let i=0;i<24;i++)salt.push(mk(new T.BoxGeometry(.14,.14,.14),clay(0xffffff),[0,0,0],S));
 const mang=[0,1,2].map(j=>K.tree(S,[6.6+(j-1)*.6,1.6,0],.6,0x2d6a4f));const c1=new T.Color(0x48cae4),c2=new T.Color(0x2a9d8f);
 return (L,api)=>{bk.forEach((b,i)=>b.userData.set(oe(cl((L-.3-i*.2)/.8))*.6));salt.forEach((s,i)=>{const which=i%2?1:2,u=cl((L-2.4-(i/24)*1.2)/.8);s.visible=u>0&&u<1;s.position.set(-6.6+which*4.4+Math.sin(i)*.4,4.5-u*3,Math.cos(i)*.4)});
  [1,2].forEach(i=>bk[i].userData.liq.material.color.copy(c1).lerp(c2,cl((L-3)/1)));mang.forEach((m,j)=>pop(m,L,4.2+j*.2));
  names.forEach((n,i)=>api.lab(V(-6.6+i*4.4,3.4,0),`${n[0]}<small>${n[1]}</small>`,i==0?'teal':'',cl((L-1-i*.4)/.3)));api.key("India's Ramsar sites: <span>103</span> (Oct 2026)",5.6)}}},
// 19 award + GI
{id:'award',sec:'Section 7 · Awards and GI',dur:8,bg:'lemon',kick:'Proud moments · 2026',title:'WATER AWARD & <span>GI TAG</span>',cam:[[0,6,17],[0,2.2,0]],build(S){
 const tr=grp(S,[-4,0,0]);mk(rb(2,.6,2,.15),clay(0x1B2A4A),[0,.3,0],tr);mk(new T.CylinderGeometry(.2,.3,1.2,16),shiny(0xF5C542),[0,1.2,0],tr);mk(new T.LatheGeometry([[0,0],[.3,.05],[.8,.4],[1.05,1.1],[1.1,1.6],[1.0,1.62]].map(([x,y])=>new T.Vector2(x,y)),40),shiny(0xF5C542),[0,1.8,0],tr);
 for(const s of[-1,1])mk(new T.TorusGeometry(.45,.1,8,20,Math.PI),shiny(0xF5C542),[s*1.15,2.8,0],tr,[0,0,-s*Math.PI/2]);
 const roll=grp(S,[4,0,0]);const cloth=mk(rb(4,.08,2.4,.03),clay(0xf8f1e5),[0,.1,0],roll);const cyl=mk(new T.CylinderGeometry(.5,.5,2.6,24),clay(0xf8f1e5),[0,.5,0],roll,[Math.PI/2,0,0]);
 const stamp=K.face(1.6,.1,1.6,0xE63946,K.textTex('GI',{bg:'#E63946',w:128,h:128,font:70}));stamp.position.set(4,3,0);S.add(stamp);const bu=K.burst(S);
 return (L,api)=>{const e=pop(tr,L,.4,.7);tr.rotation.y=Math.sin(api.t)*.4;bu(L,1.1,V(-4,3.4,0));const u=oe(cl((L-2.4)/1));cyl.position.x=-2+u*4;cloth.scale.x=Math.max(.01,u);cloth.position.x=-2+u*2;
  const s=cl((L-3.8)/.35);stamp.visible=L>3.8;stamp.position.y=3-s*2.75;
  api.lab(V(-4,4.2,0),'National Water Award<small>AP first · Jal Sanchay Jan Bhagidari</small>','gold',cl((L-1.2)/.3));api.lab(V(4,1.6,1.4),'Ponduru Khadi<small>GI tag · Jan 2026 · KVIC</small>','red',cl((L-4.3)/.3));
  api.key('<b>Trap:</b> GI lasts <span>10 years</span>, renewable',5.4)}}}
];};
