// Gera snap.json: perfil do Samuel preenchido pela interface (cadastro, 8 treinos de verdade, medidas, lembretes)
// e depois completado com 20 dias de refeições, água e cardio. Os outros scripts carregam esse arquivo.
const {open}=require('./setup');const {seed}=require('./seed');const fs=require('fs');
(async()=>{const {b,p,errs}=await open();
 await seed(p,console.log);
 const s=await p.evaluate(()=>{const S=__T.S;const D=864e5,t=new Date();t.setHours(0,0,0,0);
  const key=ts=>{const d=new Date(ts);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  S.profile.rems=[{id:'r1',kind:'supp',name:'Creatina',dose:'5 g',every:1440,from:'08:00',to:'22:00',on:true,days:[]},{id:'r2',kind:'med',name:'Vitamina D',dose:'1 cáps',every:720,from:'08:00',to:'20:00',on:true,days:[1,3,5]}];
  S.meals=[];
  for(let i=0;i<20;i++){const d=key(+t-i*D);S.meals.push({id:'ml'+i+'a',d,m:'cafe',t:'07:30',it:[{f:'t0',q:150},{f:'t5',q:60}]},{id:'ml'+i+'b',d,m:'almoco',t:'12:30',it:[{f:'t2',q:200},{f:'t40',q:120},{n:'Calorias rápidas',kcal:250}]},{id:'ml'+i+'c',d,m:'jantar',t:'19:30',it:[{f:'t10',q:180}]});
   S.water[d]=[{t:+t-i*D+9*36e5,ml:500},{t:+t-i*D+13*36e5,ml:i%3?700:2500}]}
  S.extra=[];['corrida','caminhada','esteira'].forEach((ex,j)=>{for(let i=0;i<6;i++)S.extra.push({id:'x'+j+i,ex,t:+t-(i*3+j)*D+18*36e5,kcal:300+i*10,dur:35,dist:5.2,hr:140,notes:''})});
  return JSON.stringify(S)});
 fs.writeFileSync('snap.json',s);console.log('snap.json',s.length,'bytes');console.log(errs.join('\n'));await b.close()})();
