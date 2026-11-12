const {open}=require('./setup');const fs=require('fs');
const N=+process.argv[2]||600;
(async()=>{const {b,p,errs}=await open();
 const SNAP=fs.readFileSync('snap.json','utf8');
 const r=await p.evaluate(async([SNAP,N])=>{const S=JSON.parse(SNAP);const base=S.workouts;const D=864e5;const W=[];
  for(let i=0;i<N;i++){const w=JSON.parse(JSON.stringify(base[i%base.length]));w.id='w'+i;w.start=Date.now()-(i+1)*1.75*D;w.end=w.start+55*6e4;w.exercises.forEach(e=>e.sets.forEach(s=>{s.kg=+(30+Math.random()*60).toFixed(1)}));W.push(w)}
  S.workouts=W.sort((a,b)=>a.start-b.start);
  for(let i=0;i<150;i++)S.measures.push({id:'mm'+i,date:Date.now()-i*7*D,weight:80+Math.random()*5});
  __T.S=S;const t0=performance.now();__T.recomputePRs();const tPR=performance.now()-t0;
  const out={recomputePRs:Math.round(tPR),bytes:JSON.stringify(S).length};
  const V=[['tab','inicio'],['tab','treino'],['tab','ativ'],['tab','dieta'],['tab','agua'],['tab','perfil'],['go','historico'],['go','estatisticas'],['go','relatorio'],['go','calendario'],['go','medidas'],['go','saude'],['go','conquistas'],['go','exercicios'],['go','rotina',{id:S.routines[0].id}],['go','exercicio',{id:S.workouts[0].exercises[0].exId}],['go','treinoDetalhe',{id:S.workouts[N-1].id}],['go','metas'],['go','resumo'],['go','explorar']];
  for(const [m,v,pp] of V){const t=performance.now();if(m==='tab')__T.tab(v);else{__T.stack=[{v:'inicio',p:{}}];__T.go(v,pp||{})}const dt=performance.now()-t;await new Promise(r=>setTimeout(r,30));out[v]=Math.round(dt)}
  return out},[SNAP,N]);
 console.log(JSON.stringify(r,null,0));console.log(errs.join('\n'));await b.close()})();
