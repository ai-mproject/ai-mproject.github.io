import { newGame, apply } from '../js/engine.js'; import { plan } from '../js/ai.js';
let sd=9; const rand=()=>(sd=(sd*16807)%2147483647)/2147483647; const L=['easy','medium','hard','medium'], w={easy:0,medium:0,hard:0}; const N=200;
for(let g=0;g<N;g++){const o=L.map((l,k)=>L[(k+g)%4]);const {s}=newGame(o.map(l=>({name:l,ai:l})),{seed:g*31+7});while(!s.over)for(const a of plan(s,s.turn,s.players[s.turn].ai,rand))apply(s,s.turn,a);w[s.players[s.winner].ai]++;}
console.log('wins per seat % easy',w.easy/N*100,'medium',w.medium/2/N*100,'hard',w.hard/N*100);
