import * as E from '../src/engine.js'; import * as A from '../src/ai.js';
const N=+process.argv[2]||100, mode=process.argv[3]||'full', np=+process.argv[4]||4, lvls=(process.argv[5]||'mid').split(',');
if(process.env.CFG)Object.assign(E.C,JSON.parse(process.env.CFG));
const P=['missions','buildings','army','dragon'];let s=9;const rand=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
const win={},rounds=[],mix=[],src={missions:0,buildings:0,dragon:0,flags:0,special:0};const mv={},ws={};let stuck=0,seatw=Array(np).fill(0),lw={};const t0=Date.now();
for(let g=0;g<N;g++){const order=[0,1,2,3].map(k=>P[(k+g)%4]).slice(0,np);const pl=order.map((b,k)=>({name:b,ai:lvls[(k+g)%lvls.length],bias:process.env.NOBIAS?null:b}));
 const st=E.newGame({players:pl,mode,len:process.argv[6]||'normal',seed:g*7919+3});let c=0;
 while(!st.over&&c++<4000){const i=st.turn,m=A.choose(st,i,st.players[i].ai,rand);const e=E.apply(st,i,m);if(e){stuck++;E.apply(st,i,{t:'end'})}else mv[st.players[i].bias+':'+m.t]=(mv[st.players[i].bias+':'+m.t]||0)+1;
  for(const p of st.players){for(const r of E.R)if(p.res[r]<0||p.gold<0)throw Error('neg '+JSON.stringify(m));if(p.pool+p.guards+p.out+p.hurt!==10)throw Error('soldiers')}}
 const w=st.players[st.winner],pt=E.points(w);win[w.bias]=(win[w.bias]||0)+1;lw[w.ai]=(lw[w.ai]||0)+1;seatw[st.winner]++;rounds.push(st.round);const cats=['missions','buildings','dragon','flags','special'].filter(k=>pt[k]>=2).length;mix.push(cats);for(const k in src){src[k]+=pt[k];(ws[w.bias]??={missions:0,buildings:0,dragon:0,flags:0,special:0})[k]+=pt[k]}}
rounds.sort((a,b)=>a-b);const pc=x=>Math.round(x/N*100)+'%';
console.log(mode,np,'win',Object.fromEntries(Object.entries(win).map(([k,v])=>[k,pc(v)])),'rounds avg',(rounds.reduce((a,b)=>a+b)/N).toFixed(1),'med',rounds[N>>1],'p90',rounds[Math.floor(N*.9)],'mix2+',pc(mix.filter(x=>x>1).length),'src',Object.fromEntries(Object.entries(src).map(([k,v])=>[k,(v/N).toFixed(1)])),'seat',seatw.map(pc).join(' '),'lvl',lw,'bad',stuck,((Date.now()-t0)/N|0)+'ms/g');
if(process.env.MV)console.log(Object.fromEntries(Object.entries(mv).sort().map(([k,v])=>[k,+(v/N).toFixed(1)])));

for(const k in ws)console.log('  winner',k,Object.fromEntries(Object.entries(ws[k]).map(([a,v])=>[a,(v/win[k]).toFixed(1)])));