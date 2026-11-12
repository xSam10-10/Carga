const {open}=require('./setup');const fs=require('fs');
(async()=>{const {b,p,errs}=await open({ctx:{viewport:{width:+(process.argv[2]||320),height:640},deviceScaleFactor:1,isMobile:true,hasTouch:true}});
 const SNAP=fs.readFileSync('snap.json','utf8');
 const r=await p.evaluate(async([SNAP])=>{__T.S=JSON.parse(SNAP);const S=__T.S;const out=[];const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const V=[['tab','inicio'],['tab','treino'],['tab','ativ'],['tab','dieta'],['tab','agua'],['tab','perfil'],...['explorar','historico','exercicios','estatisticas','relatorio','calendario','medidas','config','dados','saude','alimentos','banco','nutrientes','dietaTend','metasNutri','ativPick','planos','metas','avisos','lembretes','remPainel','resumo','conquistas'].map(v=>['go',v]),['go','rotina',{id:S.routines[0].id}],['go','treinoDetalhe',{id:S.workouts[0].id}],['go','exercicio',{id:S.workouts[0].exercises[0].exId}]];
  for(const [m,v,pp] of V){if(m==='tab')__T.tab(v);else{__T.stack=[{v:'inicio',p:{}}];__T.go(v,pp||{})}await sleep(60);
   const W=document.documentElement.clientWidth;const bad=[];
   document.querySelectorAll('#app *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>0&&(r.right>W+1||r.left<-1)){let anc=e.parentElement,clipped=false;while(anc&&anc.id!=='app'){const cs=getComputedStyle(anc);if(/auto|scroll|hidden|clip/.test(cs.overflowX)){const ar=anc.getBoundingClientRect();if(ar.right<=W+1&&ar.left>=-1){clipped=true;break}}anc=anc.parentElement}if(!clipped)bad.push((e.className&&e.className.baseVal===undefined?e.className:e.tagName)+' '+Math.round(r.left)+'→'+Math.round(r.right)+' "'+(e.innerText||'').slice(0,20).replace(/\n/g,' ')+'"')}});
   const app=document.querySelector('#app');if(app.scrollWidth>app.clientWidth+1)bad.unshift('#app scrollWidth '+app.scrollWidth);
   if(bad.length)out.push(v+': '+bad.slice(0,5).join(' | '))}
  return out},[SNAP]);
 console.log(r.join('\n')||'sem estouros');console.log(errs.join('\n'));await b.close()})();
