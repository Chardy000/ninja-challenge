/* Sound for Ninja Challenge. Every sound is a recording: koto, shamisen, shakuhachi, taiko and cello for the music,
   and real footsteps, wood, water, wind, birds and crowds for the rest. They are packed into sounds.json,
   as name: base64 MP3, built from the snd/ folder kept with the project. */
const AU=(()=>{
const NOTES={koto:[50,53,56,59,62,65,68,71,74,77,80,83,86],shakuhachi:[62,65,68,71,74,77,80,84],shamisen:[50,54,58,62,66,70,74],taiko:[36,43,50,57,64],cello:[38,45]};
const FX='grass0 grass1 grass2 grass3 snow0 snow1 snow2 snow3 wood0 wood1 wood2 wood3 land0 land1 cloth0 cloth1 air0 air1 rope rope1 plank0 plank1 snap creak creak1 bell chime splash0 splash1 splash2 slam0 slam1 snore roar paper0 paper1 leaves hammer chop gate stone thunder rung flap whoosh cheer crowd owl b_birds b_crickets b_wind b_rain b_water'.split(' ');
const buf={},beds={};let ac,out,dry,wet,musicBus,muted=false,loading=false,on=false;
const semi=n=>2**(n/12),rand=(a,b)=>a+Math.random()*(b-a);
/* a wooden hall: two seconds of soft, darkening echo */
const hall=()=>{const n=ac.sampleRate*2.1|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let i=0;i<n;i++){const t=i/n,k=.75-.6*t;y+=((Math.random()*2-1)*(1-t)**3.2-y)*k;d[i]=y}}return b};
const load=async()=>{if(loading)return;loading=true;try{const all=await(await fetch('sounds.json')).json(),names=[...FX,...Object.entries(NOTES).flatMap(([k,v])=>v.map(n=>k+'_'+n))];
 for(const n of names){if(!all[n])continue;const s=atob(all[n]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);try{buf[n]=await new Promise((ok,no)=>ac.decodeAudioData(a.buffer,ok,no))}catch(e){}}}catch(e){loading=false}};
const wake=()=>{if(!ac){const A=self.AudioContext||self.webkitAudioContext;if(!A)return;ac=new A;out=ac.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=3;const vol=ac.createGain();vol.gain.value=muted?0:.74;AUvol=vol;out.connect(vol).connect(ac.destination);
  dry=ac.createGain();dry.connect(out);wet=ac.createConvolver();wet.buffer=hall();const wg=ac.createGain();wg.gain.value=.55;wet.connect(wg).connect(out);musicBus=ac.createGain();musicBus.gain.value=1.15;musicBus.connect(dry);const ms=ac.createGain();ms.gain.value=.5;musicBus.connect(ms).connect(wet);load()}
 if(ac.state!='running')ac.resume().catch(()=>{})};
let AUvol;
const ready=()=>on&&ac&&ac.state=='running';
/* play one recording */
const hit=(name,{v=.5,rate=1,at=0,echo=.15,cut=0,pan=0,bus}={})=>{if(!ready()||!buf[name])return;const t=ac.currentTime+at,s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[name];s.playbackRate.value=rate;g.gain.setValueAtTime(v,t);if(cut){g.gain.setValueAtTime(v,t+cut*.7);g.gain.exponentialRampToValueAtTime(.001,t+cut)}
 let n=s.connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;n=n.connect(p)}n.connect(bus||dry);if(echo&&!bus){const e=ac.createGain();e.gain.value=echo;n.connect(e).connect(wet)}s.start(t);if(cut)s.stop(t+cut+.02);return s};
/* play a note on an instrument from its nearest recorded pitch */
const note=(ins,m,o={})=>{const l=NOTES[ins];if(!l)return hit(ins,o);let b=l[0];for(const n of l)if(Math.abs(n-m)<Math.abs(b-m))b=n;return hit(ins+'_'+b,{...o,rate:semi(m-b)*(o.rate||1)})};
const any=(n,k,o)=>hit(n+(Math.random()*k|0),o);

