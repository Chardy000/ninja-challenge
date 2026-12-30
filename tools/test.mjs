// Smoke test on a simulated phone. The built-in demo player runs the stages it knows (worlds 1 to 5).
// It does not know worlds 6 to 8 (zones 82 to 108): those are only started and drawn.
import {chromium,devices} from 'playwright';
import {serve} from './serve.mjs';
import {mkdirSync} from 'node:fs';
const server=await serve(0),url=`http://localhost:${server.address().port}/`;
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined});
const errors=[];
const open=async()=>{
  const page=await (await browser.newContext({...devices['iPhone 13 landscape'],defaultBrowserType:undefined})).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.url().startsWith(url)&&r.status()>399)errors.push(`${r.status()} ${r.url()}`)});
  await page.goto(url);await page.waitForFunction(()=>window.NC);return page;
};
const page=await open();
mkdirSync('test-output',{recursive:true});await page.screenshot({path:'test-output/title.png'});
const stages=await page.evaluate(()=>NC.WORLDS.flatMap((w,wi)=>w.stages.map((s,si)=>({wi,si,id:s.id,n:s.n,a:s.a}))));
let bad=0;
// three phones at once, each taking the next stage in the queue
const queue=[...stages];
const play=async page=>{for(let s;s=queue.shift();){
  const r=await page.evaluate(({wi,si,a})=>{
    const {G,P}=NC;NC.startStage(wi,si);G.paused=true;
    if(a>81){for(let i=0;i<120;i++)NC.tick(NC.DT);NC.paint();return{known:0,ok:Number.isFinite(P.x)&&Number.isFinite(P.y)}}
    // the workbench gear is needed for the storm glide
    G.gear.glider=1;G.auto=1;let t=0;while(P.st!=='win'&&t<240){NC.tick(NC.DT);t+=NC.DT}
    const ok=P.st==='win';NC.paint();G.auto=0;return{known:1,ok,t:Math.round(t),falls:G.falls,zone:G.zone};
  },s);
  if(!r.ok)bad++;
  console.log(`${r.ok?'ok  ':'FAIL'} ${s.id} ${s.n}${r.known?` (${r.t}s, ${r.falls} falls${r.ok?'':', stuck in zone '+r.zone})`:' (starts and draws only)'}`);
}};
const extra=await Promise.all([open(),open()]);
await Promise.all([page,...extra].map(play));
await Promise.all(extra.map(p=>p.close()));
// the three cameras and split view, in a stage from world 1 and one from world 8
for(const [w,s] of [[0,0],[7,0]])for(const v of [0,1,2,3]){
  await page.evaluate(([w,s,v])=>{NC.startStage(w,s);NC.G.paused=false;NC.setView(v)},[w,s,v]);
  await page.waitForTimeout(1500);await page.screenshot({path:`test-output/world${w+1}-view${v}.png`});
}
for(const e of new Set(errors))console.log('PAGE ERROR',e);
await browser.close();server.close();
console.log(bad||errors.length?'FAILED':'ALL PASSED');process.exit(bad||errors.length?1:0);
