var rg=Object.defineProperty;var og=(n,t)=>{for(var e in t)rg(n,e,{get:t[e],enumerable:!0})};var tn=["wood","stone","iron","food"],sr=["warehouse","mine","market","academy","treasury","citadel"],ag=["warehouse","mine","market","academy"],Dt={len:{short:{full:[20,8],family:[16,7]},normal:{full:[30,11],family:[24,10]},long:{full:[40,15],family:[32,13]}},actions:2,maxRounds:80,goldCap:10,wh:[0,4,6,8],yard:3,hand:2,market:5,row:3,build:[3,3,3],citadelExtra:1,citadelVp:[0,1,3,5],l3vp:2,l3set:2,flagVp:2,wallVp:3,wallNeed:{full:3,family:2},knightVp:2,knightNeed:2,trackCap:8,price:[0,1,2,3],mGold:[0,2,3,0],mVp:[0,0,2,5],mCost:[0,3,5,7],soldier:2,pool:10,infirmary:3,flagCap:2,dragonFlagCap:1,loot:2,lootGold:1,feed:[{food:3},{food:4},{food:6,iron:1}],dragonVp:[0,1,3,6],dragonOut:3,burn:[0,0,2,3],bag1:{wood:20,stone:15,food:14,iron:6},bag2:{wood:8,stone:14,iron:16,food:10,wild:2,harvest:2,fair:2}},du=(n,t)=>{let e=0;for(let i of sr)n.b[i]>=t&&e++;return e},Ni=(...n)=>n.reduce((t,[e,i])=>t+Math.min(1,e/i),0)/n.length,Zn={architect:{vp:3,ok:n=>Ni([du(n,2),3])},captain:{vp:3,army:!0,ok:n=>Ni([n.guards+n.out,5])},tamer:{vp:3,ok:n=>Ni([n.dragon,2],[n.b.warehouse,2])},merchant:{vp:3,ok:n=>Ni([n.b.market,2],[n.gold,5])},sage:{vp:3,ok:n=>Ni([n.b.academy,2],[n.done,3])},prince:{vp:3,army:!0,ok:n=>Ni([n.flags.reduce((t,e)=>t+e,0),2])},miner:{vp:3,ok:n=>Ni([n.b.mine,3])},traveler:{vp:3,ok:n=>Ni([du(n,1),4])},alchemist:{vp:3,ok:n=>Ni([n.disc.wood,1],[n.disc.stone,1],[n.disc.iron,1],[n.disc.food,1])},queen:{vp:4,ok:n=>Ni([du(n,3),2],[n.dragon,2])},ranger:{vp:3,army:!0,ok:n=>Ni([n.guards+n.out,3],[n.dragon,1],[n.done,2])},banker:{vp:3,full:!0,ok:n=>Ni([n.b.treasury,2],[n.gold,4])}},lg=(n,t)=>Zn[t].ok(n)>=.999,da=n=>n===0?0:n<=4?1:n<=6?2:n<=8?3:5,cg=["wood","stone","iron"],ro=()=>({wood:0,stone:0,iron:0,food:0}),oo=n=>{let t=0;for(let e in n)t+=n[e];return t};function ir(n,t){n.rng=n.rng+1831565813|0;let e=n.rng;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),Math.floor(((e^e>>>14)>>>0)/4294967296*t)}var hg=(n,t)=>{for(let e=t.length-1;e>0;e--){let i=ir(n,e+1);[t[e],t[i]]=[t[i],t[e]]}return t},Rf=n=>Object.entries(n).flatMap(([t,e])=>Array(e).fill(t));function ug(n,t,e){let i=ro(),s=[,["wood","wood","stone","food"],["wood","stone","stone","iron","food"],["stone","iron","iron","food","wood"]][t];for(let o=0;o<Dt.mCost[t];o++)i[s[ir(n,s.length)]]++;let r={id:e,tier:t,n:ir(n,8),cost:i,sym:t===1?["wood","stone","food"][ir(n,3)]:tn[ir(n,4)]};return t===3&&(r.req=(n.mode==="family"?["dragon","building"]:["army","dragon","building"])[e%(n.mode==="family"?2:3)]),r}function fa({players:n,mode:t="full",seed:e=1,len:i="normal"}){let[s,r]=Dt.len[i][t],o={v:5,mode:t,len:i,target:s,rng:e|0,round:1,turn:0,acts:Dt.actions,traded:!1,over:!1,winner:null,shield:null,offer:null,guests:[],diamonds:{},wall:null,knight:null,bag:[],market:[],decks:{1:[],2:[],3:[]},rows:{1:[],2:[],3:[]},seq:0,evs:[],players:[]};o.bag=Rf(Dt.bag1);let a=0;for(let c of[1,2,3]){for(let h=0;h<[0,30,30,30][c];h++)o.decks[c].push(ug(o,c,++a));hg(o,o.decks[c])}for(let c of n){let h={name:c.name,ai:c.ai||null,bias:c.bias||null,res:ro(),gold:3,b:Object.fromEntries(sr.map(u=>[u,u==="warehouse"?1:0])),disc:ro(),cap:r,guests:[],dia:[],wall:!1,knight:!1,hand:[o.decks[1].pop()],done:0,vpM:0,dragon:0,dOut:!1,dReady:!1,pool:Dt.pool,guards:0,out:0,ready:0,hurt:0,flags:n.map(()=>0),dFlags:n.map(()=>0),keep:["iron","stone","food","wood"]};for(let u=0;u<5;u++)h.res[o.bag.splice(ir(o,o.bag.length),1)[0]]++;o.players.push(h)}let l=Object.keys(Zn).filter(c=>t==="full"||!(Zn[c].army||Zn[c].full));for(;o.guests.length<n.length+1;)o.guests.push(l.splice(ir(o,l.length),1)[0]);for(let c of[1,2,3])for(;o.rows[c].length<Dt.row;)o.rows[c].push(o.decks[c].pop());return Pf(o),Df(o),o}var Qe=(n,t,e={})=>{n.evs.push({s:++n.seq,k:t,...e}),n.evs.length>80&&n.evs.shift()};function If(n){for(;n.bag.length;){let t=n.bag.splice(ir(n,n.bag.length),1)[0];if(tn.includes(t))return t;dg(n,t)}return null}function dg(n,t){if(t==="harvest")n.players.forEach(e=>e.res.food++),Qe(n,"harvest");else if(t==="fair")n.bag.push(...n.market),n.market=[],Qe(n,"fair");else if(n.mode==="family"){let e=6,i=n.players.length,s=Array(i).fill(0);for(let o=0;o<6&&e;o++)for(let a=0;a<i&&e;a++){let l=(n.turn+a)%i,c=n.players[l];c.res.food>0&&(c.res.food--,s[l]++,e--)}let r=[];e&&n.players.forEach((o,a)=>{if(o.dragon>=1)return;let l=bf(o);l&&(n.bag.push(l),r.push([a,l]))}),Qe(n,"wild",{coop:!0,gave:s,hit:r})}else{let e=[],i=[];n.players.forEach((s,r)=>{if(s.guards>=2)s.gold=Math.min(Dt.goldCap,s.gold+1),i.push(r);else if(fi(s)===0){let o=bf(s);o&&(n.bag.push(o),e.push([r,o]))}}),Qe(n,"wild",{hit:e,won:i})}}function bf(n){let t=Ui(n).yard;for(let e of[...n.keep].reverse())if(t[e]>0)return n.res[e]--,e;return null}function Pf(n){let t=0;for(;n.market.length<Dt.market&&n.bag.length&&t++<30;){let e=If(n);e&&n.market.push(e)}}function ai(n){let t=0;for(let s of sr)s!=="citadel"&&n.b[s]>=3&&t++;let e=t*Dt.l3vp+(t>=3?Dt.l3set:0)+Dt.citadelVp[n.b.citadel],i={missions:n.vpM,buildings:e,dragon:Dt.dragonVp[n.dragon],flags:oo(n.flags)*Dt.flagVp};i.special=(n.guests||[]).reduce((s,r)=>s+Zn[r].vp,0)+(n.wall?Dt.wallVp:0)+(n.knight?Dt.knightVp:0);for(let s in i)i[s]=Math.min(n.cap||Dt.trackCap,i[s]);return i.total=i.missions+i.buildings+i.dragon+i.flags+i.special,i}function Ui(n){let t=ro(),e=ro(),i=Dt.wh[n.b.warehouse],s=Dt.yard;for(let r of n.keep){let o=Math.min(n.res[r],i);t[r]=o,i-=o}for(let r of n.keep){let o=Math.min(n.res[r]-t[r],s);e[r]=o,s-=o}return{wh:t,yard:e}}var ao=n=>Dt.wh[n.b.warehouse]+Dt.yard,fi=n=>n.guards+(n.dragon>=1&&!n.dOut?1:0),cs=n=>(n.dOut?0:n.dragon)+(n.guards>=3?1:0),lo=n=>Dt.hand+(n.b.academy>=1?1:0)+(n.b.academy>=3?1:0);function Rs(n,t){let e=n.b[t];if(e>=3)return null;let i=cg[e];return{[i]:Math.max(1,Dt.build[e]+(t==="citadel"?Dt.citadelExtra:0)-n.disc[i]-(n.b.academy>=2?1:0))}}function rr(n,t){let e=ro();for(let i of tn)e[i]=Math.max(0,t.cost[i]-n.disc[i]);return oo(e)||(e[tn.reduce((i,s)=>t.cost[s]>t.cost[i]?s:i,"wood")]=1),e}var Jn=(n,t)=>{for(let e in t)if(n.res[e]<t[e])return!1;return!0},Er=(n,t)=>!t.req||(t.req==="army"?n.guards+n.out>=3:t.req==="dragon"?n.dragon>=1:sr.some(e=>n.b[e]>=2)),Ar=n=>Dt.feed[n.dragon]||null,co=n=>{let t=Ar(n);return!!t&&Jn(n,t)&&(n.dragon!==1||sr.some(e=>n.b[e]>=2))},pi=n=>n.mode==="family"?ag:sr,or=n=>[0,3,2,1][n.b.market],Ul=n=>[2,2,3,4][n.b.mine],fu=(n,t,e)=>{for(let i in e)t.res[i]-=e[i]},Sf=(n,t,e)=>Number.isInteger(e)&&e!==t&&!!n.players[e]&&n.shield!==e;function fg(n){let t=null,e=99;for(let i of n.hand){let s=rr(n,i),r=0;for(let o of tn)r+=Math.max(0,s[o]-n.res[o]);r&&r<e&&(e=r,t=s)}return t?tn.reduce((i,s)=>t[s]-n.res[s]>(i?t[i]-n.res[i]:0)?s:i,null):null}function wf(n,t){let e=n.want&&(n.want!=="iron"||t)?n.want:fg(n);return(!e||e==="iron"&&!t)&&(e=["wood","stone","food"].reduce((i,s)=>n.res[s]<n.res[i]?s:i)),n.res[e]++,e}function Df(n){let t=n.players[n.turn];n.acts=Dt.actions,n.traded=!1,n.offer=null,t.ready=t.out,t.dReady=t.dOut;let e=[];for(let i=0;i<[0,1,2,2][t.b.mine];i++)e.push(wf(t,t.b.mine>=3));t.dragon>=2&&e.push(wf(t,!0)),Qe(n,"turn",{p:n.turn,round:n.round,got:e})}function pg(n){let t=n.turn,e=n.players[t],i=da(e.out),s=n.guests?.find(o=>lg(e,o));s&&(n.guests.splice(n.guests.indexOf(s),1),e.guests.push(s),Qe(n,"guest",{p:t,g:s,vp:Zn[s].vp})),i&&(e.res.food>=i?(e.res.food-=i,Qe(n,"upkeep",{p:t,n:i})):(Qe(n,"starve",{p:t,n:e.out}),e.guards+=e.out,e.out=e.ready=0));let r=[];for(let o=oo(e.res)-ao(e);o>0;o--){let a=[...e.keep].reverse().find(l=>e.res[l]>0);e.res[a]--,n.bag.push(a),r.push(a)}if(r.length&&Qe(n,"spill",{p:t,res:r}),n.shield===t&&n.players.length===2&&(n.shield=null),n.turn=(t+1)%n.players.length,n.turn===0){if(n.players.some(o=>ai(o).total>=n.target)||n.round>=Dt.maxRounds)return mg(n);n.round++,n.round===3&&(n.bag.push(...Rf(Dt.bag2)),Qe(n,"bag2"))}Df(n)}function mg(n){let t=n.players.map((e,i)=>[ai(e).total,e.dragon,e.done,e.gold,i]).sort((e,i)=>i[0]-e[0]||i[1]-e[1]||i[2]-e[2]||i[3]-e[3]);n.over=!0,n.winner=t[0][4],Qe(n,"over",{p:n.winner})}var Tf=(n,t)=>{let e=Math.min(Dt.infirmary-n.hurt,t);n.hurt+=e,n.pool+=t-e};function Ef(n,t){let e=n.players[t],i=oo(e.flags);if(!n.diamonds||n.knight===t||i<Dt.knightNeed||n.knight!=null&&i<=oo(n.players[n.knight].flags))return;let s=n.knight;s!=null&&(n.players[s].knight=!1),n.knight=t,e.knight=!0,Qe(n,"knight",{p:t,from:s})}var Af={take(n,t,e,i,s){let r=i.i;if(!Array.isArray(r)||r.length>2||new Set(r).size!==r.length||r.some(l=>!Number.isInteger(l)||l<0||!n.market[l]))return"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";let o=Math.max(0,Math.min(2-r.length,i.blind|0));if(!r.length&&!o)return"\u05DC\u05D0 \u05E0\u05D1\u05D7\u05E8 \u05D3\u05D1\u05E8";let a=r.map(l=>n.market[l]);if(n.market=n.market.filter((l,c)=>!r.includes(c)),a.forEach(l=>t.res[l]++),!s){Qe(n,"take",{p:e,res:a});for(let l=0;l<o;l++){let c=If(n);c&&(t.res[c]++,Qe(n,"take",{p:e,res:[c],blind:!0}))}Pf(n)}},build(n,t,e,i){if(!pi(n).includes(i.id))return"\u05D0\u05D9\u05DF \u05DE\u05D1\u05E0\u05D4 \u05DB\u05D6\u05D4";let s=Rs(t,i.id);if(!s)return"\u05D4\u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8";if(!Jn(t,s))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";fu(n,t,s),t.b[i.id]++,Qe(n,"build",{p:e,id:i.id,l:t.b[i.id],cost:s}),t.b[i.id]===3&&n.diamonds&&n.diamonds[i.id]==null&&(n.diamonds[i.id]=e,t.dia.push(i.id),Qe(n,"diamond",{p:e,id:i.id,n:t.dia.length}),n.wall==null&&t.dia.length>=Dt.wallNeed[n.mode]&&(n.wall=e,t.wall=!0,Qe(n,"wall",{p:e})))},buy(n,t,e,i,s){let r=[1,2,3].includes(i.tier)&&n.rows[i.tier],o=r&&Number.isInteger(i.i)&&r[i.i];if(!o)return"\u05D0\u05D9\u05DF \u05DE\u05E9\u05D9\u05DE\u05D4 \u05DB\u05D6\u05D0\u05EA";if(t.gold<Dt.price[i.tier])return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";if(t.hand.length>=lo(t))return"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4";t.gold-=Dt.price[i.tier],t.hand.push(o),r.splice(i.i,1),!s&&(n.decks[i.tier].length&&r.splice(i.i,0,n.decks[i.tier].pop()),Qe(n,"buy",{p:e,m:o}))},complete(n,t,e,i){let s=Number.isInteger(i.i)&&t.hand[i.i];if(!s)return"\u05D0\u05D9\u05DF \u05DE\u05E9\u05D9\u05DE\u05D4 \u05DB\u05D6\u05D0\u05EA";if(!Er(t,s))return"\u05D4\u05D3\u05E8\u05D9\u05E9\u05D4 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05EA\u05E7\u05D9\u05D9\u05DE\u05EA";let r=rr(t,s);if(!Jn(t,r))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";fu(n,t,r),t.hand.splice(i.i,1),t.done++,t.disc[s.sym]++;let o=Dt.mGold[s.tier]+t.b.treasury;t.gold=Math.min(Dt.goldCap,t.gold+o),t.vpM+=Dt.mVp[s.tier],Qe(n,"complete",{p:e,m:s,vp:Dt.mVp[s.tier],gold:o})},feed(n,t,e){let i=Ar(t);if(!i)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DB\u05D1\u05E8 \u05D0\u05D2\u05D3\u05D9";if(!co(t))return t.dragon===1&&Jn(t,i)?"\u05E6\u05E8\u05D9\u05DA \u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 2":"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";fu(n,t,i),t.dragon++,Qe(n,"feed",{p:e,l:t.dragon})},recruit(n,t,e,i){let s=i.n|0;if(s<1||s>t.pool||t.gold<s*Dt.soldier)return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";t.gold-=s*Dt.soldier,t.pool-=s,t.guards+=s,Qe(n,"recruit",{p:e,n:s})},out(n,t,e,i){let s=i.n|0;if(s<1||s>t.guards)return"\u05D0\u05D9\u05DF \u05DE\u05E1\u05E4\u05D9\u05E7 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD";t.guards-=s,t.out+=s,Qe(n,"out",{p:e,n:s})},back(n,t,e){if(!t.out)return"\u05D0\u05D9\u05DF \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05D7\u05D5\u05E5";let i=t.out;t.guards+=i,t.out=t.ready=0,Qe(n,"back",{p:e,n:i})},attack(n,t,e,i){if(!Sf(n,e,i.to))return"\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA \u05D4\u05E9\u05D7\u05E7\u05DF \u05D4\u05D6\u05D4";if(!t.ready)return"\u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD";let s=n.players[i.to],r=t.ready,o=fi(s),a=r>o,l=Math.min(r,Math.ceil(o/2)),c=0,h=[],u=!1,d=0;if(a){c=Math.floor(s.guards/2),s.guards-=c,Tf(s,c);let p=Ui(s).yard;for(let m of t.keep)for(;p[m]>0&&h.length<Dt.loot;)p[m]--,s.res[m]--,t.res[m]++,h.push(m);t.flags[i.to]<Dt.flagCap&&(t.flags[i.to]++,u=!0),d=Math.min(Dt.lootGold,Dt.goldCap-t.gold),t.gold+=d,n.shield=i.to}t.out-=r,t.ready=0,Tf(t,l),t.guards+=r-l,Qe(n,"attack",{p:e,to:i.to,A:r,D:o,ok:a,hurt:l,lost:c,loot:h,flag:u,gold:d}),Ef(n,e)},dout(n,t,e){if(t.dragon<2)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E2\u05D5\u05D3 \u05E6\u05E2\u05D9\u05E8";if(t.dOut)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DB\u05D1\u05E8 \u05D1\u05D7\u05D5\u05E5";if(t.res.food<Dt.dragonOut)return"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";t.res.food-=Dt.dragonOut,t.dOut=!0,Qe(n,"dout",{p:e})},dattack(n,t,e,i){if(!Sf(n,e,i.to))return"\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA \u05D4\u05E9\u05D7\u05E7\u05DF \u05D4\u05D6\u05D4";if(!t.dReady)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05D5\u05DB\u05DF";let s=n.players[i.to],r=t.dragon,o=cs(s),a=r>o,l=[],c=!1;if(a){let h=Ui(s).wh;for(let u of[...s.keep].reverse())for(;h[u]>0&&l.length<Dt.burn[r];)h[u]--,s.res[u]--,n.bag.push(u),l.push(u);t.flags[i.to]<Dt.flagCap&&t.dFlags[i.to]<Dt.dragonFlagCap&&(t.flags[i.to]++,t.dFlags[i.to]++,c=!0),n.shield=i.to}t.dOut=t.dReady=!1,Qe(n,"dattack",{p:e,to:i.to,A:r,D:o,ok:a,burn:l,flag:c}),Ef(n,e)}},gg=["recruit","out","back","attack","dout","dattack"],Cf={heal(n,t,e){if(!t.hurt)return"\u05D0\u05D9\u05DF \u05E4\u05E6\u05D5\u05E2\u05D9\u05DD";if(!t.res.food)return"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";t.hurt--,t.guards++,t.res.food--,Qe(n,"heal",{p:e})},end(n){pg(n)},bank(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!tn.includes(i.give)||!tn.includes(i.get)||i.give===i.get||t.res[i.give]<3)return"\u05E6\u05E8\u05D9\u05DA 3 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD";t.res[i.give]-=3,t.res[i.get]++,n.traded=!0,Qe(n,"bank",{p:e,give:i.give,get:i.get})},gold(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!tn.includes(i.give)||t.res[i.give]<2||t.gold>=Dt.goldCap)return"\u05E6\u05E8\u05D9\u05DA 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD";t.res[i.give]-=2,t.gold++,n.traded=!0,Qe(n,"gold",{p:e,give:i.give})},food(n,t,e){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(t.gold<1)return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";t.gold--,t.res.food+=Ul(t),n.traded=!0,Qe(n,"food",{p:e,n:Ul(t)})},cook(n,t,e,i){let s=or(t);if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!s)return"\u05E6\u05E8\u05D9\u05DA \u05E9\u05D5\u05E7";if(!tn.includes(i.give)||i.give==="food")return"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";let r=Math.min(3,Math.floor(t.res[i.give]/s));if(!r)return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";t.res[i.give]-=r*s,t.res.food+=r,n.traded=!0,Qe(n,"cook",{p:e,give:i.give,n:r})},offer(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";let s=r=>r&&typeof r=="object"&&Object.entries(r).every(([o,a])=>tn.includes(o)&&Number.isInteger(a)&&a>=0&&a<=9)&&oo(r)>0;if(!s(i.give)||!s(i.get))return"\u05D4\u05E6\u05E2\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";if(!Jn(t,i.give))return"\u05D0\u05D9\u05DF \u05DC\u05DA \u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05E2";n.offer={p:e,give:i.give,get:i.get},Qe(n,"offer",{p:e,give:i.give,get:i.get})},unoffer(n){n.offer=null}};function Zi(n,t,e,i){if(n.over)return"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D2\u05DE\u05E8";let s=n.players[t];if(!s||!e||typeof e.t!="string")return"\u05DE\u05D4\u05DC\u05DA \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";if(e.t==="prefs"){if(e.keep){if(!Array.isArray(e.keep)||[...e.keep].sort().join()!==[...tn].sort().join())return"\u05E1\u05D3\u05E8 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";s.keep=[...e.keep]}"want"in e&&(s.want=tn.includes(e.want)?e.want:null);return}if(e.t==="accept"){let o=n.offer;if(!o||o.p===t)return"\u05D0\u05D9\u05DF \u05D4\u05E6\u05E2\u05D4";let a=n.players[o.p];if(!Jn(s,o.get))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DC\u05DA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";if(!Jn(a,o.give))return"\u05D4\u05D4\u05E6\u05E2\u05D4 \u05DB\u05D1\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05E4\u05D4";for(let l in o.give)a.res[l]-=o.give[l],s.res[l]+=o.give[l];for(let l in o.get)s.res[l]-=o.get[l],a.res[l]+=o.get[l];n.traded=!0,n.offer=null,Qe(n,"deal",{p:o.p,to:t,give:o.give,get:o.get});return}if(t!==n.turn)return"\u05D6\u05D4 \u05DC\u05D0 \u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA";if(Object.hasOwn(Cf,e.t))return Cf[e.t](n,s,t,e);if(!Object.hasOwn(Af,e.t))return"\u05DE\u05D4\u05DC\u05DA \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";if(n.mode==="family"&&gg.includes(e.t))return"\u05D0\u05D9\u05DF \u05E6\u05D1\u05D0 \u05D1\u05DE\u05E6\u05D1 \u05D4\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9";if(n.acts<1)return"\u05E0\u05D2\u05DE\u05E8\u05D5 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";let r=Af[e.t](n,s,t,e,i);return r||n.acts--,r}function ho(n){let{rng:t,bag:e,decks:i,...s}=n;return{...s,bagN:e.length,bag2:n.round>=3}}var uo=n=>{let t=0;for(let e in n)t+=n[e];return t};function Nf(n){return{...n,market:n.market.slice(),rows:{1:n.rows[1].slice(),2:n.rows[2].slice(),3:n.rows[3].slice()},bag:[],decks:{1:[],2:[],3:[]},evs:[],players:n.players.map(t=>({...t,res:{...t.res},b:{...t.b},disc:{...t.disc},hand:t.hand.slice(),flags:t.flags.slice(),dFlags:t.dFlags.slice(),guests:t.guests.slice(),dia:t.dia.slice()})),guests:n.guests.slice(),diamonds:{...n.diamonds}}}var xg={missions:{missions:1.35},buildings:{buildings:1.5},army:{flags:1.5},dragon:{dragon:1.5}},Fl={m0:.05,m1:.6,d:.25};function pu(n,t){let e=0,i=0;for(let s in t)e+=t[s],i+=Math.min(n.res[s],t[s]);return e?i/e:1}function pa(n,t){let e=n.players[t],i=xg[e.bias]||{},s=i.missions||1,r=i.buildings||1,o=i.flags||1,a=i.dragon||1,l=ai(e),c=Math.max(...n.players.map(g=>ai(g).total)),h=Math.max(1.5,Math.min(14-n.round*.5,(n.target-c)*.9)),u=1/h,d=10*(l.missions*(1+(s-1)*.4)+l.buildings*(1+(r-1)*.4)+l.flags*(1+(o-1)*.4)+l.dragon*(1+(a-1)*.4));d+=10*l.special,l.total>=n.target&&(d+=200),n.guests.map(g=>{let M=Zn[g].ok(e),T=M>=.999?1:M*M*.5,w=0;return n.players.forEach((D,E)=>{E!==t&&(w=Math.max(w,Zn[g].ok(D)))}),Zn[g].vp*10*T*(M>=.999?.95:w>=.999?.5:.85)}).sort((g,M)=>M-g).forEach((g,M)=>d+=g*[1,.6,.3,.1,.1][M]),n.wall==null&&(d+=[0,6,14,14][Math.min(3,e.dia.length)]);let p=Math.max(0,uo(e.res)-ao(e));d+=Math.min(uo(e.res),ao(e))*.9-p*.3;for(let g of tn)d+=Math.min(e.res[g],3)*(g==="iron"?.45:.2);d+=Math.min(e.gold,6)*1.3+Math.max(0,e.gold-6)*.3,d+=[0,1,2,2.4][e.b.mine]*h*.75+(e.dragon>=2?h*.8:0)+e.b.treasury*h*.35*s+[0,.5,1.6,2][e.b.academy]*h*.3+[0,.3,.8,1.5][e.b.market]*h*.2+e.b.warehouse*h*.25;for(let g of tn)d+=Math.min(e.disc[g],3)*h*Fl.d;e.hand.map(g=>{let M=pu(e,rr(e,g)),T=Er(e,g)?1:.45;return(Dt.mVp[g.tier]*10+(Dt.mGold[g.tier]+e.b.treasury)*1.3+h*Fl.d)*T*(Fl.m0+Fl.m1*M*M)*s}).sort((g,M)=>M-g).forEach((g,M)=>d+=g*[1,.55,.3,.2][M]);let m=0;for(let g of pi(n)){let M=Rs(e,g);if(!M)continue;let T=e.b[g],w=g==="citadel"?(Dt.citadelVp[T+1]-Dt.citadelVp[T])*10:T===2?Dt.l3vp*10+4+(n.diamonds[g]==null&&n.wall==null?5+e.dia.length*4:0):3+T*2;m=Math.max(m,w*.5*pu(e,M)**2)}d+=m*r;let S=Ar(e);if(S&&(d+=[4,9,22][e.dragon]*a*.45*pu(e,S)**2*(e.dragon===1&&!sr.some(g=>e.b[g]>=2)?.5:1)),d+=[0,4,9,9][e.dragon]*a,n.mode==="full"){let g=n.players.map((w,D)=>D!==t&&e.flags[D]<Dt.flagCap?D:-1).filter(w=>w>=0),M=(w,D)=>{let E=0;for(let _ of g){let A=n.players[_],X=D?cs(A):fi(A);if(D&&e.dFlags[_]>=Dt.dragonFlagCap)continue;let N=(w>X?w>X+1?.8:.62:0)*(n.shield===_?.35:1);E=Math.max(E,N*(10*Dt.flagVp+1+Math.min(2,uo(Ui(A).yard))))}return E};if(!e.knight&&n.players.some(w=>w.flags.length)){let w=uo(e.flags),D=n.knight==null?Dt.knightNeed-1:uo(n.players[n.knight].flags);d+=Math.max(0,5-(D+1-w)*2)*o}d+=M(e.out,!1)*.8*o+M(e.guards,!1)*.42*o+(e.dOut?M(e.dragon,!0)*.8*a:e.dragon>=2?M(e.dragon,!0)*.35*a:0),d+=(e.guards+e.out+e.hurt*.4)*1.1*o-da(e.out)*1.3-Math.max(0,e.guards+e.out-6)*1.5;let T=0;n.players.forEach((w,D)=>{D===t||n.shield===t||w.flags[t]>=Dt.flagCap||(w.out>fi(e)?T=Math.max(T,6):w.guards>fi(e)&&(T=Math.max(T,1.8)),w.dOut&&w.dragon>cs(e)&&(T=Math.max(T,5)))}),d-=T}let x=0;return n.players.forEach((g,M)=>{M!==t&&(x=Math.max(x,ai(g).total+uo(g.res)*.05))}),d-x*2*(1+u*2)}function mu(n,t){let e=n.players[t],i=[],s=n.mode==="full";e.hand.forEach((o,a)=>i.push({t:"complete",i:a}));for(let o of pi(n))Rs(e,o)&&Jn(e,Rs(e,o))&&i.push({t:"build",id:o});if(e.hand.length<lo(e))for(let o of[1,2,3])e.gold>=Dt.price[o]&&n.rows[o].forEach((a,l)=>i.push({t:"buy",tier:o,i:l}));co(e)&&i.push({t:"feed"});let r=new Set;for(let o=0;o<n.market.length;o++)for(let a=o+1;a<n.market.length;a++){let l=[n.market[o],n.market[a]].sort().join();r.has(l)||(r.add(l),i.push({t:"take",i:[o,a]}))}if(n.market.length===1&&i.push({t:"take",i:[0]}),s){for(let o=1;o<=Math.min(3,e.pool,Math.floor(e.gold/Dt.soldier));o++)i.push({t:"recruit",n:o});for(let o=1;o<=e.guards;o++)i.push({t:"out",n:o});e.out&&i.push({t:"back"}),e.dragon>=2&&!e.dOut&&e.res.food>=Dt.dragonOut&&i.push({t:"dout"}),n.players.forEach((o,a)=>{a===t||n.shield===a||(e.ready>fi(o)&&i.push({t:"attack",to:a}),e.dReady&&e.dragon>cs(o)&&i.push({t:"dattack",to:a}))})}return i}var Lf=(n,t)=>{let e=n.players[t],i=[];if(n.traded)return i;for(let s of tn){if(e.res[s]>=3)for(let r of tn)r!==s&&i.push({t:"bank",give:s,get:r});e.res[s]>=2&&i.push({t:"gold",give:s}),s!=="food"&&or(e)&&e.res[s]>=or(e)&&i.push({t:"cook",give:s})}return e.gold>=1&&i.push({t:"food"}),i},vg={easy:9,mid:2.5,hard:0};function Ol(n,t,e="mid",i=Math.random,s=null){let r=n.players[t],o=()=>(i()-.5)*2*vg[e],a=(u,d)=>{let p=Nf(u);return Zi(p,t,d,!0)?null:p};if(r.hurt&&r.res.food>=3)return{t:"heal"};let l=pa(n,t);if(n.acts<1){let u=null,d=l+.8;if(e!=="easy")for(let p of Lf(n,t)){let m=a(n,p);if(m){let S=pa(m,t);S>d&&(d=S,u=p)}}return u||{t:"end"}}let c=(u,d)=>{let p=[];for(let m of[...mu(u,t),...d?Lf(u,t):[]]){if(s&&!s(m))continue;let S=a(u,m);S&&p.push({m,f:S,v:pa(S,t)+o()})}return p.sort((m,S)=>S.v-m.v)},h=c(n,e!=="easy");if(!h.length)return{t:"end"};if(e==="hard"||n.acts>0){for(let u of h.slice(0,e==="hard"?10:e==="mid"?4:0))if(u.f.acts>0){let d=c(u.f,!1)[0];d&&(u.v=Math.max(u.v,d.v))}}return h.sort((u,d)=>d.v-u.v),h[0].m}function _g(n,t){let e=Nf(n);return!Zi(e,t,{t:"accept"})&&pa(e,t)>pa(n,t)+1}function gu(n,t=Math.random){if(n.offer){let e=n.players.findIndex((i,s)=>i.ai&&s!==n.offer.p&&_g(n,s));e>=0&&Zi(n,e,{t:"accept"})}for(let e=0;e<200&&!n.over&&n.players[n.turn].ai;e++)yg(n,n.players[n.turn].ai,t)}function yg(n,t,e=Math.random){let i=n.turn;Zi(n,i,Ol(n,i,t,e))&&Zi(n,i,{t:"end"})}var gr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sp=0,sd=1,wp=2;var Gr=1,Tp=2,Yo=3,vr=0,hi=1,kn=2,Vs=0,Zo=1,il=2,rd=3,od=4,Ep=5;var Vr=100,Ap=101,Cp=102,Rp=103,Ip=104,Pp=200,Dp=201,Lp=202,Np=203,ad=204,ld=205,Up=206,Fp=207,Op=208,Bp=209,kp=210,zp=211,Gp=212,Vp=213,Hp=214,vc=0,_c=1,yc=2,Io=3,Mc=4,bc=5,Sc=6,wc=7,cd=0,Wp=1,$p=2,vs=0,sl=1,rl=2,ol=3,Hr=4,al=5,ll=6,cl=7;var hd=300,Hs=301,_r=302,Wr=303,hl=304,zi=1e3,Oi=1001,Tc=1002,bn=1003,th=1004;var ud=1005;var xn=1006,Xp=1007;var _s=1008;var xi=1009,dd=1010,fd=1011,Jo=1012,eh=1013,Ci=1014,zn=1015,mn=1016,nh=1017,ih=1018,$r=1020,pd=35902,md=35899,gd=1021,xd=1022,Gn=1023,fs=1026,ys=1027,Ws=1028,sh=1029,vi=1030,rh=1031;var oh=1033,ul=33776,dl=33777,fl=33778,pl=33779,ah=35840,lh=35841,ch=35842,hh=35843,uh=36196,dh=37492,fh=37496,ph=37488,mh=37489,ml=37490,gh=37491,xh=37808,vh=37809,_h=37810,yh=37811,Mh=37812,bh=37813,Sh=37814,wh=37815,Th=37816,Eh=37817,Ah=37818,Ch=37819,Rh=37820,Ih=37821,Ph=36492,Dh=36494,Lh=36495,Nh=36283,Uh=36284,gl=36285,Fh=36286;var Aa=2300,Ec=2301,gc=2302,Hu=2303,Wu=2400,$u=2401,Xu=2402;var qp=3200;var Oh=0,Yp=1,$s="",Nn="srgb",wi="srgb-linear",Ca="linear",sn="srgb";var xc=7680;var Zp=519,Jp=512,Kp=513,jp=514,vd=515,Qp=516,tm=517,_d=518,yd=519,em=35044;var Md="300 es",Bi=2e3,Po=2001;function Mg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var bg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bg.Float16Array=Float16Array);function Sg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nm(){let n=Do("canvas");return n.style.display="block",n}var Uf={},Lo=null;function bd(...n){let t="THREE."+n.shift();Lo?Lo("log",t,...n):console.log(t,...n)}function im(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function we(...n){n=im(n);let t="THREE."+n.shift();if(Lo)Lo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ee(...n){n=im(n);let t="THREE."+n.shift();if(Lo)Lo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ki(...n){let t=n.join(" ");t in Uf||(Uf[t]=!0,we(...n))}function sm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var rm={[vc]:vc,[yc]:Sc,[Mc]:Mc,[Io]:bc,[_c]:_c,[Sc]:yc,[wc]:wc,[bc]:Io},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,Sa=Math.PI/180,No=180/Math.PI;function Xr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function Oe(n,t,e){return Math.max(t,Math.min(e,n))}function Sd(n,t){return(n%t+t)%t}function wg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Tg(n,t,e){return n!==t?(e-n)/(t-n):0}function wa(n,t,e){return(1-e)*n+e*t}function Eg(n,t,e,i){return wa(n,t,1-Math.exp(-e*i))}function Ag(n,t=1){return t-Math.abs(Sd(n,t*2)-t)}function Cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Rg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ig(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pg(n,t){return n+Math.random()*(t-n)}function Dg(n){return n*(.5-Math.random())}function Lg(n){n!==void 0&&(Ff=n);let t=Ff+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ng(n){return n*Sa}function Ug(n){return n*No}function Fg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Og(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function xl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Bg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*h,a*c);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function am(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xs={DEG2RAD:Sa,RAD2DEG:No,generateUUID:Xr,clamp:Oe,euclideanModulo:Sd,mapLinear:wg,inverseLerp:Tg,lerp:wa,damp:Eg,pingpong:Ag,smoothstep:Cg,smootherstep:Rg,randInt:Ig,randFloat:Pg,randFloatSpread:Dg,seededRandom:Lg,degToRad:Ng,radToDeg:Ug,isPowerOfTwo:Fg,ceilPowerOfTwo:Og,floorPowerOfTwo:xl,setQuaternionFromProperEuler:Bg,normalize:am,denormalize:om},St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],m=r[o+2],S=r[o+3];if(u!==S||l!==d||c!==p||h!==m){let x=l*d+c*p+h*m+u*S;x<0&&(d=-d,p=-p,m=-m,S=-S,x=-x);let g=1-a;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T,l=l*g+d*a,c=c*g+p*a,h=h*g+m*a,u=u*g+S*a}else{l=l*g+d*a,c=c*g+p*a,h=h*g+m*a,u=u*g+S*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-a*p,t[e+2]=c*m+h*p+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new Y,Of=new Cn,De=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],S=s[0],x=s[3],g=s[6],M=s[1],T=s[4],w=s[7],D=s[2],E=s[5],_=s[8];return r[0]=o*S+a*M+l*D,r[3]=o*x+a*T+l*E,r[6]=o*g+a*w+l*_,r[1]=c*S+h*M+u*D,r[4]=c*x+h*T+u*E,r[7]=c*g+h*w+u*_,r[2]=d*S+p*M+m*D,r[5]=d*x+p*T+m*E,r[8]=d*g+p*w+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=u*S,t[1]=(s*c-h*i)*S,t[2]=(a*i-s*o)*S,t[3]=d*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=p*S,t[7]=(i*l-c*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vu=new De,Bf=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kg(){let n={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===sn&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$s?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wi]:{primaries:t,whitePoint:i,transfer:Ca,toXYZ:Bf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:sn,toXYZ:Bf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var $e=kg();function Os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fo,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fo===void 0&&(fo=Do("canvas")),fo.width=t.width,fo.height=t.height;let s=fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Os(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Os(e[i]/255)*255):e[i]=Os(e[i]);return{data:e,width:t.width,height:t.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zg=0,Uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_u(s[o].image)):r.push(_u(s[o]))}else r=_u(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _u(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var Gg=0,yu=new Y,ti=class n extends ts{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=xn,o=_s,a=Gn,l=xi,c=n.DEFAULT_ANISOTROPY,h=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Xr(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){we(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){we(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=hd;ti.DEFAULT_ANISOTROPY=1;var dn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],S=l[2],x=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(p+1)/2,D=(g+1)/2,E=(h+d)/4,_=(u+S)/4,A=(m+x)/4;return T>w&&T>D?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=_/i):w>D?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=E/s,r=A/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=_/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((x-m)*(x-m)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(u-S)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends ts{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new dn(0,0,t,e),this.scissorTest=!1,this.viewport=new dn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lr=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var en=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,m,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,m,S,x)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,m,S,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=S,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/po.setFromMatrixColumn(t,0).length(),r=1/po.setFromMatrixColumn(t,1).length(),o=1/po.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,m=a*h,S=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-S*c,e[9]=-a*l,e[2]=S-d*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,S=c*u;e[0]=d+S*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=S+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,S=c*u;e[0]=d-S*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,m=a*h,S=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+S,e[1]=l*u,e[5]=S*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,m=a*l,S=a*c;e[0]=l*h,e[4]=S-d*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-S*u}else if(t.order==="XZY"){let d=o*l,p=o*c,m=a*l,S=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+S,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vg,t,Hg)}lookAt(t,e,i){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),ar.crossVectors(i,bi),ar.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),ar.crossVectors(i,bi)),ar.normalize(),Bl.crossVectors(bi,ar),s[0]=ar.x,s[4]=Bl.x,s[8]=bi.x,s[1]=ar.y,s[5]=Bl.y,s[9]=bi.y,s[2]=ar.z,s[6]=Bl.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],S=i[6],x=i[10],g=i[14],M=i[3],T=i[7],w=i[11],D=i[15],E=s[0],_=s[4],A=s[8],X=s[12],N=s[1],z=s[5],Q=s[9],Z=s[13],et=s[2],it=s[6],ht=s[10],ot=s[14],wt=s[3],ct=s[7],Tt=s[11],Gt=s[15];return r[0]=o*E+a*N+l*et+c*wt,r[4]=o*_+a*z+l*it+c*ct,r[8]=o*A+a*Q+l*ht+c*Tt,r[12]=o*X+a*Z+l*ot+c*Gt,r[1]=h*E+u*N+d*et+p*wt,r[5]=h*_+u*z+d*it+p*ct,r[9]=h*A+u*Q+d*ht+p*Tt,r[13]=h*X+u*Z+d*ot+p*Gt,r[2]=m*E+S*N+x*et+g*wt,r[6]=m*_+S*z+x*it+g*ct,r[10]=m*A+S*Q+x*ht+g*Tt,r[14]=m*X+S*Z+x*ot+g*Gt,r[3]=M*E+T*N+w*et+D*wt,r[7]=M*_+T*z+w*it+D*ct,r[11]=M*A+T*Q+w*ht+D*Tt,r[15]=M*X+T*Z+w*ot+D*Gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],S=t[7],x=t[11],g=t[15],M=l*p-c*d,T=a*p-c*u,w=a*d-l*u,D=o*p-c*h,E=o*d-l*h,_=o*u-a*h;return e*(S*M-x*T+g*w)-i*(m*M-x*D+g*E)+s*(m*T-S*D+g*_)-r*(m*w-S*E+x*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],S=t[13],x=t[14],g=t[15],M=e*a-i*o,T=e*l-s*o,w=e*c-r*o,D=i*l-s*a,E=i*c-r*a,_=s*c-r*l,A=h*S-u*m,X=h*x-d*m,N=h*g-p*m,z=u*x-d*S,Q=u*g-p*S,Z=d*g-p*x,et=M*Z-T*Q+w*z+D*N-E*X+_*A;if(et===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let it=1/et;return t[0]=(a*Z-l*Q+c*z)*it,t[1]=(s*Q-i*Z-r*z)*it,t[2]=(S*_-x*E+g*D)*it,t[3]=(d*E-u*_-p*D)*it,t[4]=(l*N-o*Z-c*X)*it,t[5]=(e*Z-s*N+r*X)*it,t[6]=(x*w-m*_-g*T)*it,t[7]=(h*_-d*w+p*T)*it,t[8]=(o*Q-a*N+c*A)*it,t[9]=(i*N-e*Q-r*A)*it,t[10]=(m*E-S*w+g*M)*it,t[11]=(u*w-h*E-p*M)*it,t[12]=(a*X-o*z-l*A)*it,t[13]=(e*z-i*X+s*A)*it,t[14]=(S*T-m*D-x*M)*it,t[15]=(h*D-u*T+d*M)*it,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,m=r*u,S=o*h,x=o*u,g=a*u,M=l*c,T=l*h,w=l*u,D=i.x,E=i.y,_=i.z;return s[0]=(1-(S+g))*D,s[1]=(p+w)*D,s[2]=(m-T)*D,s[3]=0,s[4]=(p-w)*E,s[5]=(1-(d+g))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(m+T)*_,s[9]=(x-M)*_,s[10]=(1-(d+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=po.set(s[0],s[1],s[2]).length(),a=po.set(s[4],s[5],s[6]).length(),l=po.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ji.copy(this);let c=1/o,h=1/a,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,S;if(l)m=r/(o-r),S=o*r/(o-r);else if(a===Bi)m=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Po)m=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,S;if(l)m=1/(o-r),S=o/(o-r);else if(a===Bi)m=-2/(o-r),S=-(o+r)/(o-r);else if(a===Po)m=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},po=new Y,Ji=new en,Vg=new Y(0,0,0),Hg=new Y(1,1,1),ar=new Y,Bl=new Y,bi=new Y,zf=new en,Gf=new Cn,ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wg=0,Vf=new Y,mo=new Cn,Is=new en,kl=new Y,ma=new Y,$g=new Y,Xg=new Cn,Hf=new Y(1,0,0),Wf=new Y(0,1,0),$f=new Y(0,0,1),Xf={type:"added"},qg={type:"removed"},go={type:"childadded",child:null},Mu={type:"childremoved",child:null},bu=!0,Su=!0,Un=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new ci,i=new Cn,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new De}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=bu,this.matrixWorldAutoUpdate=Su,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis($f,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis($f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kl.copy(t):kl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(ma,kl,this.up):Is.lookAt(kl,ma,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(Is),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xf),go.child=t,this.dispatchEvent(go),go.child=null):Ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Is.multiply(t.parent.matrixWorld)),t.applyMatrix4(Is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xf),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,$g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su=t}};Un.DEFAULT_UP=new Y(0,1,0);var Mn=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,i),g=this._getHandJoint(c,S);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function wu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=$e.workingColorSpace){return this.r=t,this.g=e,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=$e.workingColorSpace){if(t=Sd(t,1),e=Oe(e,0,1),i=Oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=wu(o,r,t+1/3),this.g=wu(o,r,t),this.b=wu(o,r,t-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:we("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);we("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=lm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):we("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}copyLinearToSRGB(t){return this.r=Co(t.r),this.g=Co(t.g),this.b=Co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return $e.workingToColorSpace(jn.copy(this),t),Math.round(Oe(jn.r*255,0,255))*65536+Math.round(Oe(jn.g*255,0,255))*256+Math.round(Oe(jn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(jn.copy(this),e);let i=jn.r,s=jn.g,r=jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Nn){$e.workingToColorSpace(jn.copy(this),t);let e=jn.r,i=jn.g,s=jn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Cr),Ki.s===0&&(Ki.h=Cr.h),Cr.s===0&&(Cr.h=Ki.h);let i=wa(Ki.h,Cr.h,e),s=wa(Ki.s,Cr.s,e),r=wa(Ki.l,Cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new ce;ce.NAMES=lm;var Ra=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ia=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new Y,Ps=new Y,Tu=new Y,Ds=new Y,xo=new Y,vo=new Y,qf=new Y,Eu=new Y,Au=new Y,Cu=new Y,Ru=new dn,Iu=new dn,Pu=new dn,Pa=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ji.subVectors(t,e),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ji.subVectors(s,e),Ps.subVectors(i,e),Tu.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(Ps),l=ji.dot(Tu),c=Ps.dot(Ps),h=Ps.dot(Tu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(o,Ds.y),l.addScaledVector(a,Ds.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ru.setScalar(0),Iu.setScalar(0),Pu.setScalar(0),Ru.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,i),Pu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Iu,r.y),o.addScaledVector(Pu,r.z),o}static isFrontFacing(t,e,i,s){return ji.subVectors(i,e),Ps.subVectors(t,e),ji.cross(Ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),ji.cross(Ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;xo.subVectors(s,i),vo.subVectors(r,i),Eu.subVectors(t,i);let l=xo.dot(Eu),c=vo.dot(Eu);if(l<=0&&c<=0)return e.copy(i);Au.subVectors(t,s);let h=xo.dot(Au),u=vo.dot(Au);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(xo,o);Cu.subVectors(t,r);let p=xo.dot(Cu),m=vo.dot(Cu);if(m>=0&&p<=m)return e.copy(r);let S=p*c-l*m;if(S<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(vo,a);let x=h*m-p*u;if(x<=0&&u-h>=0&&p-m>=0)return qf.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(qf,a);let g=1/(x+S+d);return o=S*g,a=d*g,e.copy(i).addScaledVector(xo,o).addScaledVector(vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(t.matrixWorld),this.union(zl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),Gl.subVectors(this.max,ga),_o.subVectors(t.a,ga),yo.subVectors(t.b,ga),Mo.subVectors(t.c,ga),!Du(Zg,_o,yo,Mo,Gl)))return!1;lr.subVectors(yo,_o),cr.subVectors(Mo,yo),Rr.subVectors(_o,Mo);let e=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-Rr.z,Rr.y,lr.z,0,-lr.x,cr.z,0,-cr.x,Rr.z,0,-Rr.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-Rr.y,Rr.x,0];return Du(e,_o,yo,Mo,Gl)?(Vl.crossVectors(lr,cr),e=[Vl.x,Vl.y,Vl.z],Du(e,_o,yo,Mo,Gl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ls=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Qi=new Y,zl=new Gi,_o=new Y,yo=new Y,Mo=new Y,lr=new Y,cr=new Y,Rr=new Y,ga=new Y,Gl=new Y,Vl=new Y,Ir=new Y,Zg=[1,0,0,0,1,0,0,0,1];function Du(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ir.fromArray(n,r);let a=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=t.dot(Ir),c=e.dot(Ir),h=i.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ln=new Y,Hl=new St,Jg=0,fn=class extends ts{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=em,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?wd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hl.fromBufferAttribute(this,e),Hl.applyMatrix3(t),this.setXY(e,Hl.x,Hl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var Nr=class extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ur=class extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ce=class extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kg=new Gi,xa=new Y,Lu=new Y,ps=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(Lu)),this.expandByPoint(xa.copy(t.center).sub(Lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jg=0,Fi=new en,Nu=new Un,bo=new Y,Si=new Gi,va=new Gi,hs=new Y,Wl=new Y,$l=new Y,rn=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mg(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new De().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return Nu.lookAt(t),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Wl.addVectors(this.boundingBox.min,Si.min),$l.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Wl),this.boundingBox.expandByPoint($l)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(Wl.addVectors(Si.min,va.min),$l.addVectors(Si.max,va.max),Si.expandByPoint(Wl),Si.expandByPoint($l)):(Si.expandByPoint(va.min),Si.expandByPoint(va.max))}Si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)hs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hs.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(t,c),hs.add(bo)),s=Math.max(s,i.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let X=0;X<i.count;X++)a[X]=new Y,l[X]=new Y;let h=new Y,u=new Y,d=new Y,p=new St,m=new St,S=new St,x=new Y,g=new Y;function M(X,N,z){c[X]=c[N]=c[z]=1,h.fromBufferAttribute(i,X),u.fromBufferAttribute(i,N),d.fromBufferAttribute(i,z),p.fromBufferAttribute(r,X),m.fromBufferAttribute(r,N),S.fromBufferAttribute(r,z),u.sub(h),d.sub(h),m.sub(p),S.sub(p);let Q=1/(m.x*S.y-S.x*m.y);isFinite(Q)&&(x.copy(u).multiplyScalar(S.y).addScaledVector(d,-m.y).multiplyScalar(Q),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-S.x).multiplyScalar(Q),a[X].add(x),a[N].add(x),a[z].add(x),l[X].add(g),l[N].add(g),l[z].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let X=0,N=T.length;X<N;++X){let z=T[X],Q=z.start,Z=z.count;for(let et=Q,it=Math.min(t.count,Q+Z);et<it;et+=3)M(t.getX(et+0),t.getX(et+1),t.getX(et+2))}let w=new Y,D=new Y,E=new Y,_=new Y;function A(X){E.fromBufferAttribute(s,X),_.copy(E);let N=a[X];w.copy(N),w.sub(E.multiplyScalar(E.dot(N))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),D.crossVectors(_,N);let Q=D.dot(l[X])<0?-1:1;o.setXYZW(X,w.x,w.y,w.z,Q)}for(let X=0,N=i.count;X<N;++X)c[X]&&A(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,u=new Y;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hs.fromBufferAttribute(t,e),hs.normalize(),t.setXYZ(e,hs.x,hs.y,hs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let S=0,x=l.length;S<x;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new fn(d,h,u)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uu=new Y,Qg=new Y,tx=new De,li=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Uu.subVectors(i,e).cross(Qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tx.getNormalMatrix(t),s=this.coplanarPoint(Uu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ex=0,ms=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Zo,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=ld,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){we(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){we(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ns=new Y,Fu=new Y,Xl=new Y,ql=new Y,Bs=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ns.copy(this.origin).addScaledVector(this.direction,e),Ns.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fu.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),ql.copy(this.origin).sub(Fu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xl),a=ql.dot(this.direction),l=-ql.dot(Xl),c=ql.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let S=1/h;u*=S,d*=S,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fu).addScaledVector(Xl,d),p}intersectSphere(t,e){if(t.radius<0)return null;Ns.subVectors(t.center,this.origin);let i=Ns.dot(this.direction),s=Ns.dot(Ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ns)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,m=e.x-o.x,S=e.y-o.y,x=e.z-o.z,g=i.x-o.x,M=i.y-o.y,T=i.z-o.z,w=Math.abs(l),D=Math.abs(c),E=Math.abs(h),_,A,X,N,z,Q,Z,et,it,ht,ot,wt;if(w>=D&&w>=E?(X=l,Q=u,it=m,wt=g,l>=0?(_=c,A=h,N=d,z=p,Z=S,et=x,ht=M,ot=T):(_=h,A=c,N=p,z=d,Z=x,et=S,ht=T,ot=M)):D>=E?(X=c,Q=d,it=S,wt=M,c>=0?(_=h,A=l,N=p,z=u,Z=x,et=m,ht=T,ot=g):(_=l,A=h,N=u,z=p,Z=m,et=x,ht=g,ot=T)):(X=h,Q=p,it=x,wt=T,h>=0?(_=l,A=c,N=u,z=d,Z=m,et=S,ht=g,ot=M):(_=c,A=l,N=d,z=u,Z=S,et=m,ht=M,ot=g)),X===0)return null;let ct=_/X,Tt=A/X,Gt=1/X,Wt=N-ct*Q,me=z-Tt*Q,mt=Z-ct*it,Bt=et-Tt*it,qt=ht-ct*wt,ae=ot-Tt*wt,Rt=qt*Bt-ae*mt,le=Wt*ae-me*qt,We=mt*me-Bt*Wt;if(s){if(Rt<0||le<0||We<0)return null}else if((Rt<0||le<0||We<0)&&(Rt>0||le>0||We>0))return null;let $=Rt+le+We;if($===0)return null;let at=Gt*(Rt*Q+le*it+We*wt);return($>0?at<0:at>0)?null:this.at(at/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yf=new en,Pr=new Bs,Yl=new ps,Zf=new Y,Zl=new Y,Jl=new Y,Kl=new Y,Jf=new Y,Kf=new Y,jf=new Y,jl=new St,Ql=new St,tc=new St,Ou=new dn,ec=new dn,Qf=new Y,nc=new Y,Ze=class extends Un{constructor(t=new rn,e=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ec.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Ou.fromBufferAttribute(o[c],e),a?ec.addScaledVector(Ou,u):ec.addScaledVector(Ou.sub(i),u))}i.add(ec)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(r),Pr.copy(t.ray).recast(t.near),!(Yl.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Yl,Zf)===null||Pr.origin.distanceToSquared(Zf)>(t.far-t.near)**2))&&(Yf.copy(r).invert(),Pr.copy(t.ray).applyMatrix4(Yf),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=d.length;m<S;m++){let x=d[m],g=o[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let w=M,D=T;w<D;w+=3){let E=a.getX(w),_=a.getX(w+1),A=a.getX(w+2);s=ic(this,g,t,i,c,h,u,E,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let x=m,g=S;x<g;x+=3){let M=a.getX(x),T=a.getX(x+1),w=a.getX(x+2);s=ic(this,o,t,i,c,h,u,M,T,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,S=d.length;m<S;m++){let x=d[m],g=o[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let w=M,D=T;w<D;w+=3){let E=w,_=w+1,A=w+2;s=ic(this,g,t,i,c,h,u,E,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let x=m,g=S;x<g;x+=3){let M=x,T=x+1,w=x+2;s=ic(this,o,t,i,c,h,u,M,T,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function nx(n,t,e,i,s,r,o,a){let l;if(t.side===hi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===vr,a),l===null)return null;nc.copy(a),nc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nc);return c<e.near||c>e.far?null:{distance:c,point:nc.clone(),object:n}}function ic(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Zl),n.getVertexAttribute("position",l,Jl),n.getVertexAttribute("position",c,Kl);let h=nx(n,t,e,i,Zl,Jl,Kl,Qf);if(h){let u=new Y;Pa.getBarycoord(Qf,Zl,Jl,Kl,u),s&&(n.getVertexAttribute("uv",a,jl),n.getVertexAttribute("uv",l,Ql),n.getVertexAttribute("uv",c,tc),h.uv=new St().addScaledVector(jl,u.x).addScaledVector(Ql,u.y).addScaledVector(tc,u.z)),r&&(n.getVertexAttribute("uv1",a,jl),n.getVertexAttribute("uv1",l,Ql),n.getVertexAttribute("uv1",c,tc),h.uv1=new St().addScaledVector(jl,u.x).addScaledVector(Ql,u.y).addScaledVector(tc,u.z)),o&&(n.getVertexAttribute("normal",a,Jf),n.getVertexAttribute("normal",l,Kf),n.getVertexAttribute("normal",c,jf),h.normal=new Y().addScaledVector(Jf,u.x).addScaledVector(Kf,u.y).addScaledVector(jf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Y,materialIndex:0};Pa.getNormal(Zl,Jl,Kl,d.normal),h.face=d,h.barycoord=u}return h}var ks=class extends ti{constructor(t=null,e=1,i=1,s,r,o,a,l,c=bn,h=bn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=class extends fn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},So=new en,tp=new en,sc=[],ep=new Gi,ix=new en,_a=new Ze,ya=new ps,zs=class extends Ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),ep.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(ep)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),ya.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),t.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),tp.multiplyMatrices(i,So),_a.matrixWorld=tp,_a.raycast(t,sc);for(let o=0,a=sc.length;o<a;o++){let l=sc[o];l.instanceId=r,l.object=this,e.push(l)}sc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,Ws,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new ps,sx=new St(.5,.5),rc=new Y,ur=class{constructor(t=new li,e=new li,i=new li,s=new li,r=new li,o=new li){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],S=r[9],x=r[10],g=r[11],M=r[12],T=r[13],w=r[14],D=r[15];if(s[0].setComponents(c-o,p-h,g-m,D-M).normalize(),s[1].setComponents(c+o,p+h,g+m,D+M).normalize(),s[2].setComponents(c+a,p+u,g+S,D+T).normalize(),s[3].setComponents(c-a,p-u,g-S,D-T).normalize(),i)s[4].setComponents(l,d,x,w).normalize(),s[5].setComponents(c-l,p-d,g-x,D-w).normalize();else if(s[4].setComponents(c-l,p-d,g-x,D-w).normalize(),e===Bi)s[5].setComponents(c+l,p+d,g+x,D+w).normalize();else if(e===Po)s[5].setComponents(l,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){Dr.center.set(0,0,0);let e=sx.distanceTo(t.center);return Dr.radius=.7071067811865476+e,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(rc.x=s.normal.x>0?t.max.x:t.min.x,rc.y=s.normal.y>0?t.max.y:t.min.y,rc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},np=new en,Ic=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ur),i[s].setFromProjectionMatrix(np,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ur),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ko=class extends ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pc=new Y,Dc=new Y,ip=new en,Ma=new Bs,oc=new ps,Bu=new Y,sp=new Y,Da=class extends Un{constructor(t=new rn,e=new ko){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pc.fromBufferAttribute(e,s-1),Dc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pc.distanceTo(Dc);t.setAttribute("lineDistance",new Ce(i,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(s),oc.radius+=r,t.ray.intersectsSphere(oc)===!1)return;ip.copy(s).invert(),Ma.copy(t.ray).applyMatrix4(ip);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let S=p,x=m-1;S<x;S+=c){let g=h.getX(S),M=h.getX(S+1),T=ac(this,t,Ma,l,g,M,S);T&&e.push(T)}if(this.isLineLoop){let S=h.getX(m-1),x=h.getX(p),g=ac(this,t,Ma,l,S,x,m-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let S=p,x=m-1;S<x;S+=c){let g=ac(this,t,Ma,l,S,S+1,S);g&&e.push(g)}if(this.isLineLoop){let S=ac(this,t,Ma,l,m-1,p,m-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ac(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Pc.fromBufferAttribute(a,s),Dc.fromBufferAttribute(a,r),e.distanceSqToSegment(Pc,Dc,Bu,sp)>i)return;Bu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bu);if(!(c<t.near||c>t.far))return{distance:c,point:sp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Lc=class extends ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rp=new en,qu=new Bs,lc=new ps,cc=new Y,La=class extends Un{constructor(t=new rn,e=new Lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,t.ray.intersectsSphere(lc)===!1)return;rp.copy(s).invert(),qu.copy(t.ray).applyMatrix4(rp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=d,S=p;m<S;m++){let x=c.getX(m);cc.fromBufferAttribute(u,x),op(cc,x,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,S=p;m<S;m++)cc.fromBufferAttribute(u,m),op(cc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function op(n,t,e,i,s,r,o){let a=qu.distanceSqToPoint(n);if(a<e){let l=new Y;qu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Na=class extends ti{constructor(t=[],e=Hs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fr=class extends ti{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends ti{constructor(t,e,i=Ci,s,r,o,a=bn,l=bn,c,h=fs,u=1){if(h!==fs&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ua=class extends ns{constructor(t,e=Ci,i=Hs,s,r,o=bn,a=bn,l,c=fs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fa=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class n extends rn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function m(S,x,g,M,T,w,D,E,_,A,X){let N=w/_,z=D/A,Q=w/2,Z=D/2,et=E/2,it=_+1,ht=A+1,ot=0,wt=0,ct=new Y;for(let Tt=0;Tt<ht;Tt++){let Gt=Tt*z-Z;for(let Wt=0;Wt<it;Wt++){let me=Wt*N-Q;ct[S]=me*M,ct[x]=Gt*T,ct[g]=et,c.push(ct.x,ct.y,ct.z),ct[S]=0,ct[x]=0,ct[g]=E>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Wt/_),u.push(1-Tt/A),ot+=1}}for(let Tt=0;Tt<A;Tt++)for(let Gt=0;Gt<_;Gt++){let Wt=d+Gt+it*Tt,me=d+Gt+it*(Tt+1),mt=d+(Gt+1)+it*(Tt+1),Bt=d+(Gt+1)+it*Tt;l.push(Wt,me,Bt),l.push(me,mt,Bt),wt+=6}a.addGroup(p,wt,X),p+=wt,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gs=class n extends rn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bn=class n extends rn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,S=[],x=i/2,g=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2));function M(){let w=new Y,D=new Y,E=0,_=(e-t)/i;for(let A=0;A<=r;A++){let X=[],N=A/r,z=N*(e-t)+t;for(let Q=0;Q<=s;Q++){let Z=Q/s,et=Z*l+a,it=Math.sin(et),ht=Math.cos(et);D.x=z*it,D.y=-N*i+x,D.z=z*ht,u.push(D.x,D.y,D.z),w.set(it,_,ht).normalize(),d.push(w.x,w.y,w.z),p.push(Z,1-N),X.push(m++)}S.push(X)}for(let A=0;A<s;A++)for(let X=0;X<r;X++){let N=S[X][A],z=S[X+1][A],Q=S[X+1][A+1],Z=S[X][A+1];(t>0||X!==0)&&(h.push(N,z,Z),E+=3),(e>0||X!==r-1)&&(h.push(z,Q,Z),E+=3)}c.addGroup(g,E,0),g+=E}function T(w){let D=m,E=new St,_=new Y,A=0,X=w===!0?t:e,N=w===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,x*N,0),d.push(0,N,0),p.push(.5,.5),m++;let z=m;for(let Q=0;Q<=s;Q++){let et=Q/s*l+a,it=Math.cos(et),ht=Math.sin(et);_.x=X*ht,_.y=x*N,_.z=X*it,u.push(_.x,_.y,_.z),d.push(0,N,0),E.x=it*.5+.5,E.y=ht*.5*N+.5,p.push(E.x,E.y),m++}for(let Q=0;Q<s;Q++){let Z=D+Q,et=z+Q;w===!0?h.push(et,et+1,Z):h.push(et+1,et,Z),A+=3}c.addGroup(g,A,w===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class n extends Bn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nc=class n extends rn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new Y,w=new Y,D=new Y;for(let E=0;E<e.length;E+=3)p(e[E+0],T),p(e[E+1],w),p(e[E+2],D),l(T,w,D,M)}function l(M,T,w,D){let E=D+1,_=[];for(let A=0;A<=E;A++){_[A]=[];let X=M.clone().lerp(w,A/E),N=T.clone().lerp(w,A/E),z=E-A;for(let Q=0;Q<=z;Q++)Q===0&&A===E?_[A][Q]=X:_[A][Q]=X.clone().lerp(N,Q/z)}for(let A=0;A<E;A++)for(let X=0;X<2*(E-A)-1;X++){let N=Math.floor(X/2);X%2===0?(d(_[A][N+1]),d(_[A+1][N]),d(_[A][N])):(d(_[A][N+1]),d(_[A+1][N+1]),d(_[A+1][N]))}}function c(M){let T=new Y;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(M),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let M=new Y;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let w=x(M)/2/Math.PI+.5,D=g(M)/Math.PI+.5;o.push(w,1-D)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let T=o[M+0],w=o[M+2],D=o[M+4],E=Math.max(T,w,D),_=Math.min(T,w,D);E>.9&&_<.1&&(T<.2&&(o[M+0]+=1),w<.2&&(o[M+2]+=1),D<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,T){let w=M*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function m(){let M=new Y,T=new Y,w=new Y,D=new Y,E=new St,_=new St,A=new St;for(let X=0,N=0;X<r.length;X+=9,N+=6){M.set(r[X+0],r[X+1],r[X+2]),T.set(r[X+3],r[X+4],r[X+5]),w.set(r[X+6],r[X+7],r[X+8]),E.set(o[N+0],o[N+1]),_.set(o[N+2],o[N+3]),A.set(o[N+4],o[N+5]),D.copy(M).add(T).add(w).divideScalar(3);let z=x(D);S(E,N+0,M,z),S(_,N+2,T,z),S(A,N+4,w,z)}}function S(M,T,w,D){D<0&&M.x===1&&(o[T]=M.x-1),w.x===0&&w.z===0&&(o[T]=D/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Y,s=[],r=[],o=[],a=new Y,l=new en;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zo=class extends Ti{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends zo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ap=new Y,lp=new Y,ku=new Td,zu=new Td,Gu=new Td,Go=class extends Ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new Y){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(lp.subVectors(s[0],s[1]).add(s[0]),c=lp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ap.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ap),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),S=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);S<1e-4&&(S=1),m<1e-4&&(m=S),x<1e-4&&(x=S),ku.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,S,x),zu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,S,x),Gu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,S,x)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),zu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ku.calc(l),zu.calc(l),Gu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function rx(n,t){let e=1-n;return e*e*t}function ox(n,t){return 2*(1-n)*n*t}function ax(n,t){return n*n*t}function Ta(n,t,e,i){return rx(n,t)+ox(n,e)+ax(n,i)}function lx(n,t){let e=1-n;return e*e*e*t}function cx(n,t){let e=1-n;return 3*e*e*n*t}function hx(n,t){return 3*(1-n)*n*n*t}function ux(n,t){return n*n*n*t}function Ea(n,t,e,i,s){return lx(n,t)+cx(n,e)+hx(n,i)+ux(n,s)}var Oa=class extends Ti{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ea(t,s.x,r.x,o.x,a.x),Ea(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fc=class extends Ti{constructor(t=new Y,e=new Y,i=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ea(t,s.x,r.x,o.x,a.x),Ea(t,s.y,r.y,o.y,a.y),Ea(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Ti{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends Ti{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Ti{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ta(t,s.x,r.x,o.x),Ta(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends Ti{constructor(t=new Y,e=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ta(t,s.x,r.x,o.x),Ta(t,s.y,r.y,o.y),Ta(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(cp(a,l.x,c.x,h.x,u.x),cp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Yu=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:Go,CubicBezierCurve:Oa,CubicBezierCurve3:Fc,EllipseCurve:zo,LineCurve:Ba,LineCurve3:Oc,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Bc,SplineCurve:za}),kc=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Yu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ga=class extends kc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ba(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ka(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Oa(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new za(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new zo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gs=class extends Ga{constructor(t){super(t),this.uuid=Xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ga().fromJSON(s))}return this}};function dx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=cm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=xx(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let p=n[d],m=n[d+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Va(r,o,e,a,l,c,0),o}function cm(n,t,e,i,s){let r;if(s===Cx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=hp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=hp(o/i|0,n[o],n[o+1],r);return r&&Vo(r,r.next)&&(Wa(r),r=r.next),r}function Or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vo(e,e.next)||yn(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Va(n,t,e,i,s,r,o){if(!n)return;!o&&r&&bx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?px(n,i,s,r):fx(n)){t.push(l.i,n.i,c.i),Wa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=mx(Or(n),t),Va(n,t,e,i,s,r,2)):o===2&&gx(n,t,e,i,s,r):Va(Or(n),t,e,i,s,r,1);break}}}function fx(n){let t=n.prev,e=n,i=n.next;if(yn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ba(s,a,r,l,o,c,m.x,m.y)&&yn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function px(n,t,e,i){let s=n.prev,r=n,o=n.next;if(yn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),m=Math.min(h,u,d),S=Math.max(a,l,c),x=Math.max(h,u,d),g=Zu(p,m,t,e,i),M=Zu(S,x,t,e,i),T=n.prevZ,w=n.nextZ;for(;T&&T.z>=g&&w&&w.z<=M;){if(T.x>=p&&T.x<=S&&T.y>=m&&T.y<=x&&T!==s&&T!==o&&ba(a,h,l,u,c,d,T.x,T.y)&&yn(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=p&&w.x<=S&&w.y>=m&&w.y<=x&&w!==s&&w!==o&&ba(a,h,l,u,c,d,w.x,w.y)&&yn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=S&&T.y>=m&&T.y<=x&&T!==s&&T!==o&&ba(a,h,l,u,c,d,T.x,T.y)&&yn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=M;){if(w.x>=p&&w.x<=S&&w.y>=m&&w.y<=x&&w!==s&&w!==o&&ba(a,h,l,u,c,d,w.x,w.y)&&yn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function mx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Vo(i,s)&&um(i,e,e.next,s)&&Ha(i,s)&&Ha(s,i)&&(t.push(i.i,e.i,s.i),Wa(e),Wa(e.next),e=n=s),e=e.next}while(e!==n);return Or(e)}function gx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tx(o,a)){let l=dm(o,a);o=Or(o,o.next),l=Or(l,l.next),Va(o,t,e,i,s,r,0),Va(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=cm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wx(c))}s.sort(vx);for(let r=0;r<s.length;r++)e=_x(s[r],e);return e}function vx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function _x(n,t){let e=yx(n,t);if(!e)return t;let i=dm(e,n);return Or(i,i.next),Or(e,e.next)}function yx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Vo(n,e))return e;do{if(Vo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&hm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ha(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Mx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Mx(n,t){return yn(n.prev,n,t.prev)<0&&yn(t.next,n,n.next)<0}function bx(n,t,e,i){let s=n;do s.z===0&&(s.z=Zu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sx(s)}function Sx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Zu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ba(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&hm(n,t,e,i,s,r,o,a)}function Tx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ex(n,t)&&(Ha(n,t)&&Ha(t,n)&&Ax(n,t)&&(yn(n.prev,n,t.prev)||yn(n,t.prev,t))||Vo(n,t)&&yn(n.prev,n,n.next)>0&&yn(t.prev,t,t.next)>0)}function yn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vo(n,t){return n.x===t.x&&n.y===t.y}function um(n,t,e,i){let s=uc(yn(n,t,e)),r=uc(yn(n,t,i)),o=uc(yn(e,i,n)),a=uc(yn(e,i,t));return!!(s!==r&&o!==a||s===0&&hc(n,e,t)||r===0&&hc(n,i,t)||o===0&&hc(e,n,i)||a===0&&hc(e,t,i))}function hc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function uc(n){return n>0?1:n<0?-1:0}function Ex(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&um(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ha(n,t){return yn(n.prev,n,n.next)<0?yn(n,t,n.next)>=0&&yn(n,n.prev,t)>=0:yn(n,t,n.prev)<0||yn(n,n.next,t)<0}function Ax(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dm(n,t){let e=Ju(n.i,n.x,n.y),i=Ju(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hp(n,t,e,i){let s=Ju(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ju(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ku=class{static triangulate(t,e,i=2){return dx(t,e,i)}},ds=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];up(t),dp(i,t);let o=t.length;e.forEach(up);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,dp(i,e[l]);let a=Ku.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function up(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ho=class n extends rn{constructor(t=new Gs([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Rx,T,w=!1,D,E,_,A;if(g){T=g.getSpacedPoints(h),w=!0,d=!1;let k=g.isCatmullRomCurve3?g.closed:!1;D=g.computeFrenetFrames(h,k),E=new Y,_=new Y,A=new Y}d||(x=0,p=0,m=0,S=0);let X=a.extractPoints(c),N=X.shape,z=X.holes;!ds.isClockWise(N)&&(N=N.reverse());for(let k=0,ft=z.length;k<ft;k++){let vt=z[k];ds.isClockWise(vt)&&(z[k]=vt.reverse())}function Z(k){let vt=10000000000000001e-36,Ut=k[0];for(let It=1;It<=k.length;It++){let ge=It%k.length,ne=k[ge],ye=ne.x-Ut.x,re=ne.y-Ut.y,Ve=ye*ye+re*re,J=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(Ut.x),Math.abs(Ut.y)),un=vt*J*J;if(Ve<=un){k.splice(ge,1),It--;continue}Ut=ne}}Z(N),z.forEach(Z);let et=z.length,it=N;for(let k=0;k<et;k++){let ft=z[k];N=N.concat(ft)}function ht(k,ft,vt){return ft||Ee("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(ft,vt)}let ot=N.length;function wt(k,ft,vt){let Ut,It,ge,ne=k.x-ft.x,ye=k.y-ft.y,re=vt.x-k.x,Ve=vt.y-k.y,J=ne*ne+ye*ye,un=ne*Ve-ye*re;if(Math.abs(un)>Number.EPSILON){let Fe=Math.sqrt(J),He=Math.sqrt(re*re+Ve*Ve),Ot=ft.x-ye/Fe,Ie=ft.y+ne/Fe,de=vt.x-Ve/He,Me=vt.y+re/He,F=((de-Ot)*Ve-(Me-Ie)*re)/(ne*Ve-ye*re);Ut=Ot+ne*F-k.x,It=Ie+ye*F-k.y;let C=Ut*Ut+It*It;if(C<=2)return new St(Ut,It);ge=Math.sqrt(C/2)}else{let Fe=!1;ne>Number.EPSILON?re>Number.EPSILON&&(Fe=!0):ne<-Number.EPSILON?re<-Number.EPSILON&&(Fe=!0):Math.sign(ye)===Math.sign(Ve)&&(Fe=!0),Fe?(Ut=-ye,It=ne,ge=Math.sqrt(J)):(Ut=ne,It=ye,ge=Math.sqrt(J/2))}return new St(Ut/ge,It/ge)}let ct=[];for(let k=0,ft=it.length,vt=ft-1,Ut=k+1;k<ft;k++,vt++,Ut++)vt===ft&&(vt=0),Ut===ft&&(Ut=0),ct[k]=wt(it[k],it[vt],it[Ut]);let Tt=[],Gt,Wt=ct.concat();for(let k=0,ft=et;k<ft;k++){let vt=z[k];Gt=[];for(let Ut=0,It=vt.length,ge=It-1,ne=Ut+1;Ut<It;Ut++,ge++,ne++)ge===It&&(ge=0),ne===It&&(ne=0),Gt[Ut]=wt(vt[Ut],vt[ge],vt[ne]);Tt.push(Gt),Wt=Wt.concat(Gt)}let me;if(x===0)me=ds.triangulateShape(it,z);else{let k=[],ft=[];for(let vt=0;vt<x;vt++){let Ut=vt/x,It=p*Math.cos(Ut*Math.PI/2),ge=m*Math.sin(Ut*Math.PI/2)+S;for(let ne=0,ye=it.length;ne<ye;ne++){let re=ht(it[ne],ct[ne],ge);le(re.x,re.y,-It),Ut===0&&k.push(re)}for(let ne=0,ye=et;ne<ye;ne++){let re=z[ne];Gt=Tt[ne];let Ve=[];for(let J=0,un=re.length;J<un;J++){let Fe=ht(re[J],Gt[J],ge);le(Fe.x,Fe.y,-It),Ut===0&&Ve.push(Fe)}Ut===0&&ft.push(Ve)}}me=ds.triangulateShape(k,ft)}let mt=me.length,Bt=m+S;for(let k=0;k<ot;k++){let ft=d?ht(N[k],Wt[k],Bt):N[k];w?(_.copy(D.normals[0]).multiplyScalar(ft.x),E.copy(D.binormals[0]).multiplyScalar(ft.y),A.copy(T[0]).add(_).add(E),le(A.x,A.y,A.z)):le(ft.x,ft.y,0)}for(let k=1;k<=h;k++)for(let ft=0;ft<ot;ft++){let vt=d?ht(N[ft],Wt[ft],Bt):N[ft];w?(_.copy(D.normals[k]).multiplyScalar(vt.x),E.copy(D.binormals[k]).multiplyScalar(vt.y),A.copy(T[k]).add(_).add(E),le(A.x,A.y,A.z)):le(vt.x,vt.y,u/h*k)}for(let k=x-1;k>=0;k--){let ft=k/x,vt=p*Math.cos(ft*Math.PI/2),Ut=m*Math.sin(ft*Math.PI/2)+S;for(let It=0,ge=it.length;It<ge;It++){let ne=ht(it[It],ct[It],Ut);le(ne.x,ne.y,u+vt)}for(let It=0,ge=z.length;It<ge;It++){let ne=z[It];Gt=Tt[It];for(let ye=0,re=ne.length;ye<re;ye++){let Ve=ht(ne[ye],Gt[ye],Ut);w?le(Ve.x,Ve.y+T[h-1].y,T[h-1].x+vt):le(Ve.x,Ve.y,u+vt)}}}qt(),ae();function qt(){let k=s.length/3;if(d){let ft=0,vt=ot*ft;for(let Ut=0;Ut<mt;Ut++){let It=me[Ut];We(It[2]+vt,It[1]+vt,It[0]+vt)}ft=h+x*2,vt=ot*ft;for(let Ut=0;Ut<mt;Ut++){let It=me[Ut];We(It[0]+vt,It[1]+vt,It[2]+vt)}}else{for(let ft=0;ft<mt;ft++){let vt=me[ft];We(vt[2],vt[1],vt[0])}for(let ft=0;ft<mt;ft++){let vt=me[ft];We(vt[0]+ot*h,vt[1]+ot*h,vt[2]+ot*h)}}i.addGroup(k,s.length/3-k,0)}function ae(){let k=s.length/3,ft=0;Rt(it,ft),ft+=it.length;for(let vt=0,Ut=z.length;vt<Ut;vt++){let It=z[vt];Rt(It,ft),ft+=It.length}i.addGroup(k,s.length/3-k,1)}function Rt(k,ft){let vt=k.length;for(;--vt>=0;){let Ut=vt,It=vt-1;It<0&&(It=k.length-1);for(let ge=0,ne=h+x*2;ge<ne;ge++){let ye=ot*ge,re=ot*(ge+1),Ve=ft+Ut+ye,J=ft+It+ye,un=ft+It+re,Fe=ft+Ut+re;$(Ve,J,un,Fe)}}}function le(k,ft,vt){l.push(k),l.push(ft),l.push(vt)}function We(k,ft,vt){at(k),at(ft),at(vt);let Ut=s.length/3,It=M.generateTopUV(i,s,Ut-3,Ut-2,Ut-1);V(It[0]),V(It[1]),V(It[2])}function $(k,ft,vt,Ut){at(k),at(ft),at(Ut),at(ft),at(vt),at(Ut);let It=s.length/3,ge=M.generateSideWallUV(i,s,It-6,It-3,It-2,It-1);V(ge[0]),V(ge[1]),V(ge[3]),V(ge[1]),V(ge[2]),V(ge[3])}function at(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function V(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ix(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yu[s.type]().fromJSON(s)),new n(i,t.options)}},Rx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],S=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-m),new St(S,1-g)]:[new St(a,1-l),new St(h,1-u),new St(p,1-m),new St(x,1-g)]}};function Ix(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vi=class n extends Nc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$a=class n extends rn{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new Y,d=new St,p=new Y,m=new Y,S=new Y,x=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:x=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,p.x=g*1,p.y=-x,p.z=g*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:x=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,p.x=g*1,p.y=-x,p.z=g*0,m.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(m)}for(let M=0;M<=e;M++){let T=i+M*h*s,w=Math.sin(T),D=Math.cos(T);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*w,u.y=t[E].y,u.z=t[E].x*D,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);let _=l[3*E+0]*w,A=l[3*E+1],X=l[3*E+0]*D;c.push(_,A,X)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){let w=T+M*t.length,D=w,E=w+t.length,_=w+t.length+1,A=w+1;r.push(D,E,A),r.push(_,A,E)}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("uv",new Ce(a,2)),this.setAttribute("normal",new Ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var xs=class n extends rn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],m=[],S=[],x=[];for(let g=0;g<h;g++){let M=g*d-o;for(let T=0;T<c;T++){let w=T*u-r;m.push(w,-M,0),S.push(0,0,1),x.push(T/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let T=M+c*g,w=M+c*(g+1),D=M+1+c*(g+1),E=M+1+c*g;p.push(T,w,E),p.push(w,D,E)}this.setIndex(p),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(S,3)),this.setAttribute("uv",new Ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xa=class n extends rn{constructor(t=new Gs([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,m=d.holes;ds.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,g=m.length;x<g;x++){let M=m[x];ds.isClockWise(M)===!0&&(m[x]=M.reverse())}let S=ds.triangulateShape(p,m);for(let x=0,g=m.length;x<g;x++){let M=m[x];p=p.concat(M)}for(let x=0,g=p.length;x<g;x++){let M=p[x];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let x=0,g=S.length;x<g;x++){let M=S[x],T=M[0]+u,w=M[1]+u,D=M[2]+u;i.push(T,w,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Px(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Px(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var gi=class n extends rn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new Y,d=new Y,p=[],m=[],S=[],x=[];for(let g=0;g<=i;g++){let M=[],T=g/i,w=o+T*a,D=t*Math.cos(w),E=Math.sqrt(t*t-D*D),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let X=A/e,N=s+X*r;u.x=-E*Math.cos(N),u.y=D,u.z=E*Math.sin(N),m.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),x.push(X+_,1-T),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){let T=h[g][M+1],w=h[g][M],D=h[g+1][M],E=h[g+1][M+1];(g!==0||o>0)&&p.push(T,w,E),(g!==i-1||l<Math.PI)&&p.push(w,D,E)}this.setIndex(p),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(S,3)),this.setAttribute("uv",new Ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ei=class n extends rn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new Y,p=new Y,m=new Y;for(let S=0;S<=i;S++){let x=o+S/i*a;for(let g=0;g<=s;g++){let M=g/s*r;p.x=(t+e*Math.cos(x))*Math.cos(M),p.y=(t+e*Math.cos(x))*Math.sin(M),p.z=e*Math.sin(x),c.push(p.x,p.y,p.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(S/i)}}for(let S=1;S<=i;S++)for(let x=1;x<=s;x++){let g=(s+1)*S+x-1,M=(s+1)*(S-1)+x-1,T=(s+1)*(S-1)+x,w=(s+1)*S+x;l.push(g,M,w),l.push(M,T,w)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function qr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fp(s))s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=qr(n[e]);for(let s in i)t[s]=i[s]}return t}function fp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ed(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var qs={clone:qr,merge:ei},Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=Dx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new St().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new De().fromArray(s.value);break;case"m4":this.uniforms[i].value=new en().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vn=class extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qa=class extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zc=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vc=class extends dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:r=t,a=2*e-i;break;case Xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $u:o=t,l=2*i-e;break;case Xu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),S=m*m,x=S*m,g=-d*x+2*d*S-d*m,M=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*m+1,T=(-1-p)*x+(1.5+p)*S+.5*m,w=p*x-p*S;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+M*o[c+D]+T*o[l+D]+w*o[u+D];return r}},Hc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Wc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$c=class extends dr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),S=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*S+o[l+x]*m;return r}let d=a*2,p=t-1;for(let m=0;m!==a;++m){let S=o[c+m],x=o[l+m],g=p*d+m*2,M=u[g],T=u[g+1],w=t*d+m*2,D=h[w],E=h[w+1],_=Fx(i,e,M,D,s);r[m]=fm(_,S,T,E,x)}return r}};function fm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ux(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Fx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=fm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ux(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),dc(t.settings)&&(i.settings={inTangents:wo(t.settings.inTangents,Array),outTangents:wo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $c(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Ec:e=this.InterpolantFactoryMethodLinear;break;case gc:e=this.InterpolantFactoryMethodSmooth;break;case Hu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return we("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return Hu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;dc(this.settings)&&(pp(this.settings.inTangents,t),pp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;dc(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let S=e[u+m];if(S!==e[d+m]||S!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function mp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Ec;var fr=class extends Ai{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Aa;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};Xc.prototype.ValueTypeName="color";var qc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};qc.prototype.ValueTypeName="number";var Yc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ya=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends Ai{constructor(t,e,i){super(t,e,i)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Aa;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};Zc.prototype.ValueTypeName="vector";var Ro={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(gp(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!gp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gp(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pm=new Jc,mr=class{constructor(t){this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us={},ju=class extends Error{constructor(t,e){super(t),this.response=e}},Kc=class extends mr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ro.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Us[t]!==void 0){Us[t].push({onLoad:e,onProgress:i,onError:s});return}Us[t]=[],Us[t].push({onLoad:e,onProgress:i,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&we("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Us[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,S=0,x=new ReadableStream({start(g){M();function M(){u.read().then(({done:T,value:w})=>{if(T)g.close();else{S+=w.byteLength;let D=new ProgressEvent("progress",{lengthComputable:m,loaded:S,total:p});for(let E=0,_=h.length;E<_;E++){let A=h[E];A.onProgress&&A.onProgress(D)}g.enqueue(w),M()}},T=>{g.error(T)})}}});return new Response(x)}else throw new ju(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Ro.add(`file:${t}`,c);let h=Us[t];delete Us[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Us[t];if(h===void 0)throw this.manager.itemError(t),c;delete Us[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var To=new WeakMap,jc=class extends mr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ro.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=To.get(o);u===void 0&&(u=[],To.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Do("img");function l(){h(),e&&e(this);let u=To.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}To.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ro.remove(`image:${t}`);let d=To.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}To.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ro.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Za=class extends mr{constructor(t){super(t)}load(t,e,i,s){let r=this,o=new ks,a=new Kc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Ee(h);return}r._applyTexData(o,c),e&&e(o,c)},i,s),o}createDataTexture(t){let e=new ks;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Oi,t.wrapT=e.wrapT!==void 0?e.wrapT:Oi,t.magFilter=e.magFilter!==void 0?e.magFilter:xn,t.minFilter=e.minFilter!==void 0?e.minFilter:xn,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=_s),e.mipmapCount===1&&(t.minFilter=xn),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Br=class extends mr{constructor(t){super(t)}load(t,e,i,s){let r=new ti,o=new jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},$o=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ja=class extends $o{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vu=new en,xp=new Y,vp=new Y,Ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Vu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Po||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=new Y,pc=new Cn,us=new Y,ja=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fc,pc,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,us.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fc,pc,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,us.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hr=new Y,_p=new St,yp=new St,Qn=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hr.x,hr.y).multiplyScalar(-t/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-t/hr.z)}getViewSize(t,e){return this.getViewBounds(t,_p,yp),e.subVectors(yp,_p)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qu=class extends Ka{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends $o{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zr=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},td=class extends Ka{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new td}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Eo=-90,Ao=1,Xo=class extends Un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Eo,Ao,t,e);s.layers=this.layers,this.add(s);let r=new Qn(Eo,Ao,t,e);r.layers=this.layers,this.add(r);let o=new Qn(Eo,Ao,t,e);o.layers=this.layers,this.add(o);let a=new Qn(Eo,Ao,t,e);a.layers=this.layers,this.add(a);let l=new Qn(Eo,Ao,t,e);l.layers=this.layers,this.add(l);let c=new Qn(Eo,Ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qc=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},tl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ox.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ox(){this._document.hidden===!1&&this.reset()}var Ad="\\[\\]\\.:\\/",Bx=new RegExp("["+Ad+"]","g"),Cd="[^"+Ad+"]",kx="[^"+Ad.replace("\\.","")+"]",zx=/((?:WC+[\/:])*)/.source.replace("WC",Cd),Gx=/(WCOD+)?/.source.replace("WCOD",kx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),Wx=new RegExp("^"+zx+Gx+Vx+Hx+"$"),$x=["material","materials","bones","map"],mc=["__proto__","constructor","prototype"],ed=class{constructor(t,e,i){let s=i||pn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(t){let e=Wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(mc.includes(i)||mc.includes(e.objectIndex)||mc.includes(s)||mc.includes(r)){Ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=ed;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sS=new Float32Array(1);var Mp=new en,el=class{constructor(t,e,i=0,s=1/0){this.ray=new Bs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(t,e=!0,i=[]){return nd(t,this,i,e),i.sort(bp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)nd(t[s],this,i,e);return i.sort(bp),i}};function bp(n,t){return n.distance-t.distance}function nd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)nd(r[o],t,e,!0)}}var qo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var id=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var nl=class extends ts{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Fs=Xx();function Xx(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function qx(n){Math.abs(n)>65504&&we("DataUtils.toHalfFloat(): Value out of range."),n=Oe(n,-65504,65504),Fs.floatView[0]=n;let t=Fs.uint32View[0],e=t>>23&511;return Fs.baseTable[e]+((t&8388607)>>Fs.shiftTable[e])}function Yx(n){let t=n>>10;return Fs.uint32View[0]=Fs.mantissaTable[Fs.offsetTable[t]+(n&1023)]+Fs.exponentTable[t],Fs.floatView[0]}var Jt=class{static toHalfFloat(t){return qx(t)}static fromHalfFloat(t){return Yx(t)}};function Rd(n,t,e,i){let s=Zx(i);switch(e){case gd:return n*t;case Ws:return n*t/s.components*s.byteLength;case sh:return n*t/s.components*s.byteLength;case vi:return n*t*2/s.components*s.byteLength;case rh:return n*t*2/s.components*s.byteLength;case xd:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case oh:return n*t*4/s.components*s.byteLength;case ul:case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fl:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lh:case hh:return Math.max(n,16)*Math.max(t,8)/4;case ah:case ch:return Math.max(n,8)*Math.max(t,8)/2;case uh:case dh:case ph:case mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fh:case ml:case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Dh:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nh:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gl:case Fh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zx(n){switch(n){case xi:case dd:return{byteLength:1,components:1};case Jo:case fd:case mn:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Ci:case eh:case zn:return{byteLength:4,components:1};case pd:case md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function nv(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let S=d[p],x=d[m];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,S=d.length;m<S;m++){let x=d[m];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ev=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Av=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$v=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Yv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,t_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,e_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,d_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,G_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,uy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,My=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ay=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ly=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ny=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Uy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ue={alphahash_fragment:iv,alphahash_pars_fragment:sv,alphamap_fragment:rv,alphamap_pars_fragment:ov,alphatest_fragment:av,alphatest_pars_fragment:lv,aomap_fragment:cv,aomap_pars_fragment:hv,batching_pars_vertex:uv,batching_vertex:dv,begin_vertex:fv,beginnormal_vertex:pv,bsdfs:mv,iridescence_fragment:gv,bumpmap_pars_fragment:xv,clipping_planes_fragment:vv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:yv,clipping_planes_vertex:Mv,color_fragment:bv,color_pars_fragment:Sv,color_pars_vertex:wv,color_vertex:Tv,common:Ev,defaultnormal_vertex:Av,displacementmap_pars_vertex:Cv,displacementmap_vertex:Rv,emissivemap_fragment:Iv,emissivemap_pars_fragment:Pv,colorspace_fragment:Dv,colorspace_pars_fragment:Lv,envmap_fragment:Nv,envmap_common_pars_fragment:Uv,envmap_pars_fragment:Fv,envmap_pars_vertex:Ov,envmap_physical_pars_fragment:Yv,envmap_vertex:Bv,fog_vertex:kv,fog_pars_vertex:zv,fog_fragment:Gv,fog_pars_fragment:Vv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Wv,lights_lambert_fragment:$v,lights_lambert_pars_fragment:Xv,lights_pars_begin:qv,lights_toon_fragment:Zv,lights_toon_pars_fragment:Jv,lights_phong_fragment:Kv,lights_phong_pars_fragment:jv,lights_physical_fragment:Qv,lights_physical_pars_fragment:t_,lights_fragment_begin:e_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:h_,map_particle_fragment:u_,map_particle_pars_fragment:d_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:x_,morphtarget_pars_vertex:v_,morphtarget_vertex:__,normal_fragment_begin:y_,normal_fragment_maps:M_,normal_pars_fragment:b_,normal_pars_vertex:S_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:R_,opaque_fragment:I_,packing:P_,premultiplied_alpha_fragment:D_,project_vertex:L_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:k_,shadowmap_vertex:z_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:H_,skinning_vertex:W_,skinnormal_vertex:$_,specularmap_fragment:X_,specularmap_pars_fragment:q_,tonemapping_fragment:Y_,tonemapping_pars_fragment:Z_,transmission_fragment:J_,transmission_pars_fragment:K_,uv_pars_fragment:j_,uv_pars_vertex:Q_,uv_vertex:ty,worldpos_vertex:ey,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:oy,cube_frag:ay,depth_vert:ly,depth_frag:cy,distance_vert:hy,distance_frag:uy,equirect_vert:dy,equirect_frag:fy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:xy,meshlambert_vert:vy,meshlambert_frag:_y,meshmatcap_vert:yy,meshmatcap_frag:My,meshnormal_vert:by,meshnormal_frag:Sy,meshphong_vert:wy,meshphong_frag:Ty,meshphysical_vert:Ey,meshphysical_frag:Ay,meshtoon_vert:Cy,meshtoon_frag:Ry,points_vert:Iy,points_frag:Py,shadow_vert:Dy,shadow_frag:Ly,sprite_vert:Ny,sprite_frag:Uy},yl=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:Vs});r.uniforms.tEquirect.value=e;let o=new Ze(s,r),a=e.minFilter;return e.minFilter===_s&&(e.minFilter=xn),new Xo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},zh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new Ze(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Hs||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gh(n,t,e){return new yl(n,{minFilter:_s,generateMipmaps:t,type:mn,colorSpace:wi,depthBuffer:e})}function Qo(n,t,e){return new Fn({name:n,uniforms:t,vertexShader:Ue.cube_vert,fragmentShader:e,side:hi,blending:Vs,depthTest:!1,depthWrite:!1})}function mm(n){return Qo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gm(n){return Qo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fy=256,xm=256,Oy=512,Dd=class{constructor(t){this._cubeMapGenerator=new zh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xl(6/r),16),Fy),a=Math.min(2*o,xm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Gh(o,!1,!1),i.texture.minFilter=xn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=By());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hs||t.mapping===_r?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xl(s),xm),Oy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function By(){return Qo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ie={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},bs={basic:{uniforms:ei([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:ei([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:ei([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:ei([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:ei([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:ei([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:ei([ie.points,ie.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:ei([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:ei([ie.common,ie.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:ei([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:ei([ie.sprite,ie.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:ei([ie.common,ie.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:ei([ie.lights,ie.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};bs.physical={uniforms:ei([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var Bh={r:0,b:0,g:0},ky=new en,Om=new De;Om.set(-1,0,0,0,1,0,0,0,1);function zy(n,t,e,i,s,r){let o=new ce(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function S(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let _=E.mapping;(_===Hs||_===_r||_===Wr||_===hl)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(D):E=t.get(E)}return E}function x(D){let E=D.background,_=p.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(D,_));let A=D.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==A){let X=E.image;if(!(X&&(E.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;m===null&&(m=new Dd(n)),_.renderTarget=m.fromTexture(E,A,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function g(D){let E=!1,_=S(D);_===null?T(o,a):_&&_.isColor&&(T(_,1),E=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(D,E){let _=S(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ze(new mi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:qr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,X,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Om),c.material.toneMapped=$e.getTransfer(_.colorSpace)!==sn,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ze(new xs(2,2),new Fn({name:"BackgroundMaterial",uniforms:qr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=$e.getTransfer(_.colorSpace)!==sn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function T(D,E){D.getRGB(Bh,Ed(n)),e.buffers.color.setClear(Bh.r,Bh.g,Bh.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(D,E=1){o.set(D),a=E,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,T(o,a)},render:g,addToRenderList:M,dispose:w}}function Gy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(z,Q,Z,et,it){let ht=!1,ot=u(z,et,Z,Q);r!==ot&&(r=ot,c(r.object)),ht=p(z,et,Z,it),ht&&m(z,et,Z,it),it!==null&&t.update(it,n.ELEMENT_ARRAY_BUFFER),(ht||o)&&(o=!1,w(z,Q,Z,et),it!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function h(z){return n.deleteVertexArray(z)}function u(z,Q,Z,et){let it=et.wireframe===!0,ht=i[Q.id];ht===void 0&&(ht={},i[Q.id]=ht);let ot=z.isInstancedMesh===!0?z.id:0,wt=ht[ot];wt===void 0&&(wt={},ht[ot]=wt);let ct=wt[Z.id];ct===void 0&&(ct={},wt[Z.id]=ct);let Tt=ct[it];return Tt===void 0&&(Tt=d(l()),ct[it]=Tt),Tt}function d(z){let Q=[],Z=[],et=[];for(let it=0;it<e;it++)Q[it]=0,Z[it]=0,et[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:Z,attributeDivisors:et,object:z,attributes:{},index:null}}function p(z,Q,Z,et){let it=r.attributes,ht=Q.attributes,ot=0,wt=Z.getAttributes();for(let ct in wt)if(wt[ct].location>=0){let Gt=it[ct],Wt=ht[ct];if(Wt===void 0&&(ct==="instanceMatrix"&&z.instanceMatrix&&(Wt=z.instanceMatrix),ct==="instanceColor"&&z.instanceColor&&(Wt=z.instanceColor)),Gt===void 0||Gt.attribute!==Wt||Wt&&Gt.data!==Wt.data)return!0;ot++}return r.attributesNum!==ot||r.index!==et}function m(z,Q,Z,et){let it={},ht=Q.attributes,ot=0,wt=Z.getAttributes();for(let ct in wt)if(wt[ct].location>=0){let Gt=ht[ct];Gt===void 0&&(ct==="instanceMatrix"&&z.instanceMatrix&&(Gt=z.instanceMatrix),ct==="instanceColor"&&z.instanceColor&&(Gt=z.instanceColor));let Wt={};Wt.attribute=Gt,Gt&&Gt.data&&(Wt.data=Gt.data),it[ct]=Wt,ot++}r.attributes=it,r.attributesNum=ot,r.index=et}function S(){let z=r.newAttributes;for(let Q=0,Z=z.length;Q<Z;Q++)z[Q]=0}function x(z){g(z,0)}function g(z,Q){let Z=r.newAttributes,et=r.enabledAttributes,it=r.attributeDivisors;Z[z]=1,et[z]===0&&(n.enableVertexAttribArray(z),et[z]=1),it[z]!==Q&&(n.vertexAttribDivisor(z,Q),it[z]=Q)}function M(){let z=r.newAttributes,Q=r.enabledAttributes;for(let Z=0,et=Q.length;Z<et;Z++)Q[Z]!==z[Z]&&(n.disableVertexAttribArray(Z),Q[Z]=0)}function T(z,Q,Z,et,it,ht,ot){ot===!0?n.vertexAttribIPointer(z,Q,Z,it,ht):n.vertexAttribPointer(z,Q,Z,et,it,ht)}function w(z,Q,Z,et){S();let it=et.attributes,ht=Z.getAttributes(),ot=Q.defaultAttributeValues;for(let wt in ht){let ct=ht[wt];if(ct.location>=0){let Tt=it[wt];if(Tt===void 0&&(wt==="instanceMatrix"&&z.instanceMatrix&&(Tt=z.instanceMatrix),wt==="instanceColor"&&z.instanceColor&&(Tt=z.instanceColor)),Tt!==void 0){let Gt=Tt.normalized,Wt=Tt.itemSize,me=t.get(Tt);if(me===void 0)continue;let mt=me.buffer,Bt=me.type,qt=me.bytesPerElement,ae=Bt===n.INT||Bt===n.UNSIGNED_INT||Tt.gpuType===eh;if(Tt.isInterleavedBufferAttribute){let Rt=Tt.data,le=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,We=Tt.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let $=0;$<ct.locationSize;$++)g(ct.location+$,Rt.meshPerAttribute);z.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let $=0;$<ct.locationSize;$++)x(ct.location+$);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let $=0;$<ct.locationSize;$++)T(ct.location+$,Wt/ct.locationSize,Bt,Gt,le*qt,(We+Wt/ct.locationSize*$)*qt,ae)}else{if(Tt.isInstancedBufferAttribute){for(let Rt=0;Rt<ct.locationSize;Rt++)g(ct.location+Rt,Tt.meshPerAttribute);z.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Rt=0;Rt<ct.locationSize;Rt++)x(ct.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Rt=0;Rt<ct.locationSize;Rt++)T(ct.location+Rt,Wt/ct.locationSize,Bt,Gt,Wt*qt,Wt/ct.locationSize*Rt*qt,ae)}}else if(ot!==void 0){let Gt=ot[wt];if(Gt!==void 0)switch(Gt.length){case 2:n.vertexAttrib2fv(ct.location,Gt);break;case 3:n.vertexAttrib3fv(ct.location,Gt);break;case 4:n.vertexAttrib4fv(ct.location,Gt);break;default:n.vertexAttrib1fv(ct.location,Gt)}}}}M()}function D(){X();for(let z in i){let Q=i[z];for(let Z in Q){let et=Q[Z];for(let it in et){let ht=et[it];for(let ot in ht)h(ht[ot].object),delete ht[ot];delete et[it]}}delete i[z]}}function E(z){if(i[z.id]===void 0)return;let Q=i[z.id];for(let Z in Q){let et=Q[Z];for(let it in et){let ht=et[it];for(let ot in ht)h(ht[ot].object),delete ht[ot];delete et[it]}}delete i[z.id]}function _(z){for(let Q in i){let Z=i[Q];for(let et in Z){let it=Z[et];if(it[z.id]===void 0)continue;let ht=it[z.id];for(let ot in ht)h(ht[ot].object),delete ht[ot];delete it[z.id]}}}function A(z){for(let Q in i){let Z=i[Q],et=z.isInstancedMesh===!0?z.id:0,it=Z[et];if(it!==void 0){for(let ht in it){let ot=it[ht];for(let wt in ot)h(ot[wt].object),delete ot[wt];delete it[ht]}delete Z[et],Object.keys(Z).length===0&&delete i[Q]}}}function X(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:X,resetDefaultState:N,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:x,disableUnusedAttributes:M}}function Vy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Gn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==xi&&_!==zn&&!A&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(we("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,maxSamples:D,samples:E}}function Wy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new li,a=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,S=u.clipIntersection,x=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let M=r?0:i,T=M*4,w=g.clippingState||null;l.value=w,w=h(m,d,T,p);for(let D=0;D!==T;++D)w[D]=e[D];g.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let S=u!==null?u.length:0,x=null;if(S!==0){if(x=l.value,m!==!0||x===null){let g=p+S*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<g)&&(x=new Float32Array(g));for(let T=0,w=p;T!==S;++T,w+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var vm=256,$y=3,Xy=20,Bm=256,km=16,qy=3,Yy=new Y,Zy=new ce,jo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Yy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Zy));let x=new Xo(i,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vm,xl(t))}_fromTexture(t,e){t.mapping===Hs||t.mapping===_r?this._setSize(t.image.length===0?vm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Gh(t,!1,!1),i=Math.log2(t)-$y;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jy(),this._integrationMaterial=Ky());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/km);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-qy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Jy(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ky(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:km}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jy(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Wr||p===hl)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let S=new yl(m.height);return S.fromEquirectangularTexture(n,d),t.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Wr||p===hl,S=p===Hs||p===_r;if(m||S){let x=e.get(d),g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new jo(n)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return m&&M&&M.height>0||S&&M&&l(M)?(i===null&&(i=new jo(n)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,p){return p===Wr?d.mapping=Hs:p===hl&&(d.mapping=_r),d}function l(d){let p=0,m=6;for(let S=0;S<m;S++)d[S]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function t1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ki("WebGLRenderer: "+i+" extension not supported."),s}}}function e1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(m){let S=m.attributes;for(let x in S)t.update(S[x],n.ARRAY_BUFFER)}function u(m){let S=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let M=S!==null?S.count:x.count-1,T=x.count>=65535?Ur:Nr,w=new T(Math.ceil(M/3)*6,1),D=w.array;if(S!==null){let _=S.array;g=S.version;for(let A=0,X=0;A<M;A+=3){let N=_[A+0],z=_[A+1],Q=_[A+2];D[X++]=N,D[X++]=z,D[X++]=z,D[X++]=Q,D[X++]=Q,D[X++]=N}}else{g=x.version;for(let _=0,A=0;_<M;_+=3){let X=_+0,N=_+1,z=_+2;D[A++]=X,D[A++]=N,D[A++]=N,D[A++]=z,D[A++]=z,D[A++]=X}}w.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,w)}function d(m){let S=r.get(m);if(S){let x=m.index;x!==null&&S.version<x.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function n1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let S=0;for(let x=0;x<p;x++)S+=d[x];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function s1(n,t,e){let i=new WeakMap,s=new dn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let X=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",X)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),S===!0&&(T=3);let w=a.attributes.position.count*T,D=1;w>t.maxTextureSize&&(D=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*D*4*u),_=new Lr(E,w,D,u);_.type=zn,_.needsUpdate=!0;let A=T*4;for(let N=0;N<u;N++){let z=x[N],Q=g[N],Z=M[N],et=w*D*4*N;for(let it=0;it<z.count;it++){let ht=it*A;p===!0&&(s.fromBufferAttribute(z,it),E[et+ht+0]=s.x,E[et+ht+1]=s.y,E[et+ht+2]=s.z,E[et+ht+3]=0),m===!0&&(s.fromBufferAttribute(Q,it),E[et+ht+4]=s.x,E[et+ht+5]=s.y,E[et+ht+6]=s.z,E[et+ht+7]=0),S===!0&&(s.fromBufferAttribute(Z,it),E[et+ht+8]=s.x,E[et+ht+9]=s.y,E[et+ht+10]=s.z,E[et+ht+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new St(w,D)},i.set(a,d),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function r1(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var o1={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[ol]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[ll]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function a1(n,t,e,i,s,r){let o=new Rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new rn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ze(h,u),p=new zr(-1,1,1,-1,0,1),m=null,S=null,x=!1,g,M=null,T=[],w=!1,D=performance.now();this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let A=0;A<T.length;A++){let X=T[A];X.setSize&&X.setSize(E,_)}},this.setEffects=function(E){T=E,w=T.length>0&&T[0].isRenderPass===!0;let _=o.width,A=o.height;T.length>0&&a===null&&(a=new Rn(_,A,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(_,A,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let X=s===!0&&T.some(N=>N.needsDepthTexture===!0);X!==(o.depthTexture!==null)&&(X===!0&&c===null&&(c=new ns(_,A),r===!0&&(c.format=ys,c.type=$r)),o.dispose(),o.depthTexture=X?c:null,o.resolveDepthBuffer=X,o.storeMultisampledDepthBuffer=X);for(let N=0;N<T.length;N++){let z=T[N];z.setSize&&z.setSize(_,A),X&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(E,_){if(x||E.toneMapping===vs&&T.length===0)return!1;if(M=_,_!==null){let A=_.width,X=_.height;(o.width!==A||o.height!==X)&&this.setSize(A,X)}return w===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=vs,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=g,x=!0;let _=performance.now(),A=(_-D)/1e3;D=_;let X=o,N=a;for(let z=0;z<T.length;z++){let Q=T[z];Q.enabled!==!1&&(Q.render(E,N,X,A),Q.needsSwap!==!1&&(X=N,N=N===a?l:a))}if(m!==E.outputColorSpace||S!==E.toneMapping){m=E.outputColorSpace,S=E.toneMapping,u.defines={},$e.getTransfer(m)===sn&&(u.defines.SRGB_TRANSFER="");let z=o1[S];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=X.texture,E.setRenderTarget(M),E.render(d,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zm=new ti,Gm=new ns(1,1),Vm=new Ua(1),Hm=new Lr,Wm=new Rc,$m=new Na,_m=[],ym=[],Mm=new Float32Array(16),bm=new Float32Array(9),Sm=new Float32Array(4);function ta(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Hh(n,t){let e=ym[t];e===void 0&&(e=new Int32Array(t),ym[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2fv(this.addr,t),Hn(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;n.uniform3fv(this.addr,t),Hn(e,t)}}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4fv(this.addr,t),Hn(e,t)}}function d1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Sm.set(i),n.uniformMatrix2fv(this.addr,!1,Sm),Hn(e,i)}}function f1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),Hn(e,i)}}function p1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Mm.set(i),n.uniformMatrix4fv(this.addr,!1,Mm),Hn(e,i)}}function m1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2iv(this.addr,t),Hn(e,t)}}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3iv(this.addr,t),Hn(e,t)}}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4iv(this.addr,t),Hn(e,t)}}function _1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2uiv(this.addr,t),Hn(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3uiv(this.addr,t),Hn(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4uiv(this.addr,t),Hn(e,t)}}function Wh(n){return n.version===0&&(n.compareFunction=yd,n.needsUpdate=!0),n}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wh(Gm):r=zm,e.setTexture2D(t||r,s)}function w1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wm,s)}function T1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wh(Vm):r=$m,e.setTextureCube(t||r,s)}function E1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hm,s)}function A1(n){switch(n){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return y1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}function C1(n,t){n.uniform1fv(this.addr,t)}function R1(n,t){let e=ta(t,this.size,2);n.uniform2fv(this.addr,e)}function I1(n,t){let e=ta(t,this.size,3);n.uniform3fv(this.addr,e)}function P1(n,t){let e=ta(t,this.size,4);n.uniform4fv(this.addr,e)}function D1(n,t){let e=ta(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L1(n,t){let e=ta(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N1(n,t){let e=ta(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function U1(n,t){n.uniform1iv(this.addr,t)}function F1(n,t){n.uniform2iv(this.addr,t)}function O1(n,t){n.uniform3iv(this.addr,t)}function B1(n,t){n.uniform4iv(this.addr,t)}function k1(n,t){n.uniform1uiv(this.addr,t)}function z1(n,t){n.uniform2uiv(this.addr,t)}function G1(n,t){n.uniform3uiv(this.addr,t)}function V1(n,t){n.uniform4uiv(this.addr,t)}function H1(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wh(Gm):o=zm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function W1(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wm,r[o])}function $1(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Wh(Vm):o=$m;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function X1(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hm,r[o])}function q1(n){switch(n){case 5126:return C1;case 35664:return R1;case 35665:return I1;case 35666:return P1;case 35674:return D1;case 35675:return L1;case 35676:return N1;case 5124:case 35670:return U1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return k1;case 36294:return z1;case 36295:return G1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return X1}}var Ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},Nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q1(e.type)}},Ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Id=/(\w+)(\])?(\[|\.)?/g;function wm(n,t){n.seq.push(t),n.map[t.id]=t}function Y1(n,t,e){let i=n.name,s=i.length;for(Id.lastIndex=0;;){let r=Id.exec(i),o=Id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wm(e,c===void 0?new Ld(a,n,t):new Nd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ud(a),wm(e,u)),e=u}}}var Ko=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Y1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Tm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z1=37297,J1=0;function K1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Em=new De;function j1(n){$e._getMatrix(Em,$e.workingColorSpace,n);let t=`mat3( ${Em.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(n)){case Ca:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Am(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K1(n.getShaderSource(t),a)}else return r}function Q1(n,t){let e=j1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tM={[sl]:"Linear",[rl]:"Reinhard",[ol]:"Cineon",[Hr]:"ACESFilmic",[ll]:"AgX",[cl]:"Neutral",[al]:"Custom"};function eM(n,t){let e=tM[t];return e===void 0?(we("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kh=new Y;function nM(){$e.getLuminanceCoefficients(kh);let n=kh.x.toFixed(4),t=kh.y.toFixed(4),e=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function sM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _l(n){return n!==""}function Cm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(n){return n.replace(oM,aM)}function aM(n,t){let e=Ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fd(e)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(n){return n.replace(lM,cM)}function cM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hM={[Gr]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};function uM(n){return hM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[_r]:"ENVMAP_MODE_REFRACTION"};function fM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[cd]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function mM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pM[n.combine]||"ENVMAP_BLENDING_NONE"}function gM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=uM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fM(e),u=mM(e),d=iM(e),p=sM(r),m=s.createProgram(),S,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_l).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_l).join(`
`),x.length>0&&(x+=`
`)):(S=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),x=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vs?"#define TONE_MAPPING":"",e.toneMapping!==vs?Ue.tonemapping_pars_fragment:"",e.toneMapping!==vs?eM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Q1("linearToOutputTexel",e.outputColorSpace),nM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_l).join(`
`)),o=Fd(o),o=Cm(o,e),o=Rm(o,e),a=Fd(a),a=Cm(a,e),a=Rm(a,e),o=Im(o),a=Im(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=g+S+o,T=g+x+a,w=Tm(s,s.VERTEX_SHADER,M),D=Tm(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,D),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(N){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(m)||"",Q=s.getShaderInfoLog(w)||"",Z=s.getShaderInfoLog(D)||"",et=z.trim(),it=Q.trim(),ht=Z.trim(),ot=!0,wt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,D);else{let ct=Am(s,w,"vertex"),Tt=Am(s,D,"fragment");Ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+et+`
`+ct+`
`+Tt)}else et!==""?we("WebGLProgram: Program Info Log:",et):(it===""||ht==="")&&(wt=!1);wt&&(N.diagnostics={runnable:ot,programLog:et,vertexShader:{log:it,prefix:S},fragmentShader:{log:ht,prefix:x}})}s.deleteShader(w),s.deleteShader(D),_=new Ko(s,m),A=rM(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(m,Z1)),X},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=D,this}var xM=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bd(t),e.set(t,i)),i}},Bd=class{constructor(t){this.id=xM++,this.code=t,this.usedTimes=0}};function vM(n){return n===vi||n===ml||n===gl}function _M(n,t,e,i,s,r){let o=new Fo,a=new Od,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,A,X,N,z,Q){let Z=N.fog,et=z.geometry,it=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,ht=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ot=t.get(_.envMap||it,ht),wt=d[_.type],ct=i.precision;_.precision!==null&&(ct=i.getMaxPrecision(_.precision),ct!==_.precision&&we("WebGLProgram.getParameters:",_.precision,"not supported, using",ct,"instead."));let Tt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Gt=Tt!==void 0?Tt.length:0,Wt=0;et.morphAttributes.position!==void 0&&(Wt=1),et.morphAttributes.normal!==void 0&&(Wt=2),et.morphAttributes.color!==void 0&&(Wt=3);let me,mt,Bt,qt;if(wt){let te=bs[wt];me=te.vertexShader,mt=te.fragmentShader}else{me=_.vertexShader,mt=_.fragmentShader;let te=a.getVertexShaderStage(_),Ne=a.getFragmentShaderStage(_);a.update(_,te,Ne),Bt=te.id,qt=Ne.id}let ae=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),le=z.isInstancedMesh===!0,We=z.isBatchedMesh===!0,$=!!_.map,at=!!_.matcap,V=!!ot,k=V&&ot.isPMREMTexture===!0,ft=!!_.aoMap,vt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,It=!!_.normalMap,ge=!!_.displacementMap,ne=!!_.emissiveMap,ye=!!_.metalnessMap,re=!!_.roughnessMap,Ve=_.anisotropy>0,J=_.clearcoat>0,un=_.diffuseRoughness>0,Fe=_.dispersion>0,He=_.retroreflectivity>0,Ot=_.iridescence>0,Ie=_.sheen>0,de=_.transmission>0,Me=Ve&&!!_.anisotropyMap,F=J&&!!_.clearcoatMap,C=J&&!!_.clearcoatNormalMap,rt=J&&!!_.clearcoatRoughnessMap,_t=un&&!!_.diffuseRoughnessMap,yt=Ot&&!!_.iridescenceMap,Ft=Ot&&!!_.iridescenceThicknessMap,Yt=Ie&&!!_.sheenColorMap,pt=Ie&&!!_.sheenRoughnessMap,gt=!!_.specularMap,Ht=!!_.specularColorMap,ee=!!_.specularIntensityMap,H=de&&!!_.transmissionMap,ut=de&&!!_.thicknessMap,Lt=!!_.gradientMap,kt=!!_.alphaMap,Vt=_.alphaTest>0,Kt=!!_.alphaHash,be=!!_.extensions,Nt=vs;_.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let Le=k?ot.isCompressedCubeTexture?ot.image[0].mipmaps:ot.mipmaps:null,he={shaderID:wt,shaderType:_.type,shaderName:_.name,vertexShader:me,fragmentShader:mt,defines:_.defines,customVertexShaderID:Bt,customFragmentShaderID:qt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ct,batching:We,batchingColor:We&&z._colorsTexture!==null,instancing:le,instancingColor:le&&z.instanceColor!==null,instancingMorph:le&&z.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$,matcap:at,envMap:V,envMapMode:V&&ot.mapping,envMapPMREM:k,envMapMaxLod:k?Le.length-1:null,envMapSize:k?Le[0].width:null,aoMap:ft,lightMap:vt,bumpMap:Ut,normalMap:It,displacementMap:ge,emissiveMap:ne,normalMapObjectSpace:It&&_.normalMapType===Yp,normalMapTangentSpace:It&&_.normalMapType===Oh,packedNormalMap:It&&_.normalMapType===Oh&&vM(_.normalMap.format),metalnessMap:ye,roughnessMap:re,anisotropy:Ve,anisotropyMap:Me,clearcoat:J,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:rt,diffuseRoughness:un,diffuseRoughnessMap:_t,dispersion:Fe,retroreflection:He,iridescence:Ot,iridescenceMap:yt,iridescenceThicknessMap:Ft,sheen:Ie,sheenColorMap:Yt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Ht,specularIntensityMap:ee,transmission:de,transmissionMap:H,thicknessMap:ut,gradientMap:Lt,opaque:_.transparent===!1&&_.blending===Zo&&_.alphaToCoverage===!1,alphaMap:kt,alphaTest:Vt,alphaHash:Kt,combine:_.combine,mapUv:$&&p(_.map.channel),aoMapUv:ft&&p(_.aoMap.channel),lightMapUv:vt&&p(_.lightMap.channel),bumpMapUv:Ut&&p(_.bumpMap.channel),normalMapUv:It&&p(_.normalMap.channel),displacementMapUv:ge&&p(_.displacementMap.channel),emissiveMapUv:ne&&p(_.emissiveMap.channel),metalnessMapUv:ye&&p(_.metalnessMap.channel),roughnessMapUv:re&&p(_.roughnessMap.channel),anisotropyMapUv:Me&&p(_.anisotropyMap.channel),clearcoatMapUv:F&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(_.sheenRoughnessMap.channel),specularMapUv:gt&&p(_.specularMap.channel),specularColorMapUv:Ht&&p(_.specularColorMap.channel),specularIntensityMapUv:ee&&p(_.specularIntensityMap.channel),transmissionMapUv:H&&p(_.transmissionMap.channel),thicknessMapUv:ut&&p(_.thicknessMap.channel),alphaMapUv:kt&&p(_.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(It||Ve),vertexNormals:!!et.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!et.attributes.uv&&($||kt),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||et.attributes.normal===void 0&&It===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:et.attributes.position!==void 0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:Wt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(te=>te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:$&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===sn,decodeVideoTextureEmissive:ne&&_.emissiveMap.isVideoTexture===!0&&$e.getTransfer(_.emissiveMap.colorSpace)===sn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kn,flipSided:_.side===hi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:be&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&_.extensions.multiDraw===!0||We)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function S(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let X in _.defines)A.push(X),A.push(_.defines[X]);return _.isRawShaderMaterial===!1&&(x(A,_),g(A,_)),A.push(_.customProgramCacheKey),A.join()}function x(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function g(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let A=d[_.type],X;if(A){let N=bs[A];X=qs.clone(N.uniforms)}else X=_.uniforms;return X}function T(_,A){let X=h.get(A);return X!==void 0?++X.usedTimes:(X=new gM(n,A,_,s),c.push(X),h.set(A,X)),X}function w(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function D(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:M,acquireProgram:T,releaseProgram:w,releaseShaderCache:D,programs:c,dispose:E}}function yM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function MM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Dm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,S,x,g){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:g},n[t]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=m,M.materialVariant=o(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=x,M.group=g),t++,M}function l(d,p,m,S,x,g,M){M.reversedDepth===!0&&(x=-x);let T=a(d,p,m,S,x,g);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(d,p,m,S,x,g){let M=a(d,p,m,S,x,g);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,p){e.length>1&&e.sort(d||MM),i.length>1&&i.sort(p||Dm),s.length>1&&s.sort(p||Dm)}function u(){for(let d=t,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Lm,n.set(i,[o])):s>=r.length?(o=new Lm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function SM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new ce};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function wM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var TM=0;function EM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function AM(n){let t=new SM,e=wM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new en,o=new en;function a(c){let h=0,u=0,d=0,p=0,m=0,S=0,x=0,g=0,M=0,T=0,w=0,D=0,E=0,_=0,A=0,X=0;c.sort(EM);for(let z=0,Q=c.length;z<Q;z++){let Z=c[z],et=Z.color,it=Z.intensity,ht=Z.distance,ot=null;if(Z.shadow&&Z.shadow.map&&(Z.shadow.map.texture.format===vi?ot=Z.shadow.map.texture:ot=Z.shadow.map.depthTexture||Z.shadow.map.texture),Z.isAmbientLight)h+=et.r*it,u+=et.g*it,d+=et.b*it;else if(Z.isSunLight){let wt=t.get(Z);if(wt.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let ct=Z.shadow,Tt=e.get(Z);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),i.sunShadow[m]=Tt,i.sunShadowMap[m]=ot;let Gt=ct.getViewportCount();for(let Wt=0;Wt<Gt;Wt++)i.sunShadowMatrix[S+Wt]=ct.getMatrix(Wt),i.sunShadowCascade[S+Wt]=ct._cascadeData[Wt];S+=Gt,m++}i.sun[p]=wt,p++}else if(Z.isDirectionalLight){let wt=t.get(Z);if(wt.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let ct=Z.shadow,Tt=e.get(Z);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize=ct.mapSize,i.directionalShadow[x]=Tt,i.directionalShadowMap[x]=ot,i.directionalShadowMatrix[x]=Z.shadow.matrix,D++}i.directional[x]=wt,x++}else if(Z.isSpotLight){let wt=t.get(Z);wt.position.setFromMatrixPosition(Z.matrixWorld),wt.color.copy(et).multiplyScalar(it),wt.distance=ht,wt.coneCos=Math.cos(Z.angle),wt.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),wt.decay=Z.decay,i.spot[M]=wt;let ct=Z.shadow;if(Z.map&&(i.spotLightMap[A]=Z.map,A++,ct.updateMatrices(Z),Z.castShadow&&X++),i.spotLightMatrix[M]=ct.matrix,Z.castShadow){let Tt=e.get(Z);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize=ct.mapSize,i.spotShadow[M]=Tt,i.spotShadowMap[M]=ot,_++}M++}else if(Z.isRectAreaLight){let wt=t.get(Z);wt.color.copy(et).multiplyScalar(it),wt.halfWidth.set(Z.width*.5,0,0),wt.halfHeight.set(0,Z.height*.5,0),i.rectArea[T]=wt,T++}else if(Z.isPointLight){let wt=t.get(Z);if(wt.color.copy(Z.color).multiplyScalar(Z.intensity),wt.distance=Z.distance,wt.decay=Z.decay,Z.castShadow){let ct=Z.shadow,Tt=e.get(Z);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize=ct.mapSize,Tt.shadowCameraNear=ct.camera.near,Tt.shadowCameraFar=ct.camera.far,i.pointShadow[g]=Tt,i.pointShadowMap[g]=ot,i.pointShadowMatrix[g]=Z.shadow.matrix,E++}i.point[g]=wt,g++}else if(Z.isHemisphereLight){let wt=t.get(Z);wt.skyColor.copy(Z.color).multiplyScalar(it),wt.groundColor.copy(Z.groundColor).multiplyScalar(it),i.hemi[w]=wt,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==p||N.directionalLength!==x||N.pointLength!==g||N.spotLength!==M||N.rectAreaLength!==T||N.hemiLength!==w||N.numSunShadows!==m||N.numDirectionalShadows!==D||N.numPointShadows!==E||N.numSpotShadows!==_||N.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=x,i.spot.length=M,i.rectArea.length=T,i.point.length=g,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+A-X,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=X,N.sunLength=p,N.directionalLength=x,N.pointLength=g,N.spotLength=M,N.rectAreaLength=T,N.hemiLength=w,N.numSunShadows=m,N.numDirectionalShadows=D,N.numPointShadows=E,N.numSpotShadows=_,N.numSpotMaps=A,i.version=TM++)}function l(c,h){let u=0,d=0,p=0,m=0,S=0,x=0,g=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let w=c[M];if(w.isSunLight){let D=i.sun[u];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let D=i.directional[d];D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),d++}else if(w.isSpotLight){let D=i.spot[m];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let D=i.rectArea[S];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),S++}else if(w.isPointLight){let D=i.point[p];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let D=i.hemi[x];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Nm(n){let t=new AM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function CM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nm(n),t.set(s,[a])):r>=o.length?(a=new Nm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,PM=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],DM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Um=new en,vl=new Y,Pd=new Y;function LM(n,t,e){let i=new ur,s=new St,r=new St,o=new dn,a=new zc,l=new Gc,c={},h=e.maxTextureSize,u={[vr]:hi,[hi]:vr,[kn]:kn},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:RM,fragmentShader:IM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new rn;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ze(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let g=this.type;this.render=function(E,_,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Tp&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let X=n.getRenderTarget(),N=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),Q=n.state;Q.setBlending(Vs),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let Z=g!==this.type;Z&&_.traverse(function(et){et.material&&(Array.isArray(et.material)?et.material.forEach(it=>it.needsUpdate=!0):et.material.needsUpdate=!0)});for(let et=0,it=E.length;et<it;et++){let ht=E[et],ot=ht.shadow;if(ot===void 0){we("WebGLShadowMap:",ht,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let wt=ot.getFrameExtents();s.multiply(wt),r.copy(ot.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/wt.x),s.x=r.x*wt.x,ot.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/wt.y),s.y=r.y*wt.y,ot.mapSize.y=r.y));let ct=n.state.buffers.depth.getReversed();if(ot.camera._reversedDepth=ct,ot.map===null||Z===!0){if(ot.map!==null&&(ot.map.depthTexture!==null&&(ot.map.depthTexture.dispose(),ot.map.depthTexture=null),ot.map.dispose()),this.type===Yo){if(ht.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ot.map=new Rn(s.x,s.y,{format:vi,type:mn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),ot.map.texture.name=ht.name+".shadowMap",ot.map.depthTexture=new ns(s.x,s.y,zn),ot.map.depthTexture.name=ht.name+".shadowMapDepth",ot.map.depthTexture.format=fs,ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=bn,ot.map.depthTexture.magFilter=bn}else ht.isPointLight?(ot.map=new yl(s.x),ot.map.depthTexture=new Ua(s.x,Ci)):(ot.map=new Rn(s.x,s.y),ot.map.depthTexture=new ns(s.x,s.y,Ci)),ot.map.depthTexture.name=ht.name+".shadowMap",ot.map.depthTexture.format=fs,this.type===Gr?(ot.map.depthTexture.compareFunction=ct?_d:vd,ot.map.depthTexture.minFilter=xn,ot.map.depthTexture.magFilter=xn):(ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=bn,ot.map.depthTexture.magFilter=bn);ot.camera.updateProjectionMatrix()}ot.map.isWebGLCubeRenderTarget!==!0&&(ot.map.width!==s.x||ot.map.height!==s.y)&&ot.map.setSize(s.x,s.y);let Tt=ot.map.isWebGLCubeRenderTarget?6:ot.getViewportCount();ht.isPointLight!==!0&&ot.updateMatrices(ht,A);let Gt=(ot.camera.layers.mask&4294967294)!==0?ot.camera.layers:A.layers;for(let Wt=0;Wt<Tt;Wt++){let me=ot.getCamera(Wt);if(ht.isPointLight){let mt=ot.camera,Bt=ot.matrix,qt=ht.distance||mt.far;qt!==mt.far&&(mt.far=qt,mt.updateProjectionMatrix()),vl.setFromMatrixPosition(ht.matrixWorld),mt.position.copy(vl),Pd.copy(mt.position),Pd.add(PM[Wt]),mt.up.copy(DM[Wt]),mt.lookAt(Pd),mt.updateMatrixWorld(),Bt.makeTranslation(-vl.x,-vl.y,-vl.z),Um.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),ot._frustum.setFromProjectionMatrix(Um,mt.coordinateSystem,mt.reversedDepth)}if(ot.map.isWebGLCubeRenderTarget)n.setRenderTarget(ot.map,Wt),n.clear();else{Wt===0&&(n.setRenderTarget(ot.map),n.clear());let mt=ot.getViewport(Wt);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),Q.viewport(o)}i=ot.getFrustum(Wt),w(_,A,me,ht,Gt,this.type)}ot.isPointLightShadow!==!0&&this.type===Yo&&M(ot,A),ot.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(X,N,z)};function M(E,_){let A=t.update(S);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:vi,type:mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,A,d,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,A,p,S,null)}function T(E,_,A,X){let N=null,z=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(z!==void 0)N=z;else if(N=A.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Q=N.uuid,Z=_.uuid,et=c[Q];et===void 0&&(et={},c[Q]=et);let it=et[Z];it===void 0&&(it=N.clone(),et[Z]=it,_.addEventListener("dispose",D)),N=it}if(N.visible=_.visible,N.wireframe=_.wireframe,X===Yo?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:u[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let Q=n.properties.get(N);Q.light=A}return N}function w(E,_,A,X,N,z){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&z===Yo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let et=t.update(E),it=E.material;if(Array.isArray(it)){let ht=et.groups;for(let ot=0,wt=ht.length;ot<wt;ot++){let ct=ht[ot],Tt=it[ct.materialIndex];if(Tt&&Tt.visible){let Gt=T(E,Tt,X,z);E.onBeforeShadow(n,E,_,A,et,Gt,ct),n.renderBufferDirect(A,null,et,Gt,E,ct),E.onAfterShadow(n,E,_,A,et,Gt,ct)}}}else if(it.visible){let ht=T(E,it,X,z);E.onBeforeShadow(n,E,_,A,et,ht,null),n.renderBufferDirect(A,null,et,ht,E,null),E.onAfterShadow(n,E,_,A,et,ht,null)}}let Z=E.children;for(let et=0,it=Z.length;et<it;et++)w(Z[et],_,A,X,N,z)}function D(E){E.target.removeEventListener("dispose",D);for(let A in c){let X=c[A],N=E.target.uuid;N in X&&(X[N].dispose(),delete X[N])}}}function NM(n,t){function e(){let H=!1,ut=new dn,Lt=null,kt=new dn(0,0,0,0);return{setMask:function(Vt){Lt!==Vt&&!H&&(n.colorMask(Vt,Vt,Vt,Vt),Lt=Vt)},setLocked:function(Vt){H=Vt},setClear:function(Vt,Kt,be,Nt,Le){Le===!0&&(Vt*=Nt,Kt*=Nt,be*=Nt),ut.set(Vt,Kt,be,Nt),kt.equals(ut)===!1&&(n.clearColor(Vt,Kt,be,Nt),kt.copy(ut))},reset:function(){H=!1,Lt=null,kt.set(-1,0,0,0)}}}function i(){let H=!1,ut=!1,Lt=null,kt=null,Vt=null;return{setReversed:function(Kt){if(ut!==Kt){let be=t.get("EXT_clip_control");Kt?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ut=Kt;let Nt=Vt;Vt=null,this.setClear(Nt)}},getReversed:function(){return ut},setTest:function(Kt){Kt?Rt(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(Kt){Lt!==Kt&&!H&&(n.depthMask(Kt),Lt=Kt)},setFunc:function(Kt){if(ut&&(Kt=rm[Kt]),kt!==Kt){switch(Kt){case vc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case bc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=Kt}},setLocked:function(Kt){H=Kt},setClear:function(Kt){Vt!==Kt&&(Vt=Kt,ut&&(Kt=1-Kt),n.clearDepth(Kt))},reset:function(){H=!1,Lt=null,kt=null,Vt=null,ut=!1}}}function s(){let H=!1,ut=null,Lt=null,kt=null,Vt=null,Kt=null,be=null,Nt=null,Le=null;return{setTest:function(he){H||(he?Rt(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(he){ut!==he&&!H&&(n.stencilMask(he),ut=he)},setFunc:function(he,te,Ne){(Lt!==he||kt!==te||Vt!==Ne)&&(n.stencilFunc(he,te,Ne),Lt=he,kt=te,Vt=Ne)},setOp:function(he,te,Ne){(Kt!==he||be!==te||Nt!==Ne)&&(n.stencilOp(he,te,Ne),Kt=he,be=te,Nt=Ne)},setLocked:function(he){H=he},setClear:function(he){Le!==he&&(n.clearStencil(he),Le=he)},reset:function(){H=!1,ut=null,Lt=null,kt=null,Vt=null,Kt=null,be=null,Nt=null,Le=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],S=null,x=!1,g=null,M=null,T=null,w=null,D=null,E=null,_=null,A=new ce(0,0,0),X=0,N=!1,z=null,Q=null,Z=null,et=null,it=null,ht=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,wt=0,ct=n.getParameter(n.VERSION);ct.indexOf("WebGL")!==-1?(wt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),ot=wt>=1):ct.indexOf("OpenGL ES")!==-1&&(wt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),ot=wt>=2);let Tt=null,Gt={},Wt=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),mt=new dn().fromArray(Wt),Bt=new dn().fromArray(me);function qt(H,ut,Lt,kt){let Vt=new Uint8Array(4),Kt=n.createTexture();n.bindTexture(H,Kt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<Lt;be++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,Vt):n.texImage2D(ut+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Vt);return Kt}let ae={};ae[n.TEXTURE_2D]=qt(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Rt(n.DEPTH_TEST),o.setFunc(Io),It(!1),ge(sd),Rt(n.CULL_FACE),vt(Vs);function Rt(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function le(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function We(H,ut){return H===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ut&&d[n.READ_FRAMEBUFFER]===ut?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ut),d[n.DRAW_FRAMEBUFFER]=ut,d[n.READ_FRAMEBUFFER]=ut,!0):d[H]===ut?!1:(n.bindFramebuffer(H,ut),d[H]=ut,!0)}function $(H){return H===n.FRAMEBUFFER&&(H=n.DRAW_FRAMEBUFFER),d[H]||null}function at(H,ut){let Lt=m,kt=!1;if(H){Lt=p.get(ut),Lt===void 0&&(Lt=[],p.set(ut,Lt));let Vt=H.textures;if(Lt.length!==Vt.length||Lt[0]!==n.COLOR_ATTACHMENT0){for(let Kt=0,be=Vt.length;Kt<be;Kt++)Lt[Kt]=n.COLOR_ATTACHMENT0+Kt;Lt.length=Vt.length,kt=!0}}else Lt[0]!==n.BACK&&(Lt[0]=n.BACK,kt=!0);kt&&n.drawBuffers(Lt)}function V(H){return S!==H?(n.useProgram(H),S=H,!0):!1}let k={[Vr]:n.FUNC_ADD,[Ap]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};k[Rp]=n.MIN,k[Ip]=n.MAX;let ft={[Pp]:n.ZERO,[Dp]:n.ONE,[Lp]:n.SRC_COLOR,[ad]:n.SRC_ALPHA,[kp]:n.SRC_ALPHA_SATURATE,[Op]:n.DST_COLOR,[Up]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[ld]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[Fp]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[Gp]:n.ONE_MINUS_CONSTANT_COLOR,[Vp]:n.CONSTANT_ALPHA,[Hp]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(H,ut,Lt,kt,Vt,Kt,be,Nt,Le,he){if(H===Vs){x===!0&&(le(n.BLEND),x=!1);return}if(x===!1&&(Rt(n.BLEND),x=!0),H!==Ep){if(H!==g||he!==N){if((M!==Vr||D!==Vr)&&(n.blendEquation(n.FUNC_ADD),M=Vr,D=Vr),he)switch(H){case Zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case il:n.blendFunc(n.ONE,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case od:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ee("WebGLState: Invalid blending: ",H);break}else switch(H){case Zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case il:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rd:Ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case od:Ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ee("WebGLState: Invalid blending: ",H);break}T=null,w=null,E=null,_=null,A.set(0,0,0),X=0,g=H,N=he}return}Vt=Vt||ut,Kt=Kt||Lt,be=be||kt,(ut!==M||Vt!==D)&&(n.blendEquationSeparate(k[ut],k[Vt]),M=ut,D=Vt),(Lt!==T||kt!==w||Kt!==E||be!==_)&&(n.blendFuncSeparate(ft[Lt],ft[kt],ft[Kt],ft[be]),T=Lt,w=kt,E=Kt,_=be),(Nt.equals(A)===!1||Le!==X)&&(n.blendColor(Nt.r,Nt.g,Nt.b,Le),A.copy(Nt),X=Le),g=H,N=!1}function Ut(H,ut){H.side===kn?le(n.CULL_FACE):Rt(n.CULL_FACE);let Lt=H.side===hi;ut&&(Lt=!Lt),It(Lt),H.blending===Zo&&H.transparent===!1?vt(Vs):vt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let kt=H.stencilWrite;a.setTest(kt),kt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ye(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Rt(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(H){z!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),z=H)}function ge(H){H!==Sp?(Rt(n.CULL_FACE),H!==Q&&(H===sd?n.cullFace(n.BACK):H===wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),Q=H}function ne(H){H!==Z&&(ot&&n.lineWidth(H),Z=H)}function ye(H,ut,Lt){H?(Rt(n.POLYGON_OFFSET_FILL),(et!==ut||it!==Lt)&&(et=ut,it=Lt,o.getReversed()&&(ut=-ut,Lt=-Lt),n.polygonOffset(ut,Lt))):le(n.POLYGON_OFFSET_FILL)}function re(H){H?Rt(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function Ve(H){H===void 0&&(H=n.TEXTURE0+ht-1),Tt!==H&&(n.activeTexture(H),Tt=H)}function J(H,ut,Lt){Lt===void 0&&(Tt===null?Lt=n.TEXTURE0+ht-1:Lt=Tt);let kt=Gt[Lt];kt===void 0&&(kt={type:void 0,texture:void 0},Gt[Lt]=kt),(kt.type!==H||kt.texture!==ut)&&(Tt!==Lt&&(n.activeTexture(Lt),Tt=Lt),n.bindTexture(H,ut||ae[H]),kt.type=H,kt.texture=ut)}function un(){let H=Gt[Tt];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function Ot(){try{n.texSubImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function Me(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function F(){try{n.texStorage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function C(){try{n.texStorage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function rt(){try{n.texImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function _t(){try{n.texImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function yt(H){return u[H]!==void 0?u[H]:n.getParameter(H)}function Ft(H,ut){u[H]!==ut&&(n.pixelStorei(H,ut),u[H]=ut)}function Yt(H){mt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),mt.copy(H))}function pt(H){Bt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Bt.copy(H))}function gt(H,ut){let Lt=c.get(ut);Lt===void 0&&(Lt=new WeakMap,c.set(ut,Lt));let kt=Lt.get(H);kt===void 0&&(kt=n.getUniformBlockIndex(ut,H.name),n.uniformBlockBinding(ut,kt,kt),Lt.set(H,kt))}function Ht(H,ut,Lt){let Vt=c.get(ut).get(H);l[Vt]!==Lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Vt,Lt),l[Vt]=Lt)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Tt=null,Gt={},d={},l={},p=new WeakMap,m=[],S=null,x=!1,g=null,M=null,T=null,w=null,D=null,E=null,_=null,A=new ce(0,0,0),X=0,N=!1,z=null,Q=null,Z=null,et=null,it=null,mt.set(0,0,n.canvas.width,n.canvas.height),Bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Rt,disable:le,bindFramebuffer:We,getBoundFramebuffer:$,drawBuffers:at,useProgram:V,setBlending:vt,setMaterial:Ut,setFlipSided:It,setCullFace:ge,setLineWidth:ne,setPolygonOffset:ye,setScissorTest:re,activeTexture:Ve,bindTexture:J,unbindTexture:un,compressedTexImage2D:Fe,compressedTexImage3D:He,texImage2D:rt,texImage3D:_t,pixelStorei:Ft,getParameter:yt,updateUBOMapping:gt,uniformBlockBinding:Ht,texStorage2D:F,texStorage3D:C,texSubImage2D:Ot,texSubImage3D:Ie,compressedTexSubImage2D:de,compressedTexSubImage3D:Me,scissor:Yt,viewport:pt,reset:ee}}function UM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,S=new FinalizationRegistry(F=>m.delete(F)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,C){return x?new OffscreenCanvas(F,C):Do("canvas")}function M(F,C,rt){let _t=1,yt=Me(F);if((yt.width>rt||yt.height>rt)&&(_t=rt/Math.max(yt.width,yt.height)),_t<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ft=Math.floor(_t*yt.width),Yt=Math.floor(_t*yt.height);d===void 0&&(d=g(Ft,Yt));let pt=C?g(Ft,Yt):d;return pt.width=Ft,pt.height=Yt,pt.getContext("2d").drawImage(F,0,0,Ft,Yt),we("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Ft+"x"+Yt+")."),pt}else return"data"in F&&we("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),F;return F}function T(F){return F.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function w(F){n.generateMipmap(F)}function D(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(F,C,rt,_t,yt,Ft=!1){if(F!==null){if(n[F]!==void 0)return n[F];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Yt;_t&&(Yt=t.get("EXT_texture_norm16"),Yt||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=C;if(C===n.RED&&(rt===n.FLOAT&&(pt=n.R32F),rt===n.HALF_FLOAT&&(pt=n.R16F),rt===n.UNSIGNED_BYTE&&(pt=n.R8),rt===n.UNSIGNED_SHORT&&Yt&&(pt=Yt.R16_EXT),rt===n.SHORT&&Yt&&(pt=Yt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.R8UI),rt===n.UNSIGNED_SHORT&&(pt=n.R16UI),rt===n.UNSIGNED_INT&&(pt=n.R32UI),rt===n.BYTE&&(pt=n.R8I),rt===n.SHORT&&(pt=n.R16I),rt===n.INT&&(pt=n.R32I)),C===n.RG&&(rt===n.FLOAT&&(pt=n.RG32F),rt===n.HALF_FLOAT&&(pt=n.RG16F),rt===n.UNSIGNED_BYTE&&(pt=n.RG8),rt===n.UNSIGNED_SHORT&&Yt&&(pt=Yt.RG16_EXT),rt===n.SHORT&&Yt&&(pt=Yt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RG8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RG16UI),rt===n.UNSIGNED_INT&&(pt=n.RG32UI),rt===n.BYTE&&(pt=n.RG8I),rt===n.SHORT&&(pt=n.RG16I),rt===n.INT&&(pt=n.RG32I)),C===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),rt===n.UNSIGNED_INT&&(pt=n.RGB32UI),rt===n.BYTE&&(pt=n.RGB8I),rt===n.SHORT&&(pt=n.RGB16I),rt===n.INT&&(pt=n.RGB32I)),C===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),rt===n.UNSIGNED_INT&&(pt=n.RGBA32UI),rt===n.BYTE&&(pt=n.RGBA8I),rt===n.SHORT&&(pt=n.RGBA16I),rt===n.INT&&(pt=n.RGBA32I)),C===n.RGB&&(rt===n.UNSIGNED_SHORT&&Yt&&(pt=Yt.RGB16_EXT),rt===n.SHORT&&Yt&&(pt=Yt.RGB16_SNORM_EXT),rt===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),rt===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),C===n.RGBA){let gt=Ft?Ca:$e.getTransfer(yt);rt===n.FLOAT&&(pt=n.RGBA32F),rt===n.HALF_FLOAT&&(pt=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(pt=gt===sn?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT&&Yt&&(pt=Yt.RGBA16_EXT),rt===n.SHORT&&Yt&&(pt=Yt.RGBA16_SNORM_EXT),rt===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function _(F,C){let rt;return F?C===null||C===Ci||C===$r?rt=n.DEPTH24_STENCIL8:C===zn?rt=n.DEPTH32F_STENCIL8:C===Jo&&(rt=n.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ci||C===$r?rt=n.DEPTH_COMPONENT24:C===zn?rt=n.DEPTH_COMPONENT32F:C===Jo&&(rt=n.DEPTH_COMPONENT16),rt}function A(F,C){return T(F)===!0||F.isFramebufferTexture&&F.minFilter!==bn&&F.minFilter!==xn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function X(F){let C=new WeakRef(F);i.get(F).__ref=C,m.add(C),S.register(F,C,C)}function N(F){let C=i.get(F).__ref;C!==void 0&&(m.delete(C),S.unregister(C))}function z(F){Z(F.target)}function Q(F){et(F.target)}function Z(F){F.removeEventListener("dispose",z),N(F),ht(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function et(F){F.removeEventListener("dispose",Q),N(F),wt(F)}function it(){for(let F of m){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?et(C):Z(C))}m.clear(),u.clear()}function ht(F){let C=i.get(F);if(C.__webglInit===void 0)return;let rt=F.source,_t=p.get(rt);if(_t){let yt=_t[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&ot(F),Object.keys(_t).length===0&&p.delete(rt)}i.remove(F)}function ot(F){let C=i.get(F);n.deleteTexture(C.__webglTexture);let rt=F.source,_t=p.get(rt);delete _t[C.__cacheKey],o.memory.textures--}function wt(F){let C=i.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let rt=F.depthTexture;if(rt&&rt.renderTarget===F&&Z(rt),F.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(C.__webglFramebuffer[yt]))for(let Ft=0;Ft<C.__webglFramebuffer[yt].length;Ft++)n.deleteFramebuffer(C.__webglFramebuffer[yt][Ft]);else n.deleteFramebuffer(C.__webglFramebuffer[yt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[yt])}else{if(Array.isArray(C.__webglFramebuffer))for(let yt=0;yt<C.__webglFramebuffer.length;yt++)n.deleteFramebuffer(C.__webglFramebuffer[yt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let yt=0;yt<C.__webglColorRenderbuffer.length;yt++)C.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[yt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let _t=F.textures;for(let yt=0,Ft=_t.length;yt<Ft;yt++){let Yt=i.get(_t[yt]);Yt.__webglTexture&&(n.deleteTexture(Yt.__webglTexture),o.memory.textures--),i.remove(_t[yt])}i.remove(F)}let ct=0;function Tt(){ct=0}function Gt(){return ct}function Wt(F){ct=F}function me(){let F=ct;return F>=s.maxTextures&&we("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),ct+=1,F}function mt(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function Bt(F,C){let rt=i.get(F);if(F.isVideoTexture&&Ie(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&rt.__version!==F.version){let _t=F.image;if(_t===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(rt,F,C);return}}else F.isExternalTexture&&(rt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+C)}function qt(F,C){let rt=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){vt(rt,F,C);return}else F.isExternalTexture&&(rt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+C)}function ae(F,C){let rt=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){vt(rt,F,C);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+C)}function Rt(F,C){let rt=i.get(F);if(F.version>0&&rt.__version!==F.version){Ut(rt,F,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+C)}let le={[zi]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Tc]:n.MIRRORED_REPEAT},We={[bn]:n.NEAREST,[th]:n.NEAREST_MIPMAP_NEAREST,[ud]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Xp]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},$={[Jp]:n.NEVER,[yd]:n.ALWAYS,[Kp]:n.LESS,[vd]:n.LEQUAL,[jp]:n.EQUAL,[_d]:n.GEQUAL,[Qp]:n.GREATER,[tm]:n.NOTEQUAL};function at(F,C){let rt=C.magFilter,_t=C.minFilter;if(C.type===zn&&C.format!==fs&&C.format!==ys&&t.has("OES_texture_float_linear")===!1&&((rt!==bn||_t!==bn&&_t!==th)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=bn,_t=_t!==bn&&_t!==xn&&C.mipmaps.length>0?th:bn),n.texParameteri(F,n.TEXTURE_WRAP_S,le[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,le[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,le[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,We[rt]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,We[_t]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,$[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bn||C.minFilter!==ud&&C.minFilter!==_s||C.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function V(F,C){let rt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",z),X(C));let _t=C.source,yt=p.get(_t);yt===void 0&&(yt={},p.set(_t,yt));let Ft=mt(C);if(Ft!==F.__cacheKey){yt[Ft]===void 0&&(yt[Ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),yt[Ft].usedTimes++;let Yt=yt[F.__cacheKey];Yt!==void 0&&(yt[F.__cacheKey].usedTimes--,Yt.usedTimes===0&&ot(C)),F.__cacheKey=Ft,F.__webglTexture=yt[Ft].texture}return rt}function k(F,C,rt){return Math.floor(Math.floor(F/rt)/C)}function ft(F,C,rt,_t){let Ft=F.updateRanges;if(Ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,rt,_t,C.data);else{Ft.sort((ee,H)=>ee.start-H.start);let Yt=0;for(let ee=1;ee<Ft.length;ee++){let H=Ft[Yt],ut=Ft[ee],Lt=H.start+H.count,kt=k(ut.start,C.width,4),Vt=k(H.start,C.width,4);ut.start<=Lt+1&&kt===Vt&&k(ut.start+ut.count-1,C.width,4)===kt?H.count=Math.max(H.count,ut.start+ut.count-H.start):(++Yt,Ft[Yt]=ut)}Ft.length=Yt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ee=0,H=Ft.length;ee<H;ee++){let ut=Ft[ee],Lt=Math.floor(ut.start/4),kt=Math.ceil(ut.count/4),Vt=Lt%C.width,Kt=Math.floor(Lt/C.width),be=kt,Nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(n.TEXTURE_2D,0,Vt,Kt,be,Nt,rt,_t,C.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht)}}function vt(F,C,rt){let _t=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(_t=n.TEXTURE_3D);let yt=V(F,C),Ft=C.source;e.bindTexture(_t,F.__webglTexture,n.TEXTURE0+rt);let Yt=i.get(Ft);if(Ft.version!==Yt.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+rt),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Nt=$e.getPrimaries($e.workingColorSpace),Le=C.colorSpace===$s?null:$e.getPrimaries(C.colorSpace),he=C.colorSpace===$s||Nt===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let gt=M(C.image,!1,s.maxTextureSize);gt=de(C,gt);let Ht=r.convert(C.format,C.colorSpace),ee=r.convert(C.type),H=E(C.internalFormat,Ht,ee,C.normalized,C.colorSpace,C.isVideoTexture);at(_t,C);let ut,Lt=C.mipmaps,kt=C.isVideoTexture!==!0,Vt=Yt.__version===void 0||yt===!0,Kt=Ft.dataReady,be=A(C,gt);if(C.isDepthTexture)H=_(C.format===ys,C.type),Vt&&(kt?e.texStorage2D(n.TEXTURE_2D,1,H,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,H,gt.width,gt.height,0,Ht,ee,null));else if(C.isDataTexture)if(Lt.length>0){kt&&Vt&&e.texStorage2D(n.TEXTURE_2D,be,H,Lt[0].width,Lt[0].height);for(let Nt=0,Le=Lt.length;Nt<Le;Nt++)ut=Lt[Nt],kt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Nt,0,0,ut.width,ut.height,Ht,ee,ut.data):e.texImage2D(n.TEXTURE_2D,Nt,H,ut.width,ut.height,0,Ht,ee,ut.data);C.generateMipmaps=!1}else kt?(Vt&&e.texStorage2D(n.TEXTURE_2D,be,H,gt.width,gt.height),Kt&&ft(C,gt,Ht,ee)):e.texImage2D(n.TEXTURE_2D,0,H,gt.width,gt.height,0,Ht,ee,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){kt&&Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,be,H,Lt[0].width,Lt[0].height,gt.depth);for(let Nt=0,Le=Lt.length;Nt<Le;Nt++)if(ut=Lt[Nt],C.format!==Gn)if(Ht!==null)if(kt){if(Kt)if(C.layerUpdates.size>0){let he=Rd(ut.width,ut.height,C.format,C.type);for(let te of C.layerUpdates){let Ne=ut.data.subarray(te*he/ut.data.BYTES_PER_ELEMENT,(te+1)*he/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Nt,0,0,te,ut.width,ut.height,1,Ht,Ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Nt,0,0,0,ut.width,ut.height,gt.depth,Ht,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Nt,H,ut.width,ut.height,gt.depth,0,ut.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?Kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Nt,0,0,0,ut.width,ut.height,gt.depth,Ht,ee,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Nt,H,ut.width,ut.height,gt.depth,0,Ht,ee,ut.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{kt&&Vt&&e.texStorage2D(n.TEXTURE_2D,be,H,Lt[0].width,Lt[0].height);for(let Nt=0,Le=Lt.length;Nt<Le;Nt++)ut=Lt[Nt],C.format!==Gn?Ht!==null?kt?Kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Nt,0,0,ut.width,ut.height,Ht,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,Nt,H,ut.width,ut.height,0,ut.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Nt,0,0,ut.width,ut.height,Ht,ee,ut.data):e.texImage2D(n.TEXTURE_2D,Nt,H,ut.width,ut.height,0,Ht,ee,ut.data)}else if(C.isDataArrayTexture)if(kt){if(Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,be,H,gt.width,gt.height,gt.depth),Kt)if(C.layerUpdates.size>0){let Nt=Rd(gt.width,gt.height,C.format,C.type);for(let Le of C.layerUpdates){let he=gt.data.subarray(Le*Nt/gt.data.BYTES_PER_ELEMENT,(Le+1)*Nt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,gt.width,gt.height,1,Ht,ee,he)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ht,ee,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,H,gt.width,gt.height,gt.depth,0,Ht,ee,gt.data);else if(C.isData3DTexture)kt?(Vt&&e.texStorage3D(n.TEXTURE_3D,be,H,gt.width,gt.height,gt.depth),Kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ht,ee,gt.data)):e.texImage3D(n.TEXTURE_3D,0,H,gt.width,gt.height,gt.depth,0,Ht,ee,gt.data);else if(C.isFramebufferTexture){if(Vt)if(kt)e.texStorage2D(n.TEXTURE_2D,be,H,gt.width,gt.height);else{let Nt=gt.width,Le=gt.height;for(let he=0;he<be;he++)e.texImage2D(n.TEXTURE_2D,he,H,Nt,Le,0,Ht,ee,null),Nt>>=1,Le>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Nt=n.canvas;if(Nt.getAttribute("content")!=="drawable"&&Nt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Nt){Nt.appendChild(gt),u.add(C),Nt.onpaint=Ne=>{let gn=Ne.changedElements;for(let qn of u)gn.includes(qn.image)&&(qn.needsUpdate=!0)},Nt.requestPaint();return}let Le;try{Le=Nt.getElementImageDefaultSize(gt)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;Nt.requestPaint();return}let he=Math.ceil(Le.width),te=Math.ceil(Le.height);if(he===0||te===0)return;(Vt||F.__width!==he||F.__height!==te)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,he,te,0,n.RGBA,n.UNSIGNED_BYTE,null),F.__width=he,F.__height=te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,gt,{width:he,height:te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(kt&&Vt){let Nt=Me(Lt[0]);e.texStorage2D(n.TEXTURE_2D,be,H,Nt.width,Nt.height)}for(let Nt=0,Le=Lt.length;Nt<Le;Nt++)ut=Lt[Nt],kt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Nt,0,0,Ht,ee,ut):e.texImage2D(n.TEXTURE_2D,Nt,H,Ht,ee,ut);C.generateMipmaps=!1}else if(kt){if(Vt){let Nt=Me(gt);e.texStorage2D(n.TEXTURE_2D,be,H,Nt.width,Nt.height)}Kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ht,ee,gt)}else e.texImage2D(n.TEXTURE_2D,0,H,Ht,ee,gt);T(C)&&C.mipmapsAutoUpdate===!0&&w(_t),Yt.__version=Ft.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Ut(F,C,rt){if(C.image.length!==6)return;let _t=V(F,C),yt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+rt);let Ft=i.get(yt);if(yt.version!==Ft.__version||_t===!0){e.activeTexture(n.TEXTURE0+rt);let Yt=$e.getPrimaries($e.workingColorSpace),pt=C.colorSpace===$s?null:$e.getPrimaries(C.colorSpace),gt=C.colorSpace===$s||Yt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ht=C.isCompressedTexture||C.image[0].isCompressedTexture,ee=C.image[0]&&C.image[0].isDataTexture,H=[];for(let te=0;te<6;te++)!Ht&&!ee?H[te]=M(C.image[te],!0,s.maxCubemapSize):H[te]=ee?C.image[te].image:C.image[te],H[te]=de(C,H[te]);let ut=H[0],Lt=r.convert(C.format,C.colorSpace),kt=r.convert(C.type),Vt=E(C.internalFormat,Lt,kt,C.normalized,C.colorSpace),Kt=C.isVideoTexture!==!0,be=Ft.__version===void 0||_t===!0,Nt=yt.dataReady,Le=A(C,ut);at(n.TEXTURE_CUBE_MAP,C);let he;if(C.isDepthTexture){if(Vt=_(C.format===ys,C.type),be)if(Kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Vt,ut.width,ut.height);else for(let te=0;te<6;te++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Vt,ut.width,ut.height,0,Lt,kt,null)}else if(Ht){Kt&&be&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Vt,ut.width,ut.height);for(let te=0;te<6;te++){he=H[te].mipmaps;for(let Ne=0;Ne<he.length;Ne++){let gn=he[Ne];C.format!==Gn?Lt!==null?Kt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,0,0,gn.width,gn.height,Lt,gn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,Vt,gn.width,gn.height,0,gn.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,0,0,gn.width,gn.height,Lt,kt,gn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,Vt,gn.width,gn.height,0,Lt,kt,gn.data)}}}else{if(he=C.mipmaps,Kt&&be){he.length>0&&Le++;let te=Me(H[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Vt,te.width,te.height)}for(let te=0;te<6;te++)if(ee){Kt?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,H[te].width,H[te].height,Lt,kt,H[te].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Vt,H[te].width,H[te].height,0,Lt,kt,H[te].data);for(let Ne=0;Ne<he.length;Ne++){let qn=he[Ne].image[te].image;Kt?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,0,0,qn.width,qn.height,Lt,kt,qn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,Vt,qn.width,qn.height,0,Lt,kt,qn.data)}}else{Kt?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Lt,kt,H[te]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Vt,Lt,kt,H[te]);for(let Ne=0;Ne<he.length;Ne++){let gn=he[Ne];Kt?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,0,0,Lt,kt,gn.image[te]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,Vt,Lt,kt,gn.image[te])}}}T(C)&&C.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Ft.__version=yt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function It(F,C,rt,_t,yt,Ft){let Yt=r.convert(rt.format,rt.colorSpace),pt=r.convert(rt.type),gt=E(rt.internalFormat,Yt,pt,rt.normalized,rt.colorSpace),Ht=i.get(C),ee=i.get(rt);if(ee.__renderTarget=C,!Ht.__hasExternalTextures){let H=Math.max(1,C.width>>Ft),ut=Math.max(1,C.height>>Ft);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Ft,gt,H,ut,C.depth,0,Yt,pt,null):e.texImage2D(yt,Ft,gt,H,ut,0,Yt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Ot(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,yt,ee.__webglTexture,0,He(C)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,yt,ee.__webglTexture,Ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(F,C,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){let _t=C.depthTexture,yt=_t&&_t.isDepthTexture?_t.type:null,Ft=_(C.stencilBuffer,yt),Yt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ot(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(C),Ft,C.width,C.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(C),Ft,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,F)}else{let _t=C.textures;for(let yt=0;yt<_t.length;yt++){let Ft=_t[yt],Yt=r.convert(Ft.format,Ft.colorSpace),pt=r.convert(Ft.type),gt=E(Ft.internalFormat,Yt,pt,Ft.normalized,Ft.colorSpace);Ot(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(C),gt,C.width,C.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(C),gt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,gt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(F,C,rt){let _t=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(C.depthTexture);yt.__renderTarget=C;let Ft=_t?C.depthTexture.image[0]:C.depthTexture.image;(!yt.__webglTexture||Ft.width!==C.width||Ft.height!==C.height)&&(Ft.width=C.width,Ft.height=C.height,C.depthTexture.needsUpdate=!0),_t?Rt(C.depthTexture,0):Bt(C.depthTexture,0);let Yt=yt.__webglTexture,pt=He(C),gt=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+rt:n.TEXTURE_2D,Ht=C.depthTexture.format===ys?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===fs)Ot(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ht,gt,Yt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ht,gt,Yt,0);else if(C.depthTexture.format===ys)Ot(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ht,gt,Yt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ht,gt,Yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(F){let C=i.get(F),rt=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let _t=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),_t){let yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,_t.removeEventListener("dispose",yt)};_t.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=_t}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(rt)for(let _t=0;_t<6;_t++)ne(C.__webglFramebuffer[_t],F,_t);else F.texture.mipmaps.length>0?ne(C.__webglFramebuffer[0],F,0):ne(C.__webglFramebuffer,F,0);else if(rt){C.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[_t]),C.__webglDepthbuffer[_t]===void 0)C.__webglDepthbuffer[_t]=n.createRenderbuffer(),ge(C.__webglDepthbuffer[_t],F,!1);else{let yt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=C.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,Ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Ft)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ge(C.__webglDepthbuffer,F,!1);else{let yt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(F,C,rt){let _t=i.get(F);C!==void 0&&It(_t.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&ye(F)}function Ve(F){let C=F.texture,rt=i.get(F),_t=i.get(C);F.addEventListener("dispose",Q),X(F);let yt=F.textures,Ft=F.isWebGLCubeRenderTarget===!0,Yt=yt.length>1;if(Yt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=C.version,o.memory.textures++),Ft){rt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(C.mipmaps.length>0){rt.__webglFramebuffer[pt]=[];for(let gt=0;gt<C.mipmaps.length;gt++)rt.__webglFramebuffer[pt][gt]=n.createFramebuffer()}else rt.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(C.mipmaps.length>0){rt.__webglFramebuffer=[];for(let pt=0;pt<C.mipmaps.length;pt++)rt.__webglFramebuffer[pt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let pt=0,gt=yt.length;pt<gt;pt++){let Ht=i.get(yt[pt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Ot(F)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let pt=0;pt<yt.length;pt++){let gt=yt[pt];rt.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[pt]);let Ht=r.convert(gt.format,gt.colorSpace),ee=r.convert(gt.type),H=E(gt.internalFormat,Ht,ee,gt.normalized,gt.colorSpace,F.isXRRenderTarget===!0),ut=He(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,H,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(rt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ft){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),at(n.TEXTURE_CUBE_MAP,C);for(let pt=0;pt<6;pt++)if(C.mipmaps.length>0)for(let gt=0;gt<C.mipmaps.length;gt++)It(rt.__webglFramebuffer[pt][gt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else It(rt.__webglFramebuffer[pt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);T(C)?w(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Yt){for(let pt=0,gt=yt.length;pt<gt;pt++){let Ht=yt[pt],ee=i.get(Ht),H=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(H=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(H,ee.__webglTexture),at(H,Ht),It(rt.__webglFramebuffer,F,Ht,n.COLOR_ATTACHMENT0+pt,H,0),T(Ht)&&w(H)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(pt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,_t.__webglTexture),at(pt,C),C.mipmaps.length>0)for(let gt=0;gt<C.mipmaps.length;gt++)It(rt.__webglFramebuffer[gt],F,C,n.COLOR_ATTACHMENT0,pt,gt);else It(rt.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,pt,0);T(C)?w(pt):C.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ye(F)}function J(F){let C=F.textures;for(let rt=0,_t=C.length;rt<_t;rt++){let yt=C[rt];if(T(yt)&&yt.mipmapsAutoUpdate===!0){let Ft=D(F),Yt=i.get(yt).__webglTexture;e.bindTexture(Ft,Yt),w(Ft),e.unbindTexture()}}}let un=[];function Fe(F){if(F.samples>0){if(Ot(F)===!1){let C=F.textures,rt=F.width,_t=F.height,yt=n.COLOR_BUFFER_BIT,Ft=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(F),pt=C.length>1;if(pt)for(let Ht=0;Ht<C.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ht=0;Ht<C.length;Ht++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let ee=i.get(C[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,rt,_t,0,0,rt,_t,yt,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+Ht),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&un.push(Ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ht=0;Ht<C.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let ee=i.get(C[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function He(F){return Math.min(s.maxSamples,F.samples)}function Ot(F){let C=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ie(F){let C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function de(F,C){let rt=F.colorSpace,_t=F.format,yt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||rt!==wi&&rt!==$s&&($e.getTransfer(rt)===sn?(_t!==Gn||yt!==xi)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ee("WebGLTextures: Unsupported texture color space:",rt)),C}function Me(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=Tt,this.getTextureUnits=Gt,this.setTextureUnits=Wt,this.setTexture2D=Bt,this.setTexture2DArray=qt,this.setTexture3D=ae,this.setTextureCube=Rt,this.rebindTextures=re,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Ot,this.dispose=it}function FM(n,t){function e(i,s=$s){let r,o=$e.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===md)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dd)return n.BYTE;if(i===fd)return n.SHORT;if(i===Jo)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===mn)return n.HALF_FLOAT;if(i===gd)return n.ALPHA;if(i===xd)return n.RGB;if(i===Gn)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===Ws)return n.RED;if(i===sh)return n.RED_INTEGER;if(i===vi)return n.RG;if(i===rh)return n.RG_INTEGER;if(i===oh)return n.RGBA_INTEGER;if(i===ul||i===dl||i===fl||i===pl)if(o===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===lh||i===ch||i===hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===ml||i===gh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uh||i===dh)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ph)return r.COMPRESSED_R11_EAC;if(i===mh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ml)return r.COMPRESSED_RG11_EAC;if(i===gh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xh||i===vh||i===_h||i===yh||i===Mh||i===bh||i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Ch||i===Rh||i===Ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ah)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ih)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ph||i===Dh||i===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ph)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nh||i===Uh||i===gl||i===Fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fn({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new xs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zd=class extends ts{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,S=typeof XRWebGLBinding<"u",x=new kd,g={},M=e.getContextAttributes(),T=null,w=null,D=[],E=[],_=new St,A=null,X=null,N=new Qn;N.viewport=new dn;let z=new Qn;z.viewport=new dn;let Q=[N,z],Z=new Qc,et=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let Bt=D[mt];return Bt===void 0&&(Bt=new Oo,D[mt]=Bt),Bt.getTargetRaySpace()},this.getControllerGrip=function(mt){let Bt=D[mt];return Bt===void 0&&(Bt=new Oo,D[mt]=Bt),Bt.getGripSpace()},this.getHand=function(mt){let Bt=D[mt];return Bt===void 0&&(Bt=new Oo,D[mt]=Bt),Bt.getHandSpace()};function ht(mt){let Bt=E.indexOf(mt.inputSource);if(Bt===-1)return;let qt=D[Bt];qt!==void 0&&(qt.update(mt.inputSource,mt.frame,c||o),qt.dispatchEvent({type:mt.type,data:mt.inputSource}))}function ot(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",wt);for(let mt=0;mt<D.length;mt++){let Bt=E[mt];Bt!==null&&(E[mt]=null,D[mt].disconnect(Bt))}et=null,it=null,x.reset();for(let mt in g)delete g[mt];if(t.setRenderTarget(T),p=null,d=null,u=null,s=null,w=null,me.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),X!==null){let mt=X.camera;mt.fov=X.fov,mt.zoom=X.zoom,mt.updateProjectionMatrix(),X=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,i.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){a=mt,i.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(mt){c=mt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(mt){if(s=mt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",wt),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,ae=null,Rt=null;M.depth&&(Rt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=M.stencil?ys:fs,ae=M.stencil?$r:Ci);let le={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(le),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Rn(d.textureWidth,d.textureHeight,{format:Gn,type:xi,depthTexture:new ns(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let qt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function wt(mt){for(let Bt=0;Bt<mt.removed.length;Bt++){let qt=mt.removed[Bt],ae=E.indexOf(qt);ae>=0&&(E[ae]=null,D[ae].disconnect(qt))}for(let Bt=0;Bt<mt.added.length;Bt++){let qt=mt.added[Bt],ae=E.indexOf(qt);if(ae===-1){for(let le=0;le<D.length;le++)if(le>=E.length){E.push(qt),ae=le;break}else if(E[le]===null){E[le]=qt,ae=le;break}if(ae===-1)break}let Rt=D[ae];Rt&&Rt.connect(qt)}}function ct(mt,Bt){Bt===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(Bt.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(s===null)return;let Bt=mt.near,qt=mt.far;x.texture!==null&&(x.depthNear>0&&(Bt=x.depthNear),x.depthFar>0&&(qt=x.depthFar)),Z.near=z.near=N.near=Bt,Z.far=z.far=N.far=qt,(et!==Z.near||it!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),et=Z.near,it=Z.far),Z.layers.mask=mt.layers.mask|6,N.layers.mask=Z.layers.mask&-5,z.layers.mask=Z.layers.mask&-3;let ae=mt.parent,Rt=Z.cameras;ct(Z,ae);for(let le=0;le<Rt.length;le++)ct(Rt[le],ae);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),X===null&&mt.isPerspectiveCamera&&(X={camera:mt,fov:mt.fov,zoom:mt.zoom}),Tt(mt,Z,ae)};function Tt(mt,Bt,qt){qt===null?mt.matrix.copy(Bt.matrixWorld):(mt.matrix.copy(qt.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(Bt.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(Bt.projectionMatrix),mt.projectionMatrixInverse.copy(Bt.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=No*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(mt){l=mt,d!==null&&(d.fixedFoveation=mt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=mt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(mt){return g[mt]};let Gt=null;function Wt(mt,Bt){if(h=Bt.getViewerPose(c||o),m=Bt,h!==null){let qt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let ae=!1;qt.length!==Z.cameras.length&&(Z.cameras.length=0,ae=!0);for(let $=0;$<qt.length;$++){let at=qt[$],V=null;if(p!==null)V=p.getViewport(at);else{let ft=u.getViewSubImage(d,at);V=ft.viewport,$===0&&(t.setRenderTargetTextures(w,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(w))}let k=Q[$];k===void 0&&(k=new Qn,k.layers.enable($),k.viewport=new dn,Q[$]=k),k.matrix.fromArray(at.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(at.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(V.x,V.y,V.width,V.height),$===0&&(Z.matrix.copy(k.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ae===!0&&Z.cameras.push(k)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let $=u.getDepthInformation(qt[0]);$&&$.isValid&&$.texture&&x.init($,s.renderState)}if(Rt&&Rt.includes("camera-access")&&S){t.state.unbindTexture(),u=i.getBinding();for(let $=0;$<qt.length;$++){let at=qt[$].camera;if(at){let V=g[at];V||(V=new Fa,g[at]=V);let k=u.getCameraImage(at);V.sourceTexture=k}}}}for(let qt=0;qt<D.length;qt++){let ae=E[qt],Rt=D[qt];ae!==null&&Rt!==void 0&&Rt.update(ae,Bt,c||o)}Gt&&Gt(mt,Bt),Bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Bt}),m=null}let me=new Fm;me.setAnimationLoop(Wt),this.setAnimationLoop=function(mt){Gt=mt},this.dispose=function(){}}},kM=new en,Xm=new De;Xm.set(-1,0,0,0,1,0,0,0,1);function zM(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Ed(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,M,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&p(x,g,w)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),S(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,M,T):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===hi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===hi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let M=t.get(g),T=M.envMap,w=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Xm),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,M,T){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*M,x.scale.value=T*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function p(x,g,M){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function S(x,g){let M=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GM(n,t,e,i){let s={},r={};function o(M,T){let w=T.program;i.uniformBlockBinding(M,w,s[M.id])}function a(M,T){let w=s[M.id];w===void 0&&(m(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",x));let D=T.program;i.updateUBOMapping(M,D);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let T=n.createBuffer(),w=M.__size,D=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,D),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],w=M.uniforms,D=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,_=w.length;E<_;E++){let A=w[E];if(Array.isArray(A))for(let X=0,N=A.length;X<N;X++)h(A[X],E,X,D);else h(A,E,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,T,w,D){if(d(M,T,w,D)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let A=0;for(let X=0;X<_.length;X++){let N=_[X],z=S(N,!0);u(N,M.__data,A),A+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function u(M,T,w){typeof M=="number"||typeof M=="boolean"?T[w]=M:M.isMatrix3?(T[w]=M.elements[0],T[w+1]=M.elements[1],T[w+2]=M.elements[2],T[w+3]=0,T[w+4]=M.elements[3],T[w+5]=M.elements[4],T[w+6]=M.elements[5],T[w+7]=0,T[w+8]=M.elements[6],T[w+9]=M.elements[7],T[w+10]=M.elements[8],T[w+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-w),w):M.toArray(T,w)}function d(M,T,w,D){let E=M.value,_=T+"_"+w;if(Array.isArray(E)){D[_]===void 0&&(D[_]=[]);let A=D[_],X=!1;for(let N=0;N<E.length;N++)p(E[N],A,N)===!0&&(X=!0);return X}return p(E,D,_)}function p(M,T,w){if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:ArrayBuffer.isView(M)?T[w]=M.slice():T[w]=M.clone(),!0;{let D=T[w];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return T[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(D.equals(M)===!1)return D.copy(M),!0}}return!1}function m(M){let T=M.uniforms,w=0,D=16;for(let _=0,A=T.length;_<A;_++){let X=Array.isArray(T[_])?T[_]:[T[_]];for(let N=0,z=X.length;N<z;N++){let Q=X[N],Z=Array.isArray(Q.value)?Q.value:[Q.value],et=Array.isArray(T[_])||Array.isArray(Q.value),it=w;for(let ot=0,wt=Z.length;ot<wt;ot++){let ct=Z[ot],Tt=S(ct,et),Gt=w%D,Wt=Gt%Tt.boundary,me=Gt+Wt;w+=Wt,me!==0&&D-me<Tt.storage&&(w+=D-me),ot===0&&(it=w),w+=Tt.storage}let ht=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new ht((w-it)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=it}}let E=w%D;return E>0&&(w+=D-E),M.__size=w,M.__cache={},this}function S(M,T){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):we("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(M){let T=M.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var VM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function HM(){return Ms===null&&(Ms=new ks(VM,16,16,vi,mn),Ms.name="DFG_LUT",Ms.minFilter=xn,Ms.magFilter=xn,Ms.wrapS=Oi,Ms.wrapT=Oi,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var Vh=class{constructor(t={}){let{canvas:e=nm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=xi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let S=p,x=new Set([oh,rh,sh]),g=new Set([xi,Ci,Jo,$r,nh,ih]),M=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,_=[],A=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,z=!1,Q=null,Z=null,et=null,it=null;this._outputColorSpace=Nn;let ht=0,ot=0,wt=null,ct=-1,Tt=null,Gt=new dn,Wt=new dn,me=null,mt=new ce(0),Bt=0,qt=e.width,ae=e.height,Rt=1,le=null,We=null,$=new dn(0,0,qt,ae),at=new dn(0,0,qt,ae),V=!1,k=new ur,ft=new Ic,vt=!1,Ut=!1,It=new en,ge=new Y,ne=new dn,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Ve(){return wt===null?Rt:1}let J=i;function un(f,y){return e.getContext(f,y)}let Fe,He,Ot,Ie,de,Me,F,C,rt,_t,yt,Ft,Yt,pt,gt,Ht,ee,H,ut,Lt,kt,Vt,Kt;try{let f={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Le,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",te,!1),J===null){let y="webgl2";if(J=un(y,f),J===null)throw un(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(f){throw e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",te,!1),Ee("WebGLRenderer: "+f.message),f}function be(){Fe=new t1(J),Fe.init(),kt=new FM(J,Fe),He=new Hy(J,Fe,t,kt),Ot=new NM(J,Fe),He.reversedDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),Z=J.createFramebuffer(),et=J.createFramebuffer(),it=J.createFramebuffer(),Ie=new i1(J),de=new yM,Me=new UM(J,Fe,Ot,de,He,kt,Ie),F=new Qy(N),C=new nv(J),Vt=new Gy(J,C),rt=new e1(J,C,Ie,Vt),_t=new r1(J,rt,C,Vt,Ie),H=new s1(J,He,Me),gt=new Wy(de),yt=new _M(N,F,Fe,He,Vt,gt),Ft=new zM(N,de),Yt=new bM,pt=new CM(Fe),ee=new zy(N,F,Ot,_t,m,l),Ht=new LM(N,_t,He),Kt=new GM(J,Ie,He,Ot),ut=new Vy(J,Fe,Ie),Lt=new n1(J,Fe,Ie),Ie.programs=yt.programs,N.capabilities=He,N.extensions=Fe,N.properties=de,N.renderLists=Yt,N.shadowMap=Ht,N.state=Ot,N.info=Ie}S!==xi&&(X=new a1(S,e.width,e.height,a,s,r));let Nt=new zd(N,J);this.xr=Nt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let f=Fe.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=Fe.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(f){f===void 0||f===Rt||(Rt=f,this.setSize(qt,ae,!1))},this.getSize=function(f){return f.set(qt,ae)},this.setSize=function(f,y,R=!0){if(Nt.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=f,ae=y,e.width=Math.floor(f*Rt),e.height=Math.floor(y*Rt),R===!0&&(e.style.width=f+"px",e.style.height=y+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,f,y)},this.getDrawingBufferSize=function(f){return f.set(qt*Rt,ae*Rt).floor()},this.setDrawingBufferSize=function(f,y,R){qt=f,ae=y,Rt=R,e.width=Math.floor(f*R),e.height=Math.floor(y*R),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,f,y)},this.setEffects=function(f){if(S===xi){Ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let y=0;y<f.length;y++)if(f[y].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(Gt)},this.getViewport=function(f){return f.copy($)},this.setViewport=function(f,y,R,P){f.isVector4?$.set(f.x,f.y,f.z,f.w):$.set(f,y,R,P),Ot.viewport(Gt.copy($).multiplyScalar(Ve()).round())},this.getScissor=function(f){return f.copy(at)},this.setScissor=function(f,y,R,P){f.isVector4?at.set(f.x,f.y,f.z,f.w):at.set(f,y,R,P),Ot.scissor(Wt.copy(at).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(f){Ot.setScissorTest(V=f)},this.setOpaqueSort=function(f){le=f},this.setTransparentSort=function(f){We=f},this.getClearColor=function(f){return f.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(f=!0,y=!0,R=!0){let P=0;if(f){let U=!1;if(wt!==null){let L=wt.texture.format;U=x.has(L)}if(U){let L=wt.texture.type,nt=g.has(L),K=ee.getClearColor(),j=ee.getClearAlpha(),st=K.r,xt=K.g,lt=K.b;nt?(M[0]=st,M[1]=xt,M[2]=lt,M[3]=j,J.clearBufferuiv(J.COLOR,0,M)):(T[0]=st,T[1]=xt,T[2]=lt,T[3]=j,J.clearBufferiv(J.COLOR,0,T))}else P|=J.COLOR_BUFFER_BIT}y&&(P|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(P|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&J.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),Q=f},this.dispose=function(){e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",te,!1),X!==null&&X.dispose(),ee.dispose(),Yt.dispose(),pt.dispose(),Me.dispose(),de.dispose(),F.dispose(),_t.dispose(),rt.dispose(),Vt.dispose(),Kt.dispose(),yt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",wr),Nt.removeEventListener("sessionend",As),qi.stop()};function Le(f){f.preventDefault(),bd("WebGLRenderer: Context Lost."),z=!0}function he(){bd("WebGLRenderer: Context Restored."),z=!1;let f=Ie.autoReset,y=Ht.enabled,R=Ht.autoUpdate,P=Ht.needsUpdate,U=Ht.type;be(),Ie.autoReset=f,Ht.enabled=y,Ht.autoUpdate=R,Ht.needsUpdate=P,Ht.type=U}function te(f){Ee("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function Ne(f){let y=f.target;y.removeEventListener("dispose",Ne),gn(y)}function gn(f){qn(f),de.remove(f)}function qn(f){let y=de.get(f).programs;y!==void 0&&(y.forEach(function(R){yt.releaseProgram(R)}),(f.isShaderMaterial||f.isNodeMaterial)&&yt.releaseShaderCache(f))}this.renderBufferDirect=function(f,y,R,P,U,L){y===null&&(y=ye);let nt=U.isMesh&&U.matrixWorld.determinantAffine()<0,K=Cs(f,y,R,P,U);Ot.setMaterial(P,nt);let j=R.index,st=1;if(P.wireframe===!0){if(j=rt.getWireframeAttribute(R),j===void 0)return;st=2}let xt=R.drawRange,lt=R.attributes.position,dt=xt.start*st,At=(xt.start+xt.count)*st;L!==null&&(dt=Math.max(dt,L.start*st),At=Math.min(At,(L.start+L.count)*st)),j!==null?(dt=Math.max(dt,0),At=Math.min(At,j.count)):lt!=null&&(dt=Math.max(dt,0),At=Math.min(At,lt.count));let Pt=At-dt;if(Pt<0||Pt===1/0)return;Vt.setup(U,P,K,R,j);let Et,$t=ut;if(j!==null&&(Et=C.get(j),$t=Lt,$t.setIndex(Et)),U.isMesh)P.wireframe===!0?(Ot.setLineWidth(P.wireframeLinewidth*Ve()),$t.setMode(J.LINES)):$t.setMode(J.TRIANGLES);else if(U.isLine){let xe=P.linewidth;xe===void 0&&(xe=1),Ot.setLineWidth(xe*Ve()),U.isLineSegments?$t.setMode(J.LINES):U.isLineLoop?$t.setMode(J.LINE_LOOP):$t.setMode(J.LINE_STRIP)}else U.isPoints?$t.setMode(J.POINTS):U.isSprite&&$t.setMode(J.TRIANGLES);if(U.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))$t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let xe=U._multiDrawStarts,Ct=U._multiDrawCounts,Se=U._multiDrawCount,zt=j?C.get(j).bytesPerElement:1,Qt=de.get(P).currentProgram.getUniforms();for(let jt=0;jt<Se;jt++)Qt.setValue(J,"_gl_DrawID",jt),$t.render(xe[jt]/zt,Ct[jt])}else if(U.isInstancedMesh)$t.renderInstances(dt,Pt,U.count);else if(R.isInstancedBufferGeometry){let xe=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Ct=Math.min(R.instanceCount,xe);$t.renderInstances(dt,Pt,Ct)}else $t.render(dt,Pt)};function br(f,y,R,P){Q!==null&&f.isNodeMaterial&&Q.setObject(P,f),vt===!0&&gt.setState(f,R,!1),f.transparent===!0&&f.side===kn&&f.forceSinglePass===!1?(f.side=hi,f.needsUpdate=!0,$n(f,y,P),f.side=vr,f.needsUpdate=!0,$n(f,y,P),f.side=kn):$n(f,y,P)}this.compile=function(f,y,R=null){R===null&&(R=f),Q!==null&&Q.renderStart(f,y,R),E=pt.get(R),E.init(y),A.push(E),R.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),f!==R&&f.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),E.setupLights(),Q!==null&&Q.updateLights(E.state.lightsArray),Ut=this.localClippingEnabled,vt=gt.init(this.clippingPlanes,Ut),vt===!0&&gt.setGlobalState(this.clippingPlanes,y),Q!==null&&Ht.render(E.state.shadowsArray,R,y);let P=new Set;return f.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let L=U.material;if(L)if(Array.isArray(L))for(let nt=0;nt<L.length;nt++){let K=L[nt];br(K,R,y,U),P.add(K)}else br(L,R,y,U),P.add(L)}),E=A.pop(),Q!==null&&Q.renderEnd(),P},this.compileAsync=function(f,y,R=null){let P=this.compile(f,y,R);return new Promise(U=>{function L(){if(P.forEach(function(nt){let j=de.get(nt).currentProgram;(j===void 0||j.isReady())&&P.delete(nt)}),P.size===0){U(f);return}setTimeout(L,10)}Fe.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let Sr=null;function ha(f){Sr&&Sr(f)}function wr(){qi.stop()}function As(){qi.start()}let qi=new Fm;qi.setAnimationLoop(ha),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(f){Sr=f,Nt.setAnimationLoop(f),f===null?qi.stop():qi.start()},Nt.addEventListener("sessionstart",wr),Nt.addEventListener("sessionend",As),this.render=function(f,y){if(y!==void 0&&y.isCamera!==!0){Ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Q!==null&&Q.renderStart(f,y);let R=Nt.enabled===!0&&Nt.isPresenting===!0,P=X!==null&&(wt===null||R)&&X.begin(N,wt);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(y),y=Nt.getCamera()),f.isScene===!0&&f.onBeforeRender(N,f,y,wt),E=pt.get(f,A.length),E.init(y),E.state.textureUnits=Me.getTextureUnits(),A.push(E),It.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?ft.setFromArrayCamera(y):k.setFromProjectionMatrix(It,Bi,y.reversedDepth),Ut=this.localClippingEnabled,vt=gt.init(this.clippingPlanes,Ut),D=Yt.get(f,_.length),D.init(),_.push(D),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let nt=N.xr.getDepthSensingMesh();nt!==null&&Tr(nt,y,-1/0,N.sortObjects)}Tr(f,y,0,N.sortObjects),D.finish(),Q!==null&&Q.updateLights(E.state.lightsArray),N.sortObjects===!0&&D.sort(le,We),re=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,re&&ee.addToRenderList(D,f),this.info.autoReset===!0&&this.info.reset(),vt===!0&&gt.beginShadows();let U=E.state.shadowsArray;if(Ht.render(U,f,y),vt===!0&&gt.endShadows(),(P&&X.hasRenderPass())===!1){let nt=D.opaque,K=D.transmissive;if(E.setupLights(),y.isArrayCamera){let j=y.cameras;if(K.length>0)for(let st=0,xt=j.length;st<xt;st++){let lt=j[st];Qs(nt,K,f,lt)}re&&ee.render(f);for(let st=0,xt=j.length;st<xt;st++){let lt=j[st];Pn(D,f,lt,lt.viewport)}}else K.length>0&&Qs(nt,K,f,y),re&&ee.render(f),Pn(D,f,y)}wt!==null&&ot===0&&(Me.updateMultisampleRenderTarget(wt),Me.updateRenderTargetMipmap(wt)),P&&X.end(N),f.isScene===!0&&f.onAfterRender(N,f,y),Vt.resetDefaultState(),ct=-1,Tt=null,A.pop(),A.length>0?(E=A[A.length-1],Me.setTextureUnits(E.state.textureUnits),vt===!0&&gt.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,Q!==null&&Q.renderEnd()};function Tr(f,y,R,P){if(f.visible===!1)return;if(f.layers.test(y.layers)){if(f.isGroup)R=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(y);else if(f.isLight)E.pushLight(f),f.castShadow&&E.pushShadow(f);else if(f.isSprite){let nt=y.isArrayCamera?ft:k;if(!f.frustumCulled||f.intersectsFrustum(nt)){P&&ne.setFromMatrixPosition(f.matrixWorld).applyMatrix4(It);let K=_t.update(f),j=f.material;j.visible&&D.push(f,K,j,R,ne.z,null,y)}}else if(f.isMesh||f.isLine||f.isPoints){let nt=y.isArrayCamera?ft:k;if(!f.frustumCulled||f.intersectsFrustum(nt)){let K=_t.update(f),j=f.material;if(P&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),ne.copy(f.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),ne.copy(K.boundingSphere.center)),ne.applyMatrix4(f.matrixWorld).applyMatrix4(It)),Array.isArray(j)){let st=K.groups;for(let xt=0,lt=st.length;xt<lt;xt++){let dt=st[xt],At=j[dt.materialIndex];At&&At.visible&&D.push(f,K,At,R,ne.z,dt,y)}}else j.visible&&D.push(f,K,j,R,ne.z,null,y)}}}let L=f.children;for(let nt=0,K=L.length;nt<K;nt++)Tr(L[nt],y,R,P)}function Pn(f,y,R,P){let{opaque:U,transmissive:L,transparent:nt}=f;E.setupLightsView(R),vt===!0&&gt.setGlobalState(N.clippingPlanes,R),P&&Ot.viewport(Gt.copy(P)),U.length>0&&oi(U,y,R),L.length>0&&oi(L,y,R),nt.length>0&&oi(nt,y,R),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Qs(f,y,R,P){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[P.id]===void 0){let dt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[P.id]=new Rn(1,1,{generateMipmaps:!0,type:dt?mn:xi,minFilter:_s,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let L=E.state.transmissionRenderTarget[P.id],nt=P.viewport||Gt;L.setSize(nt.z*N.transmissionResolutionScale,nt.w*N.transmissionResolutionScale);let K=N.getRenderTarget(),j=N.getActiveCubeFace(),st=N.getActiveMipmapLevel();N.setRenderTarget(L),N.getClearColor(mt),Bt=N.getClearAlpha(),Bt<1&&N.setClearColor(16777215,.5),N.clear(),re&&ee.render(R);let xt=N.toneMapping;N.toneMapping=vs;let lt=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),E.setupLightsView(P),vt===!0&&gt.setGlobalState(N.clippingPlanes,P),oi(f,R,P),Me.updateMultisampleRenderTarget(L),Me.updateRenderTargetMipmap(L),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let At=0,Pt=y.length;At<Pt;At++){let Et=y[At],{object:$t,geometry:xe,material:Ct,group:Se}=Et;if(Ct.side===kn&&$t.layers.test(P.layers)){let zt=Ct.side;Ct.side=hi,Ct.needsUpdate=!0,Di($t,R,P,xe,Ct,Se),Ct.side=zt,Ct.needsUpdate=!0,dt=!0}}dt===!0&&(Me.updateMultisampleRenderTarget(L),Me.updateRenderTargetMipmap(L))}N.setRenderTarget(K,j,st),N.setClearColor(mt,Bt),lt!==void 0&&(P.viewport=lt),N.toneMapping=xt}function oi(f,y,R){let P=y.isScene===!0?y.overrideMaterial:null;for(let U=0,L=f.length;U<L;U++){let nt=f[U],{object:K,geometry:j,group:st}=nt,xt=nt.material;xt.allowOverride===!0&&P!==null&&(xt=P),K.layers.test(R.layers)&&Di(K,y,R,j,xt,st)}}function Di(f,y,R,P,U,L){Q!==null&&U.isNodeMaterial&&Q.setObject(f,U),f.onBeforeRender(N,y,R,P,U,L),f.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),U.onBeforeRender(N,y,R,P,f,L),U.transparent===!0&&U.side===kn&&U.forceSinglePass===!1?(U.side=hi,U.needsUpdate=!0,N.renderBufferDirect(R,y,P,U,f,L),U.side=vr,U.needsUpdate=!0,N.renderBufferDirect(R,y,P,U,f,L),U.side=kn):N.renderBufferDirect(R,y,P,U,f,L),f.onAfterRender(N,y,R,P,U,L)}function Li(f){let y=0;for(let R of f)R.texture!==null&&y++;return y}function $n(f,y,R){y.isScene!==!0&&(y=ye);let P=de.get(f),U=E.state.lights,L=E.state.shadowsArray,nt=U.state.version,K=yt.getParameters(f,U.state,L,y,R,E.state.lightProbeGridArray),j=yt.getProgramCacheKey(K),st=P.programs;P.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?y.environment:null,P.fog=y.fog;let xt=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;P.envMap=F.get(f.envMap||P.environment,xt),P.envMapRotation=P.environment!==null&&f.envMap===null?y.environmentRotation:f.envMapRotation,st===void 0&&(f.addEventListener("dispose",Ne),st=new Map,P.programs=st,P.programVariants=new Map);let lt=st.get(j);if(lt!==void 0){if(P.currentProgram===lt&&P.lightsStateVersion===nt)return Yi(f,K),lt}else K.uniforms=yt.getUniforms(f),Q!==null&&f.isNodeMaterial&&Q.build(f,R,K),f.onBeforeCompile(K,N),lt=yt.acquireProgram(K,j),st.set(j,lt),P.uniforms=K.uniforms;let dt=P.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(dt.clippingPlanes=gt.uniform),Yi(f,K),P.needsLights=Yn(f),P.lightsStateVersion=nt,P.needsLights&&(dt.ambientLightColor.value=U.state.ambient,dt.sunLights.value=U.state.sun,dt.sunLightShadows.value=U.state.sunShadow,dt.directionalLights.value=U.state.directional,dt.directionalLightShadows.value=U.state.directionalShadow,dt.spotLights.value=U.state.spot,dt.spotLightShadows.value=U.state.spotShadow,dt.rectAreaLights.value=U.state.rectArea,dt.ltc_1.value=U.state.rectAreaLTC1,dt.ltc_2.value=U.state.rectAreaLTC2,dt.pointLights.value=U.state.point,dt.pointLightShadows.value=U.state.pointShadow,dt.hemisphereLights.value=U.state.hemi,dt.sunShadowMatrix.value=U.state.sunShadowMatrix,dt.sunShadowCascade.value=U.state.sunShadowCascade,dt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,dt.spotLightMatrix.value=U.state.spotLightMatrix,dt.spotLightMap.value=U.state.spotLightMap,dt.pointShadowMatrix.value=U.state.pointShadowMatrix),P.numLightProbeGrids=Li(E.state.lightProbeGridArray),P.currentProgram=lt,P.uniformsList=null,lt}function tr(f,y,R,P,U){let L=de.get(f),nt=L.currentProgram.id+","+P+","+U,K=L.programVariants.get(nt);return K===void 0?(K=$n(f,y,R),L.programVariants.set(nt,K)):(L.currentProgram=K,L.uniformsList=null,L.outputColorSpace=P,L.toneMapping=U),K}function er(f){if(f.uniformsList===null){let y=f.currentProgram.getUniforms();f.uniformsList=Ko.seqWithValue(y.seq,f.uniforms)}return f.uniformsList}function Yi(f,y){let R=de.get(f);R.outputColorSpace=y.outputColorSpace,R.batching=y.batching,R.batchingColor=y.batchingColor,R.instancing=y.instancing,R.instancingColor=y.instancingColor,R.instancingMorph=y.instancingMorph,R.skinning=y.skinning,R.morphTargets=y.morphTargets,R.morphNormals=y.morphNormals,R.morphColors=y.morphColors,R.morphTargetsCount=y.morphTargetsCount,R.numClippingPlanes=y.numClippingPlanes,R.numIntersection=y.numClipIntersection,R.vertexAlphas=y.vertexAlphas,R.vertexTangents=y.vertexTangents,R.toneMapping=y.toneMapping}function Cs(f,y,R,P,U){y.isScene!==!0&&(y=ye),Me.resetTextureUnits();let L=y.fog,nt=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?y.environment:null,K=wt===null?N.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:$e.workingColorSpace,j=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,st=F.get(P.envMap||nt,j),xt=P.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,lt=!!R.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),dt=!!R.morphAttributes.position,At=!!R.morphAttributes.normal,Pt=!!R.morphAttributes.color,Et=vs;P.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Et=N.toneMapping);let $t=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,xe=$t!==void 0?$t.length:0,Ct=de.get(P),Se=E.state.lights;if(vt===!0&&(Ut===!0||f!==Tt)){let ve=f===Tt&&P.id===ct;gt.setState(P,f,ve)}let zt=!1,Qt=!1;P.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Se.state.version||U.isBatchedMesh&&Ct.batching===!1||!U.isBatchedMesh&&Ct.batching===!0||U.isBatchedMesh&&Ct.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&Ct.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&Ct.instancing===!1||!U.isInstancedMesh&&Ct.instancing===!0||U.isSkinnedMesh&&Ct.skinning===!1||!U.isSkinnedMesh&&Ct.skinning===!0||U.isInstancedMesh&&Ct.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ct.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ct.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ct.instancingMorph===!1&&U.morphTexture!==null||Ct.envMap!==st||P.fog===!0&&Ct.fog!==L||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==gt.numPlanes||Ct.numIntersection!==gt.numIntersection)||Ct.vertexAlphas!==xt||Ct.vertexTangents!==lt||Ct.morphTargets!==dt||Ct.morphNormals!==At||Ct.morphColors!==Pt||Ct.morphTargetsCount!==xe||Ct.numLightProbeGrids!==Li(E.state.lightProbeGridArray)?zt=!0:(Ct.outputColorSpace!==K||Ct.toneMapping!==Et)&&(Qt=!0):(zt=!0,Ct.__version=P.version);let jt=Ct.currentProgram;(zt===!0||Qt===!0)&&(jt=Qt===!0?tr(P,y,U,K,Et):$n(P,y,U),Q&&P.isNodeMaterial&&Q.onUpdateProgram(P,jt,Ct));let Ke=!1,Pe=!1,fe=!1,oe=jt.getUniforms(),ke=Ct.uniforms;if(Ot.useProgram(jt.program)&&(Ke=!0,Pe=!0,fe=!0),P.id!==ct&&(ct=P.id,Pe=!0),Ke||Tt!==f){Ot.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),oe.setValue(J,"projectionMatrix",f.projectionMatrix),oe.setValue(J,"viewMatrix",f.matrixWorldInverse);let je=oe.map.cameraPosition;je!==void 0&&je.setValue(J,ge.setFromMatrixPosition(f.matrixWorld)),He.logarithmicDepthBuffer&&oe.setValue(J,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&oe.setValue(J,"isOrthographic",f.isOrthographicCamera===!0),Tt!==f&&(Tt=f,Pe=!0,fe=!0)}if(Ct.needsLights&&(Se.state.sunShadowMap.length>0&&oe.setValue(J,"sunShadowMap",Se.state.sunShadowMap,Me),Se.state.directionalShadowMap.length>0&&oe.setValue(J,"directionalShadowMap",Se.state.directionalShadowMap,Me),Se.state.spotShadowMap.length>0&&oe.setValue(J,"spotShadowMap",Se.state.spotShadowMap,Me),Se.state.pointShadowMap.length>0&&oe.setValue(J,"pointShadowMap",Se.state.pointShadowMap,Me)),U.isSkinnedMesh){oe.setOptional(J,U,"bindMatrix"),oe.setOptional(J,U,"bindMatrixInverse");let ve=U.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),oe.setValue(J,"boneTexture",ve.boneTexture,Me))}U.isBatchedMesh&&(oe.setOptional(J,U,"batchingTexture"),oe.setValue(J,"batchingTexture",U._matricesTexture,Me),oe.setOptional(J,U,"batchingIdTexture"),oe.setValue(J,"batchingIdTexture",U._indirectTexture,Me),oe.setOptional(J,U,"batchingColorTexture"),U._colorsTexture!==null&&oe.setValue(J,"batchingColorTexture",U._colorsTexture,Me));let cn=R.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&H.update(U,R,jt),(Pe||Ct.receiveShadow!==U.receiveShadow)&&(Ct.receiveShadow=U.receiveShadow,oe.setValue(J,"receiveShadow",U.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&y.environment!==null&&(ke.envMapIntensity.value=y.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=HM()),Pe){if(oe.setValue(J,"toneMappingExposure",N.toneMappingExposure),Ct.needsLights&&An(ke,fe),L&&P.fog===!0&&Ft.refreshFogUniforms(ke,L),Ft.refreshMaterialUniforms(ke,P,Rt,ae,E.state.transmissionRenderTarget[f.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ve=w,je=0;for(let Dn of E.state.lightProbeGridArray)Dn.texture!==null&&(ve.textures[je]=Dn.texture,ve.min[je]=Dn.boundingBox.min,ve.max[je]=Dn.boundingBox.max,ve.resolution[je]=Dn.resolution,ve.intensity[je]=Dn.intensity,je++);for(let Dn in ve)ve[Dn].length=je;ke.probesSH.value=ve.textures,ke.probesMin.value=ve.min,ke.probesMax.value=ve.max,ke.probesResolution.value=ve.resolution,ke.probesIntensity.value=ve.intensity}Ko.upload(J,er(Ct),ke,Me)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Ko.upload(J,er(Ct),ke,Me),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&oe.setValue(J,"center",U.center),oe.setValue(J,"modelViewMatrix",U.modelViewMatrix),oe.setValue(J,"normalMatrix",U.normalMatrix),oe.setValue(J,"modelMatrix",U.matrixWorld),P.uniformsGroups!==void 0){let ve=P.uniformsGroups;for(let je=0,Dn=ve.length;je<Dn;je++){let di=ve[je];Kt.update(di,jt),Kt.bind(di,jt)}}return jt}function An(f,y){f.ambientLightColor.needsUpdate=y,f.sunLights.needsUpdate=y,f.sunLightShadows.needsUpdate=y,f.directionalLights.needsUpdate=y,f.directionalLightShadows.needsUpdate=y,f.pointLights.needsUpdate=y,f.pointLightShadows.needsUpdate=y,f.spotLights.needsUpdate=y,f.spotLightShadows.needsUpdate=y,f.rectAreaLights.needsUpdate=y,f.hemisphereLights.needsUpdate=y}function Yn(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return ot},this.getRenderTarget=function(){return wt},this.setRenderTargetTextures=function(f,y,R){let P=de.get(f);P.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),de.get(f.texture).__webglTexture=y,de.get(f.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:R,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,y){let R=de.get(f);R.__webglFramebuffer=y,R.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(f,y=0,R=0){wt=f,ht=y,ot=R;let P=null,U=!1,L=!1;if(f){let K=de.get(f);if(K.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(J.FRAMEBUFFER,K.__webglFramebuffer),Gt.copy(f.viewport),Wt.copy(f.scissor),me=f.scissorTest,Ot.viewport(Gt),Ot.scissor(Wt),Ot.setScissorTest(me),ct=-1;return}else if(K.__webglFramebuffer===void 0)Me.setupRenderTarget(f);else if(K.__hasExternalTextures)Me.rebindTextures(f,de.get(f.texture).__webglTexture,de.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let xt=f.depthTexture;if(K.__boundDepthTexture!==xt){if(xt!==null&&de.has(xt)&&(f.width!==xt.image.width||f.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(f)}}let j=f.texture;(j.isData3DTexture||j.isDataArrayTexture||j.isCompressedArrayTexture)&&(L=!0);let st=de.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(st[y])?P=st[y][R]:P=st[y],U=!0):f.samples>0&&Me.useMultisampledRTT(f)===!1?P=de.get(f).__webglMultisampledFramebuffer:Array.isArray(st)?P=st[R]:P=st,Gt.copy(f.viewport),Wt.copy(f.scissor),me=f.scissorTest}else Gt.copy($).multiplyScalar(Rt).round(),Wt.copy(at).multiplyScalar(Rt).round(),me=V;if(R!==0&&(P=Z),Ot.bindFramebuffer(J.FRAMEBUFFER,P)&&Ot.drawBuffers(f,P),Ot.viewport(Gt),Ot.scissor(Wt),Ot.setScissorTest(me),U){let K=de.get(f.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+y,K.__webglTexture,R)}else if(L){let K=y;for(let j=0;j<f.textures.length;j++){let st=de.get(f.textures[j]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+j,st.__webglTexture,R,K)}}else if(f!==null&&R!==0){let K=de.get(f.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,K.__webglTexture,R)}ct=-1};function v(f){let y=de.get(f);return(y.__readFormat!==f.format||y.__readType!==f.type)&&(y.__readFormat=f.format,y.__readType=f.type,y.__formatReadable=He.textureFormatReadable(f.format),y.__typeReadable=He.textureTypeReadable(f.type)),y}this.readRenderTargetPixels=function(f,y,R,P,U,L,nt,K=0){if(!(f&&f.isWebGLRenderTarget)){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j=de.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&nt!==void 0&&(j=j[nt]),Array.isArray(j)&&(j=j[0]),j){let st=Ot.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ot.bindFramebuffer(J.READ_FRAMEBUFFER,j);try{let xt=f.textures[K],lt=xt.format,dt=xt.type;f.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+K);let At=v(xt);if(At.__formatReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=f.width-P&&R>=0&&R<=f.height-U&&J.readPixels(y,R,P,U,kt.convert(lt),kt.convert(dt),L)}finally{Ot.bindFramebuffer(J.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(f,y,R,P,U,L,nt,K=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j=de.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&nt!==void 0&&(j=j[nt]),Array.isArray(j)&&(j=j[0]),j)if(y>=0&&y<=f.width-P&&R>=0&&R<=f.height-U){let st=Ot.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ot.bindFramebuffer(J.READ_FRAMEBUFFER,j);let xt=f.textures[K],lt=xt.format,dt=xt.type;f.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+K);let At=v(xt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Pt),J.bufferData(J.PIXEL_PACK_BUFFER,L.byteLength,J.STREAM_READ),J.readPixels(y,R,P,U,kt.convert(lt),kt.convert(dt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Ot.bindFramebuffer(J.READ_FRAMEBUFFER,st);let Et=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await sm(J,Et,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Pt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,L),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Pt),J.deleteSync(Et),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,y=null,R=0){let P=Math.pow(2,-R),U=Math.floor(f.image.width*P),L=Math.floor(f.image.height*P),nt=y!==null?y.x:0,K=y!==null?y.y:0;Me.setTexture2D(f,0),Ot.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,R,0,0,nt,K,U,L),Ot.unbindTexture()},this.copyTextureToTexture=function(f,y,R=null,P=null,U=0,L=0){let nt,K,j,st,xt,lt,dt,At,Pt,Et=f.isCompressedTexture?f.mipmaps[L]:f.image;if(R!==null)nt=R.max.x-R.min.x,K=R.max.y-R.min.y,j=R.isBox3?R.max.z-R.min.z:1,st=R.min.x,xt=R.min.y,lt=R.isBox3?R.min.z:0;else{let oe=Math.pow(2,-U);nt=Math.floor(f.width*oe),K=Math.floor(f.height*oe),f.isDataArrayTexture?j=Et.depth:f.isData3DTexture?j=Math.floor(Et.depth*oe):j=1,st=0,xt=0,lt=0}P!==null?(dt=P.x,At=P.y,Pt=P.z):(dt=0,At=0,Pt=0);let $t=kt.convert(y.format),xe=kt.convert(y.type),Ct;y.isData3DTexture?(Me.setTexture3D(y,0),Ct=J.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(Me.setTexture2DArray(y,0),Ct=J.TEXTURE_2D_ARRAY):(Me.setTexture2D(y,0),Ct=J.TEXTURE_2D),Ot.activeTexture(J.TEXTURE0),Ot.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,y.flipY),Ot.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),Ot.pixelStorei(J.UNPACK_ALIGNMENT,y.unpackAlignment);let Se=Ot.getParameter(J.UNPACK_ROW_LENGTH),zt=Ot.getParameter(J.UNPACK_IMAGE_HEIGHT),Qt=Ot.getParameter(J.UNPACK_SKIP_PIXELS),jt=Ot.getParameter(J.UNPACK_SKIP_ROWS),Ke=Ot.getParameter(J.UNPACK_SKIP_IMAGES);Ot.pixelStorei(J.UNPACK_ROW_LENGTH,Et.width),Ot.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Et.height),Ot.pixelStorei(J.UNPACK_SKIP_PIXELS,st),Ot.pixelStorei(J.UNPACK_SKIP_ROWS,xt),Ot.pixelStorei(J.UNPACK_SKIP_IMAGES,lt);let Pe=f.isDataArrayTexture||f.isData3DTexture,fe=y.isDataArrayTexture||y.isData3DTexture;if(f.isDepthTexture){let oe=de.get(f),ke=de.get(y),cn=de.get(oe.__renderTarget),ve=de.get(ke.__renderTarget);Ot.bindFramebuffer(J.READ_FRAMEBUFFER,cn.__webglFramebuffer),Ot.bindFramebuffer(J.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let je=0;je<j;je++)Pe&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,de.get(f).__webglTexture,U,lt+je),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,de.get(y).__webglTexture,L,Pt+je)),J.blitFramebuffer(st,xt,st+nt,xt+K,dt,At,dt+nt,At+K,J.DEPTH_BUFFER_BIT,J.NEAREST);Ot.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(U!==0||f.isRenderTargetTexture||de.has(f)){let oe=de.get(f),ke=de.get(y);Ot.bindFramebuffer(J.READ_FRAMEBUFFER,et),Ot.bindFramebuffer(J.DRAW_FRAMEBUFFER,it);for(let cn=0;cn<j;cn++)Pe?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,oe.__webglTexture,U,lt+cn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,oe.__webglTexture,U),fe?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ke.__webglTexture,L,Pt+cn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ke.__webglTexture,L),U!==0?J.blitFramebuffer(st,xt,st+nt,xt+K,dt,At,dt+nt,At+K,J.COLOR_BUFFER_BIT,J.NEAREST):fe?J.copyTexSubImage3D(Ct,L,dt,At,Pt+cn,st,xt,nt,K):J.copyTexSubImage2D(Ct,L,dt,At,st,xt,nt,K);Ot.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else fe?f.isDataTexture||f.isData3DTexture?J.texSubImage3D(Ct,L,dt,At,Pt,nt,K,j,$t,xe,Et.data):y.isCompressedArrayTexture?J.compressedTexSubImage3D(Ct,L,dt,At,Pt,Et.width,Et.height,j,$t,Et.data):J.texSubImage3D(Ct,L,dt,At,Pt,nt,K,j,$t,xe,Et):f.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,L,dt,At,nt,K,$t,xe,Et.data):f.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,L,dt,At,Et.width,Et.height,$t,Et.data):J.texSubImage2D(J.TEXTURE_2D,L,dt,At,nt,K,$t,xe,Et);Ot.pixelStorei(J.UNPACK_ROW_LENGTH,Se),Ot.pixelStorei(J.UNPACK_IMAGE_HEIGHT,zt),Ot.pixelStorei(J.UNPACK_SKIP_PIXELS,Qt),Ot.pixelStorei(J.UNPACK_SKIP_ROWS,jt),Ot.pixelStorei(J.UNPACK_SKIP_IMAGES,Ke),L===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&J.generateMipmap(Ct),Ot.unbindTexture()},this.initRenderTarget=function(f){de.get(f).__webglFramebuffer===void 0&&Me.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Me.setTextureCube(f,0):f.isData3DTexture?Me.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Me.setTexture2DArray(f,0):Me.setTexture2D(f,0),Ot.unbindTexture()},this.resetState=function(){ht=0,ot=0,wt=null,Ot.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};var qm={type:"change"},Vd={type:"start"},Zm={type:"end"},$h=new Bs,Ym=new li,WM=Math.cos(70*Xs.DEG2RAD),Wn=new Y,_i=2*Math.PI,on={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gd=1e-6,Xh=class extends nl{constructor(t,e=null){super(t,e),this.state=on.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gr.ROTATE,MIDDLE:gr.DOLLY,RIGHT:gr.PAN},this.touches={ONE:xr.ROTATE,TWO:xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Cn,this._lastTargetPosition=new Y,this._quat=new Cn().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qo,this._sphericalDelta=new qo,this._scale=1,this._panOffset=new Y,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new Y,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=XM.bind(this),this._onPointerDown=$M.bind(this),this._onPointerUp=qM.bind(this),this._onContextMenu=tb.bind(this),this._onMouseWheel=JM.bind(this),this._onKeyDown=KM.bind(this),this._onTouchStart=jM.bind(this),this._onTouchMove=QM.bind(this),this._onMouseDown=YM.bind(this),this._onMouseMove=ZM.bind(this),this._interceptControlDown=eb.bind(this),this._interceptControlUp=nb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=on.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(qm),this.update(),this.state=on.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Wn.copy(e).sub(this.target),Wn.applyQuaternion(this._quat),this._spherical.setFromVector3(Wn),this.autoRotate&&this.state===on.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=_i:i>Math.PI&&(i-=_i),s<-Math.PI?s+=_i:s>Math.PI&&(s-=_i),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Wn.setFromSpherical(this._spherical),Wn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Wn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):($h.origin.copy(this.object.position),$h.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($h.direction))<WM?this.object.lookAt(this.target):(Ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),$h.intersectPlane(Ym,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gd||this._lastTargetPosition.distanceToSquared(this.target)>Gd?(this.dispatchEvent(qm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_i/60*this.autoRotateSpeed*t:_i/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Wn.setFromMatrixColumn(e,0),Wn.multiplyScalar(-t),this._panOffset.add(Wn)}_panUp(t,e){this.screenSpacePanning===!0?Wn.setFromMatrixColumn(e,1):(Wn.setFromMatrixColumn(e,0),Wn.crossVectors(this.object.up,Wn)),Wn.multiplyScalar(t),this._panOffset.add(Wn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Wn.copy(s).sub(this.target);let r=Wn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function $M(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function XM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function qM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zm),this.state=on.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function YM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=on.DOLLY;break;case gr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=on.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=on.ROTATE}break;case gr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=on.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=on.PAN}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent(Vd)}function ZM(n){switch(this.state){case on.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case on.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case on.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function JM(n){this.enabled===!1||this.enableZoom===!1||this.state!==on.NONE||(n.preventDefault(),this.dispatchEvent(Vd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Zm))}function KM(n){this.enabled!==!1&&this._handleKeyDown(n)}function jM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xr.ROTATE:if(this.enableRotate===!1){this.state=on.NONE;break}this._handleTouchStartRotate(n),this.state=on.TOUCH_ROTATE;break;case xr.PAN:if(this.enablePan===!1){this.state=on.NONE;break}this._handleTouchStartPan(n),this.state=on.TOUCH_PAN;break;default:this.state=on.NONE}break;case 2:switch(this.touches.TWO){case xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=on.TOUCH_DOLLY_PAN;break;case xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=on.TOUCH_DOLLY_ROTATE;break;default:this.state=on.NONE}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent(Vd)}function QM(n){switch(this._trackPointer(n),this.state){case on.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case on.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case on.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case on.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=on.NONE}}function tb(n){this.enabled!==!1&&n.preventDefault()}function eb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new rn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let S=0;S<o[h].length;++S)p.push(o[h][S][d]);let m=Jm(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Jm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?zn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let S=h.getComponent(d,m);a.setComponent(d+u,m,S)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var t0=new Float64Array(1),Km=new Int32Array(t0.buffer);function e0(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*s),u=0;for(let E of i){let _=E.itemSize;for(let A=0;A<r;A++)for(let X=0;X<_;X++){let N=Math.trunc(E.getComponent(A,X)*l+c)+0;h[A*s+u+X]=N===N?N:.5}u+=_}let d=1;for(;d<r*2;)d<<=1;let p=d-1,m=new Uint32Array(d).fill(4294967295),S=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),g=new Uint32Array(o),M=0;for(let E=0;E<o;E++){let _=e?e.getX(E):E,A=S[_];if(A===4294967295){let X=_*s,N=-2128831035;for(let Q=0;Q<s;Q++)t0[0]=h[X+Q],N^=Km[0]^Km[1],N=Math.imul(N,2654435761),N^=N>>>16;N=Math.imul(N,2246822507),N^=N>>>13,N=Math.imul(N,3266489909),N^=N>>>16;let z=N&p;for(;;){let Q=m[z];if(Q===4294967295){x[M]=_,A=M++,m[z]=_;break}let Z=Q*s,et=!0;for(let it=0;it<s;it++)if(h[Z+it]!==h[X+it]){et=!1;break}if(et){A=S[Q];break}z=z+1&p}S[_]=A}g[E]=A}let T=x.subarray(0,M),w=new Map,D=n.clone();for(let E in n.attributes)D.setAttribute(E,jm(n.attributes[E],T,w));for(let E in n.morphAttributes)D.morphAttributes[E]=n.morphAttributes[E].map(_=>jm(_,T,w));return D.setIndex(M>65535?new Ur(g.buffer,1):new Nr(g,1)),D}function jm(n,t,e=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?e.get(s):void 0;if(o===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&e.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var In=[{emb:"\u05DE\u05D2\u05D3\u05DC",c:12071466,css:"#c8443a",d:10889760,d2:15773770},{emb:"\u05D0\u05DC\u05D5\u05DF",c:3112262,css:"#3f9a5a",d:2916424,d2:14278794},{emb:"\u05E0\u05E5",c:2842536,css:"#4a86d4",d:2777773,d2:12574962},{emb:"\u05E1\u05D5\u05E1",c:8011676,css:"#a066c4",d:7158418,d2:15185886}];function $d(n,t=256,e=1){let i=document.createElement("canvas");i.width=i.height=t,n(i.getContext("2d"),t);let s=new Fr(i);return s.wrapS=s.wrapT=zi,s.repeat.set(e,e),s.colorSpace=Nn,s.anisotropy=4,s}var Xd=(n,t,e,i)=>{let s=n.getImageData(0,0,t,t);for(let r=0;r<s.data.length;r+=4){let o=(Math.random()-.5)*e+i;s.data[r]+=o,s.data[r+1]+=o,s.data[r+2]+=o}n.putImageData(s,0,0)},ib=n=>$d((t,e)=>{t.fillStyle="#d8d0c8",t.fillRect(0,0,e,e);for(let i=0;i<90;i++){let s=Math.random()*e;t.strokeStyle=`rgba(60,35,20,${Math.random()*.3})`,t.lineWidth=.5+Math.random()*2,t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(e*.3,s+Math.random()*14-7,e*.6,s+Math.random()*14-7,e,s),t.stroke()}Xd(t,e,16,0)},256,n),ZT=$d((n,t)=>{n.fillStyle="#cfcfcf",n.fillRect(0,0,t,t);for(let e=0;e<8;e++)for(let i=-1;i<5;i++){let s=t/4,r=t/8,o=190+Math.random()*55|0;n.fillStyle=`rgb(${o},${o},${o})`,n.fillRect(i*s+e%2*s/2+1.5,e*r+1.5,s-3,r-3)}Xd(n,t,34,0)}),bl=$d((n,t)=>{n.fillStyle="#e4e4e4",n.fillRect(0,0,t,t),Xd(n,t,44,0)}),Ss=n=>new vn({vertexColors:!0,...n}),sb=new Br,Wd=(n,t)=>{let e=sb.load(new URL(`tex/${n}.webp`,document.baseURI).href);return e.wrapS=e.wrapT=zi,e.anisotropy=8,t&&(e.colorSpace=Nn),e},Hd=(n,t=1)=>({map:Wd(n,!0),normalMap:Wd(n+"_n"),normalScale:new St(t,t)}),Ys={wood:Ss({...Hd("planks",1.2),roughness:.74}),stone:Ss({...Hd("blocks",1.5),roughness:.88}),tile:Ss({...Hd("tile",1.6),roughness:.62,side:kn}),rock:Ss({map:bl,normalMap:Wd("rock_n"),normalScale:new St(1.6,1.6),roughness:.92}),metal:Ss({map:bl,metalness:.92,roughness:.3}),gold:Ss({metalness:.85,roughness:.27,emissive:7029768,emissiveIntensity:.75}),cloth:Ss({map:bl,roughness:.95,side:kn}),paint:Ss({roughness:.48}),leaf:Ss({map:bl,roughness:.88,side:kn}),scale:Ss({bumpMap:bl,bumpScale:2,roughness:.36,metalness:.15}),glow:new es({vertexColors:!0})},Yh=new vn({map:ib(3),color:5913126,roughness:.55}),qh=new ce,rb=new en,ob=new Cn,ab=new ci,lb=new Y,n0=new Y,i0={stone:.62,wood:.7,rock:.5};function cb(n,t){let e=n.attributes.position,i=n.attributes.normal,s=n.attributes.uv;for(let r=0;r<e.count;r+=3){let o=Math.abs(i.getX(r)+i.getX(r+1)+i.getX(r+2)),a=Math.abs(i.getY(r)+i.getY(r+1)+i.getY(r+2)),l=Math.abs(i.getZ(r)+i.getZ(r+1)+i.getZ(r+2));for(let c=r;c<r+3;c++)a>o&&a>l?s.setXY(c,e.getX(c)*t,e.getZ(c)*t):o>l?s.setXY(c,e.getZ(c)*t,e.getY(c)*t):s.setXY(c,e.getX(c)*t,e.getY(c)*t)}}var hb=(n,t,e)=>{let i=n.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,i.getX(s)*t,i.getY(s)*e);return n},Xe=class{constructor(){this.p={}}add(t,e,i,s=0,r=0,o=0,a=[0,0,0],l=1){let c=e.index?e.toNonIndexed():e.clone();for(let d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);let h=c.attributes.position.count,u=new Float32Array(h*3);qh.set(i);for(let d=0;d<h;d++){let p=1+(Math.random()-.5)*.02;u[d*3]=qh.r*p,u[d*3+1]=qh.g*p,u[d*3+2]=qh.b*p}return c.setAttribute("color",new fn(u,3)),c.attributes.uv||c.setAttribute("uv",new fn(new Float32Array(h*2),2)),c.applyMatrix4(rb.compose(lb.set(s,r,o),ob.setFromEuler(ab.set(...a)),Array.isArray(l)?n0.set(...l):n0.set(l,l,l))),i0[t]&&cb(c,i0[t]),(this.p[t]??=[]).push(c),this}shade(t=.5,e=.55,i=1.06){for(let s in this.p)if(s!=="glow")for(let r of this.p[s]){let o=r.attributes.position,a=r.attributes.color;for(let l=0;l<o.count;l++){let c=t+(i-t)*Math.min(1,Math.max(0,o.getY(l)/e));a.setXYZ(l,a.getX(l)*c,a.getY(l)*c,a.getZ(l)*c)}}return this}geo(){return Object.fromEntries(Object.entries(this.p).map(([t,e])=>[t,Qm(e)]))}build(){return Zr(this.geo())}};function Zr(n,t=!0){let e=new Mn;for(let i in n){let s=new Ze(n[i],Ys[i]);s.castShadow=t&&i!=="glow",s.receiveShadow=i!=="glow",e.add(s)}return e}var _e=(n,t,e)=>new mi(n,t,e),Be=(n,t,e,i=10)=>new Bn(n,t,e,i),Hi=(n,t,e=10)=>new is(n,t,e),Je=(n,t=12,e=9)=>new gi(n,t,e),ws=(n,t=0)=>new Vi(n,t),Yr=(n,t,e=14)=>hb(new is(n,t,Math.max(e,6)),Math.max(1,n*3.2),Math.max(.5,t*1.1)),qd=(n,t,e)=>{let i=new Gs;i.moveTo(-n/2,0),i.lineTo(0,t),i.lineTo(n/2,0),i.closePath();let s=new Ho(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s};function ni(n,t,e=26,i=10){let s=new Go(n.map(h=>new Y(...h))),r=s.computeFrenetFrames(e),o=[],a=[],l=[];for(let h=0;h<=e;h++){let u=h/e,d=s.getPoint(u),p=u*(t.length-1),m=Math.min(t.length-2,Math.floor(p)),S=Xs.lerp(t[m],t[m+1],Xs.smoothstep(p-m,0,1));for(let x=0;x<=i;x++){let g=x/i*Math.PI*2,M=Math.cos(g)*S,T=Math.sin(g)*S;if(o.push(d.x+M*r.normals[h].x+T*r.binormals[h].x,d.y+M*r.normals[h].y+T*r.binormals[h].y,d.z+M*r.normals[h].z+T*r.binormals[h].z),l.push(x/i*2,u*6),h<e&&x<i){let w=h*(i+1)+x;a.push(w,w+1,w+i+1,w+1,w+i+2,w+i+1)}}}let c=new rn;return c.setAttribute("position",new Ce(o,3)),c.setAttribute("uv",new Ce(l,2)),c.setIndex(a),c.computeVertexNormals(),c}var r0={},ii=(n,t)=>Zr(r0[n]??=t().geo()),o0=(n,t)=>Zr(r0[n]??=t().shade().geo()),ub=[0,12618325,14866109,12174031],db=[0,"wood","stone","stone"],fb=[0,11887418,6259860,4216954],a0=(n,t)=>o0(n+t,()=>{let e=new Xe,i=ub[t],s=db[t],r=fb[t],o=t===3?"gold":"wood",a=t===3?15909194:7029795,l=16767370;e.add("stone",Be(1.02,1.12,.14,24),13616814,0,.07);{e.add("wood",Be(.025,.03,.62,6),5912608,Math.sin(2.2)*.92,.44,Math.cos(2.2)*.92).add("metal",_e(.1,.13,.1),3817285,Math.sin(2.2)*.92,.78,Math.cos(2.2)*.92).add("glow",_e(.07,.09,.105),l,Math.sin(2.2)*.92,.78,Math.cos(2.2)*.92);for(let h=0;h<3+t;h++)e.add(h%2?"wood":"stone",h%2?_e(.16,.15,.16):Be(.07,.08,.15,9),h%2?12159573:10127986,Math.sin(3.6+h*.27)*.88,.21,Math.cos(3.6+h*.27)*.88,[0,h,0])}if(n==="warehouse"){let c=.62+t*.12;for(let h of[-.62,.62])for(let u of[-.47,.47])e.add("wood",_e(.07,c,.07),6241570,h,.14+c/2,u);e.add("wood",_e(1.3,.06,.06),6241570,0,.14+c,.48).add("glow",_e(.13,.13,.02),l,-.38,c*.8,.485).add("glow",_e(.13,.13,.02),l,.38,c*.8,.485),e.add(s,_e(1.25,c,.95),i,0,.14+c/2).add("tile",qd(1.5,.5,1.15),r,0,.14+c,0,[0,Math.PI/2,0]).add("wood",_e(.42,.5,.05),5912608,0,.4,.49).add(o,_e(.5,.06,.07),a,0,.67,.5);for(let h=0;h<t;h++)e.add("wood",_e(.24,.24,.24),12618318,.62+h%2*.22,.26+(h>1?.24:0),.52-h%2*.2,[0,h,0]);t>1&&e.add("stone",Be(.2,.22,c+.5),i,-.62,.14+(c+.5)/2,-.3).add("tile",Yr(.28,.34),r,-.62,c+.8,-.3)}else if(n==="mine")e.add("rock",ws(.78,1),8221800,-.05,.42,-.25,[.3,.5,0],[1,.85+t*.12,.8]).add("rock",ws(.45,1),9142901,.55,.3,-.2).add("wood",_e(.1,.62,.1),7029795,-.25,.42,.42).add("wood",_e(.1,.62,.1),7029795,.25,.42,.42).add("wood",_e(.72,.1,.14),8147504,0,.76,.42).add("paint",_e(.42,.56,.06),1380623,0,.4,.38),e.add("metal",_e(.05,.03,.7),8028812,-.1,.16,.72).add("metal",_e(.05,.03,.7),8028812,.1,.16,.72).add("metal",_e(.3,.2,.34),5858159,0,.3,.72).add("rock",ws(.13),t===3?15909194:t===2?11122630:10129280,0,.43,.72),t>1&&e.add("stone",Be(.17,.2,.9),12170924,-.68,.55,.1).add("tile",Yr(.26,.3),r,-.68,1.13,.1),t>2&&e.add("gold",ws(.12),15909194,.5,.68,.1).add("gold",ws(.09),15909194,.28,.95,-.1).add("glow",Je(.06),l,0,.66,.52);else if(n==="market"){for(let c=0;c<1+t;c++){let h=(c-t/2)*.85,u=Math.sin(h)*.62,d=Math.cos(h)*.55-.25;e.add("wood",_e(.5,.24,.34),10119740,u,.27,d,[0,h,0]);for(let p of[-.22,.22])e.add("wood",Be(.02,.02,.6,5),7029795,u+Math.cos(h)*p,.44,d-Math.sin(h)*p);for(let p=0;p<4;p++)e.add("cloth",_e(.14,.03,.46),p%2?15985364:[12729134,3112330,14194222,8011676][c],u+Math.cos(h)*(p-1.5)*.14,.75,d-Math.sin(h)*(p-1.5)*.14,[.25,h,0]);for(let p=0;p<4;p++)e.add("paint",Je(.055,7,5),[12597547,15051067,7317583,14250030][(p+c)%4],u+Math.cos(h)*(p-1.5)*.11,.43,d-Math.sin(h)*(p-1.5)*.11)}e.add(s,Be(.24,.28,.3+t*.3,8),i,0,.29+t*.15,-.55).add(o,Je(.12),a,0,.52+t*.3,-.55)}else if(n==="academy"){let c=.7+t*.22;e.add(s,Be(.55,.6,c,8),i,0,.14+c/2).add(s,Be(.38,.42,.4,8),i,0,c+.32).add(t===3?"gold":"wood",new gi(.42,14,8,0,6.3,0,1.6),t===3?15909194:r,0,c+.5).add(o,Be(.02,.02,.3,5),a,0,c+1.05);for(let h=0;h<5;h++){let u=h*1.256;e.add("glow",_e(.1,.2,.03),l,Math.sin(u)*.565,.5,Math.cos(u)*.565,[0,u,0])}e.add("paint",_e(.34,.05,.24),16183260,.55,.2,.55,[0,.6,0]).add("paint",_e(.3,.05,.2),10238770,.55,.25,.55,[0,.9,0])}else if(n==="treasury"){let c=.5+t*.14;e.add(s,Be(.68,.74,c,6),i,0,.14+c/2).add("tile",Yr(.82,.5,6),r,0,.39+c).add(t===1?"metal":"gold",Be(.22,.22,.08,14),t===1?9082016:15909194,0,.44,.62,[Math.PI/2,0,0]);for(let h=0;h<4+t*5;h++)e.add("gold",Be(.075,.075,.03,10),15909194,.6+Math.random()*.3,.16+h*.012,.35+Math.random()*.35,[Math.random()*.4,0,Math.random()*.4]);t>2&&e.add("gold",ws(.14),16765534,0,.75+c,0)}else{let c=.8+t*.3;e.add(s,_e(.95,c,.85),i,0,.14+c/2);for(let[h,u]of[[-.52,-.46],[.52,-.46],[-.52,.46],[.52,.46]].slice(0,t===1?2:4))e.add(s,Be(.21,.25,c+.35,9),i,h,.14+(c+.35)/2,u).add("tile",Yr(.3,.5,9),r,h,c+.72,u).add(o,Je(.045),a,h,c+.99,u);for(let h=0;h<4;h++)e.add(s,_e(.16,.14,.86),i,-.36+h*.24,c+.2);e.add("wood",_e(.32,.46,.05),4927004,0,.37,.44).add("glow",_e(.09,.2,.02),l,-.25,c*.75,.44).add("glow",_e(.09,.2,.02),l,.25,c*.75,.44),t>2&&e.add(s,Be(.24,.28,.9,9),i,0,c+.55).add("gold",Hi(.34,.6,9),15909194,0,c+1.28)}return e}),l0=()=>ii("plot",()=>{let n=new Xe;n.add("stone",Be(.98,1.04,.08,16),10260338,0,.04);for(let[t,e]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])n.add("wood",Be(.03,.04,.34,5),9068344,t,.2,e);for(let t of[0,1,2,3])n.add("cloth",_e(1.2,.015,.015),15260864,Math.sin(t*Math.PI/2)*.6,.3,Math.cos(t*Math.PI/2)*.6,[0,t*Math.PI/2,0]);return n}),Zs=n=>ii("r"+n,()=>{let t=new Xe;if(n==="wood")t.add("wood",Be(.1,.1,.5,9),10512952,0,.1,.1,[0,0,1.57]).add("wood",Be(.1,.1,.5,9),9658415,0,.1,-.1,[0,0,1.57]).add("wood",Be(.1,.1,.5,9),11368e3,0,.27,0,[0,0,1.57]);else if(n==="stone")t.add("rock",ws(.2,0),10988978,-.06,.15,0,[.3,.2,0]).add("rock",ws(.13,0),9410204,.16,.1,.08);else if(n==="iron"){let e=_e(.42,.12,.17);t.add("metal",e,8230836,0,.07,.1).add("metal",e,8230836,0,.07,-.1).add("metal",e,9217730,0,.2,0)}else t.add("paint",Je(.2,12,8),13865023,0,.13,0,[0,0,0],[1.25,.7,.8]).add("paint",_e(.03,.02,.22),15781776,-.09,.27,0,[0,.5,0]).add("paint",_e(.03,.02,.22),15781776,.06,.27,0,[0,.5,0]);return t}),Yd=()=>ii("coin",()=>new Xe().add("gold",Be(.14,.14,.035,18),16106577).add("gold",new Ei(.12,.015,5,18),16768646,0,.02,0,[1.57,0,0]));function ea(n,t){let e=n+t,i=ii("b"+e,()=>{let o=new Xe,a=n==="soldier";return o.add(a?"metal":"cloth",Be(.085,.135,.3,9),a?10135220:t,0,.33).add("cloth",Be(.137,.15,.08,9),t,0,.2).add("paint",Je(.095,12,9),15317389,0,.57),a&&o.add("metal",new gi(.108,12,7,0,6.3,0,1.55),12108751,0,.59).add("cloth",Hi(.035,.15,6),t,0,.74).add("wood",Be(.012,.012,.8,5),8016432,.17,.4,.05).add("metal",Hi(.035,.13,6),14015974,.17,.86,.05).add("paint",Be(.12,.12,.03,14),t,-.16,.34,.06,[1.57,0,.5]).add("gold",Je(.03,7,5),15909194,-.17,.34,.085),o.add("cloth",ni([[.09,.45,0],[.16,.36,.03],[.15,.28,.1]],[.04,.035,.03],8,6),a?8161172:t).add("cloth",ni([[-.09,.45,0],[-.16,.36,.03],[-.15,.3,.08]],[.04,.035,.03],8,6),a?8161172:t).add("wood",Be(.139,.145,.03,12),4861724,0,.25).add("paint",Je(.011,5,4),2102544,.035,.585,.09).add("paint",Je(.011,5,4),2102544,-.035,.585,.09),a?o.add("cloth",ni([[0,.48,-.08],[0,.3,-.17],[0,.14,-.22]],[.07,.11,.13],8,6),t,0,0,0,[0,0,0],[1,1,.55]):o.add("cloth",Hi(.13,.1,10),n==="worker"?14268518:8079914,0,.67).add("paint",Je(.04,6,5),15317389,.13,.34,.05).add("paint",Je(.04,6,5),15317389,-.13,.34,.05),o}),s=new Mn;s.add(i);let r=[-1,1].map(o=>{let a=ii("leg",()=>new Xe().add("cloth",Be(.04,.045,.2,6),4863784,0,-.1).add("paint",_e(.075,.05,.13),3021840,0,-.185,.02));return a.position.set(o*.06,.2,0),s.add(a),a});return s.userData.walk=(o,a)=>{let l=a?Math.sin(o*15)*.75:0;r[0].rotation.x=l,r[1].rotation.x=-l,i.position.y=a?Math.abs(Math.sin(o*15))*.045:0,i.rotation.x=a?.13:0},s}function Zd(n,t){let{d:e,d2:i}=In[t],s=new Mn,r="d"+n+t;if(!n)return s.add(ii(r,()=>{let m=new Xe().add("scale",Je(.42,18,14),i,0,.5,0,[0,0,0],[1,1.32,1]);for(let S=0;S<12;S++){let x=S*2.4,g=-.7+S*.125,M=Math.sqrt(1-g*g);m.add("scale",Je(.085,7,5),e,Math.cos(x)*M*.39,.5+g*.52,Math.sin(x)*M*.39)}return m})),s.userData.anim=m=>{let S=Math.max(0,Math.sin(m*.9)-.8)*5;s.rotation.z=Math.sin(m*22)*.07*S},s;let o=n>1,a=n===3,l=new ce(e).multiplyScalar(.6).getHex(),c=a?16106577:15392708,h=a?"gold":"paint",u=ii(r+"b",()=>{let m=new Xe;m.add("scale",ni(o?[[0,.95,.95],[0,.75,.35],[0,.7,-.3],[0,.5,-1],[.25,.22,-1.7],[.75,.12,-2.1]]:[[0,.75,.45],[0,.5,.15],[0,.45,-.25],[.1,.25,-.7],[.35,.12,-1]],o?[.2,.34,.4,.24,.11,.02]:[.2,.34,.33,.14,.02]),e),m.add("scale",Je(1,14,10),i,0,o?.62:.42,o?.12:0,[o?.1:.3,0,0],o?[.3,.33,.55]:[.27,.3,.3]);for(let x of[-1,1])for(let g of o?[.4,-.4]:[.18,-.22]){let M=o?.62:.36;m.add("scale",ni([[x*.2,M,g],[x*.36,M*.55,g+.1],[x*.32,.05,g-.02]],o?[.18,.12,.07]:[.13,.1,.07],10,8),e).add("scale",Je(.1,8,6),l,x*.32,.05,g+.06,[0,0,0],[1,.55,1.5])}let S=o?12:5;for(let x=0;x<S;x++){let g=x/S;m.add(h,Hi(.055*(1.4-g),.2*(1.5-g)*(a?1.4:1),5),c,0,o?1.1-g*.8-Math.max(0,.15-g):.82-g*.55,o?.55-g*1.75:.1-g*.75,[-.5,0,0])}return m}),d=new Mn;d.add(ii(r+"h",()=>{let m=new Xe,S=o?1:1.12;o&&m.add("scale",ni([[0,-.55,-.18],[0,-.2,.06],[0,.05,.06]],[.2,.16,.15],10,9),e),m.add("scale",Je(.23*S,14,10),e,0,.08,.1,[0,0,0],[.95,.85,1.1]).add("scale",Je(.16,12,8),e,0,.02,.36,[.1,0,0],[.85,.55,1.35]).add("scale",Je(.14,10,7),i,0,-.05,.3,[0,0,0],[.8,.35,1.3]);for(let x of[-1,1])m.add("paint",Je(o?.06:.085,9,7),16774084,x*.15,.15,.22).add("paint",Je(o?.032:.05,7,6),1709072,x*.175,.155,.265).add(h,ni([[x*.1,.22,0],[x*.17,.4,-.12],[x*.15,.55,-.32]].map(g=>o?g:[g[0],.22+(g[1]-.22)*.5,g[2]*.5]),a?[.075,.05,.008]:[.055,.035,.008],8,6),c).add("paint",Je(.022,5,4),2758418,x*.055,.07,.545);return a&&m.add("gold",Hi(.05,.3,5),c,0,.36,.02,[-.35,0,0]),m})),d.position.set(0,o?1.42:.92,o?1.1:.5),s.add(u,d);let p=[-1,1].map(m=>{let S=new Mn;return S.add(ii(r+"w"+m,()=>{let x=new Xe,g=o?a?2:1.6:.6,M=new Gs;M.moveTo(0,.1),M.quadraticCurveTo(g*.4,g*.32,g,g*.16),M.quadraticCurveTo(g*.82,-g*.06,g*.78,-g*.36),M.quadraticCurveTo(g*.6,-g*.16,g*.48,-g*.42),M.quadraticCurveTo(g*.3,-g*.18,g*.16,-g*.36),M.lineTo(0,-.12);let T=new Xa(M,10);T.rotateX(-Math.PI/2),m<0&&T.scale(-1,1,1),T.computeVertexNormals(),x.add("cloth",T,i);for(let[w,D]of[[g,-g*.16],[g*.78,g*.36],[g*.48,g*.42]])x.add("scale",ni([[0,0,0],[m*w*.5,.06,D*.3-g*.12],[m*w,0,D]],[.05,.035,.012],9,6),e);return x})),S.position.set(m*.16,o?.98:.66,o?.15:0),s.add(S),S});return s.userData.anim=(m,S)=>{let x=S?Math.sin(m*9)*.75:Math.sin(m*1.6)*.06;p.forEach((g,M)=>{let T=M?1:-1;g.rotation.z=T*(S?.15+x:.95+x),g.rotation.y=T*(S?0:-.35)}),d.rotation.y=S?0:Math.sin(m*.7)*.4,d.rotation.x=Math.sin(m*1.6)*.05,u.scale.y=1+Math.sin(m*1.6)*.012},s.scale.setScalar([0,.85,.85,1.12][n]),s.userData.mouth=d,s}var c0=n=>{let t=In[n].c,e=new Xe,i=5.1,s=22;for(let r=0;r<s;r++){let o=r/s*Math.PI*2;if(Math.abs(Math.atan2(Math.sin(o),Math.cos(o)))<.2)continue;let l=Math.sin(o)*i,c=Math.cos(o)*i;e.add("stone",_e(1.5,.62,.26),14537402,l,.28,c,[0,o,0]);for(let h of[-.5,0,.5])e.add("stone",_e(.26,.16,.28),15129798,l+Math.cos(o)*h,.66,c-Math.sin(o)*h,[0,o,0]);r%4===2&&e.add("stone",Be(.36,.42,1.15,10),14076592,l,.5,c).add("tile",Yr(.5,.55,10),t,l,1.35,c).add("gold",Je(.05,7,5),15909194,l,1.65,c)}for(let r of[-1,1])e.add("stone",Be(.38,.44,1.45,10),14076592,r*.95,.7,i).add("tile",Yr(.52,.62,10),t,r*.95,1.72,i).add("gold",Je(.055,7,5),15909194,r*.95,2.06,i);return e.add("wood",_e(1.3,.14,.3),7029795,0,1.15,i),e.shade(.55,.5).build()},h0=()=>ii("nest",()=>{let n=new Xe().add("rock",Be(1.15,1.5,.8,9),8747884,0,.3);for(let t=0;t<26;t++){let e=t/26*6.28;n.add("wood",Be(.035,.05,.8,5),t%3?9069112:11042378,Math.sin(e)*.88,.74+t%3*.08,Math.cos(e)*.88,[1.5,e+1.57+(t%5-2)*.14,0])}return n}),Jd=n=>{let t=new Xe;t.add("cloth",Hi(.62,.8,6),n,-.75,.4,-.2).add("cloth",Hi(.2,.28,6),15786688,-.75,.8,-.2);for(let e=0;e<7;e++)t.add("rock",ws(.08),8222315,Math.sin(e*.9)*.28,.04,Math.cos(e*.9)*.28);for(let e=0;e<3;e++)t.add("wood",Be(.04,.05,.42,6),5912608,0,.1,0,[1.35,e*2.1,0]);return t.build()},u0=()=>ii("inf",()=>new Xe().add("cloth",qd(.95,.7,1.1),16052196,0,0).add("cloth",_e(.09,.34,.02),12729134,0,.3,.57).add("cloth",_e(.28,.09,.02),12729134,0,.33,.572)),Kd=n=>ii("horse"+n,()=>{let t=new Xe().add("scale",Je(.2,10,8),n,0,.42,0,[0,0,0],[.8,.85,1.5]).add("scale",ni([[0,.5,.2],[0,.72,.34],[0,.78,.4]],[.11,.08,.08],8,8),n).add("scale",Je(.085,8,6),n,0,.76,.48,[.6,0,0],[.8,.8,1.6]).add("cloth",_e(.03,.24,.16),2891028,0,.72,.27,[.6,0,0]).add("cloth",ni([[0,.5,-.28],[0,.4,-.38],[0,.2,-.38]],[.03,.05,.01],6,6),2891028);for(let[e,i]of[[-.09,.18],[.09,.18],[-.09,-.2],[.09,-.2]])t.add("scale",Be(.035,.03,.34,6),n,e,.17,i);return t}),d0=n=>{let t=new Mn;t.add(new Xe().add("wood",Be(.035,.05,1.9,6),7029795,0,.95).add("gold",Je(.07,8,6),15909194,0,1.94).build());let e=new Xe().add("cloth",new xs(.75,.45,8,2),n,.4,1.65).build();t.add(e);let i=e.children[0].geometry.attributes.position,s=i.array.slice();return t.userData.anim=r=>{for(let o=0;o<i.count;o++)i.setZ(o,s[o*3+2]+Math.sin(r*5-s[o*3]*7)*.09*s[o*3]);i.needsUpdate=!0},t},pb=(n,t,e,i)=>{let s=new is(n,t,e*2,3,!0),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=Math.atan2(r.getZ(o),r.getX(o)),l=r.getY(o),c=.5-l/t,h=1+(Math.round(a/Math.PI*e)%2?-.2:.16)*c+Math.sin(a*5+i)*.07;r.setX(o,r.getX(o)*h),r.setZ(o,r.getZ(o)*h),r.setY(o,l-Math.max(0,c)*.1*(Math.round(a/Math.PI*e)%2?0:1))}return s.computeVertexNormals(),s},f0=(n,t)=>{let e=new Vi(n,t);return e.deleteAttribute("uv"),e.deleteAttribute("normal"),e0(e,.001)},mb=(n,t)=>{let e=f0(n,5),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s)/n,o=i.getY(s)/n,a=i.getZ(s)/n,l=1+Math.sin(r*6+t)*Math.cos(a*7+t*2)*.1+Math.sin(o*15+r*13+t)*Math.cos(a*14+o*6)*.085;i.setXYZ(s,i.getX(s)*l,i.getY(s)*l,i.getZ(s)*l)}return e.computeVertexNormals(),e},p0=()=>{let n=f0(1,5),t=n.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),o=t.getZ(i),a=.8+Math.abs(Math.sin(s*2.3+1)*Math.cos(r*3.1)*.3)+Math.sin(o*5+s*4)*.07;t.setXYZ(i,s*a,r*a,o*a)}n.computeVertexNormals();{let i=new Float32Array(t.count*2);for(let s=0;s<t.count;s++)i[s*2]=t.getX(s)+t.getY(s)*.4,i[s*2+1]=t.getZ(s)+t.getY(s)*.6;n.setAttribute("uv",new fn(i,2))}let e=new Float32Array(t.count*3);for(let i=0;i<t.count;i++){let s=.55+.5*Math.max(0,t.getY(i));e.set([s*.92,s*.88,s*.82],i*3)}return n.setAttribute("color",new fn(e,3)),n},Sl=n=>{let t=new Xe;if(n==="pine"){t.add("wood",Be(.05,.1,.6,7),8016692,0,.25);for(let e=0;e<6;e++){let i=e/5;t.add("leaf",pb(.5-i*.37,.5-i*.1,9-e,e*2),[2906677,3236922,3632704,4028230,4489292,5081684][e],0,.52+e*.22,0,[0,e*.7,0])}return t.shade(.42,1.2,1.15).geo()}if(n==="palm"){t.add("wood",ni([[0,0,0],[.08,.6,0],[.24,1.15,0]],[.085,.06,.05],12,8),11043930);for(let e=0;e<9;e++){let i=e*.7,s=ni([[.24,1.15,0],[.24+Math.cos(i)*.38,1.32,Math.sin(i)*.38],[.24+Math.cos(i)*.72,1,Math.sin(i)*.72]],[.02,.1,.005],10,5);s.scale(1,1,1),t.add("leaf",s,e%2?6000447:4947768)}return t.shade(.7,.8).geo()}return t.add("wood",ni([[0,0,0],[.02,.35,.01],[-.02,.7,0]],[.11,.075,.05],8,8),8413247),[[0,.92,0,.42],[.29,.74,.1,.28],[-.27,.77,-.1,.27],[.05,.72,-.29,.25],[-.06,.7,.28,.25],[.13,1.18,-.05,.25]].forEach(([e,i,s,r],o)=>t.add("leaf",mb(r,o*3+(n==="oak2"?9:0)),(n==="oak2"?[12092986,12883263,11040308,11566134,12422204,13475914]:[6262587,7051842,5670198,5406771,6459197,7907148])[o],e,i,s)),t.shade(.35,1.15,1.12).geo()},Zh=(n,t)=>o0("house"+n+t,()=>new Xe().add("wood",_e(.74,.05,.05),6241570,0,.45,.28).add("wood",_e(.05,.45,.05),6241570,-.35,.22,.275).add("wood",_e(.05,.45,.05),6241570,.35,.22,.275).add("stone",_e(.7,.45,.55),n,0,.22).add("tile",qd(.72,.36,.82),t,0,.45,0,[0,Math.PI/2,0]).add("wood",_e(.14,.26,.02),5912608,0,.14,.285).add("glow",_e(.1,.1,.02),16767370,.2,.28,.285).add("stone",_e(.1,.3,.1),10129280,.2,.72,-.12)),jd=()=>{let n=new Mn;n.add(new Xe().add("stone",Be(.34,.55,1.5,9),15327954,0,.75).add("tile",Yr(.45,.5,9),10238770,0,1.74).add("wood",_e(.2,.36,.03),5912608,0,.2,.53).build());let t=new Xe;for(let i=0;i<4;i++){let s=i*Math.PI/2;t.add("wood",_e(.05,1.15,.04),8016432,Math.sin(s)*.58,Math.cos(s)*.58,0,[0,0,-s]).add("cloth",_e(.26,.85,.02),16051416,Math.sin(s)*.68+Math.cos(s)*.15,Math.cos(s)*.68-Math.sin(s)*.15,0,[0,0,-s])}let e=t.build();return e.position.set(0,1.45,.52),n.add(e),n.userData.blades=e,n},m0=()=>ii("sheep",()=>{let n=new Xe().add("leaf",ws(.2,1),16184040,0,.26,0,[0,0,0],[.9,.85,1.25]).add("paint",Je(.09,8,6),3813418,0,.32,.27,[.3,0,0],[.8,.9,1.2]);for(let[t,e]of[[-.08,.12],[.08,.12],[-.08,-.12],[.08,-.12]])n.add("paint",Be(.022,.022,.14,5),3813418,t,.07,e);return n}),g0=()=>ii("camel",()=>{let t=new Xe().add("scale",Je(.22,10,8),13212251,0,.58,0,[0,0,0],[.8,.8,1.5]).add("scale",Je(.13,8,6),13212251,0,.78,0,[0,0,0],[.8,1.1,1]).add("scale",ni([[0,.58,.28],[0,.55,.45],[0,.85,.52],[0,.92,.56]],[.1,.07,.06,.07],10,7),13212251).add("scale",Je(.075,8,6),13212251,0,.92,.63,[.2,0,0],[.8,.8,1.5]).add("cloth",_e(.36,.05,.3),12071466,0,.72,0);for(let[e,i]of[[-.1,.2],[.1,.2],[-.1,-.22],[.1,-.22]])t.add("scale",Be(.035,.03,.48,6),13212251,e,.24,i);return t}),x0=n=>{let t=new Gs;t.moveTo(-.38,0),t.quadraticCurveTo(-.34,.9,0,1.25),t.quadraticCurveTo(.34,.9,.38,0),t.lineTo(.3,-.9),t.lineTo(-.3,-.9),t.closePath();let e=new Ho(t,{depth:.35,bevelEnabled:!1});e.rotateX(Math.PI/2);let i=new xs(.95,.85,6,4),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.22*(1-(s.getX(r)/.48)**2));return i.computeVertexNormals(),new Xe().add("wood",e,8015404,0,.38,0).add("wood",_e(.55,.22,.4),9396278,0,.45,-.65).add("wood",Be(.03,.045,1.7,6),7029795,0,1.15,.1).add("cloth",i,15985364,0,1.3,.12).add("cloth",_e(.95,.14,.02),n,0,1.3,.36).add("cloth",Hi(.09,.28,4),n,.12,2.02,.1,[0,0,-1.57]).build()},v0=()=>ii("whale",()=>new Xe().add("scale",ni([[0,.05,1],[0,.15,.5],[0,.12,-.2],[0,.1,-.9],[0,.35,-1.4]],[.12,.48,.5,.2,.05],20,12),4023424).add("scale",Je(.4,12,8),14674412,0,-.08,.35,[0,0,0],[.9,.7,1.8]).add("scale",Je(.3,8,6),4023424,.2,.38,-1.5,[0,.5,.3],[1,.15,.5]).add("scale",Je(.3,8,6),4023424,-.2,.38,-1.5,[0,-.5,-.3],[1,.15,.5]).add("paint",Je(.04,6,5),1380623,.42,.2,.6).add("paint",Je(.04,6,5),1380623,-.42,.2,.6)),_0=()=>{let n=new Xe,t=12;for(let e=0;e<t;e++){let i=new gi(1,3,14,e/t*6.2832,6.2832/t);n.add("cloth",i,e%2?15315260:12071466,0,2.2,0,[0,0,0],[1,1.15,1])}for(let[e,i]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])n.add("wood",Be(.012,.012,.9,4),3811868,e*1.5,.8,i*1.5,[i*.6,0,-e*.6]);return n.add("wood",_e(.46,.34,.46),11040834,0,.3).build()},s0=new qa({color:10478847,roughness:.04,metalness:0,emissive:3121112,emissiveIntensity:.7,flatShading:!0,clearcoat:1}),Qd=()=>{let n=new Mn,t=new Ze(new Bn(.2,.34,.14,8),s0),e=new Ze(new is(.34,.42,8).rotateX(Math.PI),s0);return t.position.y=.07,e.position.y=-.21,n.add(t,e),n.traverse(i=>{i.castShadow=!0}),n},tf=()=>ii("gwall",()=>{let n=new Xe,t=5.1,e=22;for(let i=0;i<e;i++){let s=i/e*Math.PI*2;if(Math.abs(Math.atan2(Math.sin(s),Math.cos(s)))<.2)continue;let r=Math.sin(s)*t,o=Math.cos(s)*t;n.add("gold",_e(1.54,.66,.31),15315516,r,.3,o,[0,s,0]);for(let a of[-.5,0,.5])n.add("gold",_e(.29,.2,.33),16107866,r+Math.cos(s)*a,.7,o-Math.sin(s)*a,[0,s,0]);i%4===2&&n.add("gold",Be(.4,.46,1.18,14),15777096,r,.52,o)}return n}),gb=(n,t,e=.085)=>{n.add("gold",new Ei(e,.016,6,18),16106577,0,t,0,[1.57,0,0]);for(let i=0;i<6;i++){let s=i/6*6.283;n.add("gold",Hi(.022,.08,5),16106577,Math.sin(s)*e,t+.045,Math.cos(s)*e)}return n};function y0(n,t){let e=ea("villager",n),i=new Xe;return(t==="queen"||t==="prince")&&gb(i,.7,.1),i.add("gold",new Ei(.1,.014,6,18),16106577,0,.46,0,[1.57,0,0]).add("cloth",ni([[0,.47,-.07],[0,.28,-.17],[0,.06,-.24]],[.08,.13,.15],8,8),n,0,0,0,[0,0,0],[1,1,.5]).add("wood",Be(.014,.014,.75,6),8016432,.2,.38,.06).add("gold",Je(.04,10,8),16106577,.2,.78,.06),e.add(i.build()),e.scale.setScalar(1.45),e}var ef=n=>{let t=Kd(15920352),e=new Xe;return e.add("gold",Be(.1,.14,.3,12),15777096,0,.8,-.03).add("gold",new gi(.11,14,10),16107866,0,1.04,-.03).add("cloth",Hi(.05,.22,8),n,0,1.22,-.03).add("wood",Be(.016,.016,1.3,6),8016432,.2,.95,.05).add("metal",Hi(.05,.18,8),15265524,.2,1.68,.05).add("cloth",_e(.34,.2,.02),n,.36,1.42,.05).add("cloth",new Bn(.2,.27,.26,12,1,!0),n,0,.42,0,[0,0,0],[.95,1,1.5]),t.add(e.build()),t.scale.setScalar(1.35),t};var El={};og(El,{ambient:()=>rf,on:()=>ss,play:()=>pe,toggle:()=>sf,unlock:()=>Kr});var hn,Jr,Tl,wl=null,ss=!0;try{ss=localStorage.getItem("dk-sound")!=="0"}catch{}function sf(){ss=!ss;try{localStorage.setItem("dk-sound",ss?"1":"0")}catch{}return ss}function Kr(){if(!hn){hn=new(window.AudioContext||window.webkitAudioContext),Jr=hn.createGain(),Jr.gain.value=.32,Jr.connect(hn.destination);{let t=hn.sampleRate*1.6|0,e=hn.createBuffer(2,t,hn.sampleRate);for(let r=0;r<2;r++){let o=e.getChannelData(r);for(let a=0;a<t;a++)o[a]=(Math.random()*2-1)*(1-a/t)**3}let i=hn.createConvolver(),s=hn.createGain();i.buffer=e,s.gain.value=.22,Jr.connect(i).connect(s).connect(hn.destination)}Tl=hn.createBuffer(1,hn.sampleRate,hn.sampleRate);let n=Tl.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}hn.state==="suspended"&&hn.resume()}function qe(n,t,{t:e=0,to:i=n,type:s="sine",v:r=.5}={}){let o=hn.createOscillator(),a=hn.createGain(),l=hn.currentTime+e;o.type=s,o.frequency.setValueAtTime(n,l),o.frequency.exponentialRampToValueAtTime(Math.max(20,i),l+t),a.gain.setValueAtTime(1e-4,l),a.gain.exponentialRampToValueAtTime(r,l+.012),a.gain.exponentialRampToValueAtTime(1e-4,l+t),o.connect(a).connect(Jr),o.start(l),o.stop(l+t+.05)}function ui(n,t,{t:e=0,v:i=.5,to:s=t,q:r=1,type:o="bandpass"}={}){let a=hn.createBufferSource(),l=hn.createBiquadFilter(),c=hn.createGain(),h=hn.currentTime+e;a.buffer=Tl,a.loop=!0,l.type=o,l.Q.value=r,l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(s,h+n),c.gain.setValueAtTime(i,h),c.gain.exponentialRampToValueAtTime(1e-4,h+n),a.connect(l).connect(c).connect(Jr),a.start(h,Math.random()),a.stop(h+n)}var M0=0;function rf({night:n,fire:t}){if(!hn||hn.state!=="running")return;let e=hn.currentTime;if(!wl){if(!Tl)return;let s=(r,o,a)=>{let l=hn.createBufferSource(),c=hn.createBiquadFilter(),h=hn.createGain();return l.buffer=Tl,l.loop=!0,c.type=a,c.frequency.value=r,c.Q.value=o,h.gain.value=0,l.connect(c).connect(h).connect(Jr),l.start(),h.gain};wl={sea:s(420,.4,"lowpass"),wind:s(900,.8,"bandpass"),fire:s(1400,.5,"bandpass")}}let i=ss?1:0;if(wl.sea.setTargetAtTime(i*(.13+Math.sin(e*.55)*.07),e,.3),wl.wind.setTargetAtTime(i*(.025+Math.sin(e*.23)*.015),e,.5),wl.fire.setTargetAtTime(i*Math.min(.3,t*.09)*(.7+Math.random()*.5),e,.06),i&&e>M0)if(M0=e+1.6+Math.random()*5,n>.5)for(let s=0;s<4;s++)qe(4100,.05,{t:s*.09,v:.025});else{let s=2200+Math.random()*1500;for(let r=0;r<3;r++)qe(s,.09,{t:r*.13,to:s*1.3,v:.035})}}var b0={coin:()=>{[1320,1760,2100].forEach((n,t)=>qe(n,.22,{t:t*.07,v:.22,type:"triangle"}))},pick:()=>qe(420,.1,{to:640,v:.22,type:"triangle"}),paper:()=>ui(.16,3800,{v:.18}),thud:()=>{qe(120,.25,{to:45,v:.8}),ui(.2,500,{v:.35})},roar:()=>{qe(150,.9,{to:62,type:"sawtooth",v:.3}),ui(.9,650,{to:200,v:.55,q:.8})},egg:()=>{qe(900,.07,{v:.2}),qe(1200,.07,{t:.1,v:.2})},fire:()=>ui(1,900,{to:300,v:.7,q:.5}),horn:()=>{qe(196,.5,{type:"sawtooth",v:.13}),qe(294,.5,{t:.12,type:"sawtooth",v:.12})},drum:()=>[0,.14,.28].forEach(n=>qe(110,.14,{t:n,to:60,v:.5})),clash:()=>[0,.13,.27,.42,.6].forEach((n,t)=>{ui(.09,5200,{t:n,v:.3,q:6}),qe(1900+t*210,.12,{t:n,v:.1,type:"square"})}),cheer:()=>[523,659,784].forEach((n,t)=>qe(n,.3,{t:t*.08,v:.22,type:"triangle"})),fail:()=>{qe(320,.28,{to:200,type:"triangle",v:.3}),qe(210,.4,{t:.2,to:130,type:"triangle",v:.3})},win:()=>[523,659,784,1047,784,1047].forEach((n,t)=>qe(n,.4,{t:t*.15,v:.28,type:"triangle"})),baa:()=>qe(430,.45,{to:360,type:"sawtooth",v:.1}),camel:()=>qe(140,.5,{to:105,type:"sawtooth",v:.2}),horse:()=>{qe(900,.5,{to:420,type:"sawtooth",v:.08}),ui(.4,1500,{v:.12})},whale:()=>qe(150,1.3,{to:330,v:.4}),boom:()=>{qe(90,1.1,{to:24,v:1}),ui(1.3,700,{v:.9,to:60,q:.4,type:"lowpass"}),ui(.12,3e3,{v:.5})},whoosh:()=>ui(.7,500,{to:1900,v:.35}),hey:()=>{qe(520,.1,{v:.2,type:"triangle"}),qe(780,.16,{t:.1,v:.2,type:"triangle"})},drop:()=>qe(700,.12,{to:260,v:.2}),turn:()=>{qe(587,.16,{v:.25,type:"triangle"}),qe(880,.3,{t:.13,v:.25,type:"triangle"})},splash:()=>{ui(.7,1400,{v:.8,to:300,q:.5}),qe(260,.2,{to:90,v:.3})},crash:()=>{[0,.07,.16,.24].forEach((n,t)=>{ui(.18,700+t*500,{t:n,v:.7,q:1.5}),qe(170-t*22,.16,{t:n,to:60,type:"square",v:.16})})},bonk:()=>{qe(240,.16,{to:90,v:.5}),ui(.08,900,{v:.3})},yelp:()=>{qe(620,.13,{to:1150,type:"triangle",v:.22}),qe(1100,.25,{t:.12,to:640,type:"triangle",v:.2})},creak:()=>qe(130,.45,{to:190,type:"sawtooth",v:.1}),fall:()=>qe(1700,1.1,{to:260,v:.16}),thunder:()=>{ui(.12,5e3,{v:.8}),ui(1.9,420,{t:.06,v:.95,to:55,q:.3,type:"lowpass"}),qe(70,1.4,{t:.06,to:26,v:.7})},rain:()=>ui(5,2600,{v:.2,to:2e3,q:.3}),gem:()=>[1568,2093,2637,3136].forEach((n,t)=>qe(n,.5,{t:t*.09,v:.14})),fanfare:()=>[[392,0],[523,.14],[659,.28],[784,.42]].forEach(([n,t])=>{qe(n,.34,{t,type:"sawtooth",v:.09}),qe(n*1.5,.3,{t,type:"triangle",v:.1})}),tap:()=>qe(500,.045,{v:.1,type:"triangle"})};function pe(n){ss&&hn&&b0[n]&&b0[n]()}var Wi=Uint8Array,na=Uint16Array,xb=Int32Array,S0=new Wi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),w0=new Wi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vb=new Wi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),T0=function(n,t){for(var e=new na(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new xb(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},E0=T0(S0,2),A0=E0.b,_b=E0.r;A0[28]=258,_b[258]=28;var C0=T0(w0,0),yb=C0.b,JT=C0.r,lf=new na(32768);for(an=0;an<32768;++an)Js=(an&43690)>>1|(an&21845)<<1,Js=(Js&52428)>>2|(Js&13107)<<2,Js=(Js&61680)>>4|(Js&3855)<<4,lf[an]=((Js&65280)>>8|(Js&255)<<8)>>1;var Js,an,Al=(function(n,t,e){for(var i=n.length,s=0,r=new na(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new na(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new na(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)a[lf[u]>>l]=c}else for(a=new na(i),s=0;s<i;++s)n[s]&&(a[s]=lf[o[n[s]-1]++]>>15-n[s]);return a}),Cl=new Wi(288);for(an=0;an<144;++an)Cl[an]=8;var an;for(an=144;an<256;++an)Cl[an]=9;var an;for(an=256;an<280;++an)Cl[an]=7;var an;for(an=280;an<288;++an)Cl[an]=8;var an,R0=new Wi(32);for(an=0;an<32;++an)R0[an]=5;var an;var Mb=Al(Cl,9,1);var bb=Al(R0,5,1),of=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},rs=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},af=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Sb=function(n){return(n+7)/8|0},wb=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Wi(n.subarray(t,e))};var Tb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],os=function(n,t,e){var i=new Error(t||Tb[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,os),!e)throw i;return i},Eb=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,d=t.b||0,p=t.l,m=t.d,S=t.m,x=t.n;if(!s||h&&!p)return a?new Wi(0):e.subarray(0,t.b||0);a&&(e=new Wi(s*3));var g=function($){var at=e.length;if($>at){var V=new Wi(Math.max(at*2,$));V.set(e),e=V}};do{if(!p){h=rs(n,u,1);var M=rs(n,u+1,3);if(u+=3,M)if(M==1)p=Mb,m=bb,S=9,x=5;else if(M==2){var E=rs(n,u,31)+257,_=rs(n,u+10,15)+4,A=E+rs(n,u+5,31)+1;u+=14;for(var X=new Wi(A),N=new Wi(19),z=0;z<_;++z)N[vb[z]]=rs(n,u+z*3,7);u+=_*3;for(var Q=of(N),Z=(1<<Q)-1,et=Al(N,Q,1),z=0;z<A;){var it=et[rs(n,u,Z)];u+=it&15;var T=it>>4;if(T<16)X[z++]=T;else{var ht=0,ot=0;for(T==16?(ot=3+rs(n,u,3),u+=2,ht=X[z-1]):T==17?(ot=3+rs(n,u,7),u+=3):T==18&&(ot=11+rs(n,u,127),u+=7);ot--;)X[z++]=ht}}var wt=X.subarray(0,E),ct=X.subarray(E);S=of(wt),x=of(ct),p=Al(wt,S,1),m=Al(ct,x,1)}else os(1);else{var T=Sb(u)+4,w=n[T-4]|n[T-3]<<8,D=T+w;if(D>s){l&&os(0);break}c&&g(d+w),e.set(n.subarray(T,Math.min(D,T+e.length-d)),d),t.b=d+=w,t.p=u=D*8,t.f=h;continue}if(u>o){l&&os(0);break}}c&&g(d+131072);for(var Tt=(1<<S)-1,Gt=(1<<x)-1,Wt=u;;Wt=u){var ht=p[af(n,u)&Tt],me=ht>>4;if(u+=ht&15,u>o){l&&os(0);break}if(ht||os(2),me<256)e[d++]=me;else if(me==256){Wt=u,p=null;break}else{var mt=me-254;if(me>264){var z=me-257,Bt=S0[z];mt=rs(n,u,(1<<Bt)-1)+A0[z],u+=Bt}var qt=m[af(n,u)&Gt],ae=qt>>4;qt||os(3),u+=qt&15;var ct=yb[ae];if(ae>3){var Bt=w0[ae];ct+=af(n,u)&(1<<Bt)-1,u+=Bt}if(u>o){l&&os(0);break}c&&g(d+131072);var Rt=d+mt;if(d<ct){var le=r-ct,We=Math.min(ct,Rt);for(le+d<0&&os(3);d<We;++d)e[d]=i[le+d]}for(;d<Rt;++d)e[d]=e[d-ct]}}t.l=p,t.p=Wt,t.b=d,t.f=h,p&&(h=1,t.m=S,t.d=m,t.n=x)}while(!h&&(c||d<e.length));return d!=e.length&&a?wb(e,0,d):e.subarray(0,d)};var Ab=new Wi(0);var Cb=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&os(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&os(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function ia(n,t){return Eb(n.subarray(Cb(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Rb=typeof TextDecoder<"u"&&new TextDecoder,Ib=0;try{Rb.decode(Ab,{stream:!0}),Ib=1}catch{}var Jh=class extends Za{constructor(t){super(t),this.type=mn,this.outputFormat=Gn,this.part=0}parse(t){let X=Math.pow(2.7182818,2.2),N=null,z=null;function Q(v,f){let y=0;for(let P=0;P<65536;++P)(P==0||v[P>>3]&1<<(P&7))&&(f[y++]=P);let R=y-1;for(;y<65536;)f[y++]=0;return R}function Z(v){for(let f=0;f<16384;f++)v[f]={},v[f].len=0,v[f].lit=0,v[f].p=null}let et={l:0,c:0,lc:0};function it(v,f,y,R,P){for(;y<v;)f=f<<8|Ht(R,P),y+=8;y-=v,et.l=f>>y&(1<<v)-1,et.c=f,et.lc=y}let ht=new Array(59);function ot(v){for(let y=0;y<=58;++y)ht[y]=0;for(let y=0;y<65537;++y)ht[v[y]]+=1;let f=0;for(let y=58;y>0;--y){let R=f+ht[y]>>1;ht[y]=f,f=R}for(let y=0;y<65537;++y){let R=v[y];R>0&&(v[y]=R|ht[R]++<<6)}}function wt(v,f,y,R,P,U){let L=f,nt=0,K=0;for(;R<=P;R++){if(L.value-f.value>y)return!1;it(6,nt,K,v,L);let j=et.l;if(nt=et.c,K=et.lc,U[R]=j,j==63){if(L.value-f.value>y)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");it(8,nt,K,v,L);let st=et.l+6;if(nt=et.c,K=et.lc,R+st>P+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;st--;)U[R++]=0;R--}else if(j>=59){let st=j-59+2;if(R+st>P+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;st--;)U[R++]=0;R--}}ot(U)}function ct(v){return v&63}function Tt(v){return v>>6}function Gt(v,f,y,R){for(;f<=y;f++){let P=Tt(v[f]),U=ct(v[f]);if(P>>U)throw new Error("THREE.EXRLoader: Invalid table entry");if(U>14){let L=R[P>>U-14];if(L.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(L.lit++,L.p){let nt=L.p;L.p=new Array(L.lit);for(let K=0;K<L.lit-1;++K)L.p[K]=nt[K]}else L.p=new Array(1);L.p[L.lit-1]=f}else if(U){let L=0;for(let nt=1<<14-U;nt>0;nt--){let K=R[(P<<14-U)+L];if(K.len||K.p)throw new Error("THREE.EXRLoader: Invalid table entry");K.len=U,K.lit=f,L++}}}return!0}let Wt={c:0,lc:0};function me(v,f,y,R){v=v<<8|Ht(y,R),f+=8,Wt.c=v,Wt.lc=f}let mt={c:0,lc:0};function Bt(v,f,y,R,P,U,L,nt,K){if(v==f){R<8&&(me(y,R,P,U),y=Wt.c,R=Wt.lc),R-=8;let j=y>>R;if(j=new Uint8Array([j])[0],nt.value+j>K)return!1;let st=L[nt.value-1];for(;j-- >0;)L[nt.value++]=st}else if(nt.value<K)L[nt.value++]=v;else return!1;mt.c=y,mt.lc=R}function qt(v){return v&65535}function ae(v){let f=qt(v);return f>32767?f-65536:f}let Rt={a:0,b:0};function le(v,f){let y=ae(v),P=ae(f),U=y+(P&1)+(P>>1),L=U,nt=U-P;Rt.a=L,Rt.b=nt}function We(v,f){let y=qt(v),R=qt(f),P=y-(R>>1)&65535,U=R+P-32768&65535;Rt.a=U,Rt.b=P}function $(v,f,y,R,P,U,L){let nt=L<16384,K=y>P?P:y,j=1,st,xt;for(;j<=K;)j<<=1;for(j>>=1,st=j,j>>=1;j>=1;){xt=0;let lt=xt+U*(P-st),dt=U*j,At=U*st,Pt=R*j,Et=R*st,$t,xe,Ct,Se;for(;xt<=lt;xt+=At){let zt=xt,Qt=xt+R*(y-st);for(;zt<=Qt;zt+=Et){let jt=zt+Pt,Ke=zt+dt,Pe=Ke+Pt;nt?(le(v[zt+f],v[Ke+f]),$t=Rt.a,Ct=Rt.b,le(v[jt+f],v[Pe+f]),xe=Rt.a,Se=Rt.b,le($t,xe),v[zt+f]=Rt.a,v[jt+f]=Rt.b,le(Ct,Se),v[Ke+f]=Rt.a,v[Pe+f]=Rt.b):(We(v[zt+f],v[Ke+f]),$t=Rt.a,Ct=Rt.b,We(v[jt+f],v[Pe+f]),xe=Rt.a,Se=Rt.b,We($t,xe),v[zt+f]=Rt.a,v[jt+f]=Rt.b,We(Ct,Se),v[Ke+f]=Rt.a,v[Pe+f]=Rt.b)}if(y&j){let jt=zt+dt;nt?le(v[zt+f],v[jt+f]):We(v[zt+f],v[jt+f]),$t=Rt.a,v[jt+f]=Rt.b,v[zt+f]=$t}}if(P&j){let zt=xt,Qt=xt+R*(y-st);for(;zt<=Qt;zt+=Et){let jt=zt+Pt;nt?le(v[zt+f],v[jt+f]):We(v[zt+f],v[jt+f]),$t=Rt.a,v[jt+f]=Rt.b,v[zt+f]=$t}}st=j,j>>=1}return xt}function at(v,f,y,R,P,U,L,nt,K){let j=0,st=0,xt=L,lt=Math.trunc(R.value+(P+7)/8);for(;R.value<lt;)for(me(j,st,y,R),j=Wt.c,st=Wt.lc;st>=14;){let At=j>>st-14&16383,Pt=f[At];if(Pt.len)st-=Pt.len,Bt(Pt.lit,U,j,st,y,R,nt,K,xt),j=mt.c,st=mt.lc;else{if(!Pt.p)throw new Error("THREE.EXRLoader: hufDecode issues");let Et;for(Et=0;Et<Pt.lit;Et++){let $t=ct(v[Pt.p[Et]]);for(;st<$t&&R.value<lt;)me(j,st,y,R),j=Wt.c,st=Wt.lc;if(st>=$t&&Tt(v[Pt.p[Et]])==(j>>st-$t&(1<<$t)-1)){st-=$t,Bt(Pt.p[Et],U,j,st,y,R,nt,K,xt),j=mt.c,st=mt.lc;break}}if(Et==Pt.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let dt=8-P&7;for(j>>=dt,st-=dt;st>0;){let At=f[j<<14-st&16383];if(At.len)st-=At.len,Bt(At.lit,U,j,st,y,R,nt,K,xt),j=mt.c,st=mt.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function V(v,f,y,R,P,U){let L={value:0},nt=y.value,K=gt(f,y),j=gt(f,y);y.value+=4;let st=gt(f,y);if(y.value+=4,K<0||K>=65537||j<0||j>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let xt=new Array(65537),lt=new Array(16384);Z(lt);let dt=R-(y.value-nt);if(wt(v,y,dt,K,j,xt),st>8*(R-(y.value-nt)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");Gt(xt,K,j,lt),at(xt,lt,v,y,st,j,U,P,L)}function k(v,f,y){for(let R=0;R<y;++R)f[R]=v[f[R]]}function ft(v){for(let f=1;f<v.length;f++){let y=v[f-1]+v[f]-128;v[f]=y}}function vt(v,f){let y=0,R=Math.floor((v.length+1)/2),P=0,U=v.length-1;for(;!(P>U||(f[P++]=v[y++],P>U));)f[P++]=v[R++]}function Ut(v){let f=v.byteLength,y=new Array,R=0,P=new DataView(v);for(;f>0;){let U=P.getInt8(R++);if(U<0){let L=-U;f-=L+1;for(let nt=0;nt<L;nt++)y.push(P.getUint8(R++))}else{let L=U;f-=2;let nt=P.getUint8(R++);for(let K=0;K<L+1;K++)y.push(nt)}}return y}function It(v,f,y,R,P,U){let L=new DataView(U.buffer),nt=y[v.idx[0]].width,K=y[v.idx[0]].height,j=3,st=Math.floor(nt/8),xt=Math.ceil(nt/8),lt=Math.ceil(K/8),dt=nt-(xt-1)*8,At=K-(lt-1)*8,Pt={value:0},Et=new Array(j),$t=new Array(j),xe=new Array(j),Ct=new Array(j),Se=new Array(j);for(let Qt=0;Qt<j;++Qt)Se[Qt]=f[v.idx[Qt]],Et[Qt]=Qt<1?0:Et[Qt-1]+xt*lt,$t[Qt]=new Float32Array(64),xe[Qt]=new Uint16Array(64),Ct[Qt]=new Uint16Array(xt*64);for(let Qt=0;Qt<lt;++Qt){let jt=8;Qt==lt-1&&(jt=At);let Ke=8;for(let fe=0;fe<xt;++fe){fe==xt-1&&(Ke=dt);for(let oe=0;oe<j;++oe)xe[oe].fill(0),xe[oe][0]=P[Et[oe]++],ne(Pt,R,xe[oe]),ye(xe[oe],$t[oe]),re($t[oe]);j==3&&Ve($t);for(let oe=0;oe<j;++oe)He($t[oe],Ct[oe],fe*64)}let Pe=0;for(let fe=0;fe<j;++fe){let oe=y[v.idx[fe]].type;for(let ke=8*Qt;ke<8*Qt+jt;++ke){Pe=Se[fe][ke];for(let cn=0;cn<st;++cn){let ve=cn*64+(ke&7)*8;L.setUint16(Pe+0*oe,Ct[fe][ve+0],!0),L.setUint16(Pe+2*oe,Ct[fe][ve+1],!0),L.setUint16(Pe+4*oe,Ct[fe][ve+2],!0),L.setUint16(Pe+6*oe,Ct[fe][ve+3],!0),L.setUint16(Pe+8*oe,Ct[fe][ve+4],!0),L.setUint16(Pe+10*oe,Ct[fe][ve+5],!0),L.setUint16(Pe+12*oe,Ct[fe][ve+6],!0),L.setUint16(Pe+14*oe,Ct[fe][ve+7],!0),Pe+=16*oe}}if(st!=xt)for(let ke=8*Qt;ke<8*Qt+jt;++ke){let cn=Se[fe][ke]+8*st*2*oe,ve=st*64+(ke&7)*8;for(let je=0;je<Ke;++je)L.setUint16(cn+je*2*oe,Ct[fe][ve+je],!0)}}}let zt=new Uint16Array(nt);L=new DataView(U.buffer);for(let Qt=0;Qt<j;++Qt){y[v.idx[Qt]].decoded=!0;let jt=y[v.idx[Qt]].type;if(y[Qt].type==2)for(let Ke=0;Ke<K;++Ke){let Pe=Se[Qt][Ke];for(let fe=0;fe<nt;++fe)zt[fe]=L.getUint16(Pe+fe*2*jt,!0);for(let fe=0;fe<nt;++fe)L.setFloat32(Pe+fe*2*jt,Jt.fromHalfFloat(zt[fe]),!0)}}}function ge(v,f,y,R,P,U){let L=new DataView(U.buffer),nt=y[v],K=nt.width,j=nt.height,st=Math.ceil(K/8),xt=Math.ceil(j/8),lt=Math.floor(K/8),dt=K-(st-1)*8,At=j-(xt-1)*8,Pt={value:0},Et=0,$t=new Float32Array(64),xe=new Uint16Array(64),Ct=new Uint16Array(st*64);for(let Se=0;Se<xt;++Se){let zt=8;Se==xt-1&&(zt=At);for(let Qt=0;Qt<st;++Qt)xe.fill(0),xe[0]=P[Et++],ne(Pt,R,xe),ye(xe,$t),re($t),He($t,Ct,Qt*64);for(let Qt=8*Se;Qt<8*Se+zt;++Qt){let jt=f[v][Qt];for(let Ke=0;Ke<lt;++Ke){let Pe=Ke*64+(Qt&7)*8;for(let fe=0;fe<8;++fe)L.setUint16(jt+fe*2*nt.type,Ct[Pe+fe],!0);jt+=16*nt.type}if(st!=lt){let Ke=lt*64+(Qt&7)*8;for(let Pe=0;Pe<dt;++Pe)L.setUint16(jt+Pe*2*nt.type,Ct[Ke+Pe],!0)}}}nt.decoded=!0}function ne(v,f,y){let R,P=1;for(;P<64;)R=f[v.value],R==65280?P=64:R>>8==255?P+=R&255:(y[P]=R,P++),v.value++}function ye(v,f){f[0]=Jt.fromHalfFloat(v[0]),f[1]=Jt.fromHalfFloat(v[1]),f[2]=Jt.fromHalfFloat(v[5]),f[3]=Jt.fromHalfFloat(v[6]),f[4]=Jt.fromHalfFloat(v[14]),f[5]=Jt.fromHalfFloat(v[15]),f[6]=Jt.fromHalfFloat(v[27]),f[7]=Jt.fromHalfFloat(v[28]),f[8]=Jt.fromHalfFloat(v[2]),f[9]=Jt.fromHalfFloat(v[4]),f[10]=Jt.fromHalfFloat(v[7]),f[11]=Jt.fromHalfFloat(v[13]),f[12]=Jt.fromHalfFloat(v[16]),f[13]=Jt.fromHalfFloat(v[26]),f[14]=Jt.fromHalfFloat(v[29]),f[15]=Jt.fromHalfFloat(v[42]),f[16]=Jt.fromHalfFloat(v[3]),f[17]=Jt.fromHalfFloat(v[8]),f[18]=Jt.fromHalfFloat(v[12]),f[19]=Jt.fromHalfFloat(v[17]),f[20]=Jt.fromHalfFloat(v[25]),f[21]=Jt.fromHalfFloat(v[30]),f[22]=Jt.fromHalfFloat(v[41]),f[23]=Jt.fromHalfFloat(v[43]),f[24]=Jt.fromHalfFloat(v[9]),f[25]=Jt.fromHalfFloat(v[11]),f[26]=Jt.fromHalfFloat(v[18]),f[27]=Jt.fromHalfFloat(v[24]),f[28]=Jt.fromHalfFloat(v[31]),f[29]=Jt.fromHalfFloat(v[40]),f[30]=Jt.fromHalfFloat(v[44]),f[31]=Jt.fromHalfFloat(v[53]),f[32]=Jt.fromHalfFloat(v[10]),f[33]=Jt.fromHalfFloat(v[19]),f[34]=Jt.fromHalfFloat(v[23]),f[35]=Jt.fromHalfFloat(v[32]),f[36]=Jt.fromHalfFloat(v[39]),f[37]=Jt.fromHalfFloat(v[45]),f[38]=Jt.fromHalfFloat(v[52]),f[39]=Jt.fromHalfFloat(v[54]),f[40]=Jt.fromHalfFloat(v[20]),f[41]=Jt.fromHalfFloat(v[22]),f[42]=Jt.fromHalfFloat(v[33]),f[43]=Jt.fromHalfFloat(v[38]),f[44]=Jt.fromHalfFloat(v[46]),f[45]=Jt.fromHalfFloat(v[51]),f[46]=Jt.fromHalfFloat(v[55]),f[47]=Jt.fromHalfFloat(v[60]),f[48]=Jt.fromHalfFloat(v[21]),f[49]=Jt.fromHalfFloat(v[34]),f[50]=Jt.fromHalfFloat(v[37]),f[51]=Jt.fromHalfFloat(v[47]),f[52]=Jt.fromHalfFloat(v[50]),f[53]=Jt.fromHalfFloat(v[56]),f[54]=Jt.fromHalfFloat(v[59]),f[55]=Jt.fromHalfFloat(v[61]),f[56]=Jt.fromHalfFloat(v[35]),f[57]=Jt.fromHalfFloat(v[36]),f[58]=Jt.fromHalfFloat(v[48]),f[59]=Jt.fromHalfFloat(v[49]),f[60]=Jt.fromHalfFloat(v[57]),f[61]=Jt.fromHalfFloat(v[58]),f[62]=Jt.fromHalfFloat(v[62]),f[63]=Jt.fromHalfFloat(v[63])}function re(v){let f=.5*Math.cos(.7853975),y=.5*Math.cos(3.14159/16),R=.5*Math.cos(3.14159/8),P=.5*Math.cos(3*3.14159/16),U=.5*Math.cos(5*3.14159/16),L=.5*Math.cos(3*3.14159/8),nt=.5*Math.cos(7*3.14159/16),K=new Array(4),j=new Array(4),st=new Array(4),xt=new Array(4);for(let lt=0;lt<8;++lt){let dt=lt*8;K[0]=R*v[dt+2],K[1]=L*v[dt+2],K[2]=R*v[dt+6],K[3]=L*v[dt+6],j[0]=y*v[dt+1]+P*v[dt+3]+U*v[dt+5]+nt*v[dt+7],j[1]=P*v[dt+1]-nt*v[dt+3]-y*v[dt+5]-U*v[dt+7],j[2]=U*v[dt+1]-y*v[dt+3]+nt*v[dt+5]+P*v[dt+7],j[3]=nt*v[dt+1]-U*v[dt+3]+P*v[dt+5]-y*v[dt+7],st[0]=f*(v[dt+0]+v[dt+4]),st[3]=f*(v[dt+0]-v[dt+4]),st[1]=K[0]+K[3],st[2]=K[1]-K[2],xt[0]=st[0]+st[1],xt[1]=st[3]+st[2],xt[2]=st[3]-st[2],xt[3]=st[0]-st[1],v[dt+0]=xt[0]+j[0],v[dt+1]=xt[1]+j[1],v[dt+2]=xt[2]+j[2],v[dt+3]=xt[3]+j[3],v[dt+4]=xt[3]-j[3],v[dt+5]=xt[2]-j[2],v[dt+6]=xt[1]-j[1],v[dt+7]=xt[0]-j[0]}for(let lt=0;lt<8;++lt)K[0]=R*v[16+lt],K[1]=L*v[16+lt],K[2]=R*v[48+lt],K[3]=L*v[48+lt],j[0]=y*v[8+lt]+P*v[24+lt]+U*v[40+lt]+nt*v[56+lt],j[1]=P*v[8+lt]-nt*v[24+lt]-y*v[40+lt]-U*v[56+lt],j[2]=U*v[8+lt]-y*v[24+lt]+nt*v[40+lt]+P*v[56+lt],j[3]=nt*v[8+lt]-U*v[24+lt]+P*v[40+lt]-y*v[56+lt],st[0]=f*(v[lt]+v[32+lt]),st[3]=f*(v[lt]-v[32+lt]),st[1]=K[0]+K[3],st[2]=K[1]-K[2],xt[0]=st[0]+st[1],xt[1]=st[3]+st[2],xt[2]=st[3]-st[2],xt[3]=st[0]-st[1],v[0+lt]=xt[0]+j[0],v[8+lt]=xt[1]+j[1],v[16+lt]=xt[2]+j[2],v[24+lt]=xt[3]+j[3],v[32+lt]=xt[3]-j[3],v[40+lt]=xt[2]-j[2],v[48+lt]=xt[1]-j[1],v[56+lt]=xt[0]-j[0]}function Ve(v){for(let f=0;f<64;++f){let y=v[0][f],R=v[1][f],P=v[2][f];v[0][f]=y+1.5747*P,v[1][f]=y-.1873*R-.4682*P,v[2][f]=y+1.8556*R}}let J=new Float32Array(1),un=new Uint32Array(J.buffer);function Fe(v){J[0]=v;let f=un[0],y=f>>>16&32768,R=f&2147483647;if(R>=1199570944)return y|(R>2139095040?32256:31744);if(R<947912704)return J[0]=Math.abs(v)+.5,y|un[0]-1056964608;let P=R+4095+(R>>>13&1);return y|P-939524096>>>13}function He(v,f,y){if(z===null){z=new Uint16Array(65536);for(let R=1;R<65536;++R){if((R&31744)===31744)continue;let P=Jt.fromHalfFloat(R),U=Math.abs(P),L=U<=1?Math.pow(U,2.2):Math.pow(X,U-1);z[R]=Fe(P<0?-L:L)}}for(let R=0;R<64;++R)f[y+R]=z[Fe(v[R])]}function Ot(v){return new DataView(v.array.buffer,v.offset.value,v.size)}function Ie(v){let f=v.viewer.buffer.slice(v.offset.value,v.offset.value+v.size),y=new Uint8Array(Ut(f)),R=new Uint8Array(y.length);return ft(y),vt(y,R),new DataView(R.buffer)}function de(v){let f=v.array.slice(v.offset.value,v.offset.value+v.size),y=ia(f),R=new Uint8Array(y.length);return ft(y),vt(y,R),new DataView(R.buffer)}function Me(v){let f=v.viewer,y={value:v.offset.value},R=new Uint16Array(v.columns*v.lines*(v.inputChannels.length*v.type)),P=new Uint8Array(8192),U=0,L=new Array(v.inputChannels.length);for(let At=0,Pt=v.inputChannels.length;At<Pt;At++)L[At]={},L[At].start=U,L[At].end=L[At].start,L[At].nx=v.columns,L[At].ny=v.lines,L[At].size=v.type,U+=L[At].nx*L[At].ny*L[At].size;let nt=kt(f,y),K=kt(f,y);if(K>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(nt<=K)for(let At=0;At<K-nt+1;At++)P[At+nt]=ee(f,y);let j=new Uint16Array(65536),st=Q(P,j),xt=gt(f,y);V(v.array,f,y,xt,R,U);for(let At=0;At<v.inputChannels.length;++At){let Pt=L[At];for(let Et=0;Et<L[At].size;++Et)$(R,Pt.start+Et,Pt.nx,Pt.size,Pt.ny,Pt.nx*Pt.size,st)}k(j,R,U);let lt=0,dt=new Uint8Array(R.buffer.byteLength);for(let At=0;At<v.lines;At++)for(let Pt=0;Pt<v.inputChannels.length;Pt++){let Et=L[Pt],$t=Et.nx*Et.size,xe=new Uint8Array(R.buffer,Et.end*2,$t*2);dt.set(xe,lt),lt+=$t*2,Et.end+=$t}return new DataView(dt.buffer)}function F(v){let f=v.array.slice(v.offset.value,v.offset.value+v.size),y=ia(f),R=v.inputChannels.length*v.lines*v.columns*v.totalBytes,P=new ArrayBuffer(R),U=new DataView(P),L=0,nt=0,K=new Array(4);for(let j=0;j<v.lines;j++)for(let st=0;st<v.inputChannels.length;st++){let xt=0;switch(v.inputChannels[st].pixelType){case 1:K[0]=L,K[1]=K[0]+v.columns,L=K[1]+v.columns;for(let dt=0;dt<v.columns;++dt){let At=y[K[0]++]<<8|y[K[1]++];xt+=At,U.setUint16(nt,xt,!0),nt+=2}break;case 2:K[0]=L,K[1]=K[0]+v.columns,K[2]=K[1]+v.columns,L=K[2]+v.columns;for(let dt=0;dt<v.columns;++dt){let At=y[K[0]++]<<24|y[K[1]++]<<16|y[K[2]++]<<8;xt+=At,U.setUint32(nt,xt,!0),nt+=4}break}}return U}function C(v){let f=v.array,y=v.offset.value,R=v.columns,P=v.lines,U=v.inputChannels,L=v.totalBytes,nt=An.compression==="B44A_COMPRESSION",K=new Uint8Array(P*R*L),j=new Uint16Array(16),st=0;for(let xt=0;xt<U.length;xt++){let lt=U[xt],dt=lt.pixelType*2,At=Math.ceil(R/lt.xSampling),Pt=Math.ceil(P/lt.ySampling),Et=lt.xSampling===1&&lt.ySampling===1;if(lt.pixelType!==1){for(let Ct=0;Ct<Pt;Ct++)if(Et){let Se=Ct*R*L+st*R;for(let zt=0;zt<At*dt;zt++)K[Se+zt]=f[y++]}else y+=At*dt;st+=dt;continue}let $t=Math.ceil(At/4),xe=Math.ceil(Pt/4);for(let Ct=0;Ct<xe;Ct++)for(let Se=0;Se<$t;Se++){if(nt&&f[y+2]>=52){let zt=f[y]<<8|f[y+1],Qt=zt&32768?zt&32767:~zt&65535;j.fill(Qt),y+=3}else{let zt=f[y]<<8|f[y+1],Qt=f[y+2]>>2,jt=32<<Qt,Ke=zt+((f[y+2]<<4|f[y+3]>>4)&63)*(1<<Qt)-jt&65535,Pe=Ke+((f[y+3]<<2|f[y+4]>>6)&63)*(1<<Qt)-jt&65535,fe=Pe+(f[y+4]&63)*(1<<Qt)-jt&65535,oe=zt+(f[y+5]>>2&63)*(1<<Qt)-jt&65535,ke=Ke+((f[y+5]<<4|f[y+6]>>4)&63)*(1<<Qt)-jt&65535,cn=Pe+((f[y+6]<<2|f[y+7]>>6)&63)*(1<<Qt)-jt&65535,ve=fe+(f[y+7]&63)*(1<<Qt)-jt&65535,je=oe+(f[y+8]>>2&63)*(1<<Qt)-jt&65535,Dn=ke+((f[y+8]<<4|f[y+9]>>4)&63)*(1<<Qt)-jt&65535,di=cn+((f[y+9]<<2|f[y+10]>>6)&63)*(1<<Qt)-jt&65535,yi=ve+(f[y+10]&63)*(1<<Qt)-jt&65535,ls=je+(f[y+11]>>2&63)*(1<<Qt)-jt&65535,nr=Dn+((f[y+11]<<4|f[y+12]>>4)&63)*(1<<Qt)-jt&65535,io=di+((f[y+12]<<2|f[y+13]>>6)&63)*(1<<Qt)-jt&65535,b=yi+(f[y+13]&63)*(1<<Qt)-jt&65535,B=[zt,oe,je,ls,Ke,ke,Dn,nr,Pe,cn,di,io,fe,ve,yi,b];for(let O=0;O<16;O++)j[O]=B[O]&32768?B[O]&32767:~B[O]&65535;y+=14}if(lt.pLinear){if(N===null){N=new Uint16Array(65536);for(let zt=0;zt<65536;zt++)if((zt&31744)===31744||zt>32768)N[zt]=0;else{let Qt=Jt.fromHalfFloat(zt);N[zt]=Qt<=0?0:Jt.toHalfFloat(8*Math.log(Qt))}}for(let zt=0;zt<16;zt++)j[zt]=N[j[zt]]}for(let zt=0;zt<4;zt++){let Qt=Ct*4+zt;if(!(Qt>=Pt))for(let jt=0;jt<4;jt++){let Ke=Se*4+jt;if(Ke>=At)continue;let Pe=j[zt*4+jt];for(let fe=0;fe<lt.ySampling;fe++){let oe=Qt*lt.ySampling+fe;if(!(oe>=P))for(let ke=0;ke<lt.xSampling;ke++){let cn=Ke*lt.xSampling+ke;if(cn>=R)continue;let ve=oe*R*L+st*R+cn*2;K[ve]=Pe&255,K[ve+1]=Pe>>8&255}}}}}st+=2}return new DataView(K.buffer)}function rt(v){let f=v.viewer,y={value:v.offset.value},R=new Uint8Array(v.columns*v.lines*(v.inputChannels.length*v.type*2)),P={version:H(f,y),unknownUncompressedSize:H(f,y),unknownCompressedSize:H(f,y),acCompressedSize:H(f,y),dcCompressedSize:H(f,y),rleCompressedSize:H(f,y),rleUncompressedSize:H(f,y),rleRawSize:H(f,y),totalAcUncompressedCount:H(f,y),totalDcUncompressedCount:H(f,y),acCompression:H(f,y)};if(P.version<2)throw new Error("THREE.EXRLoader: "+An.compression+" version "+P.version+" is unsupported");let U=new Array,L=kt(f,y)-2;for(;L>0;){let Pt=_t(f.buffer,y),Et=ee(f,y),$t=Et>>2&3,xe=(Et>>4)-1,Ct=new Int8Array([xe])[0],Se=ee(f,y);U.push({name:Pt,index:Ct,type:Se,compression:$t}),L-=Pt.length+3}let nt=An.channels,K=new Array(v.inputChannels.length);for(let Pt=0;Pt<v.inputChannels.length;++Pt){let Et=K[Pt]={},$t=nt[Pt];Et.name=$t.name,Et.compression=0,Et.decoded=!1,Et.type=$t.pixelType,Et.pLinear=$t.pLinear,Et.width=v.columns,Et.height=v.lines}let j={idx:new Array(3)};for(let Pt=0;Pt<v.inputChannels.length;++Pt){let Et=K[Pt],$t=Et.name.lastIndexOf("."),xe=$t>=0?Et.name.substring($t+1):Et.name;for(let Ct=0;Ct<U.length;++Ct){let Se=U[Ct];xe===Se.name&&Et.type===Se.type&&(Et.compression=Se.compression,Se.index>=0&&(j.idx[Se.index]=Pt),Et.offset=Pt)}}let st,xt,lt;if(P.acCompressedSize>0)switch(P.acCompression){case 0:st=new Uint16Array(P.totalAcUncompressedCount),V(v.array,f,y,P.acCompressedSize,st,P.totalAcUncompressedCount);break;case 1:let Pt=v.array.slice(y.value,y.value+P.totalAcUncompressedCount),Et=ia(Pt);st=new Uint16Array(Et.buffer),y.value+=P.totalAcUncompressedCount;break}if(P.dcCompressedSize>0){let Pt={array:v.array,offset:y,size:P.dcCompressedSize};xt=new Uint16Array(de(Pt).buffer),y.value+=P.dcCompressedSize}if(P.rleRawSize>0){let Pt=v.array.slice(y.value,y.value+P.rleCompressedSize),Et=ia(Pt);lt=Ut(Et.buffer),y.value+=P.rleCompressedSize}let dt=0,At=new Array(K.length);for(let Pt=0;Pt<At.length;++Pt)At[Pt]=new Array;for(let Pt=0;Pt<v.lines;++Pt)for(let Et=0;Et<K.length;++Et)At[Et].push(dt),dt+=K[Et].width*v.type*2;j.idx[0]!==void 0&&K[j.idx[0]]&&It(j,At,K,st,xt,R);for(let Pt=0;Pt<K.length;++Pt){let Et=K[Pt];if(!Et.decoded)switch(Et.compression){case 2:let $t=0,xe=0;for(let Ct=0;Ct<v.lines;++Ct){let Se=At[Pt][$t];for(let zt=0;zt<Et.width;++zt){for(let Qt=0;Qt<2*Et.type;++Qt)R[Se++]=lt[xe+Qt*Et.width*Et.height];xe++}$t++}break;case 1:ge(Pt,At,K,st,xt,R);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(R.buffer)}function _t(v,f){let y=new Uint8Array(v),R=0;for(;y[f.value+R]!=0;)R+=1;let P=new TextDecoder().decode(y.slice(f.value,f.value+R));return f.value=f.value+R+1,P}function yt(v,f,y){let R=new TextDecoder().decode(new Uint8Array(v).slice(f.value,f.value+y));return f.value=f.value+y,R}function Ft(v,f){let y=pt(v,f),R=gt(v,f);return[y,R]}function Yt(v,f){let y=gt(v,f),R=gt(v,f);return[y,R]}function pt(v,f){let y=v.getInt32(f.value,!0);return f.value=f.value+4,y}function gt(v,f){let y=v.getUint32(f.value,!0);return f.value=f.value+4,y}function Ht(v,f){let y=v[f.value];return f.value=f.value+1,y}function ee(v,f){let y=v.getUint8(f.value);return f.value=f.value+1,y}let H=function(v,f){let y=Number(v.getBigInt64(f.value,!0));return f.value+=8,y};function ut(v,f){let y=v.getFloat32(f.value,!0);return f.value+=4,y}function Lt(v,f){return Jt.toHalfFloat(ut(v,f))}function kt(v,f){let y=v.getUint16(f.value,!0);return f.value+=2,y}function Vt(v,f){return Jt.fromHalfFloat(kt(v,f))}function Kt(v,f,y,R){let P=y.value,U=[];for(;y.value<P+R-1;){let L=_t(f,y),nt=pt(v,y),K=ee(v,y);y.value+=3;let j=pt(v,y),st=pt(v,y);U.push({name:L,pixelType:nt,pLinear:K,xSampling:j,ySampling:st})}return y.value+=1,U}function be(v,f){let y=ut(v,f),R=ut(v,f),P=ut(v,f),U=ut(v,f),L=ut(v,f),nt=ut(v,f),K=ut(v,f),j=ut(v,f);return{redX:y,redY:R,greenX:P,greenY:U,blueX:L,blueY:nt,whiteX:K,whiteY:j}}function Nt(v,f){let y=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],R=ee(v,f);return y[R]}function Le(v,f){let y=pt(v,f),R=pt(v,f),P=pt(v,f),U=pt(v,f);return{xMin:y,yMin:R,xMax:P,yMax:U}}function he(v,f){let y=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],R=ee(v,f);return y[R]}function te(v,f){let y=["ENVMAP_LATLONG","ENVMAP_CUBE"],R=ee(v,f);return y[R]}function Ne(v,f){let y=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],R=["ROUND_DOWN","ROUND_UP"],P=gt(v,f),U=gt(v,f),L=ee(v,f);return{xSize:P,ySize:U,levelMode:y[L&15],roundingMode:R[L>>4]}}function gn(v,f){let y=ut(v,f),R=ut(v,f);return[y,R]}function qn(v,f){let y=ut(v,f),R=ut(v,f),P=ut(v,f);return[y,R,P]}function br(v,f,y,R,P){if(R==="string"||R==="stringvector"||R==="iccProfile")return yt(f,y,P);if(R==="chlist")return Kt(v,f,y,P);if(R==="chromaticities")return be(v,y);if(R==="compression")return Nt(v,y);if(R==="box2i")return Le(v,y);if(R==="envmap")return te(v,y);if(R==="tiledesc")return Ne(v,y);if(R==="lineOrder")return he(v,y);if(R==="float")return ut(v,y);if(R==="v2f")return gn(v,y);if(R==="v3f")return qn(v,y);if(R==="int")return pt(v,y);if(R==="rational")return Ft(v,y);if(R==="timecode")return Yt(v,y);if(R==="preview"||R==="deepImageState"||R==="idmanifest")return y.value+=P,"skipped";y.value+=P}function Sr(v,f){let y=Math.log2(v);return f=="ROUND_DOWN"?Math.floor(y):Math.ceil(y)}function ha(v,f,y){let R=0;switch(v.levelMode){case"ONE_LEVEL":R=1;break;case"MIPMAP_LEVELS":R=Sr(Math.max(f,y),v.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return R}function wr(v,f,y,R){let P=new Array(v);for(let U=0;U<v;U++){let L=1<<U,nt=f/L|0;R=="ROUND_UP"&&nt*L<f&&(nt+=1);let K=Math.max(nt,1);P[U]=(K+y-1)/y|0}return P}function As(){let v=this,f=v.offset,y={value:0};for(let R=0;R<v.tileCount;R++){let P=pt(v.viewer,f),U=pt(v.viewer,f);f.value+=8,v.size=gt(v.viewer,f);let L=P*v.blockWidth,nt=U*v.blockHeight;v.columns=L+v.blockWidth>v.width?v.width-L:v.blockWidth,v.lines=nt+v.blockHeight>v.height?v.height-nt:v.blockHeight;let K=v.columns*v.totalBytes,st=v.size<v.lines*K?v.uncompress(v):Ot(v);f.value+=v.size;for(let xt=0;xt<v.lines;xt++){let lt=xt*v.columns*v.totalBytes;for(let dt=0;dt<v.inputChannels.length;dt++){let At=An.channels[dt].name,Pt=v.channelByteOffsets[At]*v.columns,Et=v.decodeChannels[At];if(Et===void 0)continue;y.value=lt+Pt;let $t=(v.height-(1+nt+xt))*v.outLineWidth;for(let xe=0;xe<v.columns;xe++){let Ct=$t+(xe+L)*v.outputChannels+Et;v.byteArray[Ct]=v.getter(st,y)}}}}}function qi(){let v=this,f=v.offset,y={value:0};for(let R=0;R<v.height/v.blockHeight;R++){let P=pt(v.viewer,f)-An.dataWindow.yMin;v.size=gt(v.viewer,f),v.lines=P+v.blockHeight>v.height?v.height-P:v.blockHeight;let U=v.columns*v.totalBytes,nt=v.size<v.lines*U?v.uncompress(v):Ot(v);f.value+=v.size;for(let K=0;K<v.lines;K++){let j=P+K,st=K*U,xt=(v.height-1-j)*v.outLineWidth;for(let lt=0;lt<v.inputChannels.length;lt++){let dt=An.channels[lt].name,At=v.channelByteOffsets[dt]*v.columns,Pt=v.decodeChannels[dt];if(Pt!==void 0){y.value=st+At;for(let Et=0;Et<v.columns;Et++){let $t=xt+Et*v.outputChannels+Pt;v.byteArray[$t]=v.getter(nt,y)}}}}}}function Tr(){let v=this,f=v.chunkOffsets,y={value:0};for(let R=0;R<f.length;R++){let P={value:f[R]};P.value+=4;let U=pt(v.viewer,P)-An.dataWindow.yMin;v.size=gt(v.viewer,P),v.lines=U+v.blockHeight>v.height?v.height-U:v.blockHeight;let L=v.columns*v.totalBytes,nt=v.size<v.lines*L,K=v.offset;v.offset=P;let j=nt?v.uncompress(v):Ot(v);v.offset=K;for(let st=0;st<v.lines;st++){let xt=U+st,lt=st*L,dt=(v.height-1-xt)*v.outLineWidth;for(let At=0;At<v.inputChannels.length;At++){let Pt=An.channels[At].name,Et=v.channelByteOffsets[Pt]*v.columns,$t=v.decodeChannels[Pt];if($t!==void 0){y.value=lt+Et;for(let xe=0;xe<v.columns;xe++){let Ct=dt+xe*v.outputChannels+$t;v.byteArray[Ct]=v.getter(j,y)}}}}}}function Pn(v,f,y,R){if(y===0)return null;let P=v.slice(f,f+y);switch(R){case"NO_COMPRESSION":return new DataView(P.buffer,P.byteOffset,P.byteLength);case"RLE_COMPRESSION":{let U=new Uint8Array(Ut(P.buffer.slice(P.byteOffset,P.byteOffset+P.byteLength))),L=new Uint8Array(U.length);return ft(U),vt(U,L),new DataView(L.buffer)}case"ZIPS_COMPRESSION":{let U=ia(P),L=new Uint8Array(U.length);return ft(U),vt(U,L),new DataView(L.buffer)}default:throw new Error("THREE.EXRLoader: "+R+" is unsupported for deep data")}}function Qs(){let v=this,f=v.chunkOffsets,y=v.width,R=v.height,P=v.deepChannels,U=An.compression,L=v.multiPart,nt=v.decodeChannels,K=v.outputChannels,j=v.byteArray instanceof Uint16Array,st=-1;for(let xt=0;xt<P.length;xt++)if(P[xt].name==="A"){st=xt;break}for(let xt=0;xt<f.length;xt++){let lt={value:f[xt]};L&&(lt.value+=4);let dt=pt(v.viewer,lt)-An.dataWindow.yMin,At=H(v.viewer,lt),Pt=H(v.viewer,lt);H(v.viewer,lt);let Et=Pn(v.array,lt.value,At,U);if(lt.value+=At,Et===null)continue;let $t=new Uint32Array(y);for(let jt=0;jt<y;jt++)$t[jt]=Et.getUint32(jt*4,!0);let xe=$t[y-1];if(xe===0){lt.value+=Pt;continue}let Ct=Pn(v.array,lt.value,Pt,U),Se=[],zt=0;for(let jt=0;jt<P.length;jt++)Se.push(zt),zt+=xe*P[jt].bytesPerSample;let Qt=(R-1-dt)*v.outLineWidth;for(let jt=0;jt<y;jt++){let Ke=jt===0?0:$t[jt-1],fe=$t[jt]-Ke;if(fe===0)continue;let oe=new Float32Array(K),ke=0;for(let ve=0;ve<fe;ve++){let je=Ke+ve,Dn=1-ke;if(Dn<=0)break;let di=1;if(st>=0){let yi=P[st].bytesPerSample,ls=Se[st]+je*yi;di=yi===2?Jt.fromHalfFloat(Ct.getUint16(ls,!0)):Ct.getFloat32(ls,!0)}for(let yi=0;yi<P.length;yi++){let ls=P[yi],nr=nt[ls.name];if(nr===void 0)continue;let io=ls.bytesPerSample,b=Se[yi]+je*io,B=io===2?Jt.fromHalfFloat(Ct.getUint16(b,!0)):Ct.getFloat32(b,!0);oe[nr]+=B*Dn}ke+=di*Dn}nt.A!==void 0&&(oe[nt.A]=ke);let cn=Qt+jt*K;for(let ve=0;ve<K;ve++)v.byteArray[cn+ve]=j?Jt.toHalfFloat(oe[ve]):oe[ve]}}}function oi(v,f,y){let R={},P=!1;for(;;){let U=_t(f,y);if(U==="")break;P=!0;let L=_t(f,y),nt=gt(v,y),K=br(v,f,y,L,nt);K===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${L}'.`):R[U]=K}return P?R:null}function Di(v,f,y){if(v.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let R=v.getUint8(4),P=v.getUint8(5),U={singleTile:!!(P&2),longName:!!(P&4),deepFormat:!!(P&8),multiPart:!!(P&16)};y.value=8;let L=[];if(U.multiPart){for(;;){let nt=oi(v,f,y);if(nt===null)break;nt.version=R,nt.spec=U,L.push(nt)}if(L.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let nt=oi(v,f,y);nt.version=R,nt.spec=U,L.push(nt)}return L}function Li(v,f,y,R,P,U){let L={size:0,viewer:f,array:y,offset:R,width:v.dataWindow.xMax-v.dataWindow.xMin+1,height:v.dataWindow.yMax-v.dataWindow.yMin+1,inputChannels:v.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:wi};switch(v.compression){case"NO_COMPRESSION":L.blockHeight=1,L.uncompress=Ot;break;case"RLE_COMPRESSION":L.blockHeight=1,L.uncompress=Ie;break;case"ZIPS_COMPRESSION":L.blockHeight=1,L.uncompress=de;break;case"ZIP_COMPRESSION":L.blockHeight=16,L.uncompress=de;break;case"PIZ_COMPRESSION":L.blockHeight=32,L.uncompress=Me;break;case"PXR24_COMPRESSION":L.blockHeight=16,L.uncompress=F;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":L.blockHeight=32,L.uncompress=C;break;case"DWAA_COMPRESSION":L.blockHeight=32,L.uncompress=rt;break;case"DWAB_COMPRESSION":L.blockHeight=256,L.uncompress=rt;break;default:throw new Error("THREE.EXRLoader: "+v.compression+" is unsupported")}let nt={};for(let lt of v.channels)switch(lt.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":nt[lt.name]=!0,L.type=lt.pixelType}let K=!1,j=!1;if(nt.Y&&nt.RY&&nt.BY)L.outputChannels=4,L.yCbCr=!0;else if(nt.R&&nt.G&&nt.B)L.outputChannels=4;else if(nt.Y)L.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(L.outputChannels){case 4:U==Gn?(K=!nt.A,L.format=Gn,L.colorSpace=wi,L.outputChannels=4,L.decodeChannels={R:0,G:1,B:2,A:3}):U==vi?(L.format=vi,L.colorSpace=wi,L.outputChannels=2,L.decodeChannels={R:0,G:1}):U==Ws?(L.format=Ws,L.colorSpace=wi,L.outputChannels=1,L.decodeChannels={R:0}):j=!0;break;case 1:U==Gn?(K=!0,L.format=Gn,L.colorSpace=wi,L.outputChannels=4,L.shouldExpand=!0,L.decodeChannels={Y:0}):U==vi?(L.format=vi,L.colorSpace=wi,L.outputChannels=2,L.shouldExpand=!0,L.decodeChannels={Y:0}):U==Ws?(L.format=Ws,L.colorSpace=wi,L.outputChannels=1,L.decodeChannels={Y:0}):j=!0;break;default:j=!0}if(j)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(L.yCbCr&&(L.format=Gn,L.outputChannels=4,L.decodeChannels={Y:0,RY:1,BY:2},K=!0),L.type==1)switch(P){case zn:L.getter=Vt;break;case mn:L.getter=kt;break}else if(L.type==2)switch(P){case zn:L.getter=ut;break;case mn:L.getter=Lt}else throw new Error("THREE.EXRLoader: unsupported pixelType "+L.type+" for "+v.compression+".");L.columns=L.width;let st=L.width*L.height*L.outputChannels;switch(P){case zn:L.byteArray=new Float32Array(st),K&&L.byteArray.fill(1,0,st);break;case mn:L.byteArray=new Uint16Array(st),K&&L.byteArray.fill(15360,0,st);break;default:console.error("THREE.EXRLoader: unsupported type: ",P);break}let xt=0;for(let lt of v.channels)L.decodeChannels[lt.name]!==void 0&&(L.channelByteOffsets[lt.name]=xt),xt+=lt.pixelType*2;if(L.totalBytes=xt,L.outLineWidth=L.width*L.outputChannels,v.spec.deepFormat){L.deepChannels=[];let lt=0;for(let dt of v.channels){let At=dt.pixelType===0?4:dt.pixelType*2;L.deepChannels.push({name:dt.name,pixelType:dt.pixelType,bytesPerSample:At}),lt+=At}L.deepBytesPerSample=lt,L.chunkOffsets=v._chunkOffsets,L.multiPart=v.spec.multiPart,L.decode=Qs.bind(L)}else if(v.spec.singleTile){L.blockHeight=v.tiles.ySize,L.blockWidth=v.tiles.xSize;let lt=ha(v.tiles,L.width,L.height),dt=wr(lt,L.width,v.tiles.xSize,v.tiles.roundingMode),At=wr(lt,L.height,v.tiles.ySize,v.tiles.roundingMode);L.tileCount=dt[0]*At[0];for(let Pt=0;Pt<lt;Pt++)for(let Et=0;Et<At[Pt];Et++)for(let $t=0;$t<dt[Pt];$t++)H(f,R);L.decode=As.bind(L)}else if(v.spec.multiPart)L.blockWidth=L.width,L.chunkOffsets=v._chunkOffsets,L.decode=Tr.bind(L);else{L.blockWidth=L.width;let lt=Math.ceil(L.height/L.blockHeight);for(let dt=0;dt<lt;dt++)H(f,R);L.decode=qi.bind(L)}return L}let $n={value:0},tr=new DataView(t),er=new Uint8Array(t),Yi=Di(tr,t,$n),Cs=Math.max(0,Math.min(this.part,Yi.length-1)),An=Yi[Cs];if(An.spec.multiPart||An.spec.deepFormat)for(let v=0;v<Yi.length;v++){let f=Yi[v].chunkCount;if(v===Cs){An._chunkOffsets=[];for(let y=0;y<f;y++)An._chunkOffsets.push(H(tr,$n))}else for(let y=0;y<f;y++)H(tr,$n)}let Yn=Li(An,tr,er,$n,this.type,this.outputFormat);if(Yn.decode(),Yn.shouldExpand){let v=Yn.byteArray;if(this.outputFormat==Gn)for(let f=0;f<v.length;f+=4)v[f+2]=v[f+1]=v[f];else if(this.outputFormat==vi)for(let f=0;f<v.length;f+=2)v[f+1]=v[f]}if(Yn.yCbCr){let v=Yn.byteArray,f=Yn.width*Yn.height;if(this.type===mn)for(let y=0;y<f;y++){let R=y*4,P=Jt.fromHalfFloat(v[R]),U=Jt.fromHalfFloat(v[R+1]),L=Jt.fromHalfFloat(v[R+2]),nt=(1+U)*P,K=(1+L)*P,j=(P-nt*.2126-K*.0722)/.7152;v[R]=Jt.toHalfFloat(Math.max(0,nt)),v[R+1]=Jt.toHalfFloat(Math.max(0,j)),v[R+2]=Jt.toHalfFloat(Math.max(0,K))}else for(let y=0;y<f;y++){let R=y*4,P=v[R],U=v[R+1],L=v[R+2],nt=(1+U)*P,K=(1+L)*P;v[R]=Math.max(0,nt),v[R+1]=Math.max(0,(P-nt*.2126-K*.0722)/.7152),v[R+2]=Math.max(0,K)}}return{header:An,width:Yn.width,height:Yn.height,data:Yn.byteArray,format:Yn.format,colorSpace:Yn.colorSpace,type:this.type,minFilter:xn,magFilter:xn,generateMipmaps:!1,flipY:!1}}setDataType(t){return this.type=t,this}setOutputFormat(t){return this.outputFormat=t,this}setPart(t){return this.part=t,this}};var Xt=(n,t,e)=>new Y(n,t,e),{lerp:wn,smoothstep:Sn,clamp:n2}=Xs,Re=(n,t)=>n+Math.random()*(t-n),Qh=14.2,as=-.25,si=[0,Math.PI,Math.PI/2,-Math.PI/2],Ri=n=>Xt(Math.sin(si[n])*Qh,1.15,Math.cos(si[n])*Qh),nn=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Kh=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=Sn(n-e,0,1),r=Sn(t-i,0,1);return wn(wn(nn(e,i),nn(e+1,i),s),wn(nn(e,i+1),nn(e+1,i+1),s),r)},Ii=(n,t)=>Kh(n,t)*.55+Kh(n*2.1,t*2.1)*.3+Kh(n*4.3,t*4.3)*.15,Pb=[[13.4,13.4,6.4,5.2],[-13.6,13,3.4,5.4],[13,-13.6,3.6,5],[-13.4,-13.4,7.4,5.4]];function Xn(n,t){let e=Math.hypot(n,t),i=23.5+(Ii(n*.22+9,t*.22)-.5)*5,s=wn(-1.5,.75,Sn(i-e,-1.2,2.2))+(Ii(n*.3,t*.3)-.5)*.8*Sn(i-e,0,4);for(let[o,a,l,c]of Pb){let h=Math.hypot(n-o,t-a)/c;if(h<1){let u=1-Math.abs(Ii(n*.5+31,t*.5)*2-1),d=1-Math.abs(Kh(n*1.7,t*1.7)*2-1);s+=l*(1-h)**1.55*(.42+u*.72+d*.16*(1-h))}}let r=Math.abs(n+t*-.12-6.9-Math.sin(t*.3)*1);t<-3&&r<1.7&&(s=wn(-.75,s,Sn(r,.45,1.7)));for(let o=0;o<4;o++){let a=Ri(o),l=Math.hypot(n-a.x,t-a.z);s=wn(1.15,s,Sn(l,6.6,8.6));let c=si[o],h=n*Math.sin(c)+t*Math.cos(c),u=Math.abs(n*Math.cos(c)-t*Math.sin(c));h>0&&h<9&&(s=wn(.95,s,Sn(u,.7,1.7)))}return wn(.95,s,Sn(e,4.1,5.6))-Sn(e,25.5,28.5)*.9}Ue.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFw;
#endif`;Ue.fog_vertex=`#ifdef USE_FOG
{ vec4 fw = vec4(transformed, 1.);
#ifdef USE_INSTANCING
fw = instanceMatrix * fw;
#endif
vFw = (modelMatrix * fw).xyz; }
#endif`;Ue.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying vec3 vFw;
float fh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(fh(i), fh(i+vec2(1,0)), f.x), mix(fh(i+vec2(0,1)), fh(i+vec2(1,1)), f.x), f.y); }
#endif`;Ue.fog_fragment=`#ifdef USE_FOG
{ float n = fn2(vFw.xz*.1 + fogNear*vec2(.05,.03))*.62 + fn2(vFw.xz*.29 - fogNear*vec2(.03,-.045))*.38;
  float r = length(vFw.xz), low = exp(-max(vFw.y + .1, 0.) * 1.25);
  float f = fogFar * low * smoothstep(.36, .8, n) * smoothstep(6., 17., r) * (1. - smoothstep(38., 43., r));
  f += (1. - exp(-max(length(cameraPosition - vFw) - 30., 0.) * .0035)) * .5;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, clamp(f, 0., .78)); }
#endif`;var Db=["grass","dirt","rock","sand","snow","cobble"];function I0(n,t,e){let s=new Uint8Array(6291456).fill(t?110:128),r=new Lr(s,512,512,6);return r.wrapS=r.wrapT=zi,r.minFilter=_s,r.magFilter=xn,r.generateMipmaps=!0,r.anisotropy=8,t&&(r.colorSpace=Nn),r.needsUpdate=!0,Promise.all(Db.map(async(o,a)=>{let l=new Image;l.src=new URL(`tex/${o}${n}.webp`,document.baseURI),await l.decode();let c=document.createElement("canvas");c.width=c.height=512;let h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(l,0,0,512,512),s.set(h.getImageData(0,0,512,512).data,a*512*512*4)})).then(()=>{r.needsUpdate=!0,e?.()}).catch(o=>console.warn("\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4 \u05D7\u05E1\u05E8\u05D4",o)),r}var P0=(n,t)=>{let i=Xn(n,t);return Math.hypot(Xn(n+.18,t)-i,Xn(n,t+.18)-i)/.18};function jh(n,t){let e=0;for(let i=0;i<4;i++){let s=si[i],r=n*Math.sin(s)+t*Math.cos(s),o=Math.abs(n*Math.cos(s)-t*Math.sin(s));r>2&&r<9.6&&(e=Math.max(e,1-Sn(o,.6,1.15)))}return e}function D0(n,t){let e=t>1?400:t?280:200,i=58,s=new xs(i,i,e,e);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let m=0;m<r.count;m++)r.setY(m,Xn(r.getX(m),r.getZ(m)));s.computeVertexNormals();let o=s.attributes.normal,a=new Float32Array(r.count*3),l=new Float32Array(r.count*3),c=new Float32Array(r.count);for(let m=0;m<r.count;m++){let S=r.getX(m),x=r.getZ(m),g=r.getY(m),M=o.getY(m),T=Ii(S*.9,x*.9),w=Math.hypot(S,x),D=Sn(.9-M+(T-.5)*.12,0,.13)+Sn(g+T,2.4,3.6),E=Sn(.42-g+(T-.5)*.3,0,.22),_=Sn(g+(T-.5)*1.6,3.5,4.5)*Sn(M,.42,.72),A=0,X=Sn(T,.6,.74)*.75,N=jh(S,x);for(let Q=0;Q<4;Q++){let Z=Ri(Q),et=Math.hypot(S-Z.x,x-Z.z),it=1-Sn(et+T*.5,4.9,5.5);X=Math.max(X,it*.8),A=Math.max(A,it*Sn(T,.42,.56)*.9)}A=Math.max(A,N*.85,1-Sn(w,4,4.7)),X=Math.max(X,N*.5),D=Math.min(1,D)*(1-A),_=Math.min(1,_),E=Math.min(1,E)*(1-A)*(1-D*.5);let z=Math.max(D,_,E,A,X);a.set([Math.max(0,1-z),X*(1-Math.max(D,_,E)),D*(1-_)],m*3),l.set([E,_,A],m*3),c[m]=g}s.setAttribute("w1",new fn(a,3)),s.setAttribute("w2",new fn(l,3));let h=new vn({roughness:.93}),u={value:I0("",!0)},d={value:I0("_n",!1)};h.onBeforeCompile=m=>{m.uniforms.tA=u,m.uniforms.tN=d,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 w1; attribute vec3 w2; varying vec3 vA; varying vec3 vB; varying vec3 vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA = w1; vB = w2; vWn = normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray tA; uniform sampler2DArray tN; varying vec3 vA; varying vec3 vB; varying vec3 vWn; vec3 gTn = vec3(0.);`).replace("#include <map_fragment>",`
{ float w[6]; w[0]=vA.x; w[1]=vA.y; w[2]=vA.z; w[3]=vB.x; w[4]=vB.y; w[5]=vB.z; vec3 cs[6]; float tot = 0.; vec2 uv = vFw.xz * .23; vec3 bl = pow(abs(vWn), vec3(4.)); bl /= bl.x+bl.y+bl.z;
  for (int i=0;i<6;i++){ cs[i]=vec3(0.); if (w[i] < .02) { w[i]=0.; continue; } float l=float(i); vec2 u = i==5 ? uv*1.5 : uv;
    vec3 c = i==2 ? texture(tA, vec3(vFw.zy*.2,l)).rgb*bl.x + texture(tA, vec3(u*.87,l)).rgb*bl.y + texture(tA, vec3(vFw.xy*.2,l)).rgb*bl.z : mix(texture(tA, vec3(u,l)).rgb, texture(tA, vec3(u*.31+.37,l)).rgb, i==5 ? .15 : .42);
    cs[i]=c; float lum = dot(c, vec3(.4)); w[i] = pow(w[i]*(.55+lum), 3.); tot += w[i]; }
  vec3 col = vec3(0.); for (int i=0;i<6;i++){ if (w[i]<=0.) continue; float k=w[i]/max(tot,1e-5); col += cs[i]*k; if (k>.12){ vec3 t = texture(tN, vec3((i==5?uv*1.5:uv), float(i))).xyz*2.-1.; gTn += t*k*(i==2?1.5:i==4?.5:1.); } }
  diffuseColor.rgb = col * mix(.86, 1.12, fn2(vFw.xz*.45)); if (vFw.y < -.2) diffuseColor.rgb = mix(diffuseColor.rgb*.75, vec3(.05,.2,.22), smoothstep(-.2,-1.2,vFw.y)); }`).replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(normalize(vWn + vec3(gTn.x, 0., -gTn.y) * .85), 0.)).xyz);")};let p=new Ze(s,h);return p.receiveShadow=p.castShadow=!0,n.add(p),p}function L0(n,t){let s=new Uint8Array(262144);for(let S=0;S<256;S++)for(let x=0;x<256;x++){let g=(x+.5)/256*92-46,M=(S+.5)/256*92-92/2,T=Math.abs(g)<29&&Math.abs(M)<29?Xn(g,M):-1.6;for(let[E,_,A]of t)T=Math.max(T,.5-(Math.hypot(g-E,M-_)/A/(.98+(Ii(g*.8,M*.8)-.5)*.25))**2*.82);let w=Math.max(0,Math.min(255,(T+1.6)/3.2*255)),D=(S*256+x)*4;s[D]=s[D+1]=s[D+2]=w,s[D+3]=255}let r=new ks(s,256,256);r.minFilter=r.magFilter=xn,r.needsUpdate=!0;let o=document.createElement("canvas");o.width=o.height=512;let a=o.getContext("2d"),l=a.createImageData(512,512),c=6.28318/512,h=Array.from({length:34},(S,x)=>{let g=nn(x,3)*6.28,M=2+Math.floor(nn(x,9)*26);return[Math.round(Math.cos(g)*M),Math.round(Math.sin(g)*M),nn(x,5)*6.28,1/(2+M)]}),u=new Float32Array(512*512);for(let S=0;S<512;S++)for(let x=0;x<512;x++){let g=0;for(let[M,T,w,D]of h)g+=(1-Math.abs(Math.sin((M*x+T*S)*c/2*2+w)))*D;u[S*512+x]=g}for(let S=0;S<512;S++)for(let x=0;x<512;x++){let g=S*512+x,M=u[g],T=g*4;l.data[T]=128+(M-u[S*512+(x+1)%512])*520,l.data[T+1]=128+(M-u[(S+1)%512*512+x])*520,l.data[T+2]=255,l.data[T+3]=255}a.putImageData(l,0,0);let d=new Fr(o);d.wrapS=d.wrapT=zi,d.repeat.set(7,7),d.anisotropy=8;let p=new vn({roughness:.09,metalness:.02,normalMap:d,normalScale:new St(.42,.42),transparent:!0,envMapIntensity:1.5});p.onBeforeCompile=S=>{S.uniforms.tH={value:r},S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tH;`).replace("#include <map_fragment>",`
{ float t = fogNear, h = texture2D(tH, vFw.xz/92.+.5).r*3.2-1.6, dep = -.25-h, n = fn2(vFw.xz*1.6+t*.25), n2 = fn2(vFw.xz*5.-t*.4);
  vec3 col = mix(vec3(.16,.52,.5), vec3(.035,.2,.27), smoothstep(.05,.95,dep)); col = mix(col, vec3(.012,.085,.14), smoothstep(.8,1.4,dep));
  float edge = smoothstep(.17+n*.12, .02, dep), wave = smoothstep(.62,.95, sin(dep*17. - t*1.25 + n*4.5)) * smoothstep(.85,.1,dep);
  float foam = clamp(edge*.95 + wave*.6*smoothstep(.3,.7,n2), 0., 1.); diffuseColor.rgb = mix(col, vec3(.93,.96,.95), foam); diffuseColor.a = mix(mix(.62,.97,smoothstep(0.,.7,dep)), .95, foam); }`).replace("#include <normal_fragment_maps>",`
{ vec3 a = texture2D(normalMap, vNormalMapUv + fogNear*vec2(.004,.006)).xyz*2.-1., b = texture2D(normalMap, vNormalMapUv*2.4 - fogNear*vec2(.009,.005)).xyz*2.-1.; vec3 mapN = normalize(vec3((a.xy + b.xy*.7) * normalScale, 1.)); normal = normalize(tbn * mapN); }`)};let m=new Ze(new gs(43,96),p);return m.rotation.x=-Math.PI/2,m.position.y=as,m.receiveShadow=!0,n.add(m),m}function N0(n,t){let e=[2500,11e3,34e3][t],i=new rn,s=[],r=[],o=[];for(let m=0;m<4;m++){let S=m*1.7,x=Math.cos(S)*.05,g=Math.sin(S)*.05,M=.018,T=Math.cos(S*2.3)*.06,w=Math.sin(S*2.3)*.06,D=.13+m*.025;s.push(x-M,0,g,x+M,0,g,x+T,D,g+w),r.push(.42,.42,.42,.42,.42,.42,1.25,1.25,1.1);for(let E=0;E<3;E++)o.push(0,1,0)}i.setAttribute("position",new Ce(s,3)),i.setAttribute("color",new Ce(r,3)),i.setAttribute("normal",new Ce(o,3));let a=cf(new vn({vertexColors:!0,roughness:.85,side:kn}),1.6),l=new zs(i,a,e),c=new Un,h=new ce,u=0;for(let m=0;m<e*6&&u<e;m++){let S=nn(m,1.3)*6.283,x=Math.sqrt(nn(m,7.7))*23.4,g=Math.sin(S)*x,M=Math.cos(S)*x,T=Xn(g,M);if(T<.5||T>2.5||x<4.9||jh(g,M)>.15||[0,1,2,3].some(D=>{let E=Ri(D);return Math.hypot(g-E.x,M-E.z)<5.7}))continue;let w=Ii(g*.9,M*.9);w>.66||P0(g,M)>.5||(c.position.set(g,T-.01,M),c.rotation.y=S*9,c.scale.setScalar(.75+nn(M,g)*.9+(Ii(g*.4,M*.4)>.55?.5:0)),c.updateMatrix(),l.setMatrixAt(u,c.matrix),l.setColorAt(u,h.setRGB(.2+w*.16+nn(g,2)*.05,.32+nn(g,M)*.1,.09+nn(M,3)*.03)),u++)}l.count=u,l.receiveShadow=!0,l.frustumCulled=!1,n.add(l);let d=new zs(new Vi(.045,0),new vn({roughness:.7}),420);u=0;for(let m=0;m<4e3&&u<420;m++){let S=nn(m,21)*6.283,x=5+nn(m,33)*17.5,g=Math.sin(S)*x,M=Math.cos(S)*x,T=Xn(g,M);T<.6||T>1.8||jh(g,M)>.1||Ii(g*.7+5,M*.7)<.55||[0,1,2,3].some(w=>{let D=Ri(w);return Math.hypot(g-D.x,M-D.z)<5.8})||(c.position.set(g,T+.16,M),c.scale.setScalar(.7+nn(g,M)*.8),c.updateMatrix(),d.setMatrixAt(u,c.matrix),d.setColorAt(u,h.set([16049824,15231066,16184319,11963104][Math.floor(nn(m,4)*4)])),u++)}d.count=u,n.add(d);let p=new zs(p0(),Ys.rock,170);u=0;for(let m=0;m<6e3&&u<170;m++){let S=nn(m,51)*6.283,x=6+nn(m,63)*18,g=Math.sin(S)*x,M=Math.cos(S)*x,T=Xn(g,M);if(T<-.6||jh(g,M)>.02||[0,1,2,3].some(D=>{let E=Ri(D);return Math.hypot(g-E.x,M-E.z)<6.9})||P0(g,M)<.35&&nn(m,8)<.8)continue;c.position.set(g,T-.05,M),c.rotation.set(nn(m,1)*6,nn(m,2)*6,0);let w=.12+nn(m,6)**3*.75;c.scale.set(w,w*.75,w),c.updateMatrix(),p.setMatrixAt(u,c.matrix),p.setColorAt(u,h.setScalar(.62+nn(m,9)*.3)),u++}p.count=u,p.castShadow=p.receiveShadow=!0,n.add(p)}function cf(n,t){return n.onBeforeCompile=e=>{e.uniforms.uT=hf,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
{ vec2 ip = instanceMatrix[3].xz; float a = sin(uT*1.7 + ip.x*.6 + ip.y*.4) + sin(uT*3.1 + ip.x*1.9)*.4; transformed.x += a*position.y*.045*${t.toFixed(2)}; transformed.z += cos(uT*1.3 + ip.y*.7)*position.y*.03*${t.toFixed(2)}; }
#endif`),n.userData.snow&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ float sn = smoothstep(2.7, 4.3, vFw.y + fn2(vFw.xz*2.)) * smoothstep(.1,.65, normalize(cross(dFdx(vFw), dFdy(vFw))).y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.88,.92,.97), sn); }`))},n}var hf={value:0};function U0(n,t){new Jh().load(new URL("tex/sky.exr",document.baseURI).href,e=>{e.mapping=Wr;let i=new jo(n);t.environment=i.fromEquirectangular(e).texture,t.background=t.environment,t.backgroundBlurriness=.32,i.dispose()},void 0,e=>console.warn("\u05E9\u05DE\u05D9\u05D9\u05DD",e))}var sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Lb=new zr(-1,1,1,-1,0,1),uf=class extends rn{constructor(){super(),this.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ce([0,2,0,0,2,0],2))}},Nb=new uf,yr=class{constructor(t){this._mesh=new Ze(Nb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Lb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var jr=class extends Pi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qs.clone(t.uniforms),this.material=new Fn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new yr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rl=class extends Pi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},tu=class extends Pi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var eu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new St);this._width=i.width,this._height=i.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jr(sa),this.copyPass.material.blending=Vs,this.timer=new tl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Rl!==void 0&&(o instanceof Rl?i=!0:o instanceof tu&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var nu=class extends Pi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ce}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var F0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ra=class n extends Pi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Rn(r,o,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Rn(r,o,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=F0;this.highPassUniforms=qs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new St(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qs.clone(sa.uniforms),this.blendMaterial=new Fn({uniforms:this.copyUniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,premultipliedAlpha:!0,blending:il,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ce,this._oldClearAlpha=1,this._basic=new es,this._fsQuad=new yr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new St(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Fn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Fn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ra.BlurDirectionX=new St(1,0);ra.BlurDirectionY=new St(0,1);var Il={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var iu=class extends Pi{constructor(){super(),this.isOutputPass=!0,this.uniforms=qs.clone(Il.uniforms),this.material=new Wo({name:Il.name,uniforms:this.uniforms,vertexShader:Il.vertexShader,fragmentShader:Il.fragmentShader}),this._fsQuad=new yr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===sn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===al&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var df=class extends jr{constructor(t){super({uniforms:{tDiffuse:{value:null},tDepth:{value:null},P:{value:null},I:{value:null},px:{value:new St}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v; uniform sampler2D tDiffuse, tDepth; uniform mat4 P, I; uniform vec2 px;
vec3 pos(vec2 u){ vec4 q = I*vec4(vec3(u, texture2D(tDepth,u).r)*2.-1., 1.); return q.xyz/q.w; }
void main(){ vec4 c = texture2D(tDiffuse,v); float d = texture2D(tDepth,v).r; if (d>=1.) { gl_FragColor=c; return; } vec3 p = pos(v), l = pos(v-vec2(px.x,0.)), r = pos(v+vec2(px.x,0.)), u = pos(v+vec2(0.,px.y)), b = pos(v-vec2(0.,px.y));
 vec3 dx = abs(l.z-p.z)<abs(r.z-p.z) ? p-l : r-p, dy = abs(b.z-p.z)<abs(u.z-p.z) ? p-b : u-p, n = normalize(cross(dx,dy)); float R = .8, s = P[1][1]*R/-p.z*.5, a = 0., j = fract(52.98*fract(dot(gl_FragCoord.xy, vec2(.0671,.00584)))); 
 for (int i=0;i<16;i++){ float t=(float(i)+j)/16., g=float(i)*2.39996+j*6.283; vec3 q = pos(v+vec2(cos(g)*px.x/px.y,sin(g))*t*s)-p; float k=dot(q,q); a += max(0., dot(q,n)-.02-.002*-p.z)/(sqrt(k)+.05)*smoothstep(R*R*1.6,0.,k); }
 float o = clamp(1.-a/16.*2.1,.25,1.); gl_FragColor = vec4(c.rgb*mix(vec3(o*o*.9+.1,o*o*.95+.05,o), vec3(1.), smoothstep(1.2,3.,dot(c.rgb,vec3(.4)))), c.a); }`}),this.cam=t}render(t,e,i,...s){let r=this.uniforms;r.tDepth.value=i.depthTexture,r.P.value=this.cam.projectionMatrix,r.I.value=this.cam.projectionMatrixInverse,super.render(t,e,i,...s)}};function O0(n,t,e){let i=2,s=1,r=1,o=new Rn(4,4,{type:mn,samples:4,depthTexture:new ns(4,4,Ci)}),a=new eu(n,o),l=new df(e),c=new ra(new St(4,4),.16,.55,1.9),h=new jr({uniforms:{tDiffuse:{value:null},px:{value:new St},foc:{value:.5},amt:{value:1},night:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v; uniform sampler2D tDiffuse; uniform vec2 px; uniform float foc, amt, night;
void main(){ float d = abs(v.y-foc), b = smoothstep(.2,.62,d)*amt; vec3 c = texture2D(tDiffuse,v).rgb; if (b > .02) { float n=1.; for (int i=1;i<20;i++){ float a=float(i)*2.39996, r=sqrt(float(i)/19.)*b*7.; vec3 s=texture2D(tDiffuse, v+vec2(cos(a),sin(a))*r*px).rgb; float k=1.+dot(s,vec3(.5)); c+=s*k; n+=k; } c/=n; }
 float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.12-night*.2); c=mix(c,c*c*(3.-2.*c),.22); c+=(vec3(.018,.012,-.012)*(1.-night)+vec3(-.008,.0,.02)*night)*(1.-l); vec2 e=v-.5; c*=1.-dot(e,e)*.62; gl_FragColor=vec4(c,1.); }`});a.addPass(new nu(t,e)),a.addPass(l),a.addPass(c),a.addPass(new iu),a.addPass(h);let u=()=>{l.enabled=i>1,c.enabled=i>0,h.uniforms.amt.value=i>0?1:0};return{render:()=>a.render(),size:(d,p,m)=>{s=d,r=p,a.setPixelRatio(m),a.setSize(s,r),c.setSize(s*m/2,r*m/2),l.uniforms.px.value.set(1/(s*m),1/(r*m)),h.uniforms.px.value.set(1.5/(s*m)*Math.max(1,m),1.5/(r*m)*Math.max(1,m))},set quality(d){i=d,u()},set night(d){h.uniforms.night.value=d},set focus(d){h.uniforms.foc.value=d}}}var ze=(n,t)=>n+Math.random()*(t-n),B0=(n,t=60)=>Array.isArray(n)&&n.length===3&&n.every(e=>Number.isFinite(e))?Xt(...n.map(e=>Math.max(-t,Math.min(t,e)))):null,su=n=>n.toArray().map(t=>Math.round(t*100)/100);function k0(n){let{sc:t,things:e,burst:i,puff:s,spark:r,dust:o}=n,a=new Map,l=[],c=[],h=[],u=null,d=0,p=new kr(16761466,0,34,1.4);t.add(p);let m=new Da(new rn,new ko({color:new ce(3,3.4,5)}));m.visible=!1,m.frustumCulled=!1,t.add(m);let S=$=>n.K().find(at=>{let V=Ri(at.i);return Math.hypot($.x-V.x,$.z-V.z)<5.9}),x=$=>Math.max(Xn($.x,$.z),as),g=new Gi,M=Xt(0,0,0),T=$=>$.kind,w=($,at,V,k)=>{let ft=S(at);ft&&n.onPrank({what:$,k:ft.i,by:V,id:k})};function D($){let at=n.find($);if(!at||at.kind==="fixed"||at.gone)return null;let V=a.get($);if(!V){let k=at.o;V={t:at,id:$,home:null},k.parent!==t&&(V.par=k.parent,V.loc=[k.position.clone(),k.quaternion.clone(),k.scale.clone()],t.attach(k)),at.anim||(V.home=[k.position.clone(),k.quaternion.clone()]),a.set($,V)}return V.st="held",V.v=Xt(0,0,0),V.spin=Xt(0,0,0),V.pos=V.pos||at.o.position.clone(),V.pos.copy(at.o.position),V.q=at.o.quaternion.clone(),V.o=at.o,at.o.userData.loose=!0,V.goal=V.pos.clone(),V.hop=0,V}function E($,at=!0){let V=D($);return V?(at&&(u=V,n.send({a:"grab",id:$})),pe({person:"yelp",sheep:"baa",camel:"camel",horse:"horse",ship:"creak",balloon:"whoosh",whale:"whale"}[T(V.t)]||"pick"),!0):!1}function _($){u&&u.goal.copy($)}function A($,at,V){$.st="fly",$.v.copy(at),$.by=V,$.spin.set(ze(-1,1),ze(-1,1),ze(-1,1)).multiplyScalar(Math.min(9,1.5+at.length()*.5)),$.b=0,pe("whoosh")}function X($){if(!u)return;let at=u;u=null,$.clampLength(0,26),n.send({a:"throw",id:at.id,p:su(at.pos),v:su($)}),A(at,$,"me")}function N($){let{t:at}=$,V=at.o;V.userData.loose=!1,$.par?($.par.attach(V),V.position.copy($.loc[0]),V.quaternion.copy($.loc[1]),V.scale.copy($.loc[2])):$.home&&(V.position.copy($.home[0]),V.quaternion.copy($.home[1])),a.delete($.id),u===$&&(u=null)}function z($,at,V,k){let ft=$.t.o,vt=$.pos.clone();ft.visible=!1,$.t.gone=!0;for(let Ut=0;Ut<V;Ut++)Z(vt,k[Ut%k.length]);i(vt,16763274,30,6,.8),setTimeout(()=>{ft.visible=!0,$.t.gone=!1,N($)},at*1e3),$.st="gone"}let Q=new mi(.34,.07,.12);function Z($,at,V=7){let k=new Ze(Q,new vn({color:at,roughness:.8}));k.castShadow=!0,k.position.copy($),k.scale.setScalar(ze(.6,1.6)),t.add(k),c.push({m:k,v:Xt(ze(-1,1)*V*.6,ze(.4,1)*V,ze(-1,1)*V*.6),s:Xt(ze(-9,9),ze(-9,9),ze(-9,9)),l:ze(3,6)}),c.length>90&&(t.remove(c[0].m),c[0].m.material.dispose(),c.shift())}function et($){let at=$.pos,V=T($.t),k=-$.v.y,ft=Xn(at.x,at.z)<as-.05&&Math.hypot(at.x,at.z)<42.5,vt=Math.hypot(at.x,at.z)>42.5,Ut=S(at);if(ft){if(i(at,15005432,40,5+k*.25,.8),i(at,12576492,26,3,.7),pe("splash"),V==="ship"||V==="whale"){$.st="back",$.t0=0,$.from=at.clone();return}$.by==="me"&&n.onPrank({what:"sea",by:$.by,id:$.id}),$.st="swim",$.t0=0,$.from=at.clone();return}if(k>3&&(o(at,12+k),pe(V==="ship"||V==="whale"?"crash":V==="sheep"?"baa":"bonk")),Ut&&$.b===0&&(it(Ut,at,V==="ship"||V==="whale"?1.4:.6),w(V==="ship"?"ship":"throw",at,$.by,$.id)),V==="ship"&&k>2.5){n.shake(.5),pe("crash"),z($,9,26,[9067060,7029795,15787728,11039812]);return}V==="whale"&&n.shake(.6);let It={sheep:.62,person:.34,camel:.3,horse:.3,whale:.25,balloon:.2}[V]??.3;if(k>2.2&&$.b<4){$.b++,$.v.set($.v.x*.6,k*It,$.v.z*.6),$.spin.multiplyScalar(.7),at.y=x(at)+.02;return}$.st="dizzy",$.t0=0,$.from=at.clone(),vt&&($.t0=1.2)}function it($,at,V){for(let k in $.b){let ft=$.b[k].m;ft.getWorldPosition(M);let vt=Math.hypot(M.x-at.x,M.z-at.z);vt<2.6&&h.push({m:ft,t:0,f:V*(1-vt/3.4),r:ft.rotation.clone()})}}let ht=new Map,ot=$=>{if(!ht.has($)){let at=$.clone();at.color=new ce(3024419),at.emissive&&(at.emissive.set(16730642),at.emissiveIntensity=.035),at.onBeforeCompile=$.onBeforeCompile,at.customProgramCacheKey=$.customProgramCacheKey,ht.set($,at)}return ht.get($)};function wt($,at){let V=l.find(ne=>ne.id===$);if(V)return V.t=Math.min(V.t,1),!0;let k,ft,vt=.8,Ut=1.4,It;if(/^b:\d:\w+$/.test($)){let[,ne,ye]=$.split(":"),re=n.K()[+ne]?.b,Ve=re&&Object.hasOwn(re,ye)&&re[ye];if(!Ve)return!1;k=Ve.m}else if(/^t:\w+:\d+$/.test($)){if(It=n.tree($),!It)return!1;ft=It.p.clone(),vt=.4,Ut=1.3}else{let ne=n.find($);if(!ne||ne.gone)return!1;k=ne.o}k&&(g.setFromObject(k),ft=g.getCenter(Xt(0,0,0)),ft.y=g.min.y,vt=Math.min(1.5,(g.max.x-g.min.x)/2.4),Ut=Math.min(2.6,g.max.y-g.min.y));let ge=k&&n.find($);return ge?.kind==="balloon"?(Gt($,at),!0):(pe("fire"),l.push({id:$,o:k,p:ft,r:vt,h:Ut,tree:It,t:0,by:at}),l.length>14&&Tt(l.shift()),ge?.kind==="person"&&(ge.o.userData.panic=4,pe("yelp")),w("fire",ft,at,$),!0)}let ct=($,at)=>{$.black!==at&&($.black=at,$.tree?$.tree.paint(at?.13:1):$.o.traverse(V=>{!V.isMesh||V.material===Ys.glow||(at?(V.userData.m0??=V.material,V.material=ot(V.userData.m0)):V.userData.m0&&(V.material=V.userData.m0))}))},Tt=$=>{ct($,!1);let at=$.p.clone().add(Xt(0,$.h*.5,0));for(let V=0;V<8;V++)s(at.clone().add(Xt(ze(-$.r,$.r),0,ze(-$.r,$.r))),15327954,.9)};function Gt($,at){let V=n.find($);if(!V||V.gone)return;let k=a.get($)||D($);if(!k)return;u===k&&(u=null);let ft=k.pos.clone().add(Xt(0,2,0));pe("boom"),d=1,p.position.copy(ft);for(let vt of[16738847,16760906,12071466,15315260])i(ft,vt,34,8,1.3);k.pos.copy(ft),z(k,16,18,[12071466,15315260,15786176]),n.shake(.35),at&&n.onPrank({what:"balloon",by:at,id:$})}function Wt($,at){pe("boom"),d=1,p.position.copy($).y+=1.5,n.shake(.7);for(let k of[16734751,16756797,16771504])i($.clone().add(Xt(0,.4,0)),k,40,9,.9);for(let k=0;k<16;k++)s($.clone().add(Xt(ze(-1.4,1.4),ze(.2,2),ze(-1.4,1.4))),k%2?3946035:6971482,ze(1.2,2.2));for(let k=0;k<12;k++)Z($,[7035464,9075302,4997176][k%3],9);for(let k of n.all()){if(k.kind==="fixed"||k.gone)continue;k.o.getWorldPosition(M);let ft=M.distanceTo($);if(ft>4.6)continue;if(k.kind==="balloon"){Gt(k.id,at);continue}let vt=D(k.id);vt&&A(vt,Xt(M.x-$.x,0,M.z-$.z).normalize().multiplyScalar(7-ft).add(Xt(ze(-1,1),9.5-ft*1.2,ze(-1,1))),"boom")}let V=S($);V&&(it(V,$,1.6),w("bomb",$,at))}function me($,at){let V=new Mn;V.add(new Ze(new gi(.34,18,14),new vn({color:1776414,roughness:.35,metalness:.6})),new Ze(new Bn(.09,.1,.14,10).translate(0,.36,0),new vn({color:9071162}))),V.traverse(k=>{k.castShadow=!0}),V.position.copy($).y+=15,t.add(V),pe("fall"),c.push({m:V,v:Xt(0,-3,0),s:Xt(2,0,3),l:9,hit:()=>Wt($,at),y:$.y+.3})}function mt($,at){let V=$.clone().add(Xt(ze(-3,3),20,ze(-3,3))),k=[];for(let vt=0;vt<=14;vt++)k.push(V.clone().lerp($,vt/14).add(vt&&vt<14?Xt(ze(-.6,.6),0,ze(-.6,.6)):Xt(0,0,0)));m.geometry.setFromPoints(k),m.visible=!0,setTimeout(()=>{m.visible=!1},170),d=2.2,p.position.copy($).y+=2,pe("thunder"),i($,14674175,40,6,.6);let ft=n.near($,1.9);ft?wt(ft,at):w("bolt",$,at)}let Bt=[];function qt($){let at=new Mn;for(let V=0;V<6;V++){let k=new Ze(new Vi(1,2),new vn({color:6713468,roughness:1}));k.position.set((V-2.5)*.8,Math.sin(V*2)*.25,Math.cos(V*3)*.6),k.scale.set(1.1,.65,.9),k.castShadow=!0,at.add(k)}at.position.copy($).y+=7,t.add(at),Bt.push({g:at,t:0,p:$.clone()}),pe("rain"),Bt.length>4&&t.remove(Bt.shift().g)}function ae($,at,V,k="me"){if(k==="me"&&n.send({a:$,p:su(at),id:V}),$==="torch"){let ft=at.clone().add(Xt(ze(-4,4),9,ze(-4,4))),vt=0,Ut=performance.now(),It=setInterval(()=>{vt=(performance.now()-Ut)/28;let ge=ft.clone().lerp(at,Math.min(1,vt/9));if(r(ge,Xt(0,1,0),16756797,.5,.3,-1),r(ge,Xt(ze(-1,1),1,ze(-1,1)),16734751,.35,.35,-1),vt>=9&&(clearInterval(It),!V||!wt(V,k))){let ne=n.near(at,1.4);(!ne||!wt(ne,k))&&i(at,16753966,16,3,.5)}},28)}else $==="bomb"?me(at,k):$==="bolt"?mt(at,k):$==="rain"&&qt(at)}function Rt($,at){let V=typeof $.id=="string"&&$.id.length<24?$.id:null,k=B0($.p),ft=B0($.v,26);if($.a==="grab"&&V)E(V,!1);else if($.a==="hold"&&V&&k){let vt=a.get(V);vt?.st==="held"&&vt!==u&&vt.goal.copy(k)}else if($.a==="throw"&&V&&k&&ft){let vt=a.get(V)||D(V);vt&&vt!==u&&(vt.pos.copy(k),A(vt,ft,at))}else $.a==="pop"&&V?Gt(V,at):["torch","bomb","bolt","rain"].includes($.a)&&k&&ae($.a,k,V,at)}let le=0;function We($,at){d=Math.max(0,d-$*4),p.intensity=d*260,le+=$,u&&le>.14&&(le=0,n.send({a:"hold",id:u.id,p:su(u.goal)}));for(let V of[...a.values()]){let k=V.t.o;if(!k.parent){a.delete(V.id),u===V&&(u=null);continue}if(V.st==="gone")continue;let ft=V.t.anim?k.position.clone():V.par?V.par.localToWorld(V.loc[0].clone()):V.home[0],vt=V.t.anim?k.quaternion.clone():V.par?V.par.getWorldQuaternion(new Cn).multiply(V.loc[1]):V.home[1];if(V.st==="held"){let Ut=V.goal.clone().sub(V.pos);V.pos.addScaledVector(Ut,1-Math.exp(-$*14)),V.q.setFromEuler(new ci(Ut.z*.35+Math.sin(at*11)*.12,V.q.y,-Ut.x*.35+Math.cos(at*9)*.12)),V.t.kind==="person"&&k.userData.walk?.(at*1.6,!0)}else if(V.st==="fly"){let Ut=V.t.kind==="balloon"?2.4:17;V.v.y-=Ut*$,V.pos.addScaledVector(V.v,$),V.q.multiply(new Cn().setFromEuler(new ci(V.spin.x*$,V.spin.y*$,V.spin.z*$)));let It=Math.hypot(V.pos.x,V.pos.z)>45?-3.2:x(V.pos);V.pos.y<=It&&V.v.y<0&&(V.pos.y=It,et(V)),V.t.kind==="ship"&&Math.random()<.3&&s(V.pos,15267062,.4)}else if(V.st==="swim"){if(V.t0+=$,V.q.slerp(vt,$*3),V.pos.y=as-.18+Math.sin(at*6)*.05,V.t0>1.4){let Ut=ft.clone().sub(V.pos);Ut.y=0;let It=Ut.length();V.pos.addScaledVector(Ut.normalize(),Math.min(It,$*5)),Math.random()<.25&&r(V.pos.clone().add(Xt(0,.2,0)),Xt(ze(-1,1),1.6,ze(-1,1)),15005432,.16,.4),k.userData.walk?.(at,!0),(Xn(V.pos.x,V.pos.z)>as||It<.3)&&(V.st="back",V.t0=0,V.from=V.pos.clone())}}else if(V.st==="dizzy"){if(V.t0+=$,V.q.slerp(new Cn().setFromEuler(new ci(V.t0<.9&&V.t.kind!=="balloon"?1.4:0,0,0)),Math.min(1,$*7)),Math.random()<.3&&V.t0<1.3){let Ut=at*6;r(V.pos.clone().add(Xt(Math.cos(Ut)*.3,.8,Math.sin(Ut)*.3)),Xt(0,.2,0),16769658,.16,.4,0)}V.t0>1.5&&(V.st="back",V.t0=0,V.from=V.pos.clone())}else if(V.st==="back"){let Ut=Math.min(5,Math.max(1.2,V.from.distanceTo(ft)/6));V.t0+=$/Ut;let It=Math.min(1,V.t0),ge=It*It*(3-2*It);V.pos.lerpVectors(V.from,ft,ge);let ne=["ship","whale"].includes(V.t.kind),ye=V.t.kind==="balloon";if(!ne&&!ye&&(V.pos.y=Math.max(x(V.pos),It>.9?ft.y:-9)+Math.abs(Math.sin(at*9))*.12),V.q.slerp(vt,Math.min(1,$*5)),k.userData.walk?.(at,!0),It>=1){k.userData.walk?.(0,!1),N(V);continue}}k.position.copy(V.pos),k.quaternion.copy(V.q)}for(let V=l.length-1;V>=0;V--){let k=l[V];if(k.t+=$,k.o&&!k.o.parent){l.splice(V,1);continue}if(k.o&&k.o.userData.loose!==void 0&&k.o.getWorldPosition(k.p),k.t<9){let vt=k.t<1?1:2;for(let Ut=0;Ut<vt;Ut++){let It=k.p.clone().add(Xt(ze(-k.r,k.r),ze(.1,k.h),ze(-k.r,k.r)));r(It,Xt(ze(-.3,.3),ze(1.4,2.8),ze(-.3,.3)),[16730642,16747044,16765030][Ut+(Math.random()<.3?1:0)],ze(.35,.8),ze(.35,.7),-2)}Math.random()<.35&&s(k.p.clone().add(Xt(ze(-.4,.4),k.h,ze(-.4,.4))),4012085,ze(1,1.7)),k.t>.6&&ct(k,!0)}k.t>15&&(Tt(k),l.splice(V,1))}for(let V=c.length-1;V>=0;V--){let k=c[V];k.v.y-=17*$,k.m.position.addScaledVector(k.v,$),k.m.rotation.x+=k.s.x*$,k.m.rotation.z+=k.s.z*$,k.l-=$;let ft=k.y??x(k.m.position)+.05;k.hit?(r(k.m.position.clone().add(Xt(0,.5,0)),Xt(0,2,0),16765030,.3,.25),k.m.position.y<=ft&&(k.hit(),k.l=0)):k.m.position.y<ft&&(k.m.position.y=ft,k.v.set(k.v.x*.5,-k.v.y*.35,k.v.z*.5),k.s.multiplyScalar(.6)),k.l<.5&&!k.hit&&k.m.scale.multiplyScalar(.9),k.l<=0&&(t.remove(k.m),c.splice(V,1))}for(let V=h.length-1;V>=0;V--){let k=h[V];k.t+=$;let ft=Math.sin(k.t*24)*.16*k.f*Math.max(0,1-k.t/1.1);k.m.rotation.set(k.r.x+ft,k.r.y,k.r.z+ft*.7),k.t>1.1&&(k.m.rotation.copy(k.r),h.splice(V,1))}for(let V=Bt.length-1;V>=0;V--){let k=Bt[V];k.t+=$;for(let ft=0;ft<5;ft++)r(k.g.position.clone().add(Xt(ze(-2.4,2.4),-.6,ze(-1.6,1.6))),Xt(0,-13,0),12572906,.13,.55,4);for(let ft of l)Math.hypot(ft.p.x-k.p.x,ft.p.z-k.p.z)<4&&ft.t<15&&(ft.t=Math.max(ft.t,13.5));k.t>6&&(k.g.scale.multiplyScalar(.93),k.t>7&&(t.remove(k.g),Bt.splice(V,1)))}}return{grab:E,drag:_,release:X,use:ae,pop:Gt,remote:Rt,update:We,get holding(){return u},isLoose:$=>$.userData.loose===!0,settle:$=>{for(let at of[...a.values()])$.includes(at.t.o)&&N(at)},fires:l,loose:a}}function z0(n,t={}){let e=matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<820,i=matchMedia("(prefers-reduced-motion: reduce)").matches,s=new Vh({canvas:n,antialias:!1,powerPreference:"high-performance"}),r=Math.min(devicePixelRatio,2),o=t.quality??(e?1:2),a=o,l=t.quality!=null;s.setPixelRatio(r),s.shadowMap.enabled=!0,s.shadowMap.type=Gr,s.toneMapping=Hr,s.toneMappingExposure=1.02;let c=new Ia,h=new Qn(38,1,.5,260),u=new Xh(h,n);c.background=new ce(13608071),c.fog=new Ra(15780256,0,.5),U0(s,c);let d=O0(s,c,h);d.quality=o,u.enableDamping=!0,u.dampingFactor=.07,u.minDistance=9,u.maxDistance=92,u.maxPolarAngle=1.38,u.minPolarAngle=.15,u.enablePan=!1;let p=new Qa(16773336,3),m=new Ja(13625077,7035454,.9);p.castShadow=!0,p.shadow.mapSize.setScalar(a>1?4096:a?2048:1536),Object.assign(p.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:4,far:150}),p.shadow.bias=-6e-4,p.shadow.normalBias=.05,c.add(p,p.target,m);let S=D0(c,a),x=[Math.PI/4,-Math.PI/4,3*Math.PI/4,-3*Math.PI/4].map((b,B)=>[Math.sin(b)*34,Math.cos(b)*34,[4.6,4.4,4.5,4.8][B]]),g=L0(c,x);N0(c,a);let M=new Ze(new gs(43,48),new vn({color:1195852,roughness:1}));M.rotation.x=-Math.PI/2,M.position.y=-1.7,c.add(M);let T=new Ze(new $a([[42.6,-3.2],[42.6,.1],[43,.55],[44.4,.62],[45,.2],[45.3,-3.2]].map(b=>new St(...b)),96),new vn({map:Yh.map.clone(),color:9067062,roughness:.45,side:kn}));T.material.map.repeat.set(24,1),T.castShadow=T.receiveShadow=!0,c.add(T);let w=new Ze(new Ei(43.7,.09,6,120),new vn({color:14857036,metalness:1,roughness:.28}));w.rotation.x=Math.PI/2,w.position.y=.62,c.add(w);let D=new Ze(new gs(150,48),Yh);D.rotation.x=-Math.PI/2,D.position.y=-3.2,D.receiveShadow=!0,c.add(D);let E=[],_=[],A=(b,B,O,W=Xn(B,O),G=0,q=1)=>(b.position.set(B,W,O),b.rotation.y=G,b.scale.multiplyScalar(q),c.add(b),b),X=new Map,N=(b,B,O,W=!1)=>{let G={id:B,o:b,kind:O,anim:W,gone:!1};return b.userData.thing=G,X.set(B,G),b.traverse(q=>{q.userData.root=b}),b},z={sheep:"sheep",camel:"camel",ship:"ship",whale:"whale",balloon:"balloon",horse:"horse",v:"person"},Q=["camel","ship","whale","balloon"],Z=(b,B,O)=>{b.userData.toy=B,_[B]=O;let W=z[B.replace(/\d+$/,"")]||"fixed";return N(b,B,W,Q.includes(W))},et=0,it=b=>N(b,"h"+et++,"fixed"),ht={},ot=b=>{let[,B,O]=String(b).split(":"),W=Object.hasOwn(ht,B)&&ht[B];return!W||!W.at[+O]?null:{p:W.at[+O],paint:G=>{W.im.forEach(q=>{q.setColorAt(+O,wt.setScalar(G)),q.instanceColor.needsUpdate=!0})}}},wt=new ce;{let b={pine:[],oak:[],oak2:[],palm:[]},B=[170,300,620][a],O=0;for(let q=0;q<9e3&&O<B;q++){let tt=nn(q,71.3)*6.283,bt=Math.sqrt(.05+nn(q,13.9)*.95)*24,Zt=Math.sin(tt)*bt,se=Math.cos(tt)*bt,Ae=Xn(Zt,se);Ae<.5||Ae>4||bt<6.2||[0,1,2,3].some(Ye=>{let Mt=Ri(Ye),ue=si[Ye],Te=Zt*Math.sin(ue)+se*Math.cos(ue),On=Math.abs(Zt*Math.cos(ue)-se*Math.sin(ue));return Math.hypot(Zt-Mt.x,se-Mt.z)<7.6||Te>0&&Te<9&&On<1.6})||Ii(Zt*.35+40,se*.35)<.43||Math.abs(Xn(Zt+.3,se)-Ae)>.5||(b[Ae>1.7||se<0?"pine":nn(Zt,se)>.78?"oak2":"oak"].push([Zt,Ae,se]),O++)}for(let q=0;q<34;q++){let tt=nn(q,5.5)*6.28,bt=21.5+nn(q,8.8)*2.6,Zt=Math.sin(tt)*bt,se=Math.cos(tt)*bt,Ae=Xn(Zt,se);Ae>.05&&Ae<.6&&b.palm.push([Zt,Ae,se])}let W=new Un,G=q=>{let tt=Ys.leaf.clone();return tt.userData.snow=q==="pine",tt.customProgramCacheKey=()=>"leaf"+(q==="pine"),cf(tt,.8)};for(let q in b){let tt=Sl(q),bt=G(q);if(ht[q]={at:[],im:[]},!!b[q].length)for(let Zt in tt){let se=new zs(tt[Zt],Zt==="leaf"?bt:Ys[Zt],b[q].length);se.castShadow=se.receiveShadow=!0,se.userData.tree=q,b[q].forEach(([Ae,Ye,Mt],ue)=>{W.position.set(Ae,Ye-.04,Mt),W.rotation.y=nn(Ae,Mt)*6;let Te=.7+nn(Mt,Ae)*.75;W.scale.set(Te,Te*(.9+nn(Ae,3)*.35),Te),W.updateMatrix(),se.setMatrixAt(ue,W.matrix),se.setColorAt(ue,wt.setScalar(1)),ht[q].at[ue]??=Xt(Ae,Ye,Mt)}),c.add(se),ht[q].im.push(se)}}}let ct=new Xe;ct.add("stone",new Bn(3.6,3.75,.16,40),14734262,0,1).add("gold",new Ei(3.45,.035,5,60),14857036,0,1.09,0,[1.57,0,0]).add("stone",new Bn(.7,.85,.3,20),13616040,0,1.2);for(let b=0;b<5;b++){let B=b/5*6.283;ct.add("stone",new Bn(.55,.64,.42,14),15655624,Math.sin(B)*2.3,1.25,Math.cos(B)*2.3).add("gold",new Ei(.53,.025,5,26),14857036,Math.sin(B)*2.3,1.46,Math.cos(B)*2.3,[1.57,0,0])}c.add(ct.build());let Tt=new Xe().add("cloth",new gi(.62,16,12),10115636,0,1.78,0,[0,0,0],[1,.88,1]).add("cloth",new Bn(.34,.2,.36,12,1,!0),11102271,0,2.42).add("gold",new Ei(.21,.035,6,18),14857036,0,2.26,0,[1.57,0,0]).build();c.add(Tt),Tt.traverse(b=>{b.userData.pick={tab:"market"}});let Gt=b=>Xt(Math.sin(b/5*6.283)*2.3,1.48,Math.cos(b/5*6.283)*2.3),Wt=[],me=Object.fromEntries(["grass","sand"].map(b=>{let B=new Br,O=(W,G)=>{let q=B.load(new URL(`tex/${b}${W}.webp`,document.baseURI).href);return q.wrapS=q.wrapT=zi,q.anisotropy=8,G&&(q.colorSpace=Nn),q};return[b,new vn({map:O("",1),normalMap:O("_n"),roughness:.95,vertexColors:!0})]})),mt=(b,B,O,W,G,q=16777215)=>{let tt=new gi(O,64,32),bt=tt.attributes.position,Zt=tt.attributes.uv,se=new Float32Array(bt.count*3),Ae=new ce(q),Ye=new ce(15323808),Mt=new ce;for(let Te=0;Te<bt.count;Te++){let On=bt.getX(Te),Mi=bt.getZ(Te),so=.85+Ii(On*.8+b,Mi*.8+B)*.35,ua=Math.max(-1,bt.getY(Te)/O)*W*(bt.getY(Te)>0?1:2)+(bt.getY(Te)>0?(Ii(On*1.5,Mi*1.5)-.5)*.12:0);bt.setXYZ(Te,On*so,ua,Mi*so),Zt.setXY(Te,On*.3,Mi*.3),Mt.copy(Ye).lerp(Ae,G==="sand"?1:Sn(ua/W,.3,.55)).toArray(se,Te*3)}tt.setAttribute("color",new fn(se,3)),tt.computeVertexNormals();let ue=new Ze(tt,me[G]);return ue.castShadow=ue.receiveShadow=!0,ue.position.set(b,as-.05,B),c.add(ue),ue},Bt=[],qt=(b,B,O,W,G)=>{let q=ea("villager",G);c.add(q),Bt.push({o:q,cx:b,cz:B,r:O,y:W,a:Re(0,6),w:0,tx:b,tz:B,wave:0}),Z(q,"v"+Bt.length,()=>{let tt=Bt.find(bt=>bt.o===q);tt.wave=1.6,pe("hey")})},ae=(b,B)=>[Math.sin(b)*B,Math.cos(b)*B],Rt=Math.PI/4,le=[];{let[b,B]=ae(Rt,34);mt(b,B,4.6,1.1,"grass");let O=A(jd(),b-.6,B-.8,.72,-2.3,1.15),W=1;E.push((G,q)=>{W=wn(W,1,q*.4),O.userData.blades.rotation.z+=q*.7*W}),Z(O,"mill",()=>{W=14,pe("whoosh")}),it(A(Zh(15326400,10701362),b+1.7,B-1,.62,-2.2));for(let G=0;G<6;G++){let q=A(m0(),b+Math.sin(G*1.3)*2,B+Math.cos(G*1.3)*1.6+.6,.72,G),tt=0,bt=.72-Math.abs(Math.sin(G))*.12;E.push((Zt,se)=>{tt=Math.max(0,tt-se),q.position.y=bt+Math.abs(Math.sin(tt*9))*tt*.9,q.rotation.y+=Math.sin(Zt*.3+G*2)*se*.3}),Z(q,"sheep"+G,()=>{tt=1.4,pe("baa")})}qt(b,B,2.6,.7,5209504),qt(b,B,2.4,.7,12087354)}{let[b,B]=ae(-Rt,34);mt(b,B,4.4,.6,"sand");for(let q=0;q<3;q++)it(A(Zh([14279910,15785156,15255992][q],[4158597,12084015,8208950][q]),b-1.6+q*1.5,B-1+q%2*.6,.3,-.8-q*.3));let O=new Xe;for(let q=0;q<7;q++)O.add("wood",new mi(.6,.06,.34),10121029,0,.12,q*.38).add("wood",new Bn(.04,.04,.9,5),7029795,q%2?.3:-.3,-.2,q*.38);let W=A(O.build(),b+2.2,B-2.6,as+.25,2.4),G=new Xe().add("stone",new Bn(.24,.36,1.9,12),15920608,0,.95).add("stone",new Bn(.29,.33,.35,12),12071466,0,1).add("glow",new Bn(.17,.17,.3,10),16769952,0,2.05).add("cloth",new is(.3,.3,12),12071466,0,2.34).build();Z(A(G,b-2.2,B+1.6,.25),"light",()=>{pe("horn"),re(Xt(b-2.2,2.6,B+1.6),16769952,26,3)}),qt(b,B,2.5,.3,4158597),qt(b,B,2.5,.3,13672512),qt(b,B,2.2,.3,10238802)}{let[b,B]=ae(3*Rt,34);mt(b,B,4.5,.75,"sand");let O=Sl("palm");for(let G=0;G<6;G++)A(Zr(O),b+Math.sin(G*1.05)*1.3+.8,B+Math.cos(G*1.05)*1.3,.45,G);let W=new Ze(new gs(.9,32),new vn({color:1867654,roughness:.06}));W.rotation.x=-Math.PI/2,W.position.set(b+.8,.52,B),c.add(W);for(let G=0;G<4;G++){let q=g0();c.add(q);let tt=0,bt=G*.42;E.push((Zt,se)=>{tt=Math.max(0,tt-se);let Ae=Zt*.12+bt;q.position.set(b+Math.sin(Ae)*3.1,.3+Math.abs(Math.sin(tt*8))*tt*.6,B+Math.cos(Ae)*2.9),q.rotation.y=Ae+1.57,q.rotation.z=Math.sin(Zt*3+G)*.03}),Z(q,"camel"+G,()=>{tt=1.2,pe("camel")})}it(A(Jd(12084015),b-1.4,B+.4,.5,1)),qt(b,B,2,.5,15260864),qt(b,B,2,.5,7158418)}{let[b,B]=ae(-3*Rt,34);mt(b,B,4.8,.8,"grass",12103840);let O=new is(2.3,3,18,6,!0),W=O.attributes.position;for(let tt=0;tt<W.count;tt++)if(W.getY(tt)>.95){let Zt=Math.hypot(W.getX(tt),W.getZ(tt))||1;W.setXYZ(tt,W.getX(tt)/Zt*.72||.5,.95,W.getZ(tt)/Zt*.72)}else W.setX(tt,W.getX(tt)*(1+Ii(W.getX(tt),W.getZ(tt))*.15));O.computeVertexNormals();let G=new Xe().add("rock",O,6968904,0,1.4).add("glow",new gs(.66,16),16742954,0,2.3,0,[-1.57,0,0]).build();Z(A(G,b,B,.2),"volcano",()=>{pe("boom");for(let tt=0;tt<5;tt++)setTimeout(()=>re(Xt(b,2.8,B),[16738847,16757053,16727327][tt%3],34,6.5),tt*170);He=.5}),E.push(tt=>{Math.random()<.05&&Ve(Xt(b,2.7,B),9274752,1.1)});let q=Sl("palm");for(let tt=0;tt<7;tt++){let bt=tt*.9;A(Zr(q),b+Math.sin(bt)*3.5,B+Math.cos(bt)*3.4,.1,tt)}qt(b,B,3,.22,14250030),qt(b,B,3,.22,3112262)}for(let b=0;b<4;b++){let B=x0([12071466,2842536,14194222,3112262][b]);c.add(B);let O=0,W=b*1.6,G=28.6+b%2*11,q=W;E.push((tt,bt)=>{O=Math.max(0,O-bt),q+=bt*(.035+O*.12)*(b%2?1:-1),B.position.set(Math.sin(q)*G,as+Math.sin(tt*1.3+b)*.05,Math.cos(q)*G),B.rotation.set(Math.sin(tt*1.1+b)*.04,q+(b%2?1.57:-1.57),Math.sin(tt*.9+b)*.05)}),Z(B,"ship"+b,()=>{O=3,pe("horn")})}{let b=v0();c.add(b);let B=0;E.push((O,W)=>{B=Math.max(0,B-W);let G=-O*.05;b.position.set(Math.sin(G)*37.5,as-.28+Math.sin(O*.5)*.16+Math.sin(Math.min(1,B/1.6)*3.14)*1.1,Math.cos(G)*37.5),b.rotation.set(Math.cos(O*.5)*.06-(B>0?Math.cos(B/1.6*3.14)*.5:0),G-1.57,0)}),Z(b,"whale",()=>{B=1.6,pe("whale");let O=b.position.clone();O.y+=.8;for(let W=0;W<6;W++)setTimeout(()=>re(O,14086647,16,4.2,.55),W*90)})}{let b=_0();c.add(b);let B=0;E.push((O,W)=>{B=Math.max(0,B-W);let G=O*.045+1;b.position.set(Math.sin(G)*27,9.5+Math.sin(O*.4)*.7+B,Math.cos(G)*27),b.rotation.y+=W*(.1+B*4),b.rotation.z=Math.sin(O*.7)*.04}),Z(b,"balloon",()=>{B=2,pe("cheer");let O=b.position.clone();for(let W of[15909194,13124666,4884180,4168282])re(O,W,26,5,1.6)})}let We=[];{let b=new rn;b.setAttribute("position",new Ce([0,0,.1,.42,.06,-.05,0,0,-.1,0,0,.1,0,0,-.1,-.42,.06,-.05],3)),b.computeVertexNormals();let B=new es({color:16185072,side:kn});for(let O=0;O<12;O++){let W=new Ze(b,B);c.add(W),We.push(W)}}let $=[];{let b=new vn({color:16777215,roughness:1,emissive:5595238});for(let B=0;B<5;B++){let O=new Mn;for(let W=0;W<5;W++){let G=new Ze(new Vi(1,2),b);G.position.set((W-2)*.95,Math.sin(W*2)*.25,Math.cos(W*3)*.5),G.scale.set(1.1-Math.abs(W-2)*.25,.62-Math.abs(W-2)*.1,.85),O.add(G)}O.scale.setScalar(.8),c.add(O),$.push(O)}}let at=[900,1500,3e3][a],V=new rn,k=new Float32Array(at*3).fill(-99),ft=new Float32Array(at*3),vt=new Float32Array(at),Ut=Array.from({length:at},()=>({l:0})),It=0;V.setAttribute("position",new fn(k,3)),V.setAttribute("color",new fn(ft,3)),V.setAttribute("size",new fn(vt,1));let ge=new La(V,new Fn({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*k/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c*(1.+step(.85,c.r)*step(c.b,.3)*1.9),smoothstep(.5,.12,d));
#include <colorspace_fragment>
}`}));ge.frustumCulled=!1,c.add(ge);let ne=new ce;function ye(b,B,O,W,G,q=9){let tt=Ut[It],bt=It;It=(It+1)%at,Object.assign(tt,{l:G,m:G,v:B,g:q,s:W}),k[bt*3]=b.x,k[bt*3+1]=b.y,k[bt*3+2]=b.z,ne.set(O).toArray(ft,bt*3)}function re(b,B,O=20,W=4,G=1){for(let q=0;q<O;q++){let tt=Re(0,6.28),bt=Re(.2,1);ye(b,Xt(Math.cos(tt)*W*.45*bt,Re(.5,1)*W,Math.sin(tt)*W*.45*bt),B,Re(.1,.24),G*Re(.6,1.2))}}function Ve(b,B,O=.7){ye(b,Xt(Re(-.2,.2),Re(.5,1),Re(-.2,.2)),B,O,Re(1,2),-.1)}let J=(b,B=14,O=13350026)=>{for(let W=0;W<B;W++){let G=W/B*6.28;ye(b,Xt(Math.cos(G)*1.7,Re(.2,.9),Math.sin(G)*1.7),O,Re(.35,.7),Re(.5,.9),1)}},un=new Set,Fe=1,He=0,Ot=(b,B)=>new Promise(O=>un.add({t:0,d:b,f:B,r:O})),Ie=b=>Ot(b,()=>{}),de=b=>b*b*(3-2*b),Me=(b,B,O,W,G=2)=>Ot(W,q=>{let tt=de(q);b.position.lerpVectors(B,O,tt),b.position.y+=Math.sin(q*Math.PI)*G});async function F(b,B,O=4.2){for(let W=1;W<B.length;W++){let G=B[W-1],q=B[W],tt=G.distanceTo(q);if(tt<.05)continue;let bt=Math.atan2(q.x-G.x,q.z-G.z);await Ot(tt/O,Zt=>{b.position.lerpVectors(G,q,Zt),b.position.y=Math.max(Xn(b.position.x,b.position.z),wn(G.y,q.y,Zt)>1.5?0:-9),b.rotation.y+=Math.atan2(Math.sin(bt-b.rotation.y),Math.cos(bt-b.rotation.y))*.25,b.userData.moving=Ft})}}let C={citadel:[0,-.9],warehouse:[2.85,1.3],mine:[-2.9,-1.5],market:[2.9,-1.6],academy:[-0,-3.55],treasury:[-2.85,1.35]},rt={warehouse:[2.6,1],mine:[-2.6,-1],market:[2.4,-2.2],academy:[0,-.9]},_t=[],yt=null,Ft=0;function Yt(b,B,O){let W=new Mn,G=si[b]+Math.PI,q=Ri(b),tt={i:b,g:W,b:{},plots:{},stock:[],men:{guard:[],out:[],hurt:[]},workers:[],dr:null,stage:-1,away:!1};W.position.copy(q),W.rotation.y=G,c.add(W);let bt=O==="family"?rt:C;tt.at=(Ye,Mt,ue=0)=>W.localToWorld(Xt(Ye,ue,Mt)),W.updateMatrixWorld(),W.add(c0(b));let Zt=d0(In[b].c);Zt.position.set(-1.5,0,3.9),Zt.scale.setScalar(1.25),W.add(Zt),tt.flag=Zt,tt.gems=[],tt.guests=[],tt.wall=null,tt.knight=null;for(let Ye of pi({mode:O})){let Mt=l0();Mt.position.set(bt[Ye][0],0,bt[Ye][1]),Mt.traverse(ue=>{ue.userData.pick={tab:"build",id:Ye,k:b}}),W.add(Mt),tt.plots[Ye]=Mt}let se=h0();if(se.position.set(-7.4,-.15,2.6),W.add(se),tt.nest=Xt(-7.4,.72,2.6),O==="full"){let Ye=Jd(In[b].c);Ye.position.set(3.4,0,6.1),W.add(Ye),tt.fire=tt.at(3.4,6.1,.15);for(let ue of[0,1]){let Te=Kd([8015404,14273976,4862756,10251071][(b+ue)%4]);Te.position.set(4.5+ue*.7,0,5.4+ue*.5),Te.rotation.y=2+ue*.5,Z(Te,"horse"+b+ue,()=>{pe("horse"),re(Te.getWorldPosition(Xt()),13350026,10,2)}),W.add(Te)}let Mt=u0();Mt.position.set(1.5,0,3.2),Mt.rotation.y=-.5,W.add(Mt)}let Ae=new Xe;for(let Ye=0;Ye<3;Ye++)Ae.add("wood",new mi(.62,.07,.62),9068600,5.95,.05,.2+Ye*.78-.78,[0,0,0]);Ae.add("wood",new mi(.06,.3,2.7),12071466,6.42,.15,.2),W.add(Ae.build());for(let Ye=0;Ye<2;Ye++){let Mt=ea("worker",In[b].c);Mt.userData.home=tt.at(Ye?1:-1,1.6),Mt.position.copy(Mt.userData.home),c.add(Mt),tt.workers.push(Mt)}return tt}let pt={guard:(b,B)=>{let O=.5+b*.42;return B.at(Math.sin(O*(b%2?1:-1))*5.75,Math.cos(O)*5.75)},out:(b,B)=>B.at(2.4+b%5*.42,6.9+Math.floor(b/5)*.45),hurt:(b,B)=>B.at(1+b*.4,4.05)};function gt(b,B,O){let W=b.men[B];for(;W.length>O;)c.remove(W.pop());for(;W.length<O;){let G=ea("soldier",In[b.i].c);G.position.copy(pt[B](W.length,b)),B==="hurt"?(G.rotation.x=-1.45,G.position.y+=.12):G.rotation.y=si[b.i]+Math.PI,c.add(G),W.push(G)}}function Ht(b,B,O,W){let G=b.b[B];if(G?.l===O)return;if(G&&b.g.remove(G.m),!O){delete b.b[B],b.plots[B].visible=!0;return}let q=a0(B,O),tt=b.plots[B].position;if(q.position.copy(tt),q.rotation.y=tt.x*-.12,q.scale.setScalar(B==="citadel"?1.45:1.2),q.traverse(bt=>{bt.userData.pick={tab:"build",id:B,k:b.i}}),b.g.add(q),b.b[B]={l:O,m:q},b.plots[B].visible=!1,W){let bt=q.scale.x,Zt=b.g.localToWorld(tt.clone());Ot(.5,se=>{let Ae=se*se;q.position.y=(1-Ae)*5,q.scale.setScalar(bt)}).then(()=>{J(Zt,20),He=.25,pe("thud"),Ot(.25,se=>{let Ae=Math.sin(se*3.14)*.16;q.scale.set(bt*(1+Ae),bt*(1-Ae),bt*(1+Ae))})})}}function ee(b,B,O){if(b.stage===B)return;b.dr&&c.remove(b.dr),b.stage=B;let W=b.dr=Zd(B,b.i);if(W.position.copy(b.g.localToWorld(b.nest.clone())),W.rotation.y=si[b.i]+Math.PI+.7,c.add(W),Z(W,"dragon"+b.i,()=>{pe(B?"roar":"egg"),B&&H(b,14)}),O){let G=W.scale.x;re(W.position.clone().add(Xt(0,1,0)),In[b.i].d2,50,6,1.4),re(W.position.clone().add(Xt(0,1,0)),15909194,30,5,1.2),pe("roar"),Ot(.7,q=>W.scale.setScalar(G*(.3+.7*(1+Math.sin(q*9)*.2*(1-q))*de(q))))}}function H(b,B,O){let W=b.dr.userData.mouth;if(!W)return;let G=W.getWorldPosition(Xt()),q=O?O.clone().sub(G).normalize():Xt(0,.1,1).applyQuaternion(b.dr.getWorldQuaternion(new Cn));G.addScaledVector(q,.7);for(let tt=0;tt<B;tt++)setTimeout(()=>{for(let bt=0;bt<3;bt++)ye(G,q.clone().multiplyScalar(Re(6,10)).add(Xt(Re(-1,1),Re(-.6,1),Re(-1,1))),[16734751,16753966,16769162][bt],Re(.25,.65),Re(.35,.7),-1)},tt*22)}function ut(b,B){let O=JSON.stringify([Ui(B),B.gold]);if(b.sk===O)return;b.sk=O,b.stock.forEach(tt=>b.g.remove(tt)),b.stock=[];let{wh:W,yard:G}=Ui(B),q=0;for(let tt of B.keep)for(let bt=0;bt<W[tt];bt++){let Zt=Zs(tt);Zt.position.set(2.2+q%4*.5,.02+Math.floor(q/4)*0,2.55+Math.floor(q/4)*.5),Zt.rotation.y=q,b.g.add(Zt),b.stock.push(Zt),q++}q=0;for(let tt of B.keep)for(let bt=0;bt<G[tt]&&q<3;bt++){let Zt=Zs(tt);Zt.position.set(5.95,.1,.2+q*.78-.78),b.g.add(Zt),b.stock.push(Zt),q++}for(let tt=0;tt<B.gold;tt++){let bt=Yd();bt.position.set(-1.15+tt%2*.3,.05+Math.floor(tt/2)*.045,2.2),bt.rotation.y=tt,b.g.add(bt),b.stock.push(bt)}}function Lt(b){Wt.forEach(B=>c.remove(B)),Wt=b.map((B,O)=>{let W=Zs(B);return W.position.copy(Gt(O)),W.scale.setScalar(1.7),W.traverse(G=>{G.userData.pick={tab:"market",i:O}}),c.add(W),W})}let kt={architect:4882352,captain:10238770,tamer:4164186,merchant:13208107,sage:5917338,prince:3104704,miner:8022616,traveler:5214090,alchemist:9060256,queen:12728952,ranger:4876852,banker:3816004},Vt=[],Kt=b=>{let B=y0(kt[b],b);return B.userData.g=b,B.traverse(O=>{O.userData.pick={tab:"race"}}),c.add(B),B},be=(b,B)=>b.at(-2.2+B*.62,4.35,.02),Nt=b=>{let B=.63+b/5*6.283;return Xt(Math.sin(B)*2.95,1.08,Math.cos(B)*2.95)};function Le(b){let B=b.guests||[];Vt=Vt.filter(O=>B.includes(O.userData.g)||(c.remove(O),!1));for(let O of B)Vt.some(W=>W.userData.g===O)||Vt.push(Kt(O));Vt.forEach((O,W)=>{O.position.copy(Nt(W)),O.rotation.y=Math.atan2(O.position.x,O.position.z)}),b.players.forEach((O,W)=>{let G=_t[W],q=O.guests||[];for(;G.guests.length>q.length;)c.remove(G.guests.pop());for(;G.guests.length<q.length;)G.guests.push(Kt(q[G.guests.length]));G.guests.forEach((bt,Zt)=>{bt.position.copy(be(G,Zt)),bt.rotation.y=si[W]+Math.PI});let tt=(O.dia||[]).join();G.gemKey!==tt&&(G.gemKey=tt,G.gems.forEach(bt=>G.g.remove(bt)),G.gems=(O.dia||[]).map(bt=>{let Zt=Qd(),se=G.plots[bt].position;return Zt.position.set(se.x,3,se.z),G.g.add(Zt),Zt})),!!G.wall!=!!O.wall&&(G.wall&&G.g.remove(G.wall),G.wall=O.wall?tf():null,G.wall&&G.g.add(G.wall)),!!G.knight!=!!O.knight&&(G.knight&&G.g.remove(G.knight),G.knight=O.knight?ef(In[W].c):null,G.knight&&(G.knight.position.set(1.55,0,6.5),G.g.add(G.knight)))})}let he=[];function te(b){let B=new Mn,O=Ri(b);B.position.copy(O),B.rotation.y=si[b]+Math.PI;let W=[[15326400,10701362],[14279910,4158597],[15785156,8208950],[14999752,6126140]];[[-2.6,.6,.7],[-1.1,-2.4,.2],[1.9,-2.2,-.5],[2.9,.9,-.9],[.2,2.7,3]].forEach(([q,tt,bt],Zt)=>{let se=Zh(...W[(Zt+b)%4]);se.position.set(q,0,tt),se.rotation.y=bt,se.scale.setScalar(1.5),B.add(se),N(se,`hm${b}${Zt}`,"fixed")});let G=jd();G.position.set(.2,0,-.2),G.scale.setScalar(1.25),B.add(G);for(let[q,tt,bt,Zt]of[["oak",-4.4,-1.6,1.2],["oak",4.3,-1.9,1],["oak",-3.9,3,1.1],["pine",3.8,3.4,1],["oak",-.4,-4.5,1.2]]){let se=Zr(Sl(q));se.position.set(tt,0,bt),se.scale.setScalar(Zt),B.add(se)}return c.add(B),{g:B,w:G}}function Ne(){U?.settle(null),Vt.forEach(b=>c.remove(b)),Vt=[],_t.forEach(b=>b.guests.forEach(B=>c.remove(B))),he.forEach(b=>c.remove(b.g)),he=[],_t.forEach(b=>{c.remove(b.g,b.dr,...b.workers,...b.men.guard,...b.men.out,...b.men.hurt)}),_t=[],yt=null}function gn(b){if(U?.settle("men"),!yt||yt.n!==b.players.length||yt.mode!==b.mode){Ne(),yt={n:b.players.length,mode:b.mode},_t=b.players.map((B,O)=>Yt(O,b.players.length,b.mode));for(let B=_t.length;B<4;B++)he.push(te(B))}b.players.forEach((B,O)=>{let W=_t[O];for(let G of pi(b))Ht(W,G,B.b[G]);if(ee(W,B.dragon),ut(W,B),gt(W,"guard",B.guards),gt(W,"out",B.out),gt(W,"hurt",B.hurt),B.dOut!==W.away){W.away=B.dOut;let G=W.away?W.at(-3,8.2,.1):W.g.localToWorld(W.nest.clone());W.dr.position.copy(G)}}),b.market.join()!==yt.mk&&(yt.mk=b.market.join(),Lt(b.market)),Le(b),yt.turn=b.over?b.winner:b.turn}let qn=(b,B)=>{let O=Math.PI,W=si[b],G=si[B],q=Xt(Math.sin(W)*5,1,Math.cos(W)*5),tt=Xt(Math.sin(G)*5,1,Math.cos(G)*5),bt=q.clone().add(tt);return bt.lengthSq()<1?bt.set(Math.cos(W)*4.4,1,-Math.sin(W)*4.4):bt.normalize().multiplyScalar(4.6),[q,bt,tt]},br=(b,B)=>{pe("coin");for(let O=0;O<B;O++){let W=Yd();c.add(W);let G=b.at(-1+Re(-.4,.4),2.2+Re(-.4,.4),5+O*.5),q=Re(-9,9);Ot(.95,tt=>{let bt=tt<.55?1-(tt/.55)**2:Math.sin((tt-.55)/.45*Math.PI)*.16;W.position.set(G.x,1.2+bt*(G.y-1.2),G.z),W.rotation.set(q*(1-tt),q*tt,0)}).then(()=>c.remove(W))}},Sr=async(b,B,O)=>{let W=b.workers,G=qn(b.i,b.i===0?1:0)[0];await Promise.all(B.slice(0,2).map(async(q,tt)=>{let bt=W[tt],Zt=Zs(q),se=O||Gt(tt),Ae=bt.userData.home;Zt.scale.setScalar(1.3),c.add(Zt);let Ye=G.clone().add(Xt(Re(-.4,.4),0,Re(-.4,.4)));bt.position.copy(Ye),await Me(Zt,se.clone(),Ye.clone().add(Xt(0,1.1,0)),.3,1),bt.add(Zt),Zt.position.set(0,.8,0),pe("pick"),await F(bt,[Ye,b.at(tt?.3:-.3,5.3),Ae],11),bt.remove(Zt)}))};async function ha(b,B){U.settle("men");let O=_t[b.p],W=Xt(0,0,0);if(!(!O&&!["harvest","fair","wild","bag2"].includes(b.k))){if(b.k==="turn")if(yt.turn=b.p,b.got.length){let G="mine",q=O.b[G]?O.g.localToWorld(O.b[G].m.position.clone()):O.at(0,0);await Promise.all(b.got.map(async(tt,bt)=>{let Zt=Zs(tt);Zt.scale.setScalar(1.4),c.add(Zt),await Me(Zt,q,O.at(2.4+bt*.5,2.6),.45,2.4),c.remove(Zt)})),pe("pick")}else await Ie(.15);else if(b.k==="take")b.blind&&re(Xt(0,2.6,0),14857036,12,3),await Sr(O,b.res,b.blind?Xt(0,2.4,0):null);else if(b.k==="build")Ht(O,b.id,b.l,!0),await Ie(.85),b.l===3&&re(O.g.localToWorld(O.plots[b.id].position.clone()).add(Xt(0,2,0)),15909194,40,5,1.3);else if(b.k==="guest"){let G=Vt.find(tt=>tt.userData.g===b.g)||Kt(b.g);Vt=Vt.filter(tt=>tt!==G);let[q]=qn(O.i,O.i?0:1);pe("fanfare"),$n(O.at(0,4),.7),re(G.position.clone().add(Xt(0,1,0)),15909194,30,4,1),await F(G,[G.position.clone(),q,O.at(0,5.6),be(O,O.guests.length)],5),O.guests.push(G);for(let tt of[15909194,In[O.i].c])re(G.position.clone().add(Xt(0,1.2,0)),tt,34,6,1.3);pe("cheer"),await Ie(.5)}else if(b.k==="diamond"){let G=Qd(),q=O.plots[b.id].position;G.position.set(q.x,9,q.z),O.g.add(G),O.gems.push(G),O.gemKey=null,pe("gem"),$n(O.at(0,0),.8),await Ot(1,tt=>{G.position.y=wn(9,3,de(tt)),G.scale.setScalar(1+(1-tt)*1.6)}),re(O.g.localToWorld(G.position.clone()),12577279,44,5,1.1),await Ie(.3)}else if(b.k==="wall"){O.wall=tf(),O.g.add(O.wall),pe("win"),$n(O.at(0,0),.9);let G=O.wall;await Ot(1.6,q=>{if(G.position.y=wn(-1.1,0,de(q)),Math.random()<.7){let tt=Re(0,6.28);re(O.at(Math.sin(tt)*5.1,Math.cos(tt)*5.1,.7),15909194,6,4,.9)}}),He=.2,await Ie(.4)}else if(b.k==="knight"){if(b.from!=null&&_t[b.from]?.knight&&(_t[b.from].g.remove(_t[b.from].knight),_t[b.from].knight=null),!O.knight){let G=O.knight=ef(In[O.i].c);G.position.set(1.55,0,6.5),O.g.add(G)}pe("fanfare"),re(O.at(1.55,6.5,1),15909194,50,6,1.3),await Ie(.8)}else if(b.k==="buy")pe("paper"),await Ie(.35);else if(b.k==="complete"){br(O,Math.min(6,b.gold));let G=O.at(0,3,2);for(let q of[In[O.i].c,15909194,16777215])re(G,q,b.vp?26:9,b.vp?6:4,1.3);b.vp&&pe("cheer"),await Ie(b.vp?1.1:.8)}else if(b.k==="feed")ee(O,b.l,!0),await Ie(1.1);else if(b.k==="recruit"){let G=Array.from({length:b.n},()=>{let tt=ea("soldier",In[O.i].c);return c.add(tt),tt}),q=O.men.guard.length;pe("drum"),await Promise.all(G.map((tt,bt)=>F(tt,[O.at(0,.6-bt*.4),O.at(0,5.6),pt.guard(q+bt,O)],7))),O.men.guard.push(...G)}else if(b.k==="out"||b.k==="back"||b.k==="starve"){let G=b.k==="out"?"guard":"out",q=G==="out"?"guard":"out",tt=O.men[G].splice(-b.n),bt=O.men[q].length;pe("drum"),await Promise.all(tt.map((Zt,se)=>F(Zt,[Zt.position.clone(),pt[q](bt+se,O)],6))),O.men[q].push(...tt)}else if(b.k==="attack")await wr(b,O,_t[b.to]);else if(b.k==="dout")pe("roar"),await As(O,O.at(-3,8.2,.1),.9),O.away=!0;else if(b.k==="dattack")await qi(b,O,_t[b.to]);else if(b.k==="heal")re(O.at(1.4,3.6,.6),9429130,14,2.5),pe("pick"),await Ie(.3);else if(b.k==="gold")br(O,1),await Ie(.5);else if(b.k==="bank"||b.k==="food"||b.k==="cook"){let G=Zs(b.get||"food");G.scale.setScalar(1.5),c.add(G),pe("pick"),await Me(G,Xt(0,2,0),O.at(2.4,2.6),.5,3),c.remove(G)}else if(b.k==="deal"){let G=_t[b.to],q=(tt,bt,Zt)=>Object.entries(tt).filter(se=>se[1]).map(async([se])=>{let Ae=Zs(se);Ae.scale.setScalar(1.8),c.add(Ae),await Me(Ae,bt.at(0,3,1),Zt.at(0,3,1),1,7),c.remove(Ae)});pe("coin"),await Promise.all([...q(b.give,O,G),...q(b.get,G,O)])}else if(b.k==="spill")re(O.at(5.9,.2,.5),13350026,14,3),await Ie(.25);else if(b.k==="wild")await Tr(b);else if(b.k==="harvest")pe("cheer"),_t.forEach(G=>re(G.at(0,0,3),15775294,40,5,1.5)),await Ie(.9);else if(b.k==="fair"){pe("cheer");for(let G of[13124666,4884180,15909194])re(Xt(0,2.5,0),G,30,6,1.4);await Ie(.8)}else if(b.k==="bag2")re(Xt(0,2.6,0),8230836,40,5,1.3),pe("thud"),await Ie(.6);else if(b.k==="over"){yt.turn=b.p,pe("win");for(let G=0;G<9;G++)setTimeout(()=>{for(let q of[15909194,In[b.p].c,16777215])re(O.at(Re(-4,4),Re(-4,4),Re(4,7)),q,30,6,1.8)},G*260);As(O,O.g.localToWorld(O.nest.clone()),2.6,11),await Ie(1.6)}}}async function wr(b,B,O){let W=B.men.out.splice(-b.A),[G,q,tt]=qn(B.i,O.i),bt=O.at(0,6.4);pe("horn"),$n(O.at(0,5),.8),await Promise.all(W.map((se,Ae)=>{let Ye=Xt(Re(-.6,.6),0,Re(-.6,.6)),Mt=[B.at(1.2,7.4),G,q,tt,bt].map(ue=>ue.clone().add(Ye));return F(se,[se.position.clone(),...Mt],8.5+Ae*.2)})),pe("clash");for(let se=0;se<7;se++)re(bt.clone().add(Xt(Re(-1,1),.7,Re(-1,1))),se%2?16770984:14015974,9,3.5,.5),W.forEach(Ae=>{Ae.rotation.y+=Re(-.7,.7),Ae.position.x+=Re(-.12,.12)}),await Ie(.13);b.ok?(pe("cheer"),re(bt.clone().add(Xt(0,1.6,0)),In[B.i].c,40,6,1.3),re(bt.clone().add(Xt(0,1.6,0)),15909194,24,6,1.3),W.forEach((se,Ae)=>{if(b.loot[Ae]){let Ye=Zs(b.loot[Ae]);Ye.position.set(0,.85,0),Ye.scale.setScalar(1.2),se.add(Ye)}})):(pe("fail"),J(bt,24)),await Ie(.35);let Zt=B.men.guard.length;await Promise.all(W.map((se,Ae)=>F(se,[se.position.clone(),tt,q,G,pt.guard(Zt+Ae,B)],13))),W.forEach(se=>c.remove(se))}let As=async(b,B,O,W=5)=>{let G=b.dr,q=G.position.clone(),tt=Math.atan2(B.x-q.x,B.z-q.z);G.userData.fly=!0,await Ot(O,bt=>{G.position.lerpVectors(q,B,de(bt)),G.position.y+=Math.sin(bt*Math.PI)*W,Math.hypot(B.x-q.x,B.z-q.z)>.5?G.rotation.y+=Math.atan2(Math.sin(tt-G.rotation.y),Math.cos(tt-G.rotation.y))*.2:G.rotation.y+=.05}),G.userData.fly=!1};async function qi(b,B,O){let W=O.at(0,5.5,5),G=O.at(2.6,1.4,.6);if(pe("roar"),$n(O.at(0,2),.9),await As(B,W,1.6,7),B.dr.userData.fly=!0,B.dr.rotation.y=Math.atan2(G.x-W.x,G.z-W.z),H(B,34,G),pe("fire"),await Ie(.5),b.ok){He=.4;for(let q=0;q<12;q++)re(G.clone().add(Xt(Re(-1,1),0,Re(-1,1))),[16734751,16753966][q%2],8,4,.8),Ve(G.clone().add(Xt(Re(-1,1),.8,Re(-1,1))),4866880,1.1),await Ie(.05)}else pe("fail"),re(G.clone().add(Xt(0,2,0)),10473727,50,6),await Ie(.4);await As(B,B.g.localToWorld(B.nest.clone()),1.5,7),B.away=!1}async function Tr(b){let B=Zd(3,1);B.scale.multiplyScalar(1.25),B.traverse(G=>{G.isMesh&&(G.material=G.material.clone(),G.material.color.set(5591114))}),c.add(B),pe("roar"),$n(Xt(0,0,0),0);let O=new Set(b.hit.map(G=>G[0])),W=0;await Ot(4.4,G=>{let q=G*6.9-.3,tt=Xt(Math.sin(q)*13,6+Math.sin(G*9)*.8+(G<.1?(1-G*10)*14:0)+(G>.9?(G-.9)*140:0),Math.cos(q)*13);B.rotation.y=q+1.57,B.position.copy(tt),B.userData.anim(Ft,!0),_t.forEach(bt=>{if(O.has(bt.i)&&Math.hypot(bt.g.position.x-tt.x,bt.g.position.z-tt.z)<3.5&&Ft>W){W=Ft+.09;let Zt=bt.at(5.9,.2,.4);ye(tt.clone(),Zt.clone().sub(tt).multiplyScalar(1.6),16742954,.8,.6,0),re(Zt,16753966,6,3,.6)}})}),c.remove(B)}let Pn=null,Qs=0,oi=-99,Di=!0,Li=()=>{let b=h.aspect,B=b<.8?66:b<1.3?54:47;return{t:Xt(0,0,0),p:Xt(Math.sin(si[Qs]+.22)*B*.78,B*.66,Math.cos(si[Qs]+.22)*B*.78)}};u.addEventListener("start",()=>{Pn=null,oi=Ft,Di=!1});function $n(b,B=.6){if(Ft-oi<7)return;let O=Li();Pn={t:O.t.lerp(b,B*.7),p:O.p.multiplyScalar(1-B*.3).add(b.clone().multiplyScalar(B*.35))}}function tr(b){if(Di=!1,oi=Ft,b<0||!_t[b]){Pn=Li();return}let B=Ri(b),O=h.aspect<.8?40:22,W=si[b]+(h.aspect<.8?.25:.5);Pn={t:B.clone(),p:B.clone().add(Xt(Math.sin(W+Math.PI)*O*.72,O*.78,Math.cos(W+Math.PI)*O*.72))}}let er=0,Yi=0;function Cs(){let b=innerWidth,B=innerHeight;s.setPixelRatio(r),s.setSize(b,B,!1),d.size(b,B,r),h.aspect=b/B,h.setViewOffset(b,B,Yi/2,er/2,b,B),h.updateProjectionMatrix(),ge.material.uniforms.k.value=B*r*1.45}addEventListener("resize",()=>{Cs(),(Di||Ft-oi>7)&&(Pn=Li())}),Cs();{let b=Li();h.position.copy(b.p).multiplyScalar(1.12)}let An=()=>[...X.values()].filter(b=>{let B=b.o;for(;B.parent;)B=B.parent;return B===c}),Yn=b=>{let[,B,O,W]=b.split(":"),G=_t[+B],q=O==="w"?G?.workers[+W]:["guard","out","hurt"].includes(O)?G?.men[O][+W]:null;return q?q.userData.thing?.id===b?q.userData.thing:q.userData.thing={id:b,o:q,kind:"person",man:!0,gone:!1}:null},v=b=>typeof b!="string"?null:/^m:\d:\w+:\d+$/.test(b)?Yn(b):X.get(b)||null,f=Xt(0,0,0),y=(b,B)=>{let O=null,W=B,G=(q,tt)=>{let bt=Math.hypot(tt.x-b.x,tt.z-b.z);bt<W&&(W=bt,O=q)};_t.forEach(q=>{for(let tt in q.b)G(`b:${q.i}:${tt}`,q.b[tt].m.getWorldPosition(f))});for(let q of An())!q.gone&&q.kind!=="balloon"&&G(q.id,q.o.getWorldPosition(f));for(let q in ht)ht[q].at.forEach((tt,bt)=>G(`t:${q}:${bt}`,tt));return O},R=()=>{},P=()=>{},U=k0({sc:c,things:X,find:v,all:An,near:y,tree:ot,K:()=>_t,burst:re,puff:Ve,spark:ye,dust:J,shake:b=>{He=Math.max(He,b)},onPrank:b=>R(b),send:b=>P(b)}),L=U.settle;U.settle=b=>{let B=b==="men"?_t.flatMap(O=>[...O.workers,...O.men.guard,...O.men.out,...O.men.hurt]):[...U.loose.values()].map(O=>O.t.o);L(B)};let nt=new el,K=new St,j=null,st=()=>{},xt=()=>{},lt=null,dt=[],At=0,Pt=new li(Xt(0,1,0),0),Et=Xt(0,0,0),$t=(b,B)=>{K.set(b/innerWidth*2-1,1-B/innerHeight*2),nt.setFromCamera(K,h)};function xe(b,B){$t(b,B);let O=null;for(let W of nt.intersectObjects(c.children,!0)){let G=W.object;if(G===ge||!G.visible||W.distance<1)continue;let q=G.userData,tt=q.root?.userData.thing?q.root.userData.thing.id:q.pick?.id&&q.pick.k!=null&&_t[q.pick.k]?.b[q.pick.id]?`b:${q.pick.k}:${q.pick.id}`:q.tree&&W.instanceId!=null?`t:${q.tree}:${W.instanceId}`:null;O={p:W.point.clone(),id:tt,o:G,pick:q.pick,toy:q.root?.userData.toy};break}return O}let Ct=(b,B)=>{let O=null,W=24,G=(q,tt)=>{if(!tt.visible)return;tt.getWorldPosition(Et),Et.y+=.35,Et.project(h);let bt=Math.hypot((Et.x+1)/2*innerWidth-b,(1-Et.y)/2*innerHeight-B);Et.z<1&&bt<W&&(W=bt,O=q)};_t.forEach(q=>{q.workers.forEach((tt,bt)=>G(`m:${q.i}:w:${bt}`,tt));for(let tt of["guard","out","hurt"])q.men[tt].forEach((bt,Zt)=>G(`m:${q.i}:${tt}:${Zt}`,bt))});for(let q of An())q.kind!=="fixed"&&!q.gone&&G(q.id,q.o);return O};function Se(b,B){let O=xe(b,B),W=(O?.id&&v(O.id)?.kind!=="fixed"&&v(O.id)?O.id:null)||Ct(b,B);if(!W)return!1;let G=v(W);return!G||G.gone||G.man&&Ft-(G.o.userData.moving??-9)<.3||!U.grab(W)?!1:(G.o.getWorldPosition(Et),Pt.constant=-Math.max(Et.y+1.2,2.6),dt=[],u.enabled=!1,zt(b,B),navigator.vibrate?.(18),!0)}function zt(b,B){if($t(b,B),!nt.ray.intersectPlane(Pt,Et))return;let O=Math.hypot(Et.x,Et.z);O>47&&(Et.x*=47/O,Et.z*=47/O),U.drag(Et),dt.push([Et.clone(),performance.now()]),dt.length>8&&dt.shift()}function Qt(){let b=dt.at(-1),B=dt.find(W=>b&&b[1]-W[1]<130)||b,O=Xt(0,0,0);b&&B!==b&&O.copy(b[0]).sub(B[0]).divideScalar(Math.max(.02,(b[1]-B[1])/1e3)).multiplyScalar(performance.now()-b[1]>120?0:.75),O.y=Math.min(9,O.length()*.32),U.release(O),u.enabled=!0}n.addEventListener("pointerdown",b=>{if(!b.isPrimary){clearTimeout(At);return}j=[b.clientX,b.clientY,b.timeStamp],clearTimeout(At),lt==="hand"?Se(b.clientX,b.clientY)&&(j=null):lt||(At=setTimeout(()=>{j&&Se(j[0],j[1])&&(j=null)},330))}),n.addEventListener("pointermove",b=>{if(U.holding){zt(b.clientX,b.clientY);return}j&&Math.hypot(b.clientX-j[0],b.clientY-j[1])>9&&clearTimeout(At)}),n.addEventListener("pointercancel",()=>{clearTimeout(At),U.holding&&Qt(),j=null}),addEventListener("pointerup",()=>{clearTimeout(At),U.holding&&Qt()}),n.addEventListener("pointerup",b=>{if(U.holding||!j||Math.hypot(b.clientX-j[0],b.clientY-j[1])>9||b.timeStamp-j[2]>500)return;let B=b.clientX,O=b.clientY,W=xe(B,O);if(j=null,lt&&lt!=="hand"){if(W){let q=W.id||Ct(B,O),tt=q&&v(q);lt==="torch"&&tt?.kind==="balloon"?(U.pop(q,"me"),P({a:"pop",id:q})):Math.hypot(W.p.x,W.p.z)<45&&U.use(lt,W.p,lt==="torch"?q:null)}return}if(W?.toy){Pe(W.toy),xt(W.toy);return}if(W?.pick){st(W.pick);return}let G=Ke(B,O);G?(Pe(G),xt(G)):W?.o===g&&(re(W.p,13496053,12,2.4,.5),pe("drop"))});let jt=Xt(0,0,0);function Ke(b,B){let O=null,W=26;return c.traverse(G=>{if(!G.userData.toy||!G.visible)return;G.getWorldPosition(jt).project(h);let q=Math.hypot((jt.x+1)/2*innerWidth-b,(1-jt.y)/2*innerHeight-B);jt.z<1&&q<W&&(W=q,O=G.userData.toy)}),O}let Pe=b=>{Object.hasOwn(_,b)&&_[b]()},fe=new Ze(new Ei(6.9,.09,6,72),new es({color:16767352,transparent:!0}));fe.rotation.x=Math.PI/2,fe.visible=!1,c.add(fe);let oe=[0,1].map(()=>{let b=new kr(16747066,0,9,1.6);return c.add(b),b}),ke=300,cn=new ce,ve=new ce,je=new ce,Dn=performance.now(),di=0,yi=0,ls=ke*.08,nr=Xt(0,0,0);function io(b){let B=Math.min(.5,(b-Dn)/1e3);Dn=b;let O=Math.min(.1,B);Ft+=O;let W=Ft;for(let Mt of un)Mt.t=Math.min(1,Mt.t+B*Fe/Mt.d),Mt.f(Mt.t),Mt.t>=1&&(un.delete(Mt),Mt.r());let G=(ls+W)/ke%1,q=Sn(G,.74,.8)*(1-Sn(G,.95,.995)),tt=1-q,bt=Math.exp(-(((G-.4)/.1)**2)),Zt=wn(wn(.33,.74,bt),.72,q),se=wn(-2.05,-.5,Math.min(1,G/.74));p.position.set(Math.sin(se)*Math.cos(Zt),Math.sin(Zt),Math.cos(se)*Math.cos(Zt)).multiplyScalar(74);let Ae=1-.85*(Math.exp(-(((G-.77)/.012)**2))+Math.exp(-(((G-.975)/.012)**2)));p.intensity=wn(1.9,3.3,tt)*Ae,p.color.copy(cn.set(9416959).lerp(ve.set(16758904).lerp(je.set(16773334),bt),tt)),m.intensity=wn(.6,.5,tt),m.color.copy(cn.set(4876464).lerp(ve.set(12176880),tt)),m.groundColor.set(5917237),c.environmentIntensity=wn(.18,.5,tt),c.backgroundIntensity=wn(.07,.85,tt),c.fog.color.copy(cn.set(2899814).lerp(ve.set(15978406).lerp(je.set(15002348),bt),tt)),c.fog.near=W,c.fog.far=i?.2:wn(.5,wn(.42,.22,bt),tt),Yh.color.copy(cn.set(2365976).lerp(ve.set(8016182),tt)),Ys.glow.color.setScalar(wn(3.2,1.35,tt)),d.night=q,hf.value=W,rf?.({night:q,fire:U.fires.length});for(let Mt of he)Mt.w.userData.blades.rotation.z+=O*.8;for(let Mt of E)Mt(W,O);_t.forEach(Mt=>Mt.gems.forEach((ue,Te)=>{ue.rotation.y=W*1.3+Te,ue.position.y=3+Math.sin(W*2+Te)*.1}));for(let Mt of Bt){if(Mt.o.userData.loose||Mt.o.userData.thing.gone)continue;let ue=Mt.o.userData.panic=Math.max(0,(Mt.o.userData.panic||0)-O);ue&&(Mt.w=0);let Te=ue?3.2:.7;Mt.wave=Math.max(0,Mt.wave-O);let On=Mt.tx-Mt.o.position.x,Mi=Mt.tz-Mt.o.position.z,so=Math.hypot(On,Mi);if(Mt.init||(Mt.init=1,Mt.o.position.set(Mt.cx+Math.sin(Mt.a)*Mt.r*.7,Mt.y,Mt.cz+Math.cos(Mt.a)*Mt.r*.7)),Mt.wave>0)Mt.o.position.y=Mt.y+Math.abs(Math.sin(Mt.wave*10))*.28,Mt.o.rotation.y+=O*7,Mt.o.userData.walk(W,!1);else if(so<.12+ue*.05){if(Mt.w-=O,Mt.o.userData.walk(W,!1),Mt.w<0){Mt.a=Re(0,6.28);let ua=Mt.r*Re(.4,1);Mt.tx=Mt.cx+Math.sin(Mt.a)*ua,Mt.tz=Mt.cz+Math.cos(Mt.a)*ua,Mt.w=Re(.5,4)}}else Mt.o.position.x+=On/so*O*Te,Mt.o.position.z+=Mi/so*O*Te,Mt.o.position.y=Mt.y,Mt.o.rotation.y=Math.atan2(On,Mi),Mt.o.userData.walk(W*.6,!0)}We.forEach((Mt,ue)=>{let Te=ue<6?0:1,On=W*(.13+Te*.03)+Te*3,Mi=ue%6-2.5;Mt.position.set(Math.sin(On+Math.abs(Mi)*-.03)*(19+Te*11+Mi*.9),8.5+Te*2+Math.sin(W+ue)*.3,Math.cos(On+Math.abs(Mi)*-.03)*(19+Te*11+Mi*.9)),Mt.rotation.y=On+1.57,Mt.scale.set(.55,Math.sin(W*9+ue)*.9,.55)}),$.forEach((Mt,ue)=>{let Te=W*.012+ue*1.26;Mt.position.set(Math.sin(Te)*(33+ue%2*4),7.5+ue%3*1.4,Math.cos(Te)*(33+ue%2*4)),Mt.rotation.y=Te}),_t.forEach((Mt,ue)=>{Mt.flag.userData.anim(W+ue),Mt.dr?.userData.anim(W+ue*1.7,Mt.dr.userData.fly);for(let Te of Mt.workers)Te.userData.loose||Te.userData.walk(W,Ft-(Te.userData.moving??-9)<.06);for(let Te of["guard","out"])for(let On of Mt.men[Te])On.userData.loose||On.userData.walk(W+On.id,Ft-(On.userData.moving??-9)<.06);Mt.fire&&Mt.men.out.length&&Math.random()<.35&&ye(Mt.fire,Xt(Re(-.2,.2),Re(1,1.8),Re(-.2,.2)),Math.random()<.5?16742954:16760906,Re(.15,.32),.5,-1)});let Ye=_t.filter(Mt=>Mt.fire&&Mt.men.out.length);oe.forEach((Mt,ue)=>{let Te=Ye[ue];Mt.intensity=Te?9+Math.sin(W*17+ue)*2.5:0,Te&&(Mt.position.copy(Te.fire).y+=.7)}),U.update(O,W),Wt.forEach((Mt,ue)=>{Mt.rotation.y=W*.5+ue,Mt.position.y=1.5+Math.sin(W*1.6+ue)*.05}),yt&&_t[yt.turn]?(fe.visible=!0,fe.position.copy(_t[yt.turn].g.position).y+=.12,fe.material.opacity=.55+Math.sin(W*3)*.3,fe.material.color.set(In[yt.turn].css)):fe.visible=!1;for(let Mt=0;Mt<at;Mt++){let ue=Ut[Mt];if(ue.l<=0){vt[Mt]&&(vt[Mt]=0);continue}ue.l-=O,ue.v.y-=ue.g*O,k[Mt*3]+=ue.v.x*O,k[Mt*3+1]+=ue.v.y*O,k[Mt*3+2]+=ue.v.z*O,vt[Mt]=ue.s*Math.min(1,ue.l/ue.m*2)}if(V.attributes.position.needsUpdate=V.attributes.size.needsUpdate=V.attributes.color.needsUpdate=!0,Pn){let Mt=i?1:1-Math.exp(-O*2.6);h.position.lerp(Pn.p,Mt),u.target.lerp(Pn.t,Mt),h.position.distanceTo(Pn.p)<.15&&(Pn=null)}else if(Di&&!i){let Mt=.035*O,ue=h.position.x,Te=h.position.z;h.position.x=ue*Math.cos(Mt)+Te*Math.sin(Mt),h.position.z=Te*Math.cos(Mt)-ue*Math.sin(Mt)}u.update(),He=i?0:Math.max(0,He-O),nr.set(Re(-1,1),Re(-1,1),0).multiplyScalar(He*.35),h.position.add(nr),Et.copy(u.target).project(h),d.focus=Math.max(.25,Math.min(.8,Et.y*.5+.5)),d.render(),h.position.sub(nr),B<.25&&++yi>40&&(di=di*.96+B*.04,!l&&di>.034&&(o>0||r>.8)&&(o>1?(o=1,d.quality=1):r>1.3?r=1.25:o?(o=0,d.quality=0,p.shadow.mapSize.setScalar(1024),p.shadow.map?.dispose(),p.shadow.map=null):r=Math.max(.8,r*.85),Cs(),yi=-40,di=.02))}return s.setAnimationLoop(io),{sync:gn,play:ha,focus:tr,poke:Pe,reset:Ne,follow:$n,kpos:Ri,set speed(b){Fe=b},set seat(b){Qs=b,Pn=Li(),Di=!1,oi=-99},overview(){Pn=Li(),oi=-99},idle(){Di=!0,Pn=Li()},set onPick(b){st=b},set onToy(b){xt=b},inset(b,B){b===Yi&&B===er||(Yi=b,er=B,Cs())},set day(b){ls=ke*b-Ft},info:()=>({...s.info.render,pr:r,slow:di,Q:o}),cam:h,ctl:u,mis:U,set tool(b){lt=b},get tool(){return lt},set onPrank(b){R=b},set onMis(b){P=b},get quality(){return o},bench(b=60,B=o){d.quality=B;let O=s.getContext(),W=new Uint8Array(4),G=performance.now();for(let q=0;q<b;q++)d.render();return O.readPixels(0,0,1,1,O.RGBA,O.UNSIGNED_BYTE,W),d.quality=o,(performance.now()-G)/b},at:(b,B=0,O=0)=>_t[b]?.at(B,O,.2),look(b,B=16){Di=!1,oi=Ft;let O=Math.atan2(h.position.x-u.target.x,h.position.z-u.target.z);Pn={t:b.clone(),p:b.clone().add(Xt(Math.sin(O)*B*.8,B*.7,Math.cos(O)*B*.8))}},person:()=>v("v1")?.o.position.clone()}}var G0="https://enhqzgjqqyubgfysnjib.supabase.co",Ub="sb_publishable_w3aqbIxj_ECmMOUhANPebw_thGqD9o1";async function ru(n){let t;try{t=await fetch(G0+"/functions/v1/dragons",{method:"POST",body:JSON.stringify(n),signal:AbortSignal.timeout(15e3)})}catch{throw new Error("\u05D0\u05D9\u05DF \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E9\u05E8\u05EA. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8 \u05D5\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1")}let e=await t.json().catch(()=>({error:"\u05EA\u05E7\u05DC\u05D4 \u05D1\u05E9\u05E8\u05EA"}));if(!t.ok)throw new Error(e.error||"\u05EA\u05E7\u05DC\u05D4 \u05D1\u05E9\u05E8\u05EA");return e}function V0(n,t,e){let i="realtime:dk-"+n,s,r=0,o,a=!1,l=0,c=(u,d,p=i)=>{s?.readyState===1&&s.send(JSON.stringify({topic:p,event:u,payload:d,ref:String(++r),join_ref:"1"}))},h=()=>{a||(s=new WebSocket(`${G0.replace("https","wss")}/realtime/v1/websocket?apikey=${Ub}&vsn=1.0.0`),s.onopen=()=>{l=0,c("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},private:!1}}),clearInterval(o),o=setInterval(()=>c("heartbeat",{},"phoenix"),25e3),e()},s.onmessage=u=>{let d=JSON.parse(u.data);d.event==="broadcast"&&t(d.payload.event,d.payload.payload||{})},s.onclose=()=>{clearInterval(o),a||setTimeout(h,Math.min(15e3,800*2**l++))})};return h(),{send:(u,d)=>c("broadcast",{type:"broadcast",event:u,payload:d}),close:()=>{a=!0,clearInterval(o),s?.close()}}}function H0({X:n,W:t,C:e,$:i,snd:s,store:r,newGame:o,begin:a,leave:l,render:c,apply:h,view:u,receive:d}){let p=0,m=!1,S=-1,x=()=>n.st,g=()=>n.st.players[0],M=()=>n.st.players[1],T=z=>`.tab[data-k="${z}"]`,w=(z,Q)=>()=>n.tab===z?Q():T(z),D=(z,Q,Z,et)=>{g().res={wood:z,stone:Q,iron:Z,food:et}},E=[{h:"\u05D6\u05D0\u05EA \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4 \u05E9\u05DC\u05DA",p:"\u05D4\u05D7\u05D5\u05DE\u05D4 \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4 \u05DE\u05E7\u05D9\u05E4\u05D4 \u05D0\u05EA \u05D4\u05E2\u05D9\u05E8 \u05E9\u05DC\u05DA. \u05D1\u05D7\u05D5\u05E5 \u05DE\u05D7\u05DB\u05D4 \u05D4\u05D1\u05D9\u05E6\u05D4 \u05E9\u05DC \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E9\u05DC\u05DA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E1\u05D5\u05D1\u05D1, \u05D5\u05DC\u05E6\u05D1\u05D5\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05E7\u05E8\u05D1.",cam:()=>t.focus(0)},{h:"\u05D4\u05DE\u05D8\u05E8\u05D4",p:()=>`\u05DC\u05D4\u05D2\u05D9\u05E2 \u05E8\u05D0\u05E9\u05D5\u05DF \u05DC\u05BE${x().target} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05DC \u05DB\u05DC \u05E9\u05D7\u05E7\u05DF \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05DC\u05DE\u05E2\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05D1\u05DC \u05D0\u05D5\u05EA\u05DF \u05DE\u05DB\u05DE\u05D4 \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD, \u05D5\u05DE\u05DB\u05DC \u05DE\u05E1\u05DC\u05D5\u05DC \u05E2\u05D3 ${g().cap}. \u05DC\u05DB\u05DF \u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05E9\u05DC\u05D1.`,hot:()=>".pl",cam:()=>t.overview()},{h:"\u05DC\u05D5\u05E7\u05D7\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD",p:"\u05D1\u05DB\u05DC \u05EA\u05D5\u05E8 \u05D9\u05E9 \u05DC\u05DA 2 \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA. \u05D4\u05E4\u05E2\u05D5\u05DC\u05D4 \u05D4\u05DB\u05D9 \u05E4\u05E9\u05D5\u05D8\u05D4: \u05DC\u05E7\u05D7\u05EA 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05DE\u05D4\u05E9\u05D5\u05E7 \u05E9\u05D1\u05DB\u05D9\u05DB\u05E8.",d:'\u05E4\u05EA\u05D7 \u05D0\u05EA \u05D4\u05E9\u05D5\u05E7, \u05D1\u05D7\u05E8 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D5\u05DC\u05D7\u05E5 "\u05E7\u05D7".',hot:w("market",()=>n.sel.length+n.blind<2?'.tok:not([aria-pressed="true"])':'[data-do="take"]'),ok:z=>z.t==="take",cam:()=>t.overview()},{h:"\u05DE\u05E9\u05DC\u05D9\u05DE\u05D9\u05DD \u05DE\u05E9\u05D9\u05DE\u05D4",p:"\u05DE\u05E9\u05D9\u05DE\u05D4 \u05E2\u05D5\u05DC\u05D4 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DE\u05E9\u05D9\u05DE\u05D4 \u05E7\u05DC\u05D4 \u05E0\u05D5\u05EA\u05E0\u05EA 2 \u05D6\u05D4\u05D1 \u05D5\u05D4\u05E0\u05D7\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4. \u05DE\u05E9\u05D9\u05DE\u05D5\u05EA \u05E7\u05E9\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8 \u05E0\u05D5\u05EA\u05E0\u05D5\u05EA \u05D2\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.",d:"\u05E4\u05EA\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D5\u05EA \u05D5\u05D4\u05E9\u05DC\u05DD \u05D0\u05EA \u05D4\u05DE\u05E9\u05D9\u05DE\u05D4 \u05E9\u05D1\u05D9\u05D3 \u05E9\u05DC\u05DA.",prep:()=>{let z=g().hand[0].cost;g().res={...z}},hot:w("quest",()=>'[data-do="complete"]'),ok:z=>z.t==="complete",cam:()=>t.focus(0)},{h:"\u05DE\u05E1\u05D9\u05D9\u05DE\u05D9\u05DD \u05EA\u05D5\u05E8",p:"\u05D4\u05E9\u05EA\u05DE\u05E9\u05EA \u05D1\u05BE2 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05E9\u05DC\u05D0 \u05E0\u05DB\u05E0\u05E1 \u05DC\u05DE\u05D7\u05E1\u05DF \u05D5\u05DC\u05D7\u05E6\u05E8 \u05D7\u05D5\u05D6\u05E8 \u05DC\u05E9\u05E7, \u05D0\u05D6 \u05DC\u05D0 \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D0\u05D2\u05D5\u05E8.",d:'\u05DC\u05D7\u05E5 "\u05E1\u05D9\u05D9\u05DD \u05EA\u05D5\u05E8".',prep:()=>{x().acts=0},hot:()=>'[data-do="end"]',ok:z=>z.t==="end"},{h:"\u05D1\u05D5\u05E0\u05D9\u05DD \u05DE\u05DB\u05E8\u05D4",p:"\u05E8\u05DE\u05D4 1 \u05E0\u05D1\u05E0\u05D9\u05EA \u05D1\u05E2\u05E5, \u05E8\u05DE\u05D4 2 \u05D1\u05D0\u05D1\u05DF \u05D5\u05E8\u05DE\u05D4 3 \u05D1\u05D1\u05E8\u05D6\u05DC. \u05DE\u05DB\u05E8\u05D4 \u05DE\u05D1\u05D9\u05D0 \u05DC\u05DA \u05DE\u05E9\u05D0\u05D1 \u05D1\u05EA\u05D7\u05D9\u05DC\u05EA \u05DB\u05DC \u05EA\u05D5\u05E8.",d:"\u05E4\u05EA\u05D7 \u05D1\u05E0\u05D9\u05D9\u05D4 \u05D5\u05D1\u05E0\u05D4 \u05DE\u05DB\u05E8\u05D4.",prep:()=>D(4,1,0,1),hot:w("build",()=>'[data-do="build"][data-id="mine"]'),ok:z=>z.t==="build"&&z.id==="mine",cam:()=>t.focus(0)},{h:"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D1\u05D5\u05E7\u05E2",p:()=>`\u05D4\u05D0\u05DB\u05DC\u05D4 \u05DE\u05D2\u05D3\u05DC\u05EA \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF. \u05DB\u05DC \u05E9\u05DC\u05D1 \u05E9\u05D5\u05D5\u05D4 \u05D9\u05D5\u05EA\u05E8: ${e.dragonVp.slice(1).join(", ")} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05D3\u05E8\u05E7\u05D5\u05DF \u05D1\u05D5\u05D2\u05E8 \u05D2\u05DD \u05EA\u05D5\u05E7\u05E3 \u05D5\u05DE\u05D1\u05D9\u05D0 \u05DE\u05E9\u05D0\u05D1.`,d:"\u05E4\u05EA\u05D7 \u05D3\u05E8\u05E7\u05D5\u05DF \u05D5\u05D4\u05D0\u05DB\u05DC \u05D0\u05D5\u05EA\u05D5.",prep:()=>D(1,1,0,4),hot:w("dragon",()=>'[data-do="feed"]'),ok:z=>z.t==="feed",cam:()=>t.focus(0)},{h:"\u05E1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D1\u05D7\u05D9\u05E0\u05DD",p:"\u05E4\u05E2\u05DD \u05D0\u05D7\u05EA \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8 \u05DE\u05D5\u05EA\u05E8 \u05DC\u05E1\u05D7\u05D5\u05E8, \u05D5\u05D6\u05D4 \u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05E2\u05DD \u05D4\u05D1\u05E0\u05E7, \u05D0\u05D5 \u05DC\u05D4\u05E6\u05D9\u05E2 \u05E2\u05E1\u05E7\u05D4 \u05DC\u05D7\u05D1\u05E8\u05D9\u05DD.",d:"\u05E4\u05EA\u05D7 \u05E1\u05D7\u05E8 \u05D5\u05D4\u05D7\u05DC\u05E3 3 \u05E2\u05E5 \u05D1\u05D0\u05D1\u05DF.",prep:()=>{D(3,0,0,1),x().traded=!1,n.tr={give:"wood",get:"stone"}},hot:w("trade",()=>'[data-do="bank"]'),ok:z=>z.t==="bank"&&z.give==="wood"},{h:"\u05DE\u05D2\u05D9\u05D9\u05E1\u05D9\u05DD \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD",p:()=>`\u05DB\u05DC \u05D7\u05D9\u05D9\u05DC \u05E2\u05D5\u05DC\u05D4 ${e.soldier} \u05D6\u05D4\u05D1. \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05EA\u05D5\u05DA \u05D4\u05D7\u05D5\u05DE\u05D4 \u05DE\u05D2\u05D9\u05E0\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA: \u05DE\u05D9 \u05E9\u05EA\u05D5\u05E7\u05E3 \u05D0\u05D5\u05EA\u05DA \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D1\u05D9\u05D0 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4\u05DD.`,d:"\u05E4\u05EA\u05D7 \u05E6\u05D1\u05D0 \u05D5\u05D2\u05D9\u05D9\u05E1 3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD.",prep:()=>{g().gold=7,n.qty.recruit=3},hot:w("army",()=>'[data-do="recruit"]'),ok:z=>z.t==="recruit"&&z.n===3,bad:"\u05D1\u05D7\u05E8 3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD",cam:()=>t.focus(0)},{h:"\u05D9\u05D5\u05E6\u05D0\u05D9\u05DD \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4",p:"\u05DB\u05D3\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05DE\u05D5\u05E6\u05D9\u05D0\u05D9\u05DD \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D0\u05D7\u05D3, \u05D5\u05EA\u05D5\u05E7\u05E4\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05DB\u05D5\u05DC\u05DD \u05E8\u05D5\u05D0\u05D9\u05DD \u05D0\u05D5\u05EA\u05DD \u05DE\u05D7\u05DB\u05D9\u05DD \u05D1\u05D7\u05D5\u05E5.",d:"\u05D4\u05D5\u05E6\u05D0 \u05D0\u05EA 3 \u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD.",prep:()=>{n.qty.out=3,g().res.food=3},hot:w("army",()=>'[data-do="out"]'),ok:z=>z.t==="out"&&z.n===3,bad:"\u05D1\u05D7\u05E8 3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD"},{h:"\u05DE\u05D7\u05DB\u05D9\u05DD \u05EA\u05D5\u05E8",p:"\u05E2\u05DB\u05E9\u05D9\u05D5 \u05D4\u05D9\u05E8\u05D9\u05D1 \u05E8\u05D5\u05D0\u05D4 \u05E9\u05D0\u05EA\u05D4 \u05DE\u05D2\u05D9\u05E2, \u05D5\u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05EA\u05DB\u05D5\u05E0\u05DF.",d:"\u05E1\u05D9\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D5\u05E8.",prep:()=>{x().acts=0},hot:()=>'[data-do="end"]',ok:z=>z.t==="end"},{h:"\u05EA\u05D5\u05E7\u05E4\u05D9\u05DD",p:()=>`\u05DC\u05D2\u05D9\u05DC \u05D9\u05E9 \u05E9\u05D5\u05DE\u05E8 \u05D0\u05D7\u05D3, \u05D5\u05DC\u05DA 3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD. \u05E0\u05D9\u05E6\u05D7\u05D5\u05DF \u05E0\u05D5\u05EA\u05DF \u05D3\u05D2\u05DC \u05E9\u05E9\u05D5\u05D5\u05D4 ${e.flagVp} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA, \u05D6\u05D4\u05D1, \u05D5\u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05DE\u05D4\u05D7\u05E6\u05E8 \u05E9\u05DC\u05D5.`,d:"\u05E4\u05EA\u05D7 \u05E6\u05D1\u05D0 \u05D5\u05EA\u05E7\u05D5\u05E3.",prep:()=>{M().guards=1,M().dragon=0,M().res={wood:5,stone:2,iron:0,food:0},x().shield=null,g().ready=g().out=3,n.tgt=1},hot:w("army",()=>'[data-do="attack"]'),ok:z=>z.t==="attack"},{h:"\u05E2\u05DC \u05DE\u05D4 \u05DE\u05EA\u05D7\u05E8\u05D9\u05DD",p:"\u05DB\u05D0\u05DF \u05DE\u05E0\u05E6\u05D7\u05D9\u05DD \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD. \u05D3\u05DE\u05D5\u05D9\u05D5\u05EA \u05DE\u05E6\u05D8\u05E8\u05E4\u05D5\u05EA \u05DC\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05E2\u05D5\u05DE\u05D3 \u05D1\u05EA\u05E0\u05D0\u05D9 \u05E9\u05DC\u05D4\u05DF. \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05DE\u05D1\u05D9\u05D0 \u05DE\u05D1\u05E0\u05D4 \u05DC\u05E8\u05DE\u05D4 3 \u05DE\u05E7\u05D1\u05DC \u05D9\u05D4\u05DC\u05D5\u05DD, \u05D5\u05DE\u05D9 \u05E9\u05D0\u05D5\u05E1\u05E3 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05D9\u05D4\u05DC\u05D5\u05DE\u05D9\u05DD \u05DE\u05E7\u05D1\u05DC \u05D0\u05EA \u05D7\u05D5\u05DE\u05EA \u05D4\u05D6\u05D4\u05D1. \u05D0\u05EA \u05EA\u05D5\u05D0\u05E8 \u05D4\u05D0\u05D1\u05D9\u05E8 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05D7\u05EA \u05DE\u05DE\u05D9 \u05E9\u05DE\u05D7\u05D6\u05D9\u05E7 \u05D1\u05D5.",d:"\u05E4\u05EA\u05D7 \u05EA\u05D7\u05E8\u05D5\u05EA \u05D5\u05D4\u05E1\u05EA\u05DB\u05DC \u05DE\u05D4 \u05D4\u05DB\u05D9 \u05E7\u05E8\u05D5\u05D1 \u05D0\u05DC\u05D9\u05DA.",prep:()=>{n.tab=null},hot:()=>n.tab==="race"?null:T("race"),see:()=>n.tab==="race"},{h:"\u05DE\u05E9\u05D5\u05E2\u05DE\u05DD? \u05EA\u05E9\u05EA\u05D5\u05DC\u05DC",p:"\u05DB\u05E9\u05D0\u05D7\u05E8\u05D9\u05DD \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E8\u05D9\u05DD \u05D3\u05DE\u05D5\u05EA \u05D5\u05DC\u05D6\u05E8\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05D9\u05DD, \u05DC\u05D4\u05E2\u05D9\u05E3 \u05E1\u05E4\u05D9\u05E0\u05D4 \u05E2\u05DC \u05D4\u05E2\u05D9\u05E8 \u05E9\u05DC \u05D4\u05D9\u05E8\u05D9\u05D1, \u05DC\u05D4\u05E6\u05D9\u05EA \u05DE\u05D1\u05E0\u05D4 \u05D0\u05D5 \u05DC\u05E4\u05D5\u05E6\u05E5 \u05D0\u05EA \u05D4\u05DB\u05D3\u05D5\u05E8 \u05D4\u05E4\u05D5\u05E8\u05D7. \u05D6\u05D4 \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7, \u05E8\u05E7 \u05DE\u05E6\u05D9\u05E7.",d:"\u05DC\u05D7\u05E5 \u05E2\u05DC \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05E9\u05D3\u05D5\u05DF, \u05D1\u05D7\u05E8 \u05DB\u05DC\u05D9 \u05D5\u05EA\u05E2\u05E9\u05D4 \u05D1\u05DC\u05D2\u05DF \u05D0\u05D7\u05D3.",hot:()=>n.fun?null:'[data-do="fun"]',skip:()=>t.flat,prep:()=>{n.tab=null},cam:()=>t.focus(1)},{h:"\u05D6\u05D4\u05D5, \u05D0\u05EA\u05D4 \u05DE\u05D5\u05DB\u05DF",p:'\u05D1\u05D6\u05DE\u05DF \u05D4\u05DE\u05E9\u05D7\u05E7, \u05D4\u05E9\u05D5\u05E8\u05D4 "\u05D4\u05DB\u05D9 \u05E7\u05E8\u05D5\u05D1" \u05D0\u05D5\u05DE\u05E8\u05EA \u05DC\u05DA \u05DE\u05D4 \u05D4\u05DB\u05D9 \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D4\u05E9\u05D9\u05D2, \u05D5\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 "\u05E8\u05E2\u05D9\u05D5\u05DF" \u05DE\u05E6\u05D9\u05E2 \u05DE\u05D4\u05DC\u05DA. \u05D0\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05E9\u05D5\u05D1 \u05DE\u05D4\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9.',last:!0}],_=()=>E[p],A=z=>typeof z=="function"?z():z;function X(){for(;_().skip?.();)p++;m=!1,S=p;let z=_();x().acts=2,x().traded=!1,z.prep?.(),z.ok&&(n.tab=innerWidth<900?null:"mine"),d(structuredClone(u(n.st))),setTimeout(()=>n.tut&&z.cam?.(),60)}function N(){s.play("turn"),p++,X()}return{start(){n.tut=!0,n.room=null,n.me=0,p=0,n.fast=!1,n.n=n.n||3,n.st=o({players:[{name:n.name||"\u05D0\u05EA\u05D4"},{name:"\u05D2\u05D9\u05DC"}],mode:"full",seed:4242}),n.scr="home",a(),X()},stop(){r.set("dk-tut",1),n.tut=!1,l()},next(){if(_().last){this.stop(),n.scr="solo",c();return}_().ok&&!m||N()},allow:z=>{let Q=_();return m||!Q.ok?.(z)?!1:(m=!0,!0)},hint:()=>_().ok&&!m?_().bad||A(_().d):'\u05DC\u05D7\u05E5 "\u05D4\u05DE\u05E9\u05DA" \u05D1\u05DE\u05D3\u05E8\u05D9\u05DA',fun(z){_().h.startsWith("\u05DE\u05E9\u05D5\u05E2\u05DE\u05DD")&&!m&&["throw","torch","bomb","bolt","pop"].includes(z.a)&&(m=!0,setTimeout(()=>n.tut&&N(),4200))},settled(){if(!(!n.tut||S!==p)){if(x().turn!==0){h(x(),x().turn,{t:"end"}),d(structuredClone(u(n.st)));return}m&&_().ok&&N()}},html(){let z=_(),Q=(z.ok||z.d)&&!z.see?.();return`<div class="tutc" role="dialog" aria-label="\u05DE\u05D3\u05E8\u05D9\u05DA"><span class="stepn">\u05E9\u05DC\u05D1 ${p+1} \u05DE\u05EA\u05D5\u05DA ${E.length}</span><h2>${z.h}</h2><p>${A(z.p)}</p>${z.d?`<div class="do">${z.d}</div>`:""}<div class="row"><button class="btn" data-do="tend">${z.last?"\u05DC\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9":"\u05E6\u05D0 \u05DE\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA"}</button>${Q&&!z.last?"":`<button class="btn go" data-do="tnext">${z.last?"\u05D4\u05EA\u05D7\u05DC \u05DE\u05E9\u05D7\u05E7":"\u05D4\u05DE\u05E9\u05DA"}</button>`}</div></div>`},place(){if(document.querySelectorAll(".hot").forEach(Z=>Z.classList.remove("hot")),m||n.busy)return;let z=_().hot?.();if(!z)return;let Q=i("#ui").querySelector(z+":not(:disabled)");Q&&(Q.classList.add("hot"),Q.closest(".sheet")&&Q.scrollIntoView({block:"center"}))}}}var Xi=n=>document.querySelector(n),Mr=Xi("#ui"),ln=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),_n={wood:"\u05E2\u05E5",stone:"\u05D0\u05D1\u05DF",iron:"\u05D1\u05E8\u05D6\u05DC",food:"\u05DE\u05D6\u05D5\u05DF"},js={warehouse:"\u05DE\u05D7\u05E1\u05DF",mine:"\u05DE\u05DB\u05E8\u05D4",market:"\u05E9\u05D5\u05E7",academy:"\u05D0\u05E7\u05D3\u05DE\u05D9\u05D4",treasury:"\u05D1\u05D9\u05EA \u05D0\u05D5\u05E6\u05E8",citadel:"\u05DE\u05E6\u05D5\u05D3\u05D4"},au=["\u05D1\u05D9\u05E6\u05D4","\u05D3\u05E8\u05E7\u05D5\u05DF \u05E6\u05E2\u05D9\u05E8","\u05D3\u05E8\u05E7\u05D5\u05DF \u05D1\u05D5\u05D2\u05E8","\u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05D2\u05D3\u05D9"],Fb={army:"3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD",dragon:"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E6\u05E2\u05D9\u05E8",building:"\u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 2"},xf={easy:"\u05E7\u05DC",mid:"\u05D1\u05D9\u05E0\u05D5\u05E0\u05D9",hard:"\u05E7\u05E9\u05D4"},la=[,["\u05D2\u05E9\u05E8 \u05E2\u05E5 \u05E2\u05DC \u05D4\u05E0\u05D7\u05DC","\u05D8\u05D7\u05E0\u05EA \u05E7\u05DE\u05D7","\u05D1\u05D0\u05E8 \u05DC\u05DB\u05E4\u05E8","\u05D2\u05D3\u05E8 \u05DC\u05E2\u05D3\u05E8","\u05E1\u05DB\u05DB\u05EA \u05D3\u05D9\u05D9\u05D2\u05D9\u05DD","\u05E8\u05E4\u05EA \u05D7\u05DC\u05D1","\u05E9\u05D1\u05D9\u05DC \u05DC\u05D9\u05E2\u05E8","\u05EA\u05E0\u05D5\u05E8 \u05DC\u05D7\u05DD"],["\u05D3\u05E8\u05DA \u05D0\u05D1\u05DF \u05DC\u05E2\u05D9\u05E8","\u05E0\u05DE\u05DC \u05D3\u05D9\u05D9\u05D2\u05D9\u05DD","\u05DE\u05D2\u05D3\u05DC \u05E9\u05E2\u05D5\u05DF","\u05D0\u05DB\u05E1\u05E0\u05D9\u05D4 \u05DC\u05E1\u05D5\u05D7\u05E8\u05D9\u05DD","\u05D1\u05D9\u05EA \u05DE\u05E8\u05D7\u05E5","\u05D2\u05E9\u05E8 \u05D0\u05D1\u05DF","\u05D7\u05D5\u05DE\u05EA \u05D4\u05DB\u05E4\u05E8","\u05DE\u05E7\u05D3\u05E9 \u05D4\u05DB\u05E4\u05E8"],["\u05E9\u05E2\u05E8 \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4","\u05DE\u05D1\u05E6\u05E8 \u05D4\u05D4\u05E8\u05D9\u05DD","\u05DE\u05DB\u05E8\u05D4 \u05D4\u05DB\u05E1\u05E3","\u05D7\u05D2\u05D9\u05D2\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD","\u05E1\u05D5\u05DC\u05DC\u05EA \u05D4\u05D7\u05D5\u05E3","\u05D4\u05D9\u05DB\u05DC \u05D4\u05D0\u05D1\u05D9\u05E8\u05D9\u05DD","\u05DE\u05D2\u05D3\u05DC \u05D4\u05E7\u05D5\u05E1\u05DD","\u05D0\u05D5\u05DC\u05DD \u05D4\u05DB\u05EA\u05E8"]],oa={architect:["\u05D4\u05D0\u05D3\u05E8\u05D9\u05DB\u05DC","3 \u05DE\u05D1\u05E0\u05D9\u05DD \u05D1\u05E8\u05DE\u05D4 2"],captain:["\u05E7\u05E4\u05D8\u05DF \u05D4\u05DE\u05E9\u05DE\u05E8","5 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD"],tamer:["\u05DE\u05D0\u05DC\u05E4\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD","\u05D3\u05E8\u05E7\u05D5\u05DF \u05D1\u05D5\u05D2\u05E8 \u05D5\u05DE\u05D7\u05E1\u05DF \u05D1\u05E8\u05DE\u05D4 2"],merchant:["\u05D4\u05E1\u05D5\u05D7\u05E8\u05EA \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4","\u05E9\u05D5\u05E7 \u05D1\u05E8\u05DE\u05D4 2 \u05D5\u05BE5 \u05D6\u05D4\u05D1"],sage:["\u05D4\u05D7\u05DB\u05DD","\u05D0\u05E7\u05D3\u05DE\u05D9\u05D4 \u05D1\u05E8\u05DE\u05D4 2 \u05D5\u05BE3 \u05DE\u05E9\u05D9\u05DE\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DC\u05DE\u05D5"],prince:["\u05D4\u05E0\u05E1\u05D9\u05DA","2 \u05D3\u05D2\u05DC\u05D9\u05DD"],miner:["\u05D0\u05D3\u05D5\u05DF \u05D4\u05DE\u05DB\u05E8\u05D5\u05EA","\u05DE\u05DB\u05E8\u05D4 \u05D1\u05E8\u05DE\u05D4 3"],traveler:["\u05D4\u05E0\u05D5\u05E1\u05E2","4 \u05DE\u05D1\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD"],alchemist:["\u05D4\u05D0\u05DC\u05DB\u05D9\u05DE\u05D0\u05D9","\u05D4\u05E0\u05D7\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D0\u05E8\u05D1\u05E2\u05EA \u05D4\u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"],queen:["\u05D4\u05DE\u05DC\u05DB\u05D4","2 \u05DE\u05D1\u05E0\u05D9\u05DD \u05D1\u05E8\u05DE\u05D4 3 \u05D5\u05D3\u05E8\u05E7\u05D5\u05DF \u05D1\u05D5\u05D2\u05E8"],ranger:["\u05E9\u05D5\u05DE\u05E8\u05EA \u05D4\u05D9\u05E2\u05E8","3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD, \u05D3\u05E8\u05E7\u05D5\u05DF \u05E6\u05E2\u05D9\u05E8 \u05D5\u05BE2 \u05DE\u05E9\u05D9\u05DE\u05D5\u05EA"],banker:["\u05D4\u05D1\u05E0\u05E7\u05D0\u05D9","\u05D1\u05D9\u05EA \u05D0\u05D5\u05E6\u05E8 \u05D1\u05E8\u05DE\u05D4 2 \u05D5\u05BE4 \u05D6\u05D4\u05D1"]},j0={short:"\u05E7\u05E6\u05E8",normal:"\u05E8\u05D2\u05D9\u05DC",long:"\u05D0\u05E8\u05D5\u05DA"},Ob={short:"\u05DB\u05BE15 \u05E1\u05D1\u05D1\u05D9\u05DD",normal:"\u05DB\u05BE20 \u05E1\u05D1\u05D1\u05D9\u05DD",long:"\u05DB\u05BE25 \u05E1\u05D1\u05D1\u05D9\u05DD"},Q0=(n,t)=>Dt.len[t||"normal"][n],Bb={hand:["\u05D9\u05D3",'<path d="M8 12V5a1.500 1.500 0 013 0v5M11 10V4a1.500 1.500 0 013 0v6M14 10V5.500a1.500 1.500 0 013 0V14c0 4-2 7-6 7s-5-2-7-6l-1.500-3a1.500 1.500 0 012.500-1.500L8 13"/>'],torch:["\u05DC\u05E4\u05D9\u05D3",'<path d="M12 3c3 3 4 5 4 7a4 4 0 01-8 0c0-2 2-3 4-7zM10 14l1 7h2l1-7"/>'],bomb:["\u05E4\u05E6\u05E6\u05D4",'<circle cx="11" cy="14" r="7"/><path d="M15 8l3-3M18 5l2-1M18 5l1 2"/>'],bolt:["\u05D1\u05E8\u05E7",'<path d="M13 2L5 13h6l-1 9 9-12h-6z"/>'],rain:["\u05E2\u05E0\u05DF \u05D2\u05E9\u05DD",'<path d="M7 15a4 4 0 010-8 5 5 0 019.500-1A4 4 0 0117 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3"/>']},W0=(n,t)=>({warehouse:`\u05E9\u05D5\u05DE\u05E8 ${Dt.wh[t]} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05DE\u05E4\u05E0\u05D9 \u05D2\u05E0\u05D1\u05D9\u05DD`,mine:["","\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3 \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8","2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8","2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8, \u05D2\u05DD \u05D1\u05E8\u05D6\u05DC"][t],market:`${[0,3,2,1][t]} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D4\u05D5\u05E4\u05DB\u05D9\u05DD \u05DC\u05DE\u05D6\u05D5\u05DF`,academy:["","\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4","\u05DE\u05D1\u05E0\u05D9\u05DD \u05D6\u05D5\u05DC\u05D9\u05DD \u05D1\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3","\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4"][t],treasury:`\u05E2\u05D5\u05D3 ${t} \u05D6\u05D4\u05D1 \u05E2\u05DC \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4`,citadel:`${Dt.citadelVp[t]} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA`})[n],kb={wood:'<g fill="#b87a42" stroke="#6b3f1c" stroke-width="1.4"><rect x="3" y="14" width="20" height="7" rx="3.5"/><rect x="9" y="6" width="20" height="7" rx="3.5"/></g><g fill="#e9c592" stroke="#6b3f1c"><circle cx="6.5" cy="17.5" r="2.4"/><circle cx="12.5" cy="9.5" r="2.4"/></g>',stone:'<path d="M4 21l4-10 8-4 7 4 5 10z" fill="#a9b1b7" stroke="#59646b" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 11l6 3 9-3M14 14l1 7" fill="none" stroke="#59646b" stroke-width="1.2"/>',iron:'<g stroke="#38506b" stroke-width="1.4" stroke-linejoin="round"><path d="M3 21l3-7h9l3 7z" fill="#7f9fc2"/><path d="M15 21l3-7h8l3 7z" fill="#6d8db1"/><path d="M9 13l3-7h9l3 7z" fill="#a5c1de"/></g>',food:'<path d="M3 17c0-7 6-10 13-10s13 3 13 10c0 3-2 4-4 4H7c-2 0-4-1-4-4z" fill="#e2a440" stroke="#85540f" stroke-width="1.4"/><path d="M11 9l-2 6M17 8l-1 7M23 10l0 6" stroke="#fbe3a8" stroke-width="2" stroke-linecap="round"/>',gold:'<circle cx="16" cy="14" r="10" fill="#e6b450" stroke="#85590f" stroke-width="1.6"/><circle cx="16" cy="14" r="6.4" fill="none" stroke="#85590f" stroke-width="1.3"/>'},Ll=n=>`<svg viewBox="0 0 32 28" role="img" aria-label="${_n[n]||"\u05D6\u05D4\u05D1"}">${kb[n]}</svg>`,zb={market:'<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',build:'<path d="M4 20V9l3-2 3 2v3h4V9l3-2 3 2v11zM10 20v-4h4v4"/>',quest:'<path d="M6 3h11a3 3 0 013 3v1h-4M6 3a3 3 0 00-2 3v12a3 3 0 003 3h8a3 3 0 003-3v-1M8 8h5M8 12h6M8 16h4"/>',dragon:'<path d="M4 19c4 0 5-4 5-7 0-4 3-7 8-7l3 4-4 2c3 3 1 9-5 9M9 12L4 6l1 7"/>',army:'<path d="M5 4l10 10M15 14l3-1M14 15l-1 3M19 4L9 14M9 14l-3-1M10 15l1 3M15 15l4 4M9 15l-4 4"/>',race:'<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8"/>',trade:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',on:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.500a8 8 0 010 11"/>',off:'<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>',help:'<path d="M9 9a3 3 0 116 0c0 2-3 2.500-3 5M12 17.500v.5"/><circle cx="12" cy="12" r="9.500"/>',map:'<path d="M3 11l9-7 9 7M6 9v10h12V9"/>',exit:'<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>',fast:'<path d="M4 5l8 7-8 7zM12 5l8 7-8 7z"/>'},Pl=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${zb[n]}</svg>`,tg=n=>`<svg class="shield" viewBox="0 0 24 28" aria-hidden="true"><path d="M2 2h20v12c0 7-5 10-10 13C7 24 2 21 2 14z" fill="${In[n].css}" stroke="#fff8" stroke-width="1.5"/><path d="${["M8 20V9h2v2h1V9h2v2h1V9h2v11z","M12 20v-5M12 6a4 4 0 014 5 3 3 0 01-4 4 3 3 0 01-4-4 4 4 0 014-5z","M5 10c4 0 6 3 7 5 1-2 3-5 7-5-2 5-4 8-7 9-3-1-5-4-7-9z","M8 20c0-4 1-5 2-6l-3-1c1-4 4-6 7-6l1-2 1 3c2 3 2 8 1 12z"][n]}" fill="#fff" stroke="#fff" stroke-width="1.4"/></svg>`,ff=location.hash==="#test2"?"b-":"",En={get:n=>{try{return JSON.parse(localStorage.getItem(ff+n))}catch{return null}},set:(n,t)=>{try{t==null?localStorage.removeItem(ff+n):localStorage.setItem(ff+n,JSON.stringify(t))}catch{}}},Ks=(n,t)=>`<span class="cost">${tn.filter(e=>t[e]).map(e=>`<span class="${n&&n.res[e]<t[e]?"miss":""}" ${n&&n.res[e]<t[e]?`title="\u05D7\u05E1\u05E8 ${t[e]-n.res[e]}"`:""}>${Ll(e)}${t[e]}</span>`).join("")}</span>`,$0,$i=n=>{let t=Xi("#toast");t.textContent=n,t.classList.add("on"),clearTimeout($0),$0=setTimeout(()=>t.classList.remove("on"),2600)},Gb=()=>{let n=()=>{};return{sync:n,play:()=>new Promise(t=>setTimeout(t,500)),focus:n,poke:n,reset:n,overview:n,idle:n,inset:n,look:n,at:()=>null,flat:!0}},Ge;try{Ge=z0(Xi("#c"),{quality:En.get("dk-q")??void 0})}catch(n){console.warn(n),Ge=Gb(),document.body.classList.add("flat")}var I={scr:"home",name:En.get("dk-name")||"",mode:"full",level:"mid",n:3,len:En.get("dk-len")||"normal",fun:!1,st:null,shown:null,me:0,seen:0,busy:!1,wait:!1,tab:null,sel:[],blind:0,qty:{recruit:1,out:1},tgt:-1,log:[],room:null,ch:null,tip:null,help:!1,fast:!1,give:{},get:{},tr:{give:"wood",get:"stone"}},cu=()=>!!I.room,ca=()=>I.shown.players[I.me],aa=()=>I.shown&&!I.shown.over&&I.shown.turn===I.me&&!I.busy&&!I.wait,Ts=n=>n===I.me?"\u05D0\u05EA\u05D4":I.shown.players[n].name,X0=n=>n===1?"\u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3":`${n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD`,to=n=>{let t={};return n.forEach(e=>t[e]=(t[e]||0)+1),Object.entries(t).map(([e,i])=>i>1?`${i} ${_n[e]}`:_n[e]).join(" \u05D5")},q0=n=>to(tn.flatMap(t=>Array(n[t]||0).fill(t)));function pf(n){let t=n.p===I.me,e=n.p!=null?ln(Ts(n.p)):"",i=(s,r)=>`${e}: ${t?s:r||s}`;switch(n.k){case"turn":return`${t?"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA":"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC "+e}${n.got.length?`, \u05E0\u05DB\u05E0\u05E1\u05D5 ${to(n.got)}`:""}`;case"take":return i(`\u05DC\u05E7\u05D9\u05D7\u05EA ${to(n.res)}${n.blind?" \u05DE\u05D4\u05E9\u05E7":""}`);case"build":return i(n.l===1?`\u05E0\u05D1\u05E0\u05D4 ${js[n.id]}`:`${js[n.id]} \u05E2\u05DC\u05D4 \u05DC\u05E8\u05DE\u05D4 ${n.l}`);case"buy":return i(`\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D7\u05D3\u05E9\u05D4, ${la[n.m.tier][n.m.n]}`);case"complete":return i(`\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4 "${la[n.m.tier][n.m.n]}"${n.vp?`, ${n.vp} \u05E0\u05E7\u05F3`:""}`);case"feed":return i(`\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D2\u05D3\u05DC! \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D4\u05D5\u05D0 ${au[n.l]}`);case"recruit":return i(n.n===1?"\u05D2\u05D5\u05D9\u05E1 \u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3":`\u05D2\u05D5\u05D9\u05E1\u05D5 ${n.n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD`);case"out":return i(n.n===1?"\u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3 \u05D9\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4":`${n.n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05E6\u05D0\u05D5 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4`);case"back":return i("\u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D7\u05D6\u05E8\u05D5 \u05D4\u05D1\u05D9\u05EA\u05D4");case"starve":return i("\u05D0\u05D9\u05DF \u05DE\u05D6\u05D5\u05DF, \u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D7\u05D6\u05E8\u05D5 \u05D4\u05D1\u05D9\u05EA\u05D4");case"attack":return n.ok?`${e} \u05E0\u05D9\u05E6\u05D7 \u05D0\u05EA ${ln(Ts(n.to))} (${n.A} \u05DE\u05D5\u05DC ${n.D})${n.flag?", \u05D3\u05D2\u05DC!":""}${n.loot.length?` \u05E9\u05DC\u05DC: ${to(n.loot)}`:""}`:`${ln(Ts(n.to))} \u05D4\u05D3\u05E3 \u05D0\u05EA ${e} (${n.A} \u05DE\u05D5\u05DC ${n.D})`;case"dout":return i("\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D9\u05E6\u05D0 \u05DC\u05E9\u05D7\u05E8 \u05DC\u05D8\u05E8\u05E3");case"dattack":return n.ok?`\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E9\u05DC ${e} \u05EA\u05E7\u05E3 \u05D0\u05EA ${ln(Ts(n.to))}${n.burn.length?` \u05D5\u05E9\u05E8\u05E3 ${to(n.burn)}`:""}`:`${ln(Ts(n.to))} \u05D4\u05D3\u05E3 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E9\u05DC ${e}`;case"guest":return i(`${oa[n.g][0]} ${n.g in{tamer:1,merchant:1,queen:1,ranger:1}?"\u05D4\u05E6\u05D8\u05E8\u05E4\u05D4":"\u05D4\u05E6\u05D8\u05E8\u05E3"}, ${n.vp} \u05E0\u05E7\u05F3`);case"diamond":return i(`\u05D9\u05D4\u05DC\u05D5\u05DD \u05E2\u05DC ${js[n.id]}, \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D1\u05E8\u05DE\u05D4 3`);case"wall":return i(`\u05D7\u05D5\u05DE\u05EA \u05D4\u05D6\u05D4\u05D1! ${Dt.wallVp} \u05E0\u05E7\u05F3`);case"knight":return i(n.from!=null?`\u05DC\u05E7\u05D7 \u05D0\u05EA \u05EA\u05D5\u05D0\u05E8 \u05D4\u05D0\u05D1\u05D9\u05E8 \u05DE${ln(Ts(n.from))}, ${Dt.knightVp} \u05E0\u05E7\u05F3`:`\u05D0\u05D1\u05D9\u05E8 \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4, ${Dt.knightVp} \u05E0\u05E7\u05F3`);case"heal":return i("\u05D7\u05D9\u05D9\u05DC \u05D4\u05D7\u05DC\u05D9\u05DD");case"bank":return i(`3 ${_n[n.give]} \u05D4\u05D5\u05D7\u05DC\u05E4\u05D5 \u05D1${_n[n.get]}`);case"gold":return i(`2 ${_n[n.give]} \u05D4\u05E4\u05DB\u05D5 \u05DC\u05D6\u05D4\u05D1`);case"food":return i(`\u05E0\u05E7\u05E0\u05D5 ${n.n} \u05DE\u05D6\u05D5\u05DF`);case"cook":return i(`${_n[n.give]} \u05D4\u05E4\u05DA \u05DC\u05BE${n.n} \u05DE\u05D6\u05D5\u05DF`);case"offer":return i(`\u05DE\u05E6\u05D9\u05E2 ${q0(n.give)} \u05EA\u05DE\u05D5\u05E8\u05EA ${q0(n.get)}`);case"deal":return`${e} \u05D5${ln(Ts(n.to))} \u05E1\u05D2\u05E8\u05D5 \u05E2\u05E1\u05E7\u05D4`;case"spill":return i(`\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD, ${to(n.res)} \u05D7\u05D6\u05E8\u05D5 \u05DC\u05E9\u05E7`);case"harvest":return"\u05D9\u05D5\u05DD \u05E7\u05E6\u05D9\u05E8: \u05DB\u05D5\u05DC\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05DE\u05D6\u05D5\u05DF";case"fair":return"\u05D9\u05E8\u05D9\u05D3: \u05DB\u05DC \u05D4\u05E9\u05D5\u05E7 \u05DE\u05EA\u05D7\u05DC\u05E3";case"bag2":return"\u05D4\u05E9\u05E7 \u05D4\u05E9\u05E0\u05D9 \u05E0\u05E4\u05EA\u05D7: \u05D9\u05D5\u05EA\u05E8 \u05D1\u05E8\u05D6\u05DC, \u05D5\u05D2\u05DD \u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0";case"wild":return n.coop?n.hit.length?"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! \u05DC\u05D0 \u05D4\u05D9\u05D4 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05D6\u05D5\u05DF, \u05D5\u05D4\u05D5\u05D0 \u05DC\u05E7\u05D7 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD":"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! \u05D4\u05D0\u05DB\u05DC\u05EA\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D9\u05D7\u05D3 \u05D5\u05D4\u05D5\u05D0 \u05E2\u05E3 \u05DE\u05E9\u05DD":`\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! ${n.hit.length?"\u05E0\u05E4\u05D2\u05E2\u05D5: "+n.hit.map(s=>ln(Ts(s[0]))).join(", "):"\u05DB\u05D5\u05DC\u05DD \u05DE\u05D5\u05D2\u05E0\u05D9\u05DD"}`;case"over":return`${e} ${t?"\u05E0\u05D9\u05E6\u05D7\u05EA!":"\u05E0\u05D9\u05E6\u05D7 \u05D1\u05DE\u05E9\u05D7\u05E7"}`;default:return""}}var Dl=null,vf=!1;function hu(n){Dl=n,vf||Vb()}async function Vb(){for(vf=!0,I.busy=!0;Dl;){let n=Dl;Dl=null,n.seq<I.seen&&(I.seen=0,Ge.reset(),I.log=[]);let t=n.evs.filter(s=>s.s>I.seen),e=!I.shown||I.scr!=="game"||document.hidden||t.length&&t[0].s>I.seen+1;if(I.scr!=="game"&&(I.scr="game",Ge.seat=I.me),I.shown||(I.shown=n,Ge.sync(n)),e)t.forEach(s=>{let r=pf(s);r&&I.log.unshift(r)});else{Ge.speed=(I.fast?3:1.25)*(t.length>24?1.6:1),t.some(r=>r.p!=null&&r.p!==I.me&&r.k!=="turn")&&Ge.overview(),ri();for(let r of t){let o=pf(r);if(o){I.log.unshift(o);let a=Xi(".say");a&&(a.innerHTML=o)}await Promise.race([Ge.play(r,n).catch(console.error),new Promise(a=>setTimeout(a,9e3))])}}I.log.length=Math.min(I.log.length,60),I.seen=n.seq;let i=I.shown.turn;{let s=t.filter(r=>r.p!==I.me&&["build","complete","feed","attack","dattack","dout","out","guest","diamond","wall","knight","wild","harvest","fair","bag2","deal"].includes(r.k)).map(pf);I.sum=!I.tut&&!n.over&&n.turn===I.me&&i!==I.me&&s.length>2&&!I.fast?s.slice(-8):null}I.shown=n,Ge.sync(n),!n.over&&n.turn===I.me&&(i!==I.me||e)&&(pe("turn"),I.sel=[],I.blind=0)}vf=!1,I.busy=!1,ri(),I.tut&&Es.settled()}async function Tn(n,t){if(Kr(),!I.wait){if(I.tip=null,I.sum=null,I.tut&&!Es.allow(n)){$i(Es.hint());return}if(!cu()){let e=Zi(I.st,I.me,n);if(e){$i(e);return}I.tut||gu(I.st),I.sel=[],I.blind=0,I.tut||En.set("dk-local",I.st),n.t==="prefs"?(I.shown=structuredClone(ho(I.st)),Ge.sync(I.shown),ri()):hu(structuredClone(ho(I.st)));return}I.wait=!0,t||ri();try{let e=await ru({a:"move",code:I.room.code,token:I.room.token,m:n});I.wait=!1,I.sel=[],I.blind=0,uu(e),n.t==="prefs"&&(I.shown=e.state,Ge.sync(e.state),ri())}catch(e){I.wait=!1,$i(e.message),Nl(),ri()}}}function uu(n){!I.room||n.v<I.room.v||(I.room.v=n.v,I.room.idle=Date.now()-(n.idle||0),!n.same&&(I.room.seats=n.seats,I.room.mode=n.mode,I.room.len=n.len,I.me=Math.max(0,n.me),I.room.in=n.me>=0,n.state?hu(n.state):(I.scr="lobby",ri())))}var mf=!1;async function Nl(){if(!(!I.room||mf)){mf=!0;try{if(uu(await ru({a:"get",code:I.room.code,token:I.room.token,v:I.room.v})),I.scr==="game"){let n=Xi("#nudge");n&&(n.hidden=!eg())}}catch(n){n.message==="\u05D4\u05D7\u05D3\u05E8 \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0"&&($i(n.message),Mf())}mf=!1}}var eg=()=>cu()&&I.shown&&!I.shown.over&&I.shown.turn!==I.me&&Date.now()-I.room.idle>62e3;setInterval(()=>{I.room&&!document.hidden&&Nl()},9e3);document.addEventListener("visibilitychange",()=>{document.hidden||Nl()});function Y0(n,t){I.room={code:n.code,token:t,v:0,seats:n.seats,mode:n.mode,len:n.len,idle:Date.now(),in:n.me>=0},En.set("dk-room-"+n.code,t),En.set("dk-last",n.code),history.replaceState(null,"","?room="+n.code+location.hash),I.shown=null,I.seen=0,I.log=[],I.ch?.close(),I.ch=V0(n.code,(e,i)=>{e==="v"?i.v<=I.room?.v||Nl():e==="toy"?Ge.poke(String(i.id)):e==="mis"&&Wb(i)},Nl),uu(n)}var _f=async(n,t)=>{Kr(),t&&(t.disabled=!0);try{return await ru(n)}catch(e){return $i(e.message),t&&(t.disabled=!1),null}};function Mf(){I.ch?.close(),I.ch=null,I.room=null,I.st=I.shown=null,I.seen=0,I.tab=null,I.scr="home",I.tut=I.fun=!1,Ge.tool=null,Dl=null,history.replaceState(null,"",location.pathname),Ge.reset(),Ge.idle(),sg(),ri()}var eo=async(n,t={})=>{let e=await _f({a:n,code:I.room.code,token:I.room.token,...t});e&&uu(e)};Ge.onToy=n=>{Kr(),I.ch&&I.ch.send("toy",{id:n})};Ge.onPick=n=>{I.scr==="game"&&(n.k!=null&&n.k!==I.me?(Ge.focus(n.k),I.peek=n.k,I.tab="peek"):(I.tab=n.tab,n.tab==="market"&&n.i!=null&&aa()&&ng(n.i)),ri())};var ng=n=>{I.sel=I.sel.includes(n)?I.sel.filter(t=>t!==n):[...I.sel,n].slice(-2),I.sel.length+I.blind>2&&(I.blind=2-I.sel.length)},Z0={ship:"\u05D6\u05E8\u05E7 \u05E1\u05E4\u05D9\u05E0\u05D4 \u05E2\u05DC",throw:"\u05D6\u05E8\u05E7 \u05DE\u05E9\u05D4\u05D5 \u05E2\u05DC",fire:"\u05D4\u05E6\u05D9\u05EA \u05D0\u05E9 \u05D0\u05E6\u05DC",bomb:"\u05D4\u05E4\u05D9\u05DC \u05E4\u05E6\u05E6\u05D4 \u05E2\u05DC",bolt:"\u05D4\u05D5\u05E8\u05D9\u05D3 \u05D1\u05E8\u05E7 \u05E2\u05DC"},gf=[],J0=0,K0=0,Hb=()=>{let n=Date.now();return gf=gf.filter(t=>n-t<1e3),gf.push(n)<=40};function Wb(n){let t=n?.by;!I.shown||!Hb()||!Number.isInteger(t)||t<0||t>=I.shown.players.length||t===I.me||Ge.mis?.remote(n,t)}Ge.flat||(Ge.onMis=n=>{I.scr==="game"&&I.ch&&I.ch.send("mis",{...n,by:I.me}),I.tut&&Es.fun(n)},Ge.onPrank=n=>{if(I.scr!=="game"||!I.shown)return;let t=n.by==="me"?I.me:n.by;if(!Number.isInteger(t)||!Z0[n.what])return;let e=Date.now();t!==n.k&&e-J0>1500&&(n.k===I.me||t===I.me)&&(J0=e,$i(t===I.me?`\u05E4\u05D2\u05E2\u05EA \u05D1${ln(I.shown.players[n.k].name)}!`:`${ln(I.shown.players[t].name)} ${Z0[n.what]} \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4 \u05E9\u05DC\u05DA!`)),t===I.me&&n.k!==I.me&&I.shown.players[n.k].ai&&!I.tut&&e-K0>7e3&&(K0=e,setTimeout(()=>{if(I.scr!=="game"||I.shown.over)return;let i=["torch","bomb","bolt","torch"][Math.floor(Math.random()*4)],s=Object.keys(I.shown.players[I.me].b).filter(a=>I.shown.players[I.me].b[a]),r=i==="torch"?`b:${I.me}:${s[Math.floor(Math.random()*s.length)]}`:null,o=Ge.at(I.me,Math.random()*6-3,Math.random()*5-2);o&&(Ge.mis.use(i,o,r,n.k),I.ch?.send("mis",{a:i,p:o.toArray(),id:r,by:I.me}))},2200+Math.random()*2500))});var no=(n,t,e)=>`<div class="seg" role="group">${Object.entries(t).map(([i,s])=>`<button data-set="${n}" data-v="${i}" aria-pressed="${String(e)===i}">${s}</button>`).join("")}</div>`;function $b(){let n=new URLSearchParams(location.search).get("room"),t=En.get("dk-last"),e=En.get("dk-local");return`<main class="home"><h1>\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD</h1>${document.body.classList.contains("flat")?"<p>\u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05EA\u05E6\u05D5\u05D2\u05D4 \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3\u05D9\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D4\u05DC\u05D5\u05D7\u05D5\u05EA \u05D1\u05DC\u05D1\u05D3.</p>":""}<p>${n?"\u05D4\u05D5\u05D6\u05DE\u05E0\u05EA \u05DC\u05E9\u05D7\u05E7. \u05DB\u05EA\u05D5\u05D1 \u05D0\u05EA \u05D4\u05E9\u05DD \u05E9\u05DC\u05DA \u05D5\u05D4\u05D9\u05DB\u05E0\u05E1.":"\u05D1\u05D5\u05E0\u05D9\u05DD \u05DE\u05DE\u05DC\u05DB\u05D4, \u05DE\u05D2\u05D3\u05DC\u05D9\u05DD \u05D3\u05E8\u05E7\u05D5\u05DF, \u05D5\u05DE\u05E0\u05E1\u05D9\u05DD \u05DC\u05D4\u05E7\u05D3\u05D9\u05DD \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD."}</p>
  <label class="field">\u05D4\u05E9\u05DD \u05E9\u05DC\u05DA<input id="name" maxlength="14" autocomplete="nickname" value="${ln(I.name)}"></label>
  ${n?`<button class="btn go" data-do="join" data-code="${ln(n)}">\u05D4\u05D9\u05DB\u05E0\u05E1 \u05DC\u05D7\u05D3\u05E8 ${ln(n)}</button><button class="btn ghost" data-do="noinv">\u05DC\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9</button>`:I.scr==="solo"?`<div class="field">\u05DB\u05DE\u05D4 \u05D9\u05E8\u05D9\u05D1\u05D9\u05DD${no("n",{1:"\u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9\u05D9\u05DD",3:"\u05E9\u05DC\u05D5\u05E9\u05D4"},I.n)}</div><div class="field">\u05E8\u05DE\u05EA \u05D4\u05D9\u05E8\u05D9\u05D1\u05D9\u05DD${no("level",xf,I.level)}</div><div class="field">\u05E1\u05D5\u05D2 \u05D4\u05DE\u05E9\u05D7\u05E7${no("mode",{full:"\u05DE\u05DC\u05D0",family:"\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9"},I.mode)}</div><div class="field">\u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05E9\u05D7\u05E7${no("len",j0,I.len)}</div><p class="modeN">${yf(I.mode,I.len)}</p><button class="btn go" data-do="solo">\u05D4\u05EA\u05D7\u05DC \u05DC\u05E9\u05D7\u05E7</button><button class="btn ghost" data-do="home">\u05D7\u05D6\u05E8\u05D4</button>`:`${En.get("dk-tut")?"":'<button class="btn go" data-do="tut">\u05DC\u05DE\u05D3 \u05DC\u05E9\u05D7\u05E7, 5 \u05D3\u05E7\u05D5\u05EA</button>'}<button class="btn ${En.get("dk-tut")?"go":""}" data-do="create">\u05E4\u05EA\u05D7 \u05DE\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D7\u05D1\u05E8\u05D9\u05DD</button><div class="row"><button class="btn" data-do="gosolo">\u05E9\u05D7\u05E7 \u05DE\u05D5\u05DC \u05D4\u05DE\u05D7\u05E9\u05D1</button><button class="btn" data-do="askcode">\u05D4\u05E6\u05D8\u05E8\u05E3 \u05E2\u05DD \u05E7\u05D5\u05D3</button></div>${t&&En.get("dk-room-"+t)?`<button class="btn ghost" data-do="join" data-code="${ln(t)}">\u05D7\u05D6\u05D5\u05E8 \u05DC\u05D7\u05D3\u05E8 ${ln(t)}</button>`:""}${e&&!e.over?'<button class="btn ghost" data-do="resume">\u05D4\u05DE\u05E9\u05DA \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05E9\u05E9\u05DE\u05E8\u05EA</button>':""}${En.get("dk-tut")?'<button class="btn ghost" data-do="tut">\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA</button>':""}`}</main>`}var yf=(n,t)=>`${n==="family"?"\u05D1\u05DC\u05D9 \u05E6\u05D1\u05D0 \u05D5\u05D1\u05DC\u05D9 \u05EA\u05E7\u05D9\u05E4\u05D5\u05EA, 4 \u05DE\u05D1\u05E0\u05D9\u05DD. \u05DE\u05EA\u05D0\u05D9\u05DD \u05DE\u05D2\u05D9\u05DC 6.":"\u05DB\u05D5\u05DC\u05DC \u05E6\u05D1\u05D0, \u05EA\u05E7\u05D9\u05E4\u05D5\u05EA \u05D5\u05BE6 \u05DE\u05D1\u05E0\u05D9\u05DD."} \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD \u05E2\u05D3 ${Q0(n,t)[0]} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA, ${Ob[t]}.`;function Xb(){let n=I.room,t=I.me===0;return`<main class="home"><div class="field">\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D3\u05E8<div class="code">${ln(n.code)}</div></div><button class="btn go" data-do="share">\u05E9\u05DC\u05D7 \u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D7\u05D1\u05E8\u05D9\u05DD</button><div>${n.seats.map((e,i)=>`<div class="seat">${tg(i)}<b>${ln(e.name)}${i===I.me?" (\u05D0\u05EA\u05D4)":""}</b>${e.ai?`<span>\u05DE\u05D7\u05E9\u05D1, ${xf[e.ai]}</span>`:""}${t&&i?`<button class="btn sm" data-do="kick" data-i="${i}" aria-label="\u05D4\u05E1\u05E8 \u05D0\u05EA ${ln(e.name)}">\u05D4\u05E1\u05E8</button>`:""}</div>`).join("")}</div>
  ${t?`${n.seats.length<4?`<div class="field">\u05D4\u05D5\u05E1\u05E3 \u05E9\u05D7\u05E7\u05DF \u05DE\u05D7\u05E9\u05D1<div class="row">${Object.entries(xf).map(([e,i])=>`<button class="btn sm" data-do="ai" data-l="${e}">${i}</button>`).join("")}</div></div>`:""}<div class="field">\u05E1\u05D5\u05D2 \u05D4\u05DE\u05E9\u05D7\u05E7${no("rmode",{full:"\u05DE\u05DC\u05D0",family:"\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9"},n.mode)}</div><div class="field">\u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05E9\u05D7\u05E7${no("rlen",j0,n.len||"normal")}</div><p class="modeN">${yf(n.mode,n.len||"normal")}</p><button class="btn go" data-do="start" ${n.seats.length<2?"disabled":""}>${n.seats.length<2?"\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC\u05E9\u05D7\u05E7\u05DF \u05E0\u05D5\u05E1\u05E3":"\u05D4\u05EA\u05D7\u05DC \u05DC\u05E9\u05D7\u05E7"}</button>`:`<p class="modeN">${yf(n.mode,n.len||"normal")}</p><p>${n.in?`\u05DE\u05D7\u05DB\u05D9\u05DD \u05E9${ln(n.seats[0].name)} \u05D9\u05EA\u05D7\u05D9\u05DC \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7.`:"\u05D0\u05EA\u05D4 \u05E6\u05D5\u05E4\u05D4 \u05D1\u05D7\u05D3\u05E8 \u05D4\u05D6\u05D4."}</p>`}<button class="btn ghost" data-do="leave">\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D3\u05E8</button></main>`}function qb(){let n=I.shown,t=ca(),e=aa()&&n.acts>0,i=l=>l?"":"disabled",s=(l,c)=>`<div class="hd"><h2>${l}</h2><button class="close" data-do="close" aria-label="\u05E1\u05D2\u05D5\u05E8">\xD7</button></div>${c?`<p class="note">${c}</p>`:""}`;if(I.tab==="market"){let l=I.sel.length+I.blind;return s("\u05E9\u05D5\u05E7","\u05D1\u05D7\u05E8 \u05E2\u05D3 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DE\u05D4\u05E9\u05E7 \u05E9\u05D5\u05DC\u05E4\u05D9\u05DD \u05D1\u05D4\u05E4\u05EA\u05E2\u05D4.")+`<div class="mk">${n.market.map((c,h)=>`<button class="tok" data-do="pick" data-i="${h}" aria-pressed="${I.sel.includes(h)}" ${i(e)}>${Ll(c)}${_n[c]}</button>`).join("")}<button class="tok" data-do="blind" aria-pressed="${I.blind>0}" ${i(e)}><svg viewBox="0 0 32 28" aria-hidden="true"><path d="M11 4h10l-2 5c5 3 8 7 8 12 0 4-4 5-11 5S5 25 5 21C5 16 8 12 13 9z" fill="#a9683f" stroke="#5a3015" stroke-width="1.5"/></svg>\u05E9\u05E7${I.blind?" \xD7"+I.blind:""}</button></div><button class="btn go" data-do="take" ${i(e&&l)}>${l?`\u05E7\u05D7 ${l===1?"\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3":"2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}`:"\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}</button>`}if(I.tab==="build")return s("\u05D1\u05E0\u05D9\u05D9\u05D4",`\u05E8\u05DE\u05D4 3 \u05E9\u05D5\u05D5\u05D4 ${Dt.l3vp} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05E9\u05DC\u05D5\u05E9\u05D4 \u05DE\u05D1\u05E0\u05D9\u05DD \u05D1\u05E8\u05DE\u05D4 3 \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E2\u05D5\u05D3 ${Dt.l3set}.${ai(t).buildings>=t.cap?" <b>\u05D4\u05D2\u05E2\u05EA \u05DC\u05EA\u05E7\u05E8\u05D4: \u05DE\u05D1\u05E0\u05D9\u05DD \u05DC\u05D0 \u05D9\u05D5\u05E1\u05D9\u05E4\u05D5 \u05E2\u05D5\u05D3 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</b>":""}`)+`<div class="list">${pi(n).map(l=>{let c=t.b[l],h=Rs(t,l);return`<div class="it"><div class="t"><span>${js[l]}</span><span class="pips" role="img" aria-label="\u05E8\u05DE\u05D4 ${c} \u05DE\u05EA\u05D5\u05DA 3">${[1,2,3].map(u=>`<i class="${c>=u?"f":""}"></i>`).join("")}</span></div>${c?`<p class="note">\u05E2\u05DB\u05E9\u05D9\u05D5: ${W0(l,c)}</p>`:""}${h?`<p class="note">${c?"\u05D0\u05D7\u05E8\u05D9 \u05E9\u05D3\u05E8\u05D5\u05D2":"\u05E0\u05D5\u05EA\u05DF"}: ${W0(l,c+1)}</p><button class="btn" data-do="build" data-id="${l}" ${i(e&&Jn(t,h))}>${c?"\u05E9\u05D3\u05E8\u05D2":"\u05D1\u05E0\u05D4"} ${Ks(t,h)}</button>`:'<p class="note"><b>\u05D4\u05D2\u05D9\u05E2 \u05DC\u05E9\u05D9\u05D0</b></p>'}</div>`}).join("")}</div>`;if(I.tab==="quest"){let l=(c,h,u)=>{let d=rr(t,c),p=Er(t,c),m=t.hand.length>=lo(t);return`<div class="it t${c.tier}"><div class="t"><span>${la[c.tier][c.n]}</span><span class="pts">${Dt.mVp[c.tier]?`${Dt.mVp[c.tier]} \u05E0\u05E7\u05F3`:""}</span></div><div>${Ks(u?t:null,d)}</div><p class="note">${Dt.mGold[c.tier]?`\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${Dt.mGold[c.tier]+t.b.treasury} \u05D6\u05D4\u05D1, \u05D5`:"\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD "}\u05D4\u05E0\u05D7\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4 \u05E2\u05DC ${_n[c.sym]}.${c.req?` <b>\u05D3\u05D5\u05E8\u05E9 ${Fb[c.req]}${p?" (\u05D9\u05E9 \u05DC\u05DA)":""}.</b>`:""}</p>${u?`<button class="btn go" data-do="complete" data-i="${h}" ${i(e&&p&&Jn(t,d))}>\u05D4\u05E9\u05DC\u05DD</button>`:`<button class="btn" data-do="buy" data-t="${c.tier}" data-i="${h}" ${i(e&&!m&&t.gold>=Dt.price[c.tier])}>${m?"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05D1\u05D9\u05D3":`\u05E7\u05D7 \u05EA\u05DE\u05D5\u05E8\u05EA ${Dt.price[c.tier]} \u05D6\u05D4\u05D1`}</button>`}</div>`};return s("\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA",`\u05D1\u05D9\u05D3 ${t.hand.length} \u05DE\u05EA\u05D5\u05DA ${lo(t)}. \u05E7\u05D5\u05E0\u05D9\u05DD \u05D1\u05D6\u05D4\u05D1, \u05D5\u05DE\u05E9\u05DC\u05D9\u05DE\u05D9\u05DD \u05E2\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD.${ai(t).missions>=t.cap?" <b>\u05D4\u05D2\u05E2\u05EA \u05DC\u05EA\u05E7\u05E8\u05D4: \u05DE\u05E9\u05D9\u05DE\u05D5\u05EA \u05DC\u05D0 \u05D9\u05D5\u05E1\u05D9\u05E4\u05D5 \u05E2\u05D5\u05D3 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</b>":""}`)+(t.hand.length?`<b>\u05D1\u05D9\u05D3 \u05E9\u05DC\u05DA</b><div class="list">${t.hand.map((c,h)=>l(c,h,!0)).join("")}</div>`:"")+[3,2,1].map(c=>`<b>${["","\u05E7\u05DC\u05D5\u05EA","\u05D1\u05D9\u05E0\u05D5\u05E0\u05D9\u05D5\u05EA","\u05E7\u05E9\u05D5\u05EA"][c]}</b><div class="list">${n.rows[c].map((h,u)=>l(h,u,!1)).join("")}</div>`).join("")}let r=n.players.map((l,c)=>c).filter(l=>l!==I.me&&n.shield!==l);r.includes(I.tgt)||(I.tgt=r[0]??-1);let o=`<select data-ch="tgt" aria-label="\u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3">${r.map(l=>`<option value="${l}" ${l===I.tgt?"selected":""}>${ln(n.players[l].name)}, \u05D4\u05D2\u05E0\u05D4 ${fi(n.players[l])}, \u05DE\u05D5\u05DC \u05D3\u05E8\u05E7\u05D5\u05DF ${cs(n.players[l])}</option>`).join("")||"<option>\u05DB\u05D5\u05DC\u05DD \u05DE\u05D5\u05D2\u05E0\u05D9\u05DD</option>"}</select>`,a=n.players[I.tgt];if(I.tab==="dragon"){let l=Ar(t);return s(au[t.dragon],["\u05DE\u05D0\u05DB\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05D9\u05E6\u05D4 \u05D5\u05D4\u05D9\u05D0 \u05D1\u05D5\u05E7\u05E2\u05EA. \u05DB\u05DC \u05E9\u05DC\u05D1 \u05E9\u05D5\u05D5\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.","\u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D4\u05D1\u05D9\u05EA \u05DB\u05DE\u05D5 \u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3.","\u05DE\u05D1\u05D9\u05D0 \u05DE\u05E9\u05D0\u05D1 \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8, \u05D5\u05D9\u05DB\u05D5\u05DC \u05DC\u05EA\u05E7\u05D5\u05E3.","\u05E9\u05D9\u05D0 \u05D4\u05DB\u05D5\u05D7. \u05E9\u05D5\u05E8\u05E3 3 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05EA\u05E7\u05D9\u05E4\u05D4."][t.dragon]+` \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D4\u05D5\u05D0 \u05E9\u05D5\u05D5\u05D4 ${Dt.dragonVp[t.dragon]} \u05E0\u05E7\u05F3.`)+(l?`<button class="btn go" data-do="feed" ${i(e&&co(t))}>\u05D4\u05D0\u05DB\u05DC ${Ks(t,l)}</button>${t.dragon===1?'<p class="note">\u05DC\u05E9\u05DC\u05D1 \u05D4\u05D1\u05D0 \u05E6\u05E8\u05D9\u05DA \u05D2\u05DD \u05DE\u05D1\u05E0\u05D4 \u05D0\u05D7\u05D3 \u05D1\u05E8\u05DE\u05D4 2.</p>':""}<p class="note">\u05D1\u05E9\u05DC\u05D1 \u05D4\u05D1\u05D0: ${Dt.dragonVp[t.dragon+1]} \u05E0\u05E7\u05F3.</p>`:"")+(n.mode==="full"&&t.dragon>=2?t.dOut?`<div class="row">${o}</div><button class="btn war" data-do="dattack" ${i(e&&t.dReady&&a)}>${t.dReady?a?`\u05E9\u05DC\u05D7 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF (${t.dragon} \u05DE\u05D5\u05DC ${cs(a)})`:"\u05D0\u05D9\u05DF \u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3":"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D9\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0"}</button>`:`<button class="btn" data-do="dout" ${i(e&&t.res.food>=Dt.dragonOut)}>\u05D4\u05D5\u05E6\u05D0 \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4, 3 \u05DE\u05D6\u05D5\u05DF</button><p class="note">\u05D4\u05D5\u05D0 \u05D9\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05E2\u05D3 \u05D0\u05D6 \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D4\u05D1\u05D9\u05EA.</p>`:"")}if(I.tab==="army"){let l=Math.min(t.pool,Math.floor(t.gold/Dt.soldier)),c=I.qty;c.recruit=Math.max(1,Math.min(c.recruit,l||1)),c.out=Math.max(1,Math.min(c.out,t.guards||1));let h=(u,d)=>`<span class="stp"><button data-do="q" data-k="${u}" data-d="-1" aria-label="\u05E4\u05D7\u05D5\u05EA" ${i(c[u]>1)}>\u2212</button><b>${c[u]}</b><button data-do="q" data-k="${u}" data-d="1" aria-label="\u05D9\u05D5\u05EA\u05E8" ${i(c[u]<d)}>+</button></span>`;return s("\u05E6\u05D1\u05D0",`\u05EA\u05E7\u05D9\u05E4\u05D4 \u05DE\u05E6\u05DC\u05D9\u05D7\u05D4 \u05DB\u05E9\u05D9\u05E9 \u05DC\u05DA \u05D9\u05D5\u05EA\u05E8 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05DE\u05D4\u05D4\u05D2\u05E0\u05D4. \u05D3\u05D2\u05DC \u05E9\u05D5\u05D5\u05D4 ${Dt.flagVp} \u05E0\u05E7\u05F3, \u05E2\u05D3 ${Dt.flagCap} \u05DE\u05DB\u05DC \u05D9\u05E8\u05D9\u05D1.${ai(t).flags>=t.cap?" <b>\u05D4\u05D2\u05E2\u05EA \u05DC\u05EA\u05E7\u05E8\u05D4: \u05D3\u05D2\u05DC\u05D9\u05DD \u05DC\u05D0 \u05D9\u05D5\u05E1\u05D9\u05E4\u05D5 \u05E2\u05D5\u05D3 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</b>":""}`)+`<div class="army"><div><b>${t.guards}</b>\u05E9\u05D5\u05DE\u05E8\u05D9\u05DD</div><div><b>${t.out}</b>\u05D1\u05D7\u05D5\u05E5</div><div><b>${t.hurt}</b>\u05E4\u05E6\u05D5\u05E2\u05D9\u05DD</div><div><b>${t.pool}</b>\u05D1\u05DE\u05D0\u05D2\u05E8</div></div><div class="row">${h("recruit",l)}<button class="btn" data-do="recruit" ${i(e&&l)}>\u05D2\u05D9\u05D9\u05E1, ${c.recruit*Dt.soldier} \u05D6\u05D4\u05D1</button></div><div class="row">${h("out",t.guards)}<button class="btn" data-do="out" ${i(e&&t.guards)}>\u05D4\u05D5\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4</button>${t.out?`<button class="btn" data-do="back" ${i(e)}>\u05D4\u05D7\u05D6\u05E8</button>`:""}</div>${t.out?`<p class="note">\u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8: ${da(t.out)} \u05DE\u05D6\u05D5\u05DF \u05DC\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05D1\u05D7\u05D5\u05E5.</p><div class="row">${o}</div><button class="btn war" data-do="attack" ${i(e&&t.ready&&a)}>${t.ready?a?`\u05EA\u05E7\u05D5\u05E3 (${t.ready} \u05DE\u05D5\u05DC ${fi(a)}${t.ready>fi(a)?", \u05EA\u05E0\u05E6\u05D7":", \u05EA\u05E4\u05E1\u05D9\u05D3"})`:"\u05D0\u05D9\u05DF \u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3":"\u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0"}</button>`:'<p class="note">\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05D9\u05E6\u05D0\u05D5 \u05D4\u05D9\u05D5\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05EA\u05E7\u05D5\u05E3 \u05E8\u05E7 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05DB\u05D5\u05DC\u05DD \u05E8\u05D5\u05D0\u05D9\u05DD \u05D0\u05D5\u05EA\u05DD \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD.</p>'}${t.hurt?`<button class="btn" data-do="heal" ${i(aa()&&t.res.food)}>\u05E8\u05E4\u05D0 \u05D7\u05D9\u05D9\u05DC, \u05DE\u05D6\u05D5\u05DF 1 (\u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D4)</button>`:""}`}if(I.tab==="trade"){let l=aa()&&!n.traded,c=(d,p)=>`<select data-ch="${d}">${tn.map(m=>`<option value="${m}" ${m===p?"selected":""}>${_n[m]}</option>`).join("")}</select>`,h=I.tr.give,u=(d,p)=>`<span class="cost">${Ll(p)}</span><span class="stp"><button data-do="of" data-k="${d}" data-r="${p}" data-d="-1" aria-label="\u05E4\u05D7\u05D5\u05EA ${_n[p]}" ${i(I[d][p])}>\u2212</button><b>${I[d][p]||0}</b><button data-do="of" data-k="${d}" data-r="${p}" data-d="1" aria-label="\u05D9\u05D5\u05EA\u05E8 ${_n[p]}" ${i((I[d][p]||0)<(d==="give"?t.res[p]:6))}>+</button></span>`;return s("\u05E1\u05D7\u05E8",n.traded?"\u05DB\u05D1\u05E8 \u05E1\u05D7\u05E8\u05EA \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4.":"\u05E2\u05E1\u05E7\u05D4 \u05D0\u05D7\u05EA \u05D1\u05EA\u05D5\u05E8. \u05D4\u05D9\u05D0 \u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D4.")+`<div class="it"><b>\u05E2\u05DD \u05D4\u05D1\u05E0\u05E7</b><div class="row">\u05EA\u05DF ${c("trgive",h)} \u05E7\u05D1\u05DC ${c("trget",I.tr.get)}</div><button class="btn" data-do="bank" ${i(l&&t.res[h]>=3&&h!==I.tr.get)}>3 ${_n[h]} \u05EA\u05DE\u05D5\u05E8\u05EA 1 ${_n[I.tr.get]}</button><button class="btn" data-do="gold" ${i(l&&t.res[h]>=2&&t.gold<Dt.goldCap)}>2 ${_n[h]} \u05EA\u05DE\u05D5\u05E8\u05EA \u05D6\u05D4\u05D1</button>${or(t)&&h!=="food"?`<button class="btn" data-do="cook" ${i(l&&t.res[h]>=or(t))}>${or(t)} ${_n[h]} \u05EA\u05DE\u05D5\u05E8\u05EA \u05DE\u05D6\u05D5\u05DF, \u05E2\u05D3 3 \u05E4\u05E2\u05DE\u05D9\u05DD</button>`:""}<button class="btn" data-do="food" ${i(l&&t.gold)}>\u05D6\u05D4\u05D1 \u05EA\u05DE\u05D5\u05E8\u05EA ${Ul(t)} \u05DE\u05D6\u05D5\u05DF</button></div><div class="it"><b>\u05E2\u05DD \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD</b><div class="row">\u05D0\u05E0\u05D9 \u05E0\u05D5\u05EA\u05DF</div><div class="row">${tn.map(d=>u("give",d)).join("")}</div><div class="row">\u05D0\u05E0\u05D9 \u05DE\u05E7\u05D1\u05DC</div><div class="row">${tn.map(d=>u("get",d)).join("")}</div><button class="btn go" data-do="offer" ${i(l&&tn.some(d=>I.give[d])&&tn.some(d=>I.get[d]))}>${n.offer?.p===I.me?"\u05D4\u05D4\u05E6\u05E2\u05D4 \u05E0\u05E9\u05DC\u05D7\u05D4":"\u05D4\u05E6\u05E2 \u05DC\u05DB\u05D5\u05DC\u05DD"}</button></div>`}if(I.tab==="race"){let l=p=>`<span class="pg" role="img" aria-label="${Math.round(p*100)} \u05D0\u05D7\u05D5\u05D6"><i style="width:${p*100}%"></i></span>`,c=Dt.wallNeed[n.mode],h=Math.max(Dt.knightNeed,(n.knight!=null?n.players[n.knight].flags.reduce((p,m)=>p+m,0):Dt.knightNeed-1)+1),u=t.flags.reduce((p,m)=>p+m,0),d=p=>`<span class="who" style="--s:${In[p].css}">${ln(Ts(p))}</span>`;return s("\u05E2\u05DC \u05DE\u05D4 \u05DE\u05EA\u05D7\u05E8\u05D9\u05DD",`\u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05DE\u05E6\u05DC\u05D9\u05D7 \u05DC\u05D5\u05E7\u05D7. \u05E2\u05D3 ${t.cap} \u05E0\u05E7\u05F3 \u05DE\u05DE\u05D4 \u05E9\u05D9\u05E9 \u05DB\u05D0\u05DF.`)+`<b>\u05D3\u05DE\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05D7\u05DB\u05D5\u05EA \u05D1\u05DB\u05D9\u05DB\u05E8</b><div class="list">${(n.guests||[]).map(p=>{let m=Zn[p].ok(t),S=n.players.map((M,T)=>T===I.me?0:Zn[p].ok(M)),x=Math.max(...S),g=S.indexOf(x);return`<div class="it"><div class="t"><span>${oa[p][0]}</span><span class="pts">${Zn[p].vp} \u05E0\u05E7\u05F3</span></div><p class="note">\u05DE\u05E6\u05D8\u05E8\u05E4\u05EA \u05DC\u05DE\u05DE\u05DC\u05DB\u05D4 \u05E2\u05DD ${oa[p][1]}.</p>${l(m)}<p class="note">${m>=.999?"<b>\u05EA\u05E6\u05D8\u05E8\u05E3 \u05D0\u05DC\u05D9\u05DA \u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8!</b>":`\u05D0\u05EA\u05D4 \u05D1\u05BE${Math.round(m*100)}%`}${x>m&&x>.4?`, ${d(g)} \u05D1\u05BE${Math.round(x*100)}%`:""}</p></div>`}).join("")||'<p class="note">\u05DB\u05DC \u05D4\u05D3\u05DE\u05D5\u05D9\u05D5\u05EA \u05DB\u05D1\u05E8 \u05D1\u05D7\u05E8\u05D5 \u05DE\u05DE\u05DC\u05DB\u05D4.</p>'}</div>${n.players.some(p=>p.guests?.length)?`<p class="note">${n.players.map((p,m)=>p.guests.length?`\u05D0\u05E6\u05DC ${d(m)}: ${p.guests.map(S=>oa[S][0]).join(", ")}`:"").filter(Boolean).join(". ")}.</p>`:""}
    <b>\u05D9\u05D4\u05DC\u05D5\u05DE\u05D9\u05DD \u05D5\u05D7\u05D5\u05DE\u05EA \u05D4\u05D6\u05D4\u05D1</b><div class="it"><p class="note">\u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05DE\u05D1\u05D9\u05D0 \u05DE\u05D1\u05E0\u05D4 \u05DC\u05E8\u05DE\u05D4 3 \u05DE\u05E7\u05D1\u05DC \u05D0\u05EA \u05D4\u05D9\u05D4\u05DC\u05D5\u05DD \u05E9\u05DC\u05D5. \u05DE\u05D9 \u05E9\u05D9\u05E9 \u05DC\u05D5 ${c} \u05D9\u05D4\u05DC\u05D5\u05DE\u05D9\u05DD \u05DE\u05E7\u05D1\u05DC \u05D0\u05EA \u05D7\u05D5\u05DE\u05EA \u05D4\u05D6\u05D4\u05D1 \u05D4\u05D9\u05D7\u05D9\u05D3\u05D4, ${Dt.wallVp} \u05E0\u05E7\u05F3.</p><div class="gems">${pi(n).map(p=>{let m=n.diamonds?.[p];return`<span class="gm ${m!=null?"f":""}" ${m!=null?`style="--s:${In[m].css}"`:""}><svg viewBox="0 0 24 20" aria-hidden="true"><path d="M5 2h14l4 6-11 11L1 8z"/><path d="M1 8h22M8 8l4 11 4-11-4-6z"/></svg>${js[p]}<small>${m!=null?ln(Ts(m)):"\u05E4\u05E0\u05D5\u05D9"}</small></span>`}).join("")}</div><p class="note">${n.wall!=null?`\u05D4\u05D7\u05D5\u05DE\u05D4 \u05D0\u05E6\u05DC ${d(n.wall)}.`:`\u05D9\u05E9 \u05DC\u05DA ${t.dia?.length||0} \u05DE\u05EA\u05D5\u05DA ${c}.`}</p></div>
    ${n.mode==="full"?`<b>\u05D0\u05D1\u05D9\u05E8 \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4</b><div class="it"><p class="note">\u05DE\u05D9 \u05E9\u05D9\u05E9 \u05DC\u05D5 \u05D4\u05DB\u05D9 \u05D4\u05E8\u05D1\u05D4 \u05D3\u05D2\u05DC\u05D9\u05DD, \u05D5\u05DC\u05E4\u05D7\u05D5\u05EA ${Dt.knightNeed}, \u05DE\u05D7\u05D6\u05D9\u05E7 \u05D1\u05EA\u05D5\u05D0\u05E8. \u05D4\u05D5\u05D0 \u05E9\u05D5\u05D5\u05D4 ${Dt.knightVp} \u05E0\u05E7\u05F3, \u05D5\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05D7\u05EA \u05D0\u05D5\u05EA\u05D5 \u05DE\u05DE\u05E0\u05D5.</p><p class="note">${n.knight===I.me?"<b>\u05D4\u05EA\u05D5\u05D0\u05E8 \u05D0\u05E6\u05DC\u05DA. \u05EA\u05E9\u05DE\u05D5\u05E8 \u05E2\u05DC\u05D9\u05D5.</b>":`${n.knight!=null?`\u05E2\u05DB\u05E9\u05D9\u05D5 \u05D0\u05E6\u05DC ${d(n.knight)}. `:""}\u05E6\u05E8\u05D9\u05DA ${h} \u05D3\u05D2\u05DC\u05D9\u05DD, \u05D5\u05D9\u05E9 \u05DC\u05DA ${u}.`}</p></div>`:""}`}if(I.tab==="peek"){let l=n.players[I.peek],c=ai(l),{wh:h,yard:u}=Ui(l);return s(ln(l.name),`\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA ${c.missions}, \u05DE\u05D1\u05E0\u05D9\u05DD ${c.buildings}, \u05D3\u05E8\u05E7\u05D5\u05DF ${c.dragon}, \u05D3\u05D2\u05DC\u05D9\u05DD ${c.flags}, \u05EA\u05D7\u05E8\u05D5\u05D9\u05D5\u05EA ${c.special}.`)+`<div class="it"><b>${au[l.dragon]}${l.dOut?", \u05D9\u05E6\u05D0 \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4":""}</b><p class="note">${n.mode==="full"?`${l.guards} \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD, ${l.out} \u05D1\u05D7\u05D5\u05E5. \u05D4\u05D2\u05E0\u05D4 ${fi(l)}, \u05DE\u05D5\u05DC \u05D3\u05E8\u05E7\u05D5\u05DF ${cs(l)}.${n.shield===I.peek?" <b>\u05DE\u05D5\u05D2\u05DF \u05DE\u05EA\u05E7\u05D9\u05E4\u05D4 \u05DB\u05E8\u05D2\u05E2.</b>":""}`:""}</p><div>\u05DE\u05D5\u05D2\u05DF \u05D1\u05DE\u05D7\u05E1\u05DF: ${Ks(null,h)}</div><div>\u05D1\u05D7\u05E6\u05E8: ${Ks(null,u)}</div><p class="note">${pi(n).filter(d=>l.b[d]).map(d=>`${js[d]} ${l.b[d]}`).join(", ")}</p></div>`}if(I.tab==="mine"){let{wh:l,yard:c}=Ui(t),h=ai(t);return s("\u05D4\u05DE\u05DE\u05DC\u05DB\u05D4 \u05E9\u05DC\u05DA",`\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA ${h.missions}, \u05DE\u05D1\u05E0\u05D9\u05DD ${h.buildings}, \u05D3\u05E8\u05E7\u05D5\u05DF ${h.dragon}, \u05D3\u05D2\u05DC\u05D9\u05DD ${h.flags}, \u05EA\u05D7\u05E8\u05D5\u05D9\u05D5\u05EA ${h.special}. \u05E2\u05D3 ${t.cap||Dt.trackCap} \u05E0\u05E7\u05F3 \u05DE\u05DB\u05DC \u05DE\u05E1\u05DC\u05D5\u05DC.`)+`<div class="it"><div>\u05DE\u05D5\u05D2\u05DF \u05D1\u05DE\u05D7\u05E1\u05DF: ${Ks(null,l)}</div><div>\u05D7\u05E9\u05D5\u05E3 \u05D1\u05D7\u05E6\u05E8: ${Ks(null,c)}</div><p class="note">\u05D9\u05E9 \u05DE\u05E7\u05D5\u05DD \u05DC\u05BE${ao(t)} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DE\u05D4 \u05E9\u05DC\u05D0 \u05E0\u05DB\u05E0\u05E1 \u05D7\u05D5\u05D6\u05E8 \u05DC\u05E9\u05E7 \u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8.</p><div class="row">\u05DC\u05E9\u05DE\u05D5\u05E8 \u05E7\u05D5\u05D3\u05DD \u05D1\u05DE\u05D7\u05E1\u05DF <select data-ch="keep">${tn.map(u=>`<option value="${u}" ${t.keep[0]===u?"selected":""}>${_n[u]}</option>`).join("")}</select></div>${t.b.mine||t.dragon>=2?`<div class="row">\u05D4\u05DE\u05DB\u05E8\u05D4 \u05D5\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DE\u05D1\u05D9\u05D0\u05D9\u05DD <select data-ch="want"><option value="">\u05DE\u05D4 \u05E9\u05D7\u05E1\u05E8 \u05DC\u05D9</option>${tn.map(u=>`<option value="${u}" ${t.want===u?"selected":""}>${_n[u]}</option>`).join("")}</select></div>`:""}<p class="note">\u05D4\u05E0\u05D7\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA: ${tn.filter(u=>t.disc[u]).map(u=>`${t.disc[u]} ${_n[u]}`).join(", ")||"\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF"}</p></div>`}return""}var Yb=n=>{if(!aa()||I.shown.acts<1)return!1;let t=ca(),e=I.shown;return n==="build"?pi(e).some(i=>{let s=Rs(t,i);return s&&Jn(t,s)}):n==="quest"?t.hand.some(i=>Er(t,i)&&Jn(t,rr(t,i))):n==="dragon"?co(t)||t.dReady&&e.players.some((i,s)=>s!==I.me&&e.shield!==s&&t.dragon>cs(i)):n==="army"?t.ready>0&&e.players.some((i,s)=>s!==I.me&&e.shield!==s&&t.ready>fi(i)):!1},ig=()=>matchMedia("(min-width:900px),(orientation:landscape) and (max-height:520px)").matches;function Zb(){let n=I.shown,t=ca(),e=[],i=a=>tn.reduce((l,c)=>l+Math.max(0,(a[c]||0)-t.res[c]),0),s=a=>{let l=tn.filter(c=>(a[c]||0)>t.res[c]).map(c=>`${a[c]-t.res[c]} ${_n[c]}`);return l.length?`\u05D7\u05E1\u05E8 ${l.join(" \u05D5")}`:"\u05D0\u05E4\u05E9\u05E8 \u05E2\u05DB\u05E9\u05D9\u05D5"},r=a=>ai(t)[a]<t.cap;for(let a of n.guests||[]){let l=Zn[a].ok(t);l>=.5&&r("special")&&e.push([l>=.999?0:5-l*4,`${oa[a][0]} (${Zn[a].vp} \u05E0\u05E7\u05F3): ${l>=.999?"\u05EA\u05E6\u05D8\u05E8\u05E3 \u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8":"\u05E6\u05E8\u05D9\u05DA "+oa[a][1]}`,"race"])}t.hand.forEach(a=>{if(Dt.mVp[a.tier]&&Er(t,a)&&r("missions")){let l=rr(t,a);e.push([i(l),`"${la[a.tier][a.n]}" (${Dt.mVp[a.tier]} \u05E0\u05E7\u05F3): ${s(l)}`,"quest"])}});for(let a of pi(n))if(t.b[a]===2&&r("buildings")){let l=Rs(t,a);e.push([i(l)+(n.diamonds?.[a]==null?0:.5),`${js[a]} \u05DC\u05E8\u05DE\u05D4 3${n.diamonds?.[a]==null?" \u05D5\u05D9\u05D4\u05DC\u05D5\u05DD":""}: ${s(l)}`,"build"])}let o=Ar(t);return o&&(t.dragon!==1||pi(n).some(a=>t.b[a]>=2))&&e.push([i(o),`${au[t.dragon+1]} (${Dt.dragonVp[t.dragon+1]} \u05E0\u05E7\u05F3): ${s(o)}`,"dragon"]),e.length?e.sort((a,l)=>a[0]-l[0])[0]:null}function Jb(){!I.tab&&ig()&&(I.tab="mine");let n=I.shown,t=ca(),{yard:e}=Ui(t),i=aa(),s=n.mode==="full",r=n.offer,o=r&&r.p!==I.me&&!I.busy&&I.dismiss!==n.seq?`<div class="offer"><b>${ln(n.players[r.p].name)} \u05DE\u05E6\u05D9\u05E2 \u05DC\u05DA \u05E2\u05E1\u05E7\u05D4</b><div>\u05EA\u05E7\u05D1\u05DC: ${Ks(null,r.give)}</div><div>\u05EA\u05D9\u05EA\u05DF: ${Ks(t,r.get)}</div><div class="row"><button class="btn go" data-do="accept" ${Jn(t,r.get)?"":"disabled"}>${Jn(t,r.get)?"\u05E7\u05D1\u05DC":"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DC\u05DA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}</button><button class="btn" data-do="dismiss">\u05DC\u05D0 \u05E2\u05DB\u05E9\u05D9\u05D5</button></div></div>`:"";return`<header class="top"><div class="plq">${n.players.map((a,l)=>{let c=ai(a).total;return`<button class="pl ${n.turn===l&&!n.over?"on":""}" style="--s:${In[l].css}" data-do="peek" data-i="${l}" aria-label="${ln(a.name)}, ${c} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA">${tg(l)}<span class="n">${ln(l===I.me?a.name||"\u05D0\u05EA\u05D4":a.name)}</span><span class="v">${c}</span><span class="x"><span>${a.gold} \u05D6\u05D4\u05D1</span>${s?`<span>${n.shield===l?"\u05DE\u05D5\u05D2\u05DF":`\u05D4\u05D2\u05E0\u05D4 ${fi(a)}`}</span>`:""}<span class="hide">${tn.reduce((h,u)=>h+a.res[u],0)} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD</span></span><span class="bar"><i style="width:${Math.min(100,c/n.target*100)}%"></i></span></button>`}).join("")}</div>
  <div class="line"><div class="say">${I.log[0]||"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05EA\u05D7\u05D9\u05DC"}</div><button class="ic" data-do="fast" aria-pressed="${I.fast}" aria-label="${I.fast?"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05E8\u05D2\u05D9\u05DC\u05D4":"\u05D4\u05E8\u05E5 \u05DE\u05D4\u05E8"}" style="${I.fast?"color:var(--brass)":""}">${Pl("fast")}</button><button class="ic" data-do="map" aria-label="\u05D4\u05E6\u05D2 \u05D0\u05EA \u05DB\u05DC \u05D4\u05DC\u05D5\u05D7">${Pl("map")}</button><button class="ic" data-do="sound" aria-label="${ss?"\u05D4\u05E9\u05EA\u05E7":"\u05D4\u05E4\u05E2\u05DC \u05E6\u05DC\u05D9\u05DC"}">${Pl(ss?"on":"off")}</button><button class="ic" data-do="help" aria-label="\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD">${Pl("help")}</button></div></header>
  ${I.sum&&i?`<div class="offer sum"><b>\u05DE\u05D4 \u05E7\u05E8\u05D4 \u05DE\u05D0\u05D6 \u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA</b><ul>${I.sum.map(a=>`<li>${a}</li>`).join("")}</ul><button class="btn go" data-do="sumok">\u05D4\u05D1\u05E0\u05EA\u05D9, \u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05D9</button></div>`:""}${Ge.flat?"":`<div class="fun ${I.fun?"on":""}"><button class="ic big" data-do="fun" aria-pressed="${I.fun}" aria-label="${I.fun?"\u05E1\u05D2\u05D5\u05E8 \u05D0\u05EA \u05DB\u05DC\u05D9 \u05D4\u05D4\u05E9\u05EA\u05D5\u05DC\u05DC\u05D5\u05EA":"\u05D4\u05E9\u05EA\u05D5\u05DC\u05DC\u05D5\u05EA"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8L4 3l5 2.500M18 8l2-5-5 2.500"/><circle cx="12" cy="13" r="8"/><path d="M9 11.500v.5M15 11.500v.5M8.500 15.500c2 2.200 5 2.200 7 0"/></svg></button>${I.fun?Object.entries(Bb).map(([a,[l,c]])=>`<button class="ic big tl" data-do="tool" data-k="${a}" aria-pressed="${Ge.tool===a}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c}</svg><small>${l}</small></button>`).join(""):""}</div>`}
  ${o}<section class="dock" aria-label="\u05D4\u05DC\u05D5\u05D7 \u05E9\u05DC\u05DA">${I.tab?`<div class="sheet" id="sheet">${qb()}</div>`:""}${I.tip?`<div class="tip"><span>${I.tip.text}</span><button class="btn sm" data-do="dotip">\u05E2\u05E9\u05D4 \u05D0\u05EA \u05D6\u05D4</button></div>`:""}
  <div class="rack"><button class="well r" data-do="mine" aria-label="\u05D4\u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05E9\u05DC\u05DA" style="color:inherit;gap:9px;justify-content:space-around">${tn.map(a=>`<span style="display:inline-flex;align-items:center;gap:2px">${Ll(a)}${t.res[a]}</span>`).join("")}</button><div class="well">${Ll("gold")}${t.gold}</div></div>
  <div class="rack" style="align-items:center"><div class="acts" role="img" aria-label="\u05E0\u05E9\u05D0\u05E8\u05D5 ${i?n.acts:0} \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA">${Array.from({length:Dt.actions},(a,l)=>`<span class="dot ${i&&l<n.acts?"f":""}"></span>`).join("")}</div><span style="flex:1;min-width:0;font-size:14px">${i?n.acts?`\u05E0\u05E9\u05D0\u05E8\u05D5 \u05DC\u05DA ${n.acts===1?"\u05E4\u05E2\u05D5\u05DC\u05D4 \u05D0\u05D7\u05EA":n.acts+" \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA"}`:"\u05E0\u05D2\u05DE\u05E8\u05D5 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05E2\u05D5\u05D3 \u05DC\u05E1\u05D7\u05D5\u05E8.":I.wait?"\u05E9\u05D5\u05DC\u05D7\u2026":n.over?"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D2\u05DE\u05E8":I.busy?"\u05E8\u05D5\u05D0\u05D9\u05DD \u05DE\u05D4 \u05E7\u05E8\u05D4\u2026":`\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC${ln(n.players[n.turn].name)}. \u05D1\u05D9\u05E0\u05EA\u05D9\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E9\u05EA\u05D5\u05DC\u05DC.`}</span>${cu()?`<button class="btn sm" id="nudge" data-do="nudge" ${eg()?"":"hidden"}>\u05D4\u05DE\u05D7\u05E9\u05D1 \u05D9\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5</button>`:""}${i&&n.acts?'<button class="btn sm" data-do="tip">\u05E8\u05E2\u05D9\u05D5\u05DF</button>':""}<button class="btn sm ${i&&!n.acts?"go":""}" data-do="end" ${i?"":"disabled"}>\u05E1\u05D9\u05D9\u05DD \u05EA\u05D5\u05E8</button></div>
  ${(()=>{let a=i&&!I.tut&&Zb();return a?`<button class="goal" data-do="tab" data-k="${a[2]}"><b>\u05D4\u05DB\u05D9 \u05E7\u05E8\u05D5\u05D1</b> ${a[1]}</button>`:""})()}
  <nav class="tabs">${[["market","\u05E9\u05D5\u05E7"],["build","\u05D1\u05E0\u05D9\u05D9\u05D4"],["quest","\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA"],["dragon","\u05D3\u05E8\u05E7\u05D5\u05DF"],...s?[["army","\u05E6\u05D1\u05D0"]]:[],["trade","\u05E1\u05D7\u05E8"],["race","\u05EA\u05D7\u05E8\u05D5\u05EA"]].map(([a,l])=>`<button class="tab" data-do="tab" data-k="${a}" aria-pressed="${I.tab===a}">${Pl(a)}${l}${Yb(a)?'<i class="can"></i>':""}</button>`).join("")}</nav></section>${n.over&&!I.busy?Kb():""}`}var Kb=()=>{let n=I.shown,t=n.players.map((e,i)=>({i,p:e,b:ai(e)})).sort((e,i)=>(i.i===n.winner)-(e.i===n.winner)||i.b.total-e.b.total);return I.look?"":`<div class="over"><div class="card"><h2>${n.winner===I.me?"\u05E0\u05D9\u05E6\u05D7\u05EA!":`${ln(n.players[n.winner].name)} \u05E0\u05D9\u05E6\u05D7`}</h2><table><tr><th>\u05E9\u05D7\u05E7\u05DF</th><th>\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA</th><th>\u05DE\u05D1\u05E0\u05D9\u05DD</th><th>\u05D3\u05E8\u05E7\u05D5\u05DF</th>${n.mode==="full"?"<th>\u05D3\u05D2\u05DC\u05D9\u05DD</th>":""}<th>\u05EA\u05D7\u05E8\u05D5\u05D9\u05D5\u05EA</th><th>\u05E1\u05D4\u05F4\u05DB</th></tr>${t.map(e=>`<tr><td>${ln(e.p.name)}</td><td>${e.b.missions}</td><td>${e.b.buildings}</td><td>${e.b.dragon}</td>${n.mode==="full"?`<td>${e.b.flags}</td>`:""}<td>${e.b.special}</td><td><b>${e.b.total}</b></td></tr>`).join("")}</table><div class="row"><button class="btn go" data-do="again">\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D5\u05E1\u05E3</button><button class="btn" data-do="look">\u05D4\u05E1\u05EA\u05DB\u05DC \u05E2\u05DC \u05D4\u05DC\u05D5\u05D7</button><button class="btn" data-do="leave">\u05DC\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9</button></div></div></div>`},jb=()=>{let n=I.shown?.mode||I.mode,[t,e]=I.shown?[I.shown.target,I.shown.players[0].cap||Dt.trackCap]:Q0(n,I.len),i=n==="full";return`<div class="over"><div class="card"><h2>\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD</h2><p class="note">\u05D4\u05DE\u05D8\u05E8\u05D4: \u05DC\u05D4\u05D2\u05D9\u05E2 \u05E8\u05D0\u05E9\u05D5\u05DF \u05DC\u05BE${t} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05D1\u05E1\u05D5\u05E3 \u05D4\u05E1\u05D1\u05D1 \u05DE\u05E0\u05E6\u05D7 \u05DE\u05D9 \u05E9\u05D9\u05E9 \u05DC\u05D5 \u05D4\u05DB\u05D9 \u05D4\u05E8\u05D1\u05D4.</p><table><tr><th>\u05D0\u05D9\u05DA \u05DE\u05E9\u05D9\u05D2\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA</th><th>\u05DB\u05DE\u05D4</th></tr><tr><td>\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA \u05D1\u05D9\u05E0\u05D5\u05E0\u05D9\u05D5\u05EA \u05D5\u05E7\u05E9\u05D5\u05EA</td><td>${Dt.mVp[2]}, ${Dt.mVp[3]}</td></tr><tr><td>\u05DB\u05DC \u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 3</td><td>${Dt.l3vp}</td></tr>${i?`<tr><td>\u05D4\u05DE\u05E6\u05D5\u05D3\u05D4, \u05DC\u05E4\u05D9 \u05D4\u05E8\u05DE\u05D4</td><td>${Dt.citadelVp.slice(1).join(", ")}</td></tr>`:""}<tr><td>\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF, \u05DC\u05E4\u05D9 \u05D4\u05E9\u05DC\u05D1</td><td>${Dt.dragonVp.slice(1).join(", ")}</td></tr>${i?`<tr><td>\u05D3\u05D2\u05DC \u05E2\u05DC \u05E0\u05D9\u05E6\u05D7\u05D5\u05DF \u05D1\u05EA\u05E7\u05D9\u05E4\u05D4</td><td>${Dt.flagVp}</td></tr>`:""}<tr><td>\u05D3\u05DE\u05D5\u05EA \u05E9\u05D4\u05E6\u05D8\u05E8\u05E4\u05D4 \u05D0\u05DC\u05D9\u05DA</td><td>3 \u05D0\u05D5 4</td></tr><tr><td>\u05D7\u05D5\u05DE\u05EA \u05D4\u05D6\u05D4\u05D1, ${Dt.wallNeed[n]} \u05D9\u05D4\u05DC\u05D5\u05DE\u05D9\u05DD</td><td>${Dt.wallVp}</td></tr>${i?`<tr><td>\u05D0\u05D1\u05D9\u05E8 \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4, \u05D4\u05DB\u05D9 \u05D4\u05E8\u05D1\u05D4 \u05D3\u05D2\u05DC\u05D9\u05DD</td><td>${Dt.knightVp}</td></tr>`:""}</table><ul><li><b>\u05DB\u05DC \u05DE\u05E1\u05DC\u05D5\u05DC \u05E0\u05D5\u05EA\u05DF \u05E2\u05D3 ${e} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA,</b> \u05DC\u05DB\u05DF \u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05E9\u05DC\u05D1 \u05DB\u05DE\u05D4 \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD.</li><li>\u05D1\u05DB\u05DC \u05EA\u05D5\u05E8 \u05D9\u05E9 2 \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA, \u05D5\u05DE\u05D5\u05EA\u05E8 \u05DC\u05E1\u05D7\u05D5\u05E8 \u05E4\u05E2\u05DD \u05D0\u05D7\u05EA \u05D1\u05D7\u05D9\u05E0\u05DD.</li><li>\u05E8\u05DE\u05D4 1 \u05E0\u05D1\u05E0\u05D9\u05EA \u05D1\u05E2\u05E5, \u05E8\u05DE\u05D4 2 \u05D1\u05D0\u05D1\u05DF, \u05E8\u05DE\u05D4 3 \u05D1\u05D1\u05E8\u05D6\u05DC.</li>${i?"<li>\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05D9\u05E6\u05D0\u05D5 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4 \u05EA\u05D5\u05E7\u05E4\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05DE\u05D9 \u05E9\u05D4\u05D5\u05EA\u05E7\u05E3 \u05DE\u05D5\u05D2\u05DF \u05E2\u05D3 \u05E9\u05E9\u05D7\u05E7\u05DF \u05D0\u05D7\u05E8 \u05DE\u05D5\u05EA\u05E7\u05E3.</li>":""}<li><b>\u05D4\u05E9\u05EA\u05D5\u05DC\u05DC\u05D5\u05EA</b> \u05D4\u05D9\u05D0 \u05E8\u05E7 \u05D1\u05E9\u05D1\u05D9\u05DC \u05D4\u05DB\u05D9\u05E3, \u05D5\u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7. \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4 \u05DE\u05E8\u05D9\u05DE\u05D4 \u05D3\u05DE\u05D5\u05EA, \u05D7\u05D9\u05D4 \u05D0\u05D5 \u05E1\u05E4\u05D9\u05E0\u05D4.</li></ul>${Ge.flat?"":`<div class="field">\u05D0\u05D9\u05DB\u05D5\u05EA \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4${no("q",{auto:"\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9",0:"\u05E7\u05DC\u05D4",1:"\u05D8\u05D5\u05D1\u05D4",2:"\u05DE\u05DC\u05D0\u05D4"},En.get("dk-q")??"auto")}</div>`}<div class="row"><button class="btn go" data-do="help">\u05E1\u05D2\u05D5\u05E8</button><button class="btn" data-do="tut">\u05DE\u05D3\u05E8\u05D9\u05DA</button>${I.scr==="game"?'<button class="btn" data-do="leave">\u05E6\u05D0 \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7</button>':""}</div></div></div>`};function ri(){let n=Xi("#sheet"),t=n?.scrollTop,e=n?.dataset.k,i=document.activeElement?.closest?.("[data-do]"),s=i&&JSON.stringify(i.dataset);Mr.innerHTML=(I.scr==="game"&&I.shown?Jb():I.scr==="lobby"?Xb():$b())+(I.help?jb():"")+(I.tut?Es.html():"");let r=Xi("#sheet");r&&(r.dataset.k=I.tab,e===I.tab&&(r.scrollTop=t)),s&&[...Mr.querySelectorAll("[data-do]")].find(l=>JSON.stringify(l.dataset)===s)?.focus({preventScroll:!0});let o=Xi(".dock"),a=ig();o&&Mr.style.setProperty("--dk",o.offsetHeight+"px"),I.tut&&Es.place(),o?Ge.inset(a?-o.offsetWidth:0,a?-40:Math.min(o.offsetHeight,innerHeight*.45)-60):Ge.inset(innerWidth>=820&&innerHeight>=560?380:0,innerWidth>=820&&innerHeight>=560?0:innerHeight*.34)}var Qb=n=>{let t=ca(),e=I.shown;switch(n.t){case"take":return`\u05E7\u05D7 ${to(n.i.map(i=>e.market[i]))} \u05DE\u05D4\u05E9\u05D5\u05E7`;case"build":return t.b[n.id]?`\u05E9\u05D3\u05E8\u05D2 \u05D0\u05EA \u05D4${js[n.id]}`:`\u05D1\u05E0\u05D4 ${js[n.id]}`;case"buy":return`\u05E7\u05D7 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D9\u05DE\u05D4 "${la[n.tier][e.rows[n.tier][n.i].n]}"`;case"complete":return`\u05D4\u05E9\u05DC\u05DD \u05D0\u05EA "${la[t.hand[n.i].tier][t.hand[n.i].n]}"`;case"feed":return"\u05D4\u05D0\u05DB\u05DC \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF";case"recruit":return`\u05D2\u05D9\u05D9\u05E1 ${X0(n.n)}`;case"out":return`\u05D4\u05D5\u05E6\u05D0 ${X0(n.n)}, \u05D5\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0`;case"back":return"\u05D4\u05D7\u05D6\u05E8 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D4\u05D1\u05D9\u05EA\u05D4";case"attack":return`\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA ${ln(e.players[n.to].name)}`;case"dout":return"\u05D4\u05D5\u05E6\u05D0 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4";case"dattack":return`\u05E9\u05DC\u05D7 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05DC ${ln(e.players[n.to].name)}`;case"heal":return"\u05E8\u05E4\u05D0 \u05D7\u05D9\u05D9\u05DC";case"bank":return`\u05D4\u05D7\u05DC\u05E3 3 ${_n[n.give]} \u05D1${_n[n.get]}`;case"gold":return`\u05D4\u05D7\u05DC\u05E3 2 ${_n[n.give]} \u05D1\u05D6\u05D4\u05D1`;case"cook":return`\u05D4\u05E4\u05D5\u05DA ${_n[n.give]} \u05DC\u05DE\u05D6\u05D5\u05DF`;case"food":return"\u05E7\u05E0\u05D4 \u05DE\u05D6\u05D5\u05DF \u05D1\u05D6\u05D4\u05D1";default:return"\u05E1\u05D9\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D5\u05E8"}},Qr=()=>(I.name=(Xi("#name")?.value||I.name).trim(),En.set("dk-name",I.name),I.name||"\u05E9\u05D7\u05E7\u05DF"),lu={home:()=>{Qr(),I.scr="home"},gosolo:()=>{Qr(),I.scr="solo"},noinv:()=>{history.replaceState(null,"",location.pathname)},solo:()=>{let n=["\u05D0\u05D5\u05E8\u05D9","\u05D1\u05EA-\u05D0\u05DC","\u05D2\u05D9\u05DC"],t=["missions","army","buildings","dragon"].sort(()=>Math.random()-.5);I.me=0,I.st=fa({players:[{name:Qr()},...n.slice(0,+I.n).map((e,i)=>({name:e,ai:I.level,bias:t[i]}))],mode:I.mode,len:I.len,seed:Math.random()*2**31|0}),ou()},resume:()=>{I.st=En.get("dk-local"),I.me=0,gu(I.st),ou()},create:async n=>{let t=await _f({a:"create",name:Qr(),mode:I.mode,len:I.len},n);t&&(Ge.reset(),Y0(t,t.token))},join:async n=>{let t=n.dataset.code.toUpperCase(),e=En.get("dk-room-"+t),i=await _f({a:e?"get":"join",code:t,token:e,name:Qr()},n);if(i){if(Ge.reset(),e&&i.me<0)return En.set("dk-room-"+t,null),lu.join(n);Y0(i,i.token||e)}},askcode:()=>{Qr();let n=Mr.querySelector("main");return n.innerHTML='<h1>\u05D4\u05E6\u05D8\u05E8\u05E3 \u05DC\u05D7\u05D3\u05E8</h1><label class="field">\u05E7\u05D5\u05D3 \u05D1\u05DF 5 \u05EA\u05D5\u05D5\u05D9\u05DD<input id="code" maxlength="5" autocapitalize="characters" autocomplete="off" dir="ltr"></label><button class="btn go" data-do="joincode">\u05D4\u05D9\u05DB\u05E0\u05E1</button><button class="btn ghost" data-do="home">\u05D7\u05D6\u05E8\u05D4</button>',Xi("#code").focus(),!1},joincode:n=>{let t=Xi("#code").value.trim();return t.length!==5?($i("\u05D4\u05E7\u05D5\u05D3 \u05D4\u05D5\u05D0 5 \u05EA\u05D5\u05D5\u05D9\u05DD"),!1):(n.dataset.code=t,lu.join(n))},share:async()=>{let n=`${location.origin}${location.pathname}?room=${I.room.code}`;try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:"\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D1\u05D5\u05D0 \u05DC\u05E9\u05D7\u05E7 \u05D0\u05D9\u05EA\u05D9 \u05D1\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD",url:n}):(await navigator.clipboard.writeText(n),$i("\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7"))}catch(t){t.name!=="AbortError"&&$i(n)}return!1},ai:n=>eo("ai",{level:n.dataset.l}),kick:n=>eo("kick",{i:+n.dataset.i}),start:()=>eo("start"),nudge:()=>eo("nudge"),leave:()=>(I.help=!1,Mf(),!1),again:()=>{if(I.look=!1,cu())return eo("again");I.st=fa({players:I.st.players.map(n=>({name:n.name,ai:n.ai,bias:n.bias})),mode:I.st.mode,len:I.st.len||"normal",seed:Math.random()*2**31|0}),ou()},look:()=>{I.look=!0,I.tab=null},tab:n=>{I.tab=I.tab===n.dataset.k?null:n.dataset.k,I.tab==="build"||I.tab==="dragon"||I.tab==="army"?Ge.focus(I.me):I.tab==="market"&&Ge.overview()},close:()=>{I.tab=null},mine:()=>{I.tab=I.tab==="mine"?null:"mine"},peek:n=>{let t=+n.dataset.i;Ge.focus(t),t===I.me?I.tab="mine":(I.peek=t,I.tab="peek")},map:()=>{Ge.overview(),I.tab=null},sound:()=>{sf(),Kr()},help:()=>{I.help=!I.help},fast:()=>{I.fast=!I.fast,Ge.speed=I.fast?3:1.25},pick:n=>ng(+n.dataset.i),blind:()=>{I.blind=I.sel.length+I.blind<2?I.blind+1:I.blind?0:(I.sel.pop(),1)},take:()=>Tn({t:"take",i:I.sel,blind:I.blind}),build:n=>Tn({t:"build",id:n.dataset.id}),buy:n=>Tn({t:"buy",tier:+n.dataset.t,i:+n.dataset.i}),complete:n=>Tn({t:"complete",i:+n.dataset.i}),feed:()=>Tn({t:"feed"}),dout:()=>Tn({t:"dout"}),back:()=>Tn({t:"back"}),heal:()=>Tn({t:"heal"}),attack:()=>Tn({t:"attack",to:I.tgt}),dattack:()=>Tn({t:"dattack",to:I.tgt}),recruit:()=>Tn({t:"recruit",n:I.qty.recruit}),out:()=>Tn({t:"out",n:I.qty.out}),q:n=>{I.qty[n.dataset.k]+=+n.dataset.d},end:()=>(I.tab=innerWidth<900?null:I.tab,Tn({t:"end"})),bank:()=>Tn({t:"bank",...I.tr}),gold:()=>Tn({t:"gold",give:I.tr.give}),cook:()=>Tn({t:"cook",give:I.tr.give}),food:()=>Tn({t:"food"}),of:n=>{let t=I[n.dataset.k],e=n.dataset.r;t[e]=Math.max(0,(t[e]||0)+ +n.dataset.d)},offer:async()=>{let n={t:"offer",give:{...I.give},get:{...I.get}};I.give={},I.get={},await Tn(n),(I.shown.offer||I.st?.offer)&&$i("\u05D4\u05D4\u05E6\u05E2\u05D4 \u05E0\u05E9\u05DC\u05D7\u05D4. \u05D0\u05E3 \u05D0\u05D7\u05D3 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E7\u05D9\u05D1\u05DC")},accept:()=>Tn({t:"accept"}),dismiss:()=>{I.dismiss=I.shown.seq},sumok:()=>{I.sum=null},fun:()=>{I.fun=!I.fun,Ge.tool=I.fun?"hand":null,I.fun&&!En.get("dk-fun")&&(En.set("dk-fun",1),$i("\u05D2\u05E8\u05D5\u05E8 \u05D3\u05DE\u05D5\u05EA \u05D0\u05D5 \u05E1\u05E4\u05D9\u05E0\u05D4 \u05D5\u05D6\u05E8\u05D5\u05E7. \u05D6\u05D4 \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7"))},tool:n=>{Ge.tool=n.dataset.k,I.tut&&Es.settled()},tut:()=>{if(I.help=!1,I.room){$i("\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05D4\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9, \u05D0\u05D7\u05E8\u05D9 \u05D4\u05DE\u05E9\u05D7\u05E7");return}return Es.start(),!1},tnext:()=>(Es.next(),!1),tend:()=>(Es.stop(),!1),tip:()=>{let n=Ol({...I.shown,bag:[],decks:{1:[],2:[],3:[]},evs:[]},I.me,"hard");I.tip={m:n,text:Qb(n)}},dotip:()=>{let n=I.tip.m;return I.tip=null,Tn(n)}};function ou(){I.tut||En.set("dk-local",I.st),I.sum=null,I.shown=null,I.seen=0,I.log=[],I.tab=null,I.look=!1,Ge.reset(),hu(structuredClone(ho(I.st)))}Mr.addEventListener("click",async n=>{let t=n.target.closest("[data-set]");if(Kr(),t)return pe("tap"),t.dataset.set==="rmode"?eo("mode",{mode:t.dataset.v}):t.dataset.set==="rlen"?eo("len",{len:t.dataset.v}):t.dataset.set==="q"?(En.set("dk-q",t.dataset.v==="auto"?null:+t.dataset.v),location.reload()):(Qr(),I[t.dataset.set]=t.dataset.v,t.dataset.set==="len"&&En.set("dk-len",I.len),ri());let e=n.target.closest("[data-do]");!e||e.disabled||(pe("tap"),await lu[e.dataset.do](e)!==!1&&ri())});Mr.addEventListener("change",n=>{let t=n.target.dataset.ch,e=n.target.value;if(t){if(t==="tgt")I.tgt=+e;else if(t==="trgive")I.tr.give=e;else if(t==="trget")I.tr.get=e;else{if(t==="keep")return Tn({t:"prefs",keep:[e,...ca().keep.filter(i=>i!==e)]},!0);if(t==="want")return Tn({t:"prefs",want:e||null},!0)}ri()}});Mr.addEventListener("keydown",n=>{n.key==="Enter"&&n.target.tagName==="INPUT"&&Mr.querySelector(".btn.go")?.click()});var Es=H0({X:I,W:Ge,C:Dt,$:Xi,snd:El,store:En,newGame:fa,begin:ou,leave:Mf,render:ri,apply:Zi,view:ho,receive:hu});function sg(){let n=fa({players:["missions","buildings","army","dragon"].map(t=>({name:t,ai:"mid",bias:t})),seed:77,len:"long"});for(let t=0;t<400&&n.round<13&&!n.over;t++)Zi(n,n.turn,Ol(n,n.turn,"mid",()=>.5))&&Zi(n,n.turn,{t:"end"});Ge.sync(ho(n))}sg();ri();document.fonts?.ready.then(ri);location.hash.startsWith("#test")&&Object.assign(window,{X:I,W:Ge,DO:lu,act:Tn,moves:mu,render:ri});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.4
  *)
*/