/* ---------- music ---------- */
const YO=[0,2,5,7,9],MIYAKO=[0,1,5,7,8],RYUKYU=[0,4,5,7,11],IWATO=[0,1,5,6,10];
const deg=(s,d)=>50+12*Math.floor(d/5)+s[d%5];
/* Each line is two bars of eighth notes. Digits are steps up the scale, 5 is home. Upper-case voices rest on dots. */
const T=[
 {s:YO,bpm:84,koto:['5.7.8.a.9.87....','7.8.a.c.a...8...','c.a.9.a.8.7.5...','5.5.7.8.7.......'],flute:[[0,10,6],[8,9,3],[12,8,4],[34,12,7],[44,10,4]],low:'0...3...2...3...',drum:0},
 {s:RYUKYU,bpm:98,koto:['5.6.7.8.a.8.7.6.','8.8.a.b.a.8.7...','c.b.a.8.b.a.8.7.','6.7.8.7.5...5...'],flute:[[16,12,5],[24,10,6],[48,10,4],[54,8,6]],low:'0.3.0.3.2.3.2.3.',drum:1},
 {s:MIYAKO,bpm:88,koto:['5...6.8...7.6...','8.9.8.7.6...5...','a...9.8.7.8.6...','5.6.5.3.5.......'],flute:[[4,10,8],[20,11,3],[24,10,6],[40,8,8]],low:'0.......3.......',drum:1},
 {s:MIYAKO,bpm:72,koto:['a.......8.......','7...6...5.......','8.......a...b...','a.......5.......'],flute:[[8,10,10],[28,8,4],[40,11,8],[52,10,8]],low:'0...............',drum:0},
 {s:YO,bpm:102,koto:['5.8.7.8.a.8.7.5.','7.a.9.a.c.a.9.7.','8.7.8.a.c.d.c.a.','9.8.7.5.5...5...'],flute:[[0,13,4],[6,12,6],[32,10,5],[40,13,8]],low:'0.3.2.3.0.3.2.3.',drum:1},
 {s:RYUKYU,bpm:90,shami:1,koto:['5.5.7...8.7.5...','7.7.8...a.8.7...','8.a.b.a.8...7.8.','7.5.6.5.5.......'],flute:[[24,10,6],[56,8,6]],low:'0...3...0...3.2.',drum:0},
 {s:IWATO,bpm:126,shami:1,koto:['5.5.6.5.8.5.6.5.','5.5.6.8.9.8.6.5.','a.a.9.8.a.a.b.a.','9.8.6.5.6.5.3.5.'],flute:[[0,10,8],[16,11,8],[32,13,10],[48,10,10]],low:'0.0.0.0.1.1.0.0.',drum:2},
 {s:IWATO,bpm:66,koto:['5.........6.....','8.......6.......','a.........9.....','6.......5.......'],flute:[[10,8,8],[26,6,8],[44,10,12]],low:'0...............',drum:0},
 {s:YO,bpm:116,koto:['5.7.8.a.c.a.8.a.','c.d.c.a.9.a.8.7.','a.c.d.f.d.c.a.c.','d.c.a.8.a...a...'],flute:[[0,12,6],[8,13,6],[32,15,8],[44,12,8]],low:'0.3.5.3.2.3.5.3.',drum:2},
 {s:RYUKYU,bpm:108,shami:1,koto:['5.7.8.7.5.7.a.8.','7.8.a.b.a.8.7.5.','a.b.c.b.a.8.a.b.','a.8.7.6.5...5...'],flute:[[0,12,6],[16,10,6],[32,13,8],[48,11,8]],low:'0.3.2.3.0.3.2.3.',drum:1},
 {s:YO,bpm:96,koto:['a...c.a.8...7...','8.a.c.d.c...a...','d.c.a.c.a.8.7.8.','7.5.7.8.5.......'],flute:[[0,13,8],[16,12,6],[36,15,10],[52,12,6]],low:'0...2...0...3...',drum:1},
 {s:YO,bpm:80,koto:['5...7...8.7.5...','7...8...a.8.7...','8.a.8.7.5...7...','5.3.5.7.5.......'],flute:[[0,10,12],[24,12,8],[40,10,10]],low:'0.......2.......',drum:0},
 {s:MIYAKO,bpm:76,shami:1,koto:['5...7.8...7.5...','8...a.8.7...5...','7.8.a...8.7.8...','7.5.3.5.5.......'],flute:[[8,10,10],[32,12,8],[48,10,8]],low:'0.......3.......',drum:0},
 {s:YO,bpm:92,koto:['5.7.8...7.5.3...','5.7.8.a.8...7...','a.8.a.c.a.8.7...','8.7.5.3.5.......'],flute:[[0,11,8],[24,12,6],[40,10,10]],low:'0...3...0...2...',drum:1},
 {s:MIYAKO,bpm:70,koto:['8...a...8.7.5...','7...8...a.c.a...','c...a.8...7.8...','7.5.....5.......'],flute:[[0,12,10],[20,10,8],[36,13,12],[54,12,6]],low:'0.......3.......',drum:0},
 {s:YO,bpm:100,koto:['5.7.8.a.8.7.5...','7.8.a.c.a.8.7...','a.c.d.c.a.8.a...','8.7.5.7.5.......'],flute:[[0,12,8],[16,13,6],[32,15,8],[48,12,10]],low:'0...3...2...3...',drum:1},
 {s:MIYAKO,bpm:82,koto:['5...7.8.a...8...','7.8...a.8.7.5...','8...a.c...a.8...','7.5.3.5.5.......'],flute:[[0,10,8],[16,12,8],[32,13,10],[52,10,6]],low:'0...0...3...2...',drum:1},
 {s:IWATO,bpm:112,shami:1,koto:['5.6.8.5.9.8.6.5.','6.8.9.b.9.8.6...','a.9.8.6.8.9.a...','9.8.6.5.5...5...'],flute:[[0,11,6],[16,10,6],[32,13,8],[48,11,8]],low:'0.0.3.0.2.0.3.0.',drum:2},
 {s:MIYAKO,bpm:68,koto:['a...8...7...8...','a.c.a...8...7...','5...7...8.a.8...','7...5...5.......'],flute:[[0,15,12],[24,13,10],[40,12,12],[56,10,6]],low:'0.......2.......',drum:0},
 {s:YO,bpm:126,shami:1,koto:['5.7.8.a.8.7.5.7.','8.a.c.a.8.7.8...','a.8.7.5.7.8.a.8.','7.5.4.5.7...5...'],flute:[[0,12,4],[8,13,4],[16,15,8],[32,13,6],[48,12,8]],low:'0.0.4.0.0.0.4.0.',drum:2},
 {s:MIYAKO,bpm:60,koto:['8...7...5...7...','8.a.8...7...5...','4...5...7.8.7...','5...4...4.......'],flute:[[0,13,14],[24,12,10],[40,10,14],[56,8,6]],low:'0...............',drum:0},
 {s:IWATO,bpm:118,shami:1,koto:['5.5.8.6.5.5.9.8.','a.9.8.6.8...6.5.','5.8.a.b.a.9.8.6.','9.8.6.5.3...5...'],flute:[[0,13,6],[14,11,6],[32,15,8],[48,10,8]],low:'0...0.3.0...1.0.',drum:2},
 {s:MIYAKO,bpm:108,shami:1,koto:['5...5.6.8.6.5...','8.9.8.6.5.3.5...','a...a.b.a.8.6.8.','9.8.6.5.6...5...'],flute:[[8,10,6],[24,13,6],[40,11,8],[56,8,6]],low:'0.0...3.0.0...2.',drum:1},
 {s:YO,bpm:132,koto:['5.8.a.c.a.8.a.c.','d.c.a.8.a.c.d.f.','f.d.c.a.c.d.c.a.','8.a.c.a.8.7.5...'],flute:[[0,15,8],[16,13,6],[32,17,10],[48,15,10]],low:'0.3.5.3.0.3.5.3.',drum:2}];
