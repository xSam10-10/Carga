const {chromium,devices}=require('playwright');
const HASH='000641360c9a1e91a4182e1f603cc542184761e40557600b261e90169c25ad18';
async function open(opts={}){
  const b=await chromium.launch();
  const ctx=await b.newContext({...devices['iPhone 13'],...(opts.ctx||{})});
  const p=await ctx.newPage();
  const errs=[];
  p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' | '+(e.stack||'').split('\n')[1]));
  p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
  await p.addInitScript(([h,fresh])=>{try{sessionStorage.setItem('carga.ok',h);if(!localStorage.getItem('carga.reset'))localStorage.setItem('carga.reset','2026-10-17');if(!localStorage.getItem('carga.perfis'))localStorage.setItem('carga.perfis',JSON.stringify({list:[{id:'samuel',name:'Samuel'},{id:'carol',name:'Carol'}],current:'samuel'}))}catch(e){}},[HASH]);
  await p.goto('http://localhost:8765/index.html');
  await p.waitForTimeout(2500);
  return {b,ctx,p,errs};
}
module.exports={open};
