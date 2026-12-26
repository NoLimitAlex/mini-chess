// The strong computer player. Runs in a Worker made only when an opponent needs it: new Worker('boss-worker.js').
// Send {id,start,moves,nodes}: start is the 30 letters of the first position (a6 to e1, dots for empty), moves is [[from,to,piece]...] as on the page
// (piece only for a promotion: 2 knight, 3 bishop, 4 rook, 5 queen), nodes is the limit. Answer: {id,move:[from,to,piece],score,depth,nodes,ms}, score for the side to move.
// {fresh:1} before a new game. The limit is in nodes, so every phone plays the same moves.
const simd=WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),here=self.location.href.replace(/[^/]*$/,'');
const ready=fetch(here+(simd?'boss_simd.wasm':'boss_plain.wasm')).then(r=>{if(!r.ok)throw Error('boss '+r.status);return r.arrayBuffer()}).then(b=>WebAssembly.instantiate(b)).then(({instance:{exports:e}})=>(e.init(),e));
self.onmessage=({data:q})=>ready.then(e=>{if(q.fresh)e.fresh();if(!q.start)return;
  const s=new Uint8Array(e.memory.buffer,e.start(),30),m=new Uint16Array(e.memory.buffer,e.moves(),6500);for(let i=0;i<30;i++)s[i]=q.start.charCodeAt(i);
  // Only what follows the last capture or pawn move matters for repetition, but the start and all moves are simplest.
  if(q.moves.length>6400)throw Error('too many moves');q.moves.forEach(([f,t,p],i)=>m[i]=f|t<<5|(p?p-1:0)<<10);
  const t=performance.now(),x=e.go(q.moves.length,q.nodes,90),p=x>>10;postMessage({id:q.id,move:x?[x&31,x>>5&31,p?p+1:0]:null,score:e.score(),depth:e.depth(),nodes:e.nodes(),ms:Math.round(performance.now()-t)})}).catch(x=>postMessage({id:q.id,error:String(x)}));