/* taiko: X big, x middle, o rim */
const DR=[['X.......o.......','X.......o...o.o.'],['X..x..x.X..x..o.','X..x..x.X.x.x.oo'],['X.xxX.x.X.xxX.oo','X.x.X.xxXxxxX.X.']];
let step=0,next=0,cur=-1;
const music=(th,tense)=>{if(!ready()||muted)return;const now=ac.currentTime;if(next<now-.3){next=now+.06}
 if(cur<0)cur=th;const Tn=()=>T[cur];
 while(next<now+.18){if(step%16==0&&cur!=th){cur=th;step=0}const M=Tn(),d=30/M.bpm,i=step%64,line=M.koto[i>>4],ch=line[i&15],round=step>>6,at=next-now+rand(0,.012),B=musicBus;
  if(ch!='.'&&!(round%4==3&&i<32)){const m=deg(M.s,parseInt(ch,36)),v=(i%8==0?.5:.36)*rand(.85,1.05);note(M.shami&&round%2==0?'shamisen':'koto',m,{v,at,bus:B,pan:-.15});
   if(i%16==0&&round%2)note('koto',m-12,{v:.26,at:at+.03,bus:B,pan:-.15});if(i%16==14&&round%2)note('koto',m+(M.s[1]||2),{v:.18,at:at+d*.5,bus:B})}
  const lo=M.low[i&15];if(lo!='.')note('koto',deg(M.s,+lo),{v:.24,at,bus:B,pan:.2,cut:1.6});
  if(round%2==1||M.bpm<80)for(const[s,g,l]of M.flute)if(s==i)note('shakuhachi',deg(M.s,g),{v:.3,at,bus:B,cut:Math.min(2.8,l*d),pan:.1});
  if(i==0||i==32)note('cello',i&&M.s[3]==7?45:38,{v:.2,at,bus:B});
  const L=Math.min(2,M.drum+(tense?1:0)),p=DR[L][(i>>4)&1][i&15];if(p!='.'&&(L||round>0))note('taiko',p=='X'?38:p=='x'?47:62,{v:(p=='X'?.6:p=='x'?.36:.2)*(tense?1.1:.75)*rand(.85,1),at,bus:B});
  step++;next+=d}};
/* ---------- places: birds, crickets, wind, rain and water fade in and out ---------- */
const bed=(n,v)=>{let b=beds[n];if(!b){if(!v||!buf['b_'+n])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf['b_'+n];s.loop=true;s.loopStart=.08;s.loopEnd=s.buffer.duration-.1;g.gain.value=0;s.connect(g).connect(dry);s.start(0,Math.random()*4);b=beds[n]={g}}b.g.gain.setTargetAtTime(v,ac.currentTime,.7)};
let bt=0;const place=o=>{if(!ready()||ac.currentTime<bt)return;bt=ac.currentTime+.25;for(const n of['birds','crickets','wind','rain','water'])bed(n,o[n]||0)};
const hush=()=>{if(ac)for(const b of Object.values(beds))b.g.gain.setTargetAtTime(0,ac.currentTime,.2)};
return{wake,hit,any,note,music,place,hush,buf,rand,get ac(){return ac},set on(v){on=v;if(!v)hush()},get on(){return on},get muted(){return muted},mute(b){muted=b;if(AUvol)AUvol.gain.value=b?0:.74},sleep(){ac?.suspend?.()},scale:()=>T[Math.max(0,cur)].s,deg}})();
