const {open}=require('./setup');const fs=require('fs');
// uso: node shot.js largura saida.png view [paramsJSON] [live]
const [W,out,view,pp]=process.argv.slice(2);
(async()=>{const {b,p,errs}=await open({ctx:{viewport:{width:+W,height:780},deviceScaleFactor:+(process.env.DSF||1),isMobile:true,hasTouch:true}});
 const SNAP=fs.readFileSync('snap.json','utf8');
 await p.evaluate(([SNAP,view,pp])=>{__T.S=JSON.parse(SNAP);__T.UI.gate=null;if(['inicio','treino','ativ','dieta','agua','perfil'].includes(view))__T.tab(view);else{__T.stack=[{v:'inicio',p:{}}];__T.go(view,JSON.parse(pp||'{}'))}},[SNAP,view,pp]);
 await p.waitForTimeout(500);await p.screenshot({path:out});console.log(errs.join('\n'));await b.close()})();
