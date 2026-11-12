// Semeia um perfil realista pela própria interface
async function seed(p,log=()=>{}){
 await p.click('#gate [data-a="pdSex"][data-k="m"]');
 for(const [s,v] of [['#g-birth','15031990'],['#g-height','178'],['#g-weight','82,5']]){await p.fill(s,v);await p.locator(s).dispatchEvent('input');await p.locator(s).dispatchEvent('change')}
 await p.click('#gate [data-a="pdDays"][data-k="4"]');
 await p.click('#gate [data-a="pdGoal"][data-k="perder"]');
 await p.click('#gate [data-a="gateOk"]');await p.waitForTimeout(300);
 log('gate gone',!(await p.$('#gate')));
 await p.evaluate(()=>{__T.A.addTpl({k:'0'})});await p.waitForTimeout(200);
 const rs=await p.evaluate(()=>__T.S.routines.map(r=>r.id));log('routines',rs.length);
 for(let w=0;w<8;w++){
  const rid=rs[w%rs.length];
  await p.evaluate(id=>__T.A.startRoutine({id}),rid);await p.waitForTimeout(300);
  const nr=await p.locator('#app .srow').count();log('it',w,'rows',nr,await p.evaluate(()=>__T.top().v+' | '+document.querySelector('#sheet').innerText.slice(0,160).replace(/\n/g,' / ')));if(!nr)continue;
  for(let r=0;r<nr;r++){const row=p.locator('#app .srow').nth(r);const c=row.locator('input.cell');const n=await c.count();
   if(n>0){await c.nth(0).fill(String(40+w*2.5).replace('.',','));await c.nth(0).dispatchEvent('input')}
   if(n>1){await c.nth(1).fill(String(8+(w%4)));await c.nth(1).dispatchEvent('input')}}
  for(let r=0;r<Math.max(1,nr-1);r++){await p.locator('#app .srow .ck').nth(r).click();await p.waitForTimeout(30)}
  await p.evaluate(()=>__T.A.finish());await p.waitForTimeout(700);
  for(let g=0;g<2;g++){
   const inp=await p.$('#sheet input[inputmode], #sheet input[type=number]');if(inp){await inp.fill('320');await inp.dispatchEvent('input')}
   log('  sheet:',(await p.evaluate(()=>document.querySelector('#sheet').innerText.slice(0,140))).replace(/\n/g,' / '));const btn=await p.$('#sheet .btn.pri');if(!btn)break;await btn.click();await p.waitForTimeout(300)}
  await p.evaluate(()=>__T.A.saveLive());await p.waitForTimeout(300);
  await p.evaluate(i=>{const W=__T.S.workouts;const w=W[W.length-1];if(!w)return;const sh=(30-i*4)*864e5+3600e3*(i%3);w.start-=sh;w.end=w.start+55*6e4;},w);
 }
 await p.evaluate(()=>{const S=__T.S,D=864e5,t=new Date();t.setHours(0,0,0,0);
  for(let i=1;i<10;i++)S.measures.push({id:'m'+i,date:t-i*7*D,weight:82.5+i*0.4,waist:90+i*0.3,fat:20+i*0.2});
  __T.recomputePRs();__T.save()});
 log('workouts',await p.evaluate(()=>__T.S.workouts.length),'active',await p.evaluate(()=>!!__T.S.active));
}
module.exports={seed};
