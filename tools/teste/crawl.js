// Robô: abre cada tela, clica em cada botão (e em cada botão da folha que abrir), restaurando o estado entre cliques.
// Telas novas descobertas por clique entram na fila (busca em largura por nome de tela).
const {open}=require('./setup');const fs=require('fs');
const only=process.argv[2];
(async()=>{const {b,p,errs}=await open();
 const SNAP=fs.readFileSync('snap.json','utf8');
 const ids=JSON.parse(SNAP);const I={r:ids.routines[0].id,w:ids.workouts[0].id,x:ids.workouts[0].exercises[0].exId};
 const base=[['tab','inicio'],['tab','treino'],['tab','ativ'],['tab','dieta'],['tab','agua'],['tab','perfil'],
  ...['explorar','historico','exercicios','estatisticas','relatorio','calendario','medidas','medLista','config','dados','saude','perfis','alimentos','novoAlimento','banco','nutrientes','dietaTend','metasNutri','ativPick','planos','fotosGer','metas','avisos','lembretes','remPainel','resumo','conquistas'].map(v=>['go',v]),
  ['go','rotina',{id:I.r}],['go','treinoDetalhe',{id:I.w}],['go','exercicio',{id:I.x}],['live','sessao'],['live','finish']].filter(s=>!only||s[1]===only).map(b=>({base:b,clicks:[]}));
 const res=await p.evaluate(async([SNAP,starts])=>{
  const SKIP=/^(logout|wipe|appUpdate|appCheck|dlBackup|dlCSV|shareBackup|copyBackup|pasteRestore|doPaste|bcScan|photoSheet|recSend|recCopy|preResetRestore|back|tab|closeSheet)$/;
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));const out=[];
  const errs=[];addEventListener('error',e=>errs.push(e.message));addEventListener('unhandledrejection',e=>errs.push('rej '+(e.reason&&e.reason.message||e.reason)));
  const bad=/\bundefined\b|\bNaN\b|\[object |\bnull\b|Infinity/;
  const cands=root=>[...document.querySelectorAll(root+' [data-a]')].filter(e=>!SKIP.test(e.dataset.a)&&!e.disabled);
  const desc=e=>e.dataset.a+'['+Object.entries(e.dataset).filter(([k])=>k!=='a').map(([k,v])=>k+'='+String(v).slice(0,10)).join(',')+'] "'+(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,22).replace(/\n/g,' ')+'"';
  const restore=async(sv)=>{document.querySelector('#sheet').innerHTML='';__T.S=JSON.parse(SNAP);const b=sv.base;
   if(b[0]==='live'){__T.A.startRoutine({id:__T.S.routines[0].id});await sleep(20);const s=__T.S.active;Object.assign(s.exercises[0].sets[0],{done:true,kg:50,reps:10});s.kcalAsked=true;if(b[1]==='finish'){__T.stack=[{v:'treino',p:{}},{v:'sessao',p:{live:true}},{v:'finish',p:{}}];__T.render()}}
   else if(b[0]==='tab')__T.tab(b[1]);else{__T.stack=[{v:'inicio',p:{}}];__T.go(b[1],JSON.parse(JSON.stringify(b[2]||{})))}
   await sleep(20);document.querySelector('#sheet').innerHTML='';
   for(const [root,i] of sv.clicks){const e=cands(root)[i];if(!e)return false;e.click();await sleep(60)}
   return true};
  const name=sv=>sv.base.slice(0,2).join(':')+sv.clicks.map(c=>'/'+c.join('')).join('')+' ('+(sv.label||'')+')';
  const check=where=>{const t=document.querySelector('#app').innerText+'\n'+document.querySelector('#sheet').innerText;const m=t.match(bad);if(errs.length)out.push(where+' ERR '+errs.splice(0).join(' ; '));if(m){const i=t.indexOf(m[0]);out.push(where+' TXT …'+t.slice(Math.max(0,i-50),i+30).replace(/\n/g,' / ')+'…')}};
  const seenV=new Set(starts.map(s=>s.base[1]));const Q=[...starts];let clicks=0;const t0=Date.now();
  while(Q.length&&Date.now()-t0<1500e3){const sv=Q.shift();const nm=name(sv);
   try{if(!await restore(sv)){out.push(nm+' não reabriu');continue}}catch(e){out.push(nm+' abrir THROW '+e.message);continue}
   check(nm+' (abrir)');const curV=__T.top().v;
   const n=cands('#app').length;
   for(let i=0;i<n;i++){
    await restore(sv);const el=cands('#app')[i];if(!el)continue;const d=desc(el);
    try{el.click()}catch(e){out.push(nm+' › '+d+' THROW '+e.message)}clicks++;
    await sleep(70);check(nm+' › '+d);
    const v=__T.top().v;if(v!==curV&&!seenV.has(v)){seenV.add(v);Q.push({base:sv.base,clicks:[...sv.clicks,['#app',i]],label:v})}
    const sn=cands('#sheet').length;
    for(let j=0;j<Math.min(sn,25);j++){await restore(sv);const e1=cands('#app')[i];if(!e1)break;e1.click();await sleep(50);const e2=cands('#sheet')[j];if(!e2)continue;const d2=desc(e2);
     try{e2.click()}catch(e){out.push(nm+' › '+d+' › '+d2+' THROW '+e.message)}clicks++;await sleep(60);check(nm+' › '+d+' › '+d2);
     const v2=__T.top().v;if(v2!==curV&&!seenV.has(v2)){seenV.add(v2);Q.push({base:sv.base,clicks:[...sv.clicks,['#app',i],['#sheet',j]],label:v2})}}
   }
  }
  out.push('cliques: '+clicks+' · telas: '+[...seenV].join(',')+' · fila restante: '+Q.length);return out},[SNAP,base]);
 console.log([...new Set(res)].join('\n'));console.log('--- page errors ---\n'+[...new Set(errs)].join('\n'));await b.close()})();
