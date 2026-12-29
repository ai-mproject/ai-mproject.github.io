var we=["wood","stone","iron","food"],xs=["warehouse","mine","market","academy","treasury","citadel"],Gp=["warehouse","mine","market","academy"],Pt={target:{full:15,family:12},actions:2,maxRounds:40,goldCap:10,wh:[0,4,6,8],yard:3,hand:2,market:5,row:3,build:[3,3,3],citadelExtra:1,citadelVp:[0,1,3,5],l3vp:2,l3set:2,flagVp:2,price:[0,1,2,3],mGold:[0,2,3,0],mVp:[0,0,1,4],mCost:[0,3,5,8],soldier:2,pool:10,infirmary:3,flagCap:2,dragonFlagCap:1,loot:2,lootGold:1,feed:[{food:3},{food:4},{food:6,iron:1}],dragonVp:[0,1,3,6],dragonOut:3,burn:[0,0,2,3],bag1:{wood:20,stone:15,food:14,iron:6},bag2:{wood:8,stone:14,iron:16,food:10,wild:2,harvest:2,fair:2}},Zr=n=>n===0?0:n<=4?1:n<=6?2:n<=8?3:5,Vp=["wood","stone","iron"],Xs=()=>({wood:0,stone:0,iron:0,food:0}),uo=n=>{let t=0;for(let e in n)t+=n[e];return t};function _s(n,t){n.rng=n.rng+1831565813|0;let e=n.rng;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),Math.floor(((e^e>>>14)>>>0)/4294967296*t)}var Hp=(n,t)=>{for(let e=t.length-1;e>0;e--){let i=_s(n,e+1);[t[e],t[i]]=[t[i],t[e]]}return t},Ou=n=>Object.entries(n).flatMap(([t,e])=>Array(e).fill(t));function Wp(n,t,e){let i=Xs(),s=[,["wood","wood","stone","food"],["wood","stone","stone","iron","food"],["stone","iron","iron","food","wood"]][t];for(let a=0;a<Pt.mCost[t];a++)i[s[_s(n,s.length)]]++;let r={id:e,tier:t,n:_s(n,8),cost:i,sym:t===1?["wood","stone","food"][_s(n,3)]:we[_s(n,4)]};return t===3&&(r.req=(n.mode==="family"?["dragon","building"]:["army","dragon","building"])[e%(n.mode==="family"?2:3)]),r}function fo({players:n,mode:t="full",seed:e=1,target:i}){let s={v:4,mode:t,target:i||Pt.target[t],rng:e|0,round:1,turn:0,acts:Pt.actions,traded:!1,over:!1,winner:null,shield:null,offer:null,bag:[],market:[],decks:{1:[],2:[],3:[]},rows:{1:[],2:[],3:[]},seq:0,evs:[],players:[]};s.bag=Ou(Pt.bag1);let r=0;for(let a of[1,2,3]){for(let o=0;o<[0,18,15,12][a];o++)s.decks[a].push(Wp(s,a,++r));Hp(s,s.decks[a])}for(let a of n){let o={name:a.name,ai:a.ai||null,bias:a.bias||null,res:Xs(),gold:3,b:Object.fromEntries(xs.map(l=>[l,l==="warehouse"?1:0])),disc:Xs(),hand:[s.decks[1].pop()],done:0,vpM:0,dragon:0,dOut:!1,dReady:!1,pool:Pt.pool,guards:0,out:0,ready:0,hurt:0,flags:n.map(()=>0),dFlags:n.map(()=>0),keep:["iron","stone","food","wood"]};for(let l=0;l<5;l++)o.res[s.bag.splice(_s(s,s.bag.length),1)[0]]++;s.players.push(o)}for(let a of[1,2,3])for(;s.rows[a].length<Pt.row;)s.rows[a].push(s.decks[a].pop());return ku(s),zu(s),s}var Ce=(n,t,e={})=>{n.evs.push({s:++n.seq,k:t,...e}),n.evs.length>80&&n.evs.shift()};function Bu(n){for(;n.bag.length;){let t=n.bag.splice(_s(n,n.bag.length),1)[0];if(we.includes(t))return t;Xp(n,t)}return null}function Xp(n,t){if(t==="harvest")n.players.forEach(e=>e.res.food++),Ce(n,"harvest");else if(t==="fair")n.bag.push(...n.market),n.market=[],Ce(n,"fair");else if(n.mode==="family"){let e=6,i=n.players.length,s=Array(i).fill(0);for(let a=0;a<6&&e;a++)for(let o=0;o<i&&e;o++){let l=(n.turn+o)%i,c=n.players[l];c.res.food>0&&(c.res.food--,s[l]++,e--)}let r=[];e&&n.players.forEach((a,o)=>{if(a.dragon>=1)return;let l=Iu(a);l&&(n.bag.push(l),r.push([o,l]))}),Ce(n,"wild",{coop:!0,gave:s,hit:r})}else{let e=[],i=[];n.players.forEach((s,r)=>{if(s.guards>=2)s.gold=Math.min(Pt.goldCap,s.gold+1),i.push(r);else if(Rn(s)===0){let a=Iu(s);a&&(n.bag.push(a),e.push([r,a]))}}),Ce(n,"wild",{hit:e,won:i})}}function Iu(n){let t=Gn(n).yard;for(let e of[...n.keep].reverse())if(t[e]>0)return n.res[e]--,e;return null}function ku(n){let t=0;for(;n.market.length<Pt.market&&n.bag.length&&t++<30;){let e=Bu(n);e&&n.market.push(e)}}function Zn(n){let t=0;for(let s of xs)s!=="citadel"&&n.b[s]>=3&&t++;let e=t*Pt.l3vp+(t>=3?Pt.l3set:0)+Pt.citadelVp[n.b.citadel],i={missions:n.vpM,buildings:e,dragon:Pt.dragonVp[n.dragon],flags:uo(n.flags)*Pt.flagVp};return i.total=i.missions+i.buildings+i.dragon+i.flags,i}function Gn(n){let t=Xs(),e=Xs(),i=Pt.wh[n.b.warehouse],s=Pt.yard;for(let r of n.keep){let a=Math.min(n.res[r],i);t[r]=a,i-=a}for(let r of n.keep){let a=Math.min(n.res[r]-t[r],s);e[r]=a,s-=a}return{wh:t,yard:e}}var $s=n=>Pt.wh[n.b.warehouse]+Pt.yard,Rn=n=>n.guards+(n.dragon>=1&&!n.dOut?1:0),di=n=>(n.dOut?0:n.dragon)+(n.guards>=3?1:0),qs=n=>Pt.hand+(n.b.academy>=1?1:0)+(n.b.academy>=3?1:0);function Zi(n,t){let e=n.b[t];if(e>=3)return null;let i=Vp[e];return{[i]:Math.max(1,Pt.build[e]+(t==="citadel"?Pt.citadelExtra:0)-n.disc[i]-(n.b.academy>=2?1:0))}}function ys(n,t){let e=Xs();for(let i of we)e[i]=Math.max(0,t.cost[i]-n.disc[i]);return uo(e)||(e[we.reduce((i,s)=>t.cost[s]>t.cost[i]?s:i,"wood")]=1),e}var dn=(n,t)=>{for(let e in t)if(n.res[e]<t[e])return!1;return!0},Ys=(n,t)=>!t.req||(t.req==="army"?n.guards+n.out>=3:t.req==="dragon"?n.dragon>=1:xs.some(e=>n.b[e]>=2)),Zs=n=>Pt.feed[n.dragon]||null,Js=n=>{let t=Zs(n);return!!t&&dn(n,t)&&(n.dragon!==1||xs.some(e=>n.b[e]>=2))},Jn=n=>n.mode==="family"?Gp:xs,Ji=n=>[0,3,2,1][n.b.market],ho=n=>[2,2,3,4][n.b.mine],Lc=(n,t,e)=>{for(let i in e)t.res[i]-=e[i]},Du=(n,t,e)=>Number.isInteger(e)&&e!==t&&!!n.players[e]&&n.shield!==e;function $p(n){let t=null,e=99;for(let i of n.hand){let s=ys(n,i),r=0;for(let a of we)r+=Math.max(0,s[a]-n.res[a]);r&&r<e&&(e=r,t=s)}return t?we.reduce((i,s)=>t[s]-n.res[s]>(i?t[i]-n.res[i]:0)?s:i,null):null}function Lu(n,t){let e=n.want&&(n.want!=="iron"||t)?n.want:$p(n);return(!e||e==="iron"&&!t)&&(e=["wood","stone","food"].reduce((i,s)=>n.res[s]<n.res[i]?s:i)),n.res[e]++,e}function zu(n){let t=n.players[n.turn];n.acts=Pt.actions,n.traded=!1,n.offer=null,t.ready=t.out,t.dReady=t.dOut;let e=[];for(let i=0;i<[0,1,2,2][t.b.mine];i++)e.push(Lu(t,t.b.mine>=3));t.dragon>=2&&e.push(Lu(t,!0)),Ce(n,"turn",{p:n.turn,round:n.round,got:e})}function qp(n){let t=n.turn,e=n.players[t],i=Zr(e.out);i&&(e.res.food>=i?(e.res.food-=i,Ce(n,"upkeep",{p:t,n:i})):(Ce(n,"starve",{p:t,n:e.out}),e.guards+=e.out,e.out=e.ready=0));let s=[];for(let r=uo(e.res)-$s(e);r>0;r--){let a=[...e.keep].reverse().find(o=>e.res[o]>0);e.res[a]--,n.bag.push(a),s.push(a)}if(s.length&&Ce(n,"spill",{p:t,res:s}),n.shield===t&&n.players.length===2&&(n.shield=null),n.turn=(t+1)%n.players.length,n.turn===0){if(n.players.some(r=>Zn(r).total>=n.target)||n.round>=Pt.maxRounds)return Yp(n);n.round++,n.round===3&&(n.bag.push(...Ou(Pt.bag2)),Ce(n,"bag2"))}zu(n)}function Yp(n){let t=n.players.map((e,i)=>[Zn(e).total,e.dragon,e.done,e.gold,i]).sort((e,i)=>i[0]-e[0]||i[1]-e[1]||i[2]-e[2]||i[3]-e[3]);n.over=!0,n.winner=t[0][4],Ce(n,"over",{p:n.winner})}var Nu=(n,t)=>{let e=Math.min(Pt.infirmary-n.hurt,t);n.hurt+=e,n.pool+=t-e},Uu={take(n,t,e,i,s){let r=i.i;if(!Array.isArray(r)||r.length>2||new Set(r).size!==r.length||r.some(l=>!Number.isInteger(l)||l<0||!n.market[l]))return"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";let a=Math.max(0,Math.min(2-r.length,i.blind|0));if(!r.length&&!a)return"\u05DC\u05D0 \u05E0\u05D1\u05D7\u05E8 \u05D3\u05D1\u05E8";let o=r.map(l=>n.market[l]);if(n.market=n.market.filter((l,c)=>!r.includes(c)),o.forEach(l=>t.res[l]++),!s){Ce(n,"take",{p:e,res:o});for(let l=0;l<a;l++){let c=Bu(n);c&&(t.res[c]++,Ce(n,"take",{p:e,res:[c],blind:!0}))}ku(n)}},build(n,t,e,i){if(!Jn(n).includes(i.id))return"\u05D0\u05D9\u05DF \u05DE\u05D1\u05E0\u05D4 \u05DB\u05D6\u05D4";let s=Zi(t,i.id);if(!s)return"\u05D4\u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8";if(!dn(t,s))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";Lc(n,t,s),t.b[i.id]++,Ce(n,"build",{p:e,id:i.id,l:t.b[i.id],cost:s})},buy(n,t,e,i,s){let r=[1,2,3].includes(i.tier)&&n.rows[i.tier],a=r&&Number.isInteger(i.i)&&r[i.i];if(!a)return"\u05D0\u05D9\u05DF \u05DE\u05E9\u05D9\u05DE\u05D4 \u05DB\u05D6\u05D0\u05EA";if(t.gold<Pt.price[i.tier])return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";if(t.hand.length>=qs(t))return"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4";t.gold-=Pt.price[i.tier],t.hand.push(a),r.splice(i.i,1),!s&&(n.decks[i.tier].length&&r.splice(i.i,0,n.decks[i.tier].pop()),Ce(n,"buy",{p:e,m:a}))},complete(n,t,e,i){let s=Number.isInteger(i.i)&&t.hand[i.i];if(!s)return"\u05D0\u05D9\u05DF \u05DE\u05E9\u05D9\u05DE\u05D4 \u05DB\u05D6\u05D0\u05EA";if(!Ys(t,s))return"\u05D4\u05D3\u05E8\u05D9\u05E9\u05D4 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05EA\u05E7\u05D9\u05D9\u05DE\u05EA";let r=ys(t,s);if(!dn(t,r))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";Lc(n,t,r),t.hand.splice(i.i,1),t.done++,t.disc[s.sym]++;let a=Pt.mGold[s.tier]+t.b.treasury;t.gold=Math.min(Pt.goldCap,t.gold+a),t.vpM+=Pt.mVp[s.tier],Ce(n,"complete",{p:e,m:s,vp:Pt.mVp[s.tier],gold:a})},feed(n,t,e){let i=Zs(t);if(!i)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DB\u05D1\u05E8 \u05D0\u05D2\u05D3\u05D9";if(!Js(t))return t.dragon===1&&dn(t,i)?"\u05E6\u05E8\u05D9\u05DA \u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 2":"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";Lc(n,t,i),t.dragon++,Ce(n,"feed",{p:e,l:t.dragon})},recruit(n,t,e,i){let s=i.n|0;if(s<1||s>t.pool||t.gold<s*Pt.soldier)return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";t.gold-=s*Pt.soldier,t.pool-=s,t.guards+=s,Ce(n,"recruit",{p:e,n:s})},out(n,t,e,i){let s=i.n|0;if(s<1||s>t.guards)return"\u05D0\u05D9\u05DF \u05DE\u05E1\u05E4\u05D9\u05E7 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD";t.guards-=s,t.out+=s,Ce(n,"out",{p:e,n:s})},back(n,t,e){if(!t.out)return"\u05D0\u05D9\u05DF \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05D7\u05D5\u05E5";let i=t.out;t.guards+=i,t.out=t.ready=0,Ce(n,"back",{p:e,n:i})},attack(n,t,e,i){if(!Du(n,e,i.to))return"\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA \u05D4\u05E9\u05D7\u05E7\u05DF \u05D4\u05D6\u05D4";if(!t.ready)return"\u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD";let s=n.players[i.to],r=t.ready,a=Rn(s),o=r>a,l=Math.min(r,Math.ceil(a/2)),c=0,h=[],d=!1,u=0;if(o){c=Math.floor(s.guards/2),s.guards-=c,Nu(s,c);let f=Gn(s).yard;for(let m of t.keep)for(;f[m]>0&&h.length<Pt.loot;)f[m]--,s.res[m]--,t.res[m]++,h.push(m);t.flags[i.to]<Pt.flagCap&&(t.flags[i.to]++,d=!0),u=Math.min(Pt.lootGold,Pt.goldCap-t.gold),t.gold+=u,n.shield=i.to}t.out-=r,t.ready=0,Nu(t,l),t.guards+=r-l,Ce(n,"attack",{p:e,to:i.to,A:r,D:a,ok:o,hurt:l,lost:c,loot:h,flag:d,gold:u})},dout(n,t,e){if(t.dragon<2)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E2\u05D5\u05D3 \u05E6\u05E2\u05D9\u05E8";if(t.dOut)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DB\u05D1\u05E8 \u05D1\u05D7\u05D5\u05E5";if(t.res.food<Pt.dragonOut)return"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";t.res.food-=Pt.dragonOut,t.dOut=!0,Ce(n,"dout",{p:e})},dattack(n,t,e,i){if(!Du(n,e,i.to))return"\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA \u05D4\u05E9\u05D7\u05E7\u05DF \u05D4\u05D6\u05D4";if(!t.dReady)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05D5\u05DB\u05DF";let s=n.players[i.to],r=t.dragon,a=di(s),o=r>a,l=[],c=!1;if(o){let h=Gn(s).wh;for(let d of[...s.keep].reverse())for(;h[d]>0&&l.length<Pt.burn[r];)h[d]--,s.res[d]--,n.bag.push(d),l.push(d);t.flags[i.to]<Pt.flagCap&&t.dFlags[i.to]<Pt.dragonFlagCap&&(t.flags[i.to]++,t.dFlags[i.to]++,c=!0),n.shield=i.to}t.dOut=t.dReady=!1,Ce(n,"dattack",{p:e,to:i.to,A:r,D:a,ok:o,burn:l,flag:c})}},Zp=["recruit","out","back","attack","dout","dattack"],Fu={heal(n,t,e){if(!t.hurt)return"\u05D0\u05D9\u05DF \u05E4\u05E6\u05D5\u05E2\u05D9\u05DD";if(!t.res.food)return"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";t.hurt--,t.guards++,t.res.food--,Ce(n,"heal",{p:e})},end(n){qp(n)},bank(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!we.includes(i.give)||!we.includes(i.get)||i.give===i.get||t.res[i.give]<3)return"\u05E6\u05E8\u05D9\u05DA 3 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD";t.res[i.give]-=3,t.res[i.get]++,n.traded=!0,Ce(n,"bank",{p:e,give:i.give,get:i.get})},gold(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!we.includes(i.give)||t.res[i.give]<2||t.gold>=Pt.goldCap)return"\u05E6\u05E8\u05D9\u05DA 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD";t.res[i.give]-=2,t.gold++,n.traded=!0,Ce(n,"gold",{p:e,give:i.give})},food(n,t,e){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(t.gold<1)return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";t.gold--,t.res.food+=ho(t),n.traded=!0,Ce(n,"food",{p:e,n:ho(t)})},cook(n,t,e,i){let s=Ji(t);if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!s)return"\u05E6\u05E8\u05D9\u05DA \u05E9\u05D5\u05E7";if(!we.includes(i.give)||i.give==="food")return"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";let r=Math.min(3,Math.floor(t.res[i.give]/s));if(!r)return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";t.res[i.give]-=r*s,t.res.food+=r,n.traded=!0,Ce(n,"cook",{p:e,give:i.give,n:r})},offer(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";let s=r=>r&&typeof r=="object"&&Object.entries(r).every(([a,o])=>we.includes(a)&&Number.isInteger(o)&&o>=0&&o<=9)&&uo(r)>0;if(!s(i.give)||!s(i.get))return"\u05D4\u05E6\u05E2\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";if(!dn(t,i.give))return"\u05D0\u05D9\u05DF \u05DC\u05DA \u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05E2";n.offer={p:e,give:i.give,get:i.get},Ce(n,"offer",{p:e,give:i.give,get:i.get})},unoffer(n){n.offer=null}};function fi(n,t,e,i){if(n.over)return"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D2\u05DE\u05E8";let s=n.players[t];if(!s||!e||typeof e.t!="string")return"\u05DE\u05D4\u05DC\u05DA \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";if(e.t==="prefs"){if(e.keep){if(!Array.isArray(e.keep)||[...e.keep].sort().join()!==[...we].sort().join())return"\u05E1\u05D3\u05E8 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";s.keep=[...e.keep]}"want"in e&&(s.want=we.includes(e.want)?e.want:null);return}if(e.t==="accept"){let a=n.offer;if(!a||a.p===t)return"\u05D0\u05D9\u05DF \u05D4\u05E6\u05E2\u05D4";let o=n.players[a.p];if(!dn(s,a.get))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DC\u05DA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";if(!dn(o,a.give))return"\u05D4\u05D4\u05E6\u05E2\u05D4 \u05DB\u05D1\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05E4\u05D4";for(let l in a.give)o.res[l]-=a.give[l],s.res[l]+=a.give[l];for(let l in a.get)s.res[l]-=a.get[l],o.res[l]+=a.get[l];n.traded=!0,n.offer=null,Ce(n,"deal",{p:a.p,to:t,give:a.give,get:a.get});return}if(t!==n.turn)return"\u05D6\u05D4 \u05DC\u05D0 \u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA";if(Object.hasOwn(Fu,e.t))return Fu[e.t](n,s,t,e);if(!Object.hasOwn(Uu,e.t))return"\u05DE\u05D4\u05DC\u05DA \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";if(n.mode==="family"&&Zp.includes(e.t))return"\u05D0\u05D9\u05DF \u05E6\u05D1\u05D0 \u05D1\u05DE\u05E6\u05D1 \u05D4\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9";if(n.acts<1)return"\u05E0\u05D2\u05DE\u05E8\u05D5 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";let r=Uu[e.t](n,s,t,e,i);return r||n.acts--,r}function Jr(n){let{rng:t,bag:e,decks:i,...s}=n;return{...s,bagN:e.length,bag2:n.round>=3}}var po=n=>{let t=0;for(let e in n)t+=n[e];return t};function Vu(n){return{...n,market:n.market.slice(),rows:{1:n.rows[1].slice(),2:n.rows[2].slice(),3:n.rows[3].slice()},bag:[],decks:{1:[],2:[],3:[]},evs:[],players:n.players.map(t=>({...t,res:{...t.res},b:{...t.b},disc:{...t.disc},hand:t.hand.slice(),flags:t.flags.slice(),dFlags:t.dFlags.slice()}))}}var Jp={missions:{missions:1.35},buildings:{buildings:1.5},army:{flags:1.5},dragon:{dragon:1.5}};function Nc(n,t){let e=0,i=0;for(let s in t)e+=t[s],i+=Math.min(n.res[s],t[s]);return e?i/e:1}function Kr(n,t){let e=n.players[t],i=Jp[e.bias]||{},s=i.missions||1,r=i.buildings||1,a=i.flags||1,o=i.dragon||1,l=Zn(e),c=Math.max(...n.players.map(p=>Zn(p).total)),h=Math.max(1.5,Math.min(14-n.round*.5,(n.target-c)*.9)),d=1/h,u=10*(l.missions*(1+(s-1)*.4)+l.buildings*(1+(r-1)*.4)+l.flags*(1+(a-1)*.4)+l.dragon*(1+(o-1)*.4));l.total>=n.target&&(u+=200);let f=Math.max(0,po(e.res)-$s(e));u+=Math.min(po(e.res),$s(e))*.9-f*.3;for(let p of we)u+=Math.min(e.res[p],3)*(p==="iron"?.45:.2);u+=Math.min(e.gold,6)*1.3+Math.max(0,e.gold-6)*.3,u+=[0,1,2,2.4][e.b.mine]*h*.75+(e.dragon>=2?h*.8:0)+e.b.treasury*h*.35*s+[0,.5,1.6,2][e.b.academy]*h*.3+[0,.3,.8,1.5][e.b.market]*h*.2+e.b.warehouse*h*.25;for(let p of we)u+=e.disc[p]*h*.45;e.hand.map(p=>{let y=Nc(e,ys(e,p)),A=Ys(e,p)?1:.45;return(Pt.mVp[p.tier]*10+(Pt.mGold[p.tier]+e.b.treasury)*1.3+h*.45)*A*(.22+.5*y*y)*s}).sort((p,y)=>y-p).forEach((p,y)=>u+=p*[1,.55,.3,.2][y]);let m=0;for(let p of Jn(n)){let y=Zi(e,p);if(!y)continue;let A=e.b[p],b=p==="citadel"?(Pt.citadelVp[A+1]-Pt.citadelVp[A])*10:A===2?Pt.l3vp*10+4:3+A*2;m=Math.max(m,b*.5*Nc(e,y)**2)}u+=m*r;let M=Zs(e);if(M&&(u+=[4,9,22][e.dragon]*o*.45*Nc(e,M)**2*(e.dragon===1&&!xs.some(p=>e.b[p]>=2)?.5:1)),u+=[0,4,9,9][e.dragon]*o,n.mode==="full"){let p=n.players.map((b,C)=>C!==t&&e.flags[C]<Pt.flagCap?C:-1).filter(b=>b>=0),y=(b,C)=>{let T=0;for(let x of p){let w=n.players[x],U=C?di(w):Rn(w);if(C&&e.dFlags[x]>=Pt.dragonFlagCap)continue;let I=(b>U?b>U+1?.8:.62:0)*(n.shield===x?.35:1);T=Math.max(T,I*(10*Pt.flagVp+1+Math.min(2,po(Gn(w).yard))))}return T};u+=y(e.out,!1)*.8*a+y(e.guards,!1)*.42*a+(e.dOut?y(e.dragon,!0)*.8*o:e.dragon>=2?y(e.dragon,!0)*.35*o:0),u+=(e.guards+e.out+e.hurt*.4)*1.1*a-Zr(e.out)*1.3-Math.max(0,e.guards+e.out-6)*1.5;let A=0;n.players.forEach((b,C)=>{C===t||n.shield===t||b.flags[t]>=Pt.flagCap||(b.out>Rn(e)?A=Math.max(A,6):b.guards>Rn(e)&&(A=Math.max(A,1.8)),b.dOut&&b.dragon>di(e)&&(A=Math.max(A,5)))}),u-=A}let g=0;return n.players.forEach((p,y)=>{y!==t&&(g=Math.max(g,Zn(p).total+po(p.res)*.05))}),u-g*2*(1+d*2)}function Uc(n,t){let e=n.players[t],i=[],s=n.mode==="full";e.hand.forEach((a,o)=>i.push({t:"complete",i:o}));for(let a of Jn(n))Zi(e,a)&&dn(e,Zi(e,a))&&i.push({t:"build",id:a});if(e.hand.length<qs(e))for(let a of[1,2,3])e.gold>=Pt.price[a]&&n.rows[a].forEach((o,l)=>i.push({t:"buy",tier:a,i:l}));Js(e)&&i.push({t:"feed"});let r=new Set;for(let a=0;a<n.market.length;a++)for(let o=a+1;o<n.market.length;o++){let l=[n.market[a],n.market[o]].sort().join();r.has(l)||(r.add(l),i.push({t:"take",i:[a,o]}))}if(n.market.length===1&&i.push({t:"take",i:[0]}),s){for(let a=1;a<=Math.min(3,e.pool,Math.floor(e.gold/Pt.soldier));a++)i.push({t:"recruit",n:a});for(let a=1;a<=e.guards;a++)i.push({t:"out",n:a});e.out&&i.push({t:"back"}),e.dragon>=2&&!e.dOut&&e.res.food>=Pt.dragonOut&&i.push({t:"dout"}),n.players.forEach((a,o)=>{o===t||n.shield===o||(e.ready>Rn(a)&&i.push({t:"attack",to:o}),e.dReady&&e.dragon>di(a)&&i.push({t:"dattack",to:o}))})}return i}var Gu=(n,t)=>{let e=n.players[t],i=[];if(n.traded)return i;for(let s of we){if(e.res[s]>=3)for(let r of we)r!==s&&i.push({t:"bank",give:s,get:r});e.res[s]>=2&&i.push({t:"gold",give:s}),s!=="food"&&Ji(e)&&e.res[s]>=Ji(e)&&i.push({t:"cook",give:s})}return e.gold>=1&&i.push({t:"food"}),i},Kp={easy:9,mid:2.5,hard:0};function mo(n,t,e="mid",i=Math.random){let s=n.players[t],r=()=>(i()-.5)*2*Kp[e],a=(h,d)=>{let u=Vu(h);return fi(u,t,d,!0)?null:u};if(s.hurt&&s.res.food>=3)return{t:"heal"};let o=Kr(n,t);if(n.acts<1){let h=null,d=o+.8;if(e!=="easy")for(let u of Gu(n,t)){let f=a(n,u);if(f){let m=Kr(f,t);m>d&&(d=m,h=u)}}return h||{t:"end"}}let l=(h,d)=>{let u=[];for(let f of[...Uc(h,t),...d?Gu(h,t):[]]){let m=a(h,f);m&&u.push({m:f,f:m,v:Kr(m,t)+r()})}return u.sort((f,m)=>m.v-f.v)},c=l(n,e!=="easy");if(!c.length)return{t:"end"};if(e==="hard"||n.acts>0){for(let h of c.slice(0,e==="hard"?10:e==="mid"?4:0))if(h.f.acts>0){let d=l(h.f,!1)[0];d&&(h.v=Math.max(h.v,d.v))}}return c.sort((h,d)=>d.v-h.v),c[0].m}function jp(n,t){let e=Vu(n);return!fi(e,t,{t:"accept"})&&Kr(e,t)>Kr(n,t)+1}function Fc(n,t=Math.random){if(n.offer){let e=n.players.findIndex((i,s)=>i.ai&&s!==n.offer.p&&jp(n,s));e>=0&&fi(n,e,{t:"accept"})}for(let e=0;e<200&&!n.over&&n.players[n.turn].ai;e++)Qp(n,n.players[n.turn].ai,t)}function Qp(n,t,e=Math.random){let i=n.turn;fi(n,i,mo(n,i,t,e))&&fi(n,i,{t:"end"})}var ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rd=0,bh=1,Cd=2;var Is=1,Pd=2,Cr=3,hs=0,on=1,Tn=2,Ds=0,Pr=1,Sh=2,wh=3,Th=4,Id=5;var Ls=100,Dd=101,Ld=102,Nd=103,Ud=104,Fd=200,Od=201,Bd=202,kd=203,Ah=204,Eh=205,zd=206,Gd=207,Vd=208,Hd=209,Wd=210,Xd=211,$d=212,qd=213,Yd=214,Yo=0,Zo=1,Jo=2,dr=3,Ko=4,jo=5,Qo=6,tl=7,Rl=0,Zd=1,Jd=2,Si=0,Rh=1,Ch=2,Ph=3,ka=4,Ih=5,Dh=6,Lh=7;var Nh=300,zi=301,us=302,za=303,Ga=304,es=1e3,gi=1001,el=1002,We=1003,Cl=1004;var Uh=1005;var Mn=1006,Kd=1007;var Ns=1008;var Pn=1009,Fh=1010,Oh=1011,Ir=1012,Pl=1013,si=1014,An=1015,ri=1016,Il=1017,Dl=1018,Us=1020,Bh=35902,kh=35899,zh=1021,Gh=1022,ai=1023,yi=1026,wi=1027,Ll=1028,Nl=1029,ds=1030,Ul=1031;var Fl=1033,Va=33776,Ha=33777,Wa=33778,Xa=33779,Ol=35840,Bl=35841,kl=35842,zl=35843,Gl=36196,Vl=37492,Hl=37496,Wl=37488,Xl=37489,$a=37490,$l=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,jl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,hc=36283,uc=36284,qa=36285,dc=36286;var ca=2300,nl=2301,$o=2302,lh=2303,ch=2400,hh=2401,uh=2402;var jd=3200;var Ya=0,Qd=1,Gi="",yn="srgb",ha="srgb-linear",ua="linear",Re="srgb";var qo=7680;var tf=519,ef=512,nf=513,sf=514,Vh=515,rf=516,af=517,Hh=518,Wh=519,of=35044;var Xh="300 es",Hn=2e3,fr=2001;function tm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(em.Float16Array=Float16Array);function nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lf(){let n=da("canvas");return n.style.display="block",n}var Hu={},pr=null;function $h(...n){let t="THREE."+n.shift();pr?pr("log",t,...n):console.log(t,...n)}function cf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=cf(n);let t="THREE."+n.shift();if(pr)pr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Yt(...n){n=cf(n);let t="THREE."+n.shift();if(pr)pr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function _i(...n){let t=n.join(" ");t in Hu||(Hu[t]=!0,Zt(...n))}function hf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var uf={[Yo]:Yo,[Jo]:Qo,[Ko]:Ko,[dr]:jo,[Zo]:Zo,[Qo]:Jo,[tl]:tl,[jo]:dr},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,ra=Math.PI/180,mr=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function qh(n,t){return(n%t+t)%t}function im(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sm(n,t,e){return n!==t?(e-n)/(t-n):0}function aa(n,t,e){return(1-e)*n+e*t}function rm(n,t,e,i){return aa(n,t,1-Math.exp(-e*i))}function am(n,t=1){return t-Math.abs(qh(n,t*2)-t)}function om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function lm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function cm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hm(n,t){return n+Math.random()*(t-n)}function um(n){return n*(.5-Math.random())}function dm(n){n!==void 0&&(Wu=n);let t=Wu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(n){return n*ra}function pm(n){return n*mr}function mm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function gm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Za(n){return Math.pow(2,Math.floor(Math.log2(n)))}function _m(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ff(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Vi={DEG2RAD:ra,RAD2DEG:mr,generateUUID:Fs,clamp:ce,euclideanModulo:qh,mapLinear:im,inverseLerp:sm,lerp:aa,damp:rm,pingpong:am,smoothstep:om,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:dm,degToRad:fm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:Za,setQuaternionFromProperEuler:_m,normalize:ff,denormalize:df},dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*M;g<0&&(u=-u,f=-f,m=-m,M=-M,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);p=Math.sin(p*y)/A,o=Math.sin(o*y)/A,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+M*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+M*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new O,Xu=new an,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],M=s[0],g=s[3],p=s[6],y=s[1],A=s[4],b=s[7],C=s[2],T=s[5],x=s[8];return r[0]=a*M+o*y+l*C,r[3]=a*g+o*A+l*T,r[6]=a*p+o*b+l*x,r[1]=c*M+h*y+d*C,r[4]=c*g+h*A+d*T,r[7]=c*p+h*b+d*x,r[2]=u*M+f*y+m*C,r[5]=u*g+f*A+m*T,r[8]=u*p+f*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=d*M,t[1]=(s*c-h*i)*M,t[2]=(o*i-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new se,$u=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let n={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ha]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:$u,fromXYZ:qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:$u,fromXYZ:qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var _e=xm();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ks===void 0&&(Ks=da("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ni(e[i]/255)*255):e[i]=Ni(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var vm=0,zc=new O,bn=class n extends ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gi,s=gi,r=Mn,a=Ns,o=ai,l=Pn,c=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Fs(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Nh;bn.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(f+1)/2,C=(p+1)/2,T=(h+u)/4,x=(d+M)/4,w=(m+g)/4;return A>b&&A>C?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=x/i):b>C?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=w/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=x/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-M)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fa=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,M,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u+M*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,M=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,bm)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ki.crossVectors(i,Ln),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ki.crossVectors(i,Ln)),Ki.normalize(),go.crossVectors(Ln,Ki),s[0]=Ki.x,s[4]=go.x,s[8]=Ln.x,s[1]=Ki.y,s[5]=go.y,s[9]=Ln.y,s[2]=Ki.z,s[6]=go.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],M=i[6],g=i[10],p=i[14],y=i[3],A=i[7],b=i[11],C=i[15],T=s[0],x=s[4],w=s[8],U=s[12],I=s[1],H=s[5],q=s[9],V=s[13],Y=s[2],K=s[6],st=s[10],J=s[14],lt=s[3],j=s[7],ct=s[11],St=s[15];return r[0]=a*T+o*I+l*Y+c*lt,r[4]=a*x+o*H+l*K+c*j,r[8]=a*w+o*q+l*st+c*ct,r[12]=a*U+o*V+l*J+c*St,r[1]=h*T+d*I+u*Y+f*lt,r[5]=h*x+d*H+u*K+f*j,r[9]=h*w+d*q+u*st+f*ct,r[13]=h*U+d*V+u*J+f*St,r[2]=m*T+M*I+g*Y+p*lt,r[6]=m*x+M*H+g*K+p*j,r[10]=m*w+M*q+g*st+p*ct,r[14]=m*U+M*V+g*J+p*St,r[3]=y*T+A*I+b*Y+C*lt,r[7]=y*x+A*H+b*K+C*j,r[11]=y*w+A*q+b*st+C*ct,r[15]=y*U+A*V+b*J+C*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],M=t[7],g=t[11],p=t[15],y=l*f-c*u,A=o*f-c*d,b=o*u-l*d,C=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return e*(M*y-g*A+p*b)-i*(m*y-g*C+p*T)+s*(m*A-M*C+p*x)-r*(m*b-M*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],M=t[13],g=t[14],p=t[15],y=e*o-i*a,A=e*l-s*a,b=e*c-r*a,C=i*l-s*o,T=i*c-r*o,x=s*c-r*l,w=h*M-d*m,U=h*g-u*m,I=h*p-f*m,H=d*g-u*M,q=d*p-f*M,V=u*p-f*g,Y=y*V-A*q+b*H+C*I-T*U+x*w;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/Y;return t[0]=(o*V-l*q+c*H)*K,t[1]=(s*q-i*V-r*H)*K,t[2]=(M*x-g*T+p*C)*K,t[3]=(u*T-d*x-f*C)*K,t[4]=(l*I-a*V-c*U)*K,t[5]=(e*V-s*I+r*U)*K,t[6]=(g*b-m*x-p*A)*K,t[7]=(h*x-u*b+f*A)*K,t[8]=(a*q-o*I+c*w)*K,t[9]=(i*I-e*q-r*w)*K,t[10]=(m*T-M*b+p*y)*K,t[11]=(d*b-h*T-f*y)*K,t[12]=(o*U-a*H-l*w)*K,t[13]=(e*H-i*U+s*w)*K,t[14]=(M*A-m*C-g*y)*K,t[15]=(h*C-d*A+u*y)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,M=a*h,g=a*d,p=o*d,y=l*c,A=l*h,b=l*d,C=i.x,T=i.y,x=i.z;return s[0]=(1-(M+p))*C,s[1]=(f+b)*C,s[2]=(m-A)*C,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(u+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+A)*x,s[9]=(g-y)*x,s[10]=(1-(u+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,d=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Hn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===fr)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Hn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===fr)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},js=new O,Kn=new be,Mm=new O(0,0,0),bm=new O(1,1,1),Ki=new O,go=new O,Ln=new O,Yu=new be,Zu=new an,Wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,Ju=new O,Qs=new an,Ci=new be,_o=new O,jr=new O,wm=new O,Tm=new an,Ku=new O(1,0,0),ju=new O(0,1,0),Qu=new O(0,0,1),td={type:"added"},Am={type:"removed"},tr={type:"childadded",child:null},Gc={type:"childremoved",child:null},Vc=!0,Hc=!0,je=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Wn,i=new an,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new se}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Vc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(jr,_o,this.up):Ci.lookAt(_o,jr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),tr.child=t,this.dispatchEvent(tr),tr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=t}};je.DEFAULT_UP=new O(0,1,0);var rn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,i),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=qh(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wc(a,r,t+1/3),this.g=Wc(a,r,t),this.b=Wc(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return _e.workingToColorSpace(pn.copy(this),t),Math.round(ce(pn.r*255,0,255))*65536+Math.round(ce(pn.g*255,0,255))*256+Math.round(ce(pn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=yn){_e.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(vs),jn.s===0&&(jn.h=vs.h),vs.s===0&&(vs.h=jn.h);let i=aa(jn.h,vs.h,e),s=aa(jn.s,vs.s,e),r=aa(jn.l,vs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Jt;Jt.NAMES=pf;var Ts=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new O,Pi=new O,Xc=new O,Ii=new O,er=new O,nr=new O,ed=new O,$c=new O,qc=new O,Yc=new O,Zc=new Le,Jc=new Le,Kc=new Le,pa=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Pi.subVectors(i,e),Xc.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Pi),l=Qn.dot(Xc),c=Pi.dot(Pi),h=Pi.dot(Xc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(t,e),Jc.fromBufferAttribute(t,i),Kc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Pi.subVectors(t,e),Qn.cross(Pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Qn.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,i),nr.subVectors(r,i),$c.subVectors(t,i);let l=er.dot($c),c=nr.dot($c);if(l<=0&&c<=0)return e.copy(i);qc.subVectors(t,s);let h=er.dot(qc),d=nr.dot(qc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(er,a);Yc.subVectors(t,r);let f=er.dot(Yc),m=nr.dot(Yc);if(m>=0&&f<=m)return e.copy(r);let M=f*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(nr,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return ed.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(ed,o);let p=1/(g+M+u);return a=M*p,o=u*p,e.copy(i).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qr),yo.subVectors(this.max,Qr),ir.subVectors(t.a,Qr),sr.subVectors(t.b,Qr),rr.subVectors(t.c,Qr),!jc(Rm,ir,sr,rr,yo)))return!1;ji.subVectors(sr,ir),Qi.subVectors(rr,sr),Ms.subVectors(ir,rr);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return jc(e,ir,sr,rr,yo)?(vo.crossVectors(ji,Qi),e=[vo.x,vo.y,vo.z],jc(e,ir,sr,rr,yo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,xo=new vi,ir=new O,sr=new O,rr=new O,ji=new O,Qi=new O,Ms=new O,Qr=new O,yo=new O,vo=new O,bs=new O,Rm=[1,0,0,0,1,0,0,0,1];function jc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new O,Mo=new dt,Cm=0,qe=class extends ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ff(t,this.array)}};var yr=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pm=new vi,ta=new O,Qc=new O,Ui=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(Qc)),this.expandByPoint(ta.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Vn=new be,th=new je,ar=new O,Nn=new vi,ea=new vi,pi=new O,bo=new O,So=new O,Ge=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,Nn.min),So.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(bo.addVectors(Nn.min,ea.min),So.addVectors(Nn.max,ea.max),Nn.expandByPoint(bo),Nn.expandByPoint(So)):(Nn.expandByPoint(ea.min),Nn.expandByPoint(ea.max))}Nn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(t,c),pi.add(ar)),s=Math.max(s,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new O,l[U]=new O;let h=new O,d=new O,u=new O,f=new dt,m=new dt,M=new dt,g=new O,p=new O;function y(U,I,H){c[U]=c[I]=c[H]=1,h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,I),u.fromBufferAttribute(i,H),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,I),M.fromBufferAttribute(r,H),d.sub(h),u.sub(h),m.sub(f),M.sub(f);let q=1/(m.x*M.y-M.x*m.y);isFinite(q)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(q),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(q),o[U].add(g),o[I].add(g),o[H].add(g),l[U].add(p),l[I].add(p),l[H].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,I=A.length;U<I;++U){let H=A[U],q=H.start,V=H.count;for(let Y=q,K=Math.min(t.count,q+V);Y<K;Y+=3)y(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let b=new O,C=new O,T=new O,x=new O;function w(U){T.fromBufferAttribute(s,U),x.copy(T);let I=o[U];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),C.crossVectors(x,I);let q=C.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,q)}for(let U=0,I=i.count;U<I;++U)c[U]&&w(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new qe(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eh=new O,Dm=new O,Lm=new se,vn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=eh.subVectors(i,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Lm.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nm=0,Mi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Pr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Eh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new O,nh=new O,wo=new O,To=new O,ns=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nh.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),To.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wo),o=To.dot(this.direction),l=-To.dot(wo),c=To.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nh).addScaledVector(wo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=i.x-a.x,y=i.y-a.y,A=i.z-a.z,b=Math.abs(l),C=Math.abs(c),T=Math.abs(h),x,w,U,I,H,q,V,Y,K,st,J,lt;if(b>=C&&b>=T?(U=l,q=d,K=m,lt=p,l>=0?(x=c,w=h,I=u,H=f,V=M,Y=g,st=y,J=A):(x=h,w=c,I=f,H=u,V=g,Y=M,st=A,J=y)):C>=T?(U=c,q=u,K=M,lt=y,c>=0?(x=h,w=l,I=f,H=d,V=g,Y=m,st=A,J=p):(x=l,w=h,I=d,H=f,V=m,Y=g,st=p,J=A)):(U=h,q=f,K=g,lt=A,h>=0?(x=l,w=c,I=d,H=u,V=m,Y=M,st=p,J=y):(x=c,w=l,I=u,H=d,V=M,Y=m,st=y,J=p)),U===0)return null;let j=x/U,ct=w/U,St=1/U,Dt=I-j*q,Qt=H-ct*q,nt=V-j*K,At=Y-ct*K,Ut=st-j*lt,kt=J-ct*lt,mt=Ut*At-kt*nt,Vt=Dt*kt-Qt*Ut,Ie=nt*Qt-At*Dt;if(s){if(mt<0||Vt<0||Ie<0)return null}else if((mt<0||Vt<0||Ie<0)&&(mt>0||Vt>0||Ie>0))return null;let Ht=mt+Vt+Ie;if(Ht===0)return null;let oe=St*(mt*q+Vt*K+Ie*lt);return(Ht>0?oe<0:oe>0)?null:this.at(oe/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new be,Ss=new ns,Ao=new Ui,id=new O,Eo=new O,Ro=new O,Co=new O,sd=new O,rd=new O,ad=new O,Po=new dt,Io=new dt,Do=new dt,ih=new Le,Lo=new Le,od=new O,No=new O,ve=class extends je{constructor(t=new Ge,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ih.fromBufferAttribute(a[c],e),o?Lo.addScaledVector(ih,d):Lo.addScaledVector(ih.sub(i),d))}i.add(Lo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Ao.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Ao,id)===null||Ss.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,C=A;b<C;b+=3){let T=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);s=Uo(this,p,t,i,c,h,d,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let y=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=Uo(this,a,t,i,c,h,d,y,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,C=A;b<C;b+=3){let T=b,x=b+1,w=b+2;s=Uo(this,p,t,i,c,h,d,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let y=g,A=g+1,b=g+2;s=Uo(this,a,t,i,c,h,d,y,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Um(n,t,e,i,s,r,a,o){let l;if(t.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===hs,o),l===null)return null;No.copy(o),No.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(No);return c<e.near||c>e.far?null:{distance:c,point:No.clone(),object:n}}function Uo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Eo),n.getVertexAttribute("position",l,Ro),n.getVertexAttribute("position",c,Co);let h=Um(n,t,e,i,Eo,Ro,Co,od);if(h){let d=new O;pa.getBarycoord(od,Eo,Ro,Co,d),s&&(n.getVertexAttribute("uv",o,Po),n.getVertexAttribute("uv",l,Io),n.getVertexAttribute("uv",c,Do),h.uv=new dt().addScaledVector(Po,d.x).addScaledVector(Io,d.y).addScaledVector(Do,d.z)),r&&(n.getVertexAttribute("uv1",o,Po),n.getVertexAttribute("uv1",l,Io),n.getVertexAttribute("uv1",c,Do),h.uv1=new dt().addScaledVector(Po,d.x).addScaledVector(Io,d.y).addScaledVector(Do,d.z)),a&&(n.getVertexAttribute("normal",o,sd),n.getVertexAttribute("normal",l,rd),n.getVertexAttribute("normal",c,ad),h.normal=new O().addScaledVector(sd,d.x).addScaledVector(rd,d.y).addScaledVector(ad,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};pa.getNormal(Eo,Ro,Co,u.normal),h.face=u,h.barycoord=d}return h}var ma=class extends bn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=We,h=We,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new be,ld=new be,Fo=[],cd=new vi,Fm=new be,na=new ve,ia=new Ui,As=class extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),cd.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),ia.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),ld.multiplyMatrices(i,or),na.matrixWorld=ld,na.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,Ll,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Ui,Om=new dt(.5,.5),Oo=new O,is=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],M=r[9],g=r[10],p=r[11],y=r[12],A=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,p-m,C-y).normalize(),s[1].setComponents(c+a,f+h,p+m,C+y).normalize(),s[2].setComponents(c+o,f+d,p+M,C+A).normalize(),s[3].setComponents(c-o,f-d,p-M,C-A).normalize(),i)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,f-u,p-g,C-b).normalize();else if(s[4].setComponents(c-l,f-u,p-g,C-b).normalize(),e===Hn)s[5].setComponents(c+l,f+u,p+g,C+b).normalize();else if(e===fr)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=Om.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new be,al=class n{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ol=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new be,dh=new ns,Bo=new Ui,ko=new O,ga=class extends je{constructor(t=new Ge,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;ud.copy(s).invert(),dh.copy(t.ray).applyMatrix4(ud);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,M=f;m<M;m++){let g=c.getX(m);ko.fromBufferAttribute(d,g),dd(ko,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,M=f;m<M;m++)ko.fromBufferAttribute(d,m),dd(ko,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dd(n,t,e,i,s,r,a){let o=dh.distanceSqToPoint(n);if(o<e){let l=new O;dh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _a=class extends bn{constructor(t=[],e=zi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Es=class extends bn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends bn{constructor(t,e,i=si,s,r,a,o=We,l=We,c,h=yi,d=1){if(h!==yi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends Oi{constructor(t,e=si,i=zi,s,r,a=We,o=We,l,c=yi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function m(M,g,p,y,A,b,C,T,x,w,U){let I=b/x,H=C/w,q=b/2,V=C/2,Y=T/2,K=x+1,st=w+1,J=0,lt=0,j=new O;for(let ct=0;ct<st;ct++){let St=ct*H-V;for(let Dt=0;Dt<K;Dt++){let Qt=Dt*I-q;j[M]=Qt*y,j[g]=St*A,j[p]=Y,c.push(j.x,j.y,j.z),j[M]=0,j[g]=0,j[p]=T>0?1:-1,h.push(j.x,j.y,j.z),d.push(Dt/x),d.push(1-ct/w),J+=1}}for(let ct=0;ct<w;ct++)for(let St=0;St<x;St++){let Dt=u+St+K*ct,Qt=u+St+K*(ct+1),nt=u+(St+1)+K*(ct+1),At=u+(St+1)+K*ct;l.push(Dt,Qt,At),l.push(Qt,nt,At),lt+=6}o.addGroup(f,lt,U),f+=lt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bi=class n extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class n extends Ge{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,M=[],g=i/2,p=0;y(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function y(){let b=new O,C=new O,T=0,x=(e-t)/i;for(let w=0;w<=r;w++){let U=[],I=w/r,H=I*(e-t)+t;for(let q=0;q<=s;q++){let V=q/s,Y=V*l+o,K=Math.sin(Y),st=Math.cos(Y);C.x=H*K,C.y=-I*i+g,C.z=H*st,d.push(C.x,C.y,C.z),b.set(K,x,st).normalize(),u.push(b.x,b.y,b.z),f.push(V,1-I),U.push(m++)}M.push(U)}for(let w=0;w<s;w++)for(let U=0;U<r;U++){let I=M[U][w],H=M[U+1][w],q=M[U+1][w+1],V=M[U][w+1];(t>0||U!==0)&&(h.push(I,H,V),T+=3),(e>0||U!==r-1)&&(h.push(H,q,V),T+=3)}c.addGroup(p,T,0),p+=T}function A(b){let C=m,T=new dt,x=new O,w=0,U=b===!0?t:e,I=b===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,g*I,0),u.push(0,I,0),f.push(.5,.5),m++;let H=m;for(let q=0;q<=s;q++){let Y=q/s*l+o,K=Math.cos(Y),st=Math.sin(Y);x.x=U*st,x.y=g*I,x.z=U*K,d.push(x.x,x.y,x.z),u.push(0,I,0),T.x=K*.5+.5,T.y=st*.5*I+.5,f.push(T.x,T.y),m++}for(let q=0;q<s;q++){let V=C+q,Y=H+q;b===!0?h.push(Y,Y+1,V):h.push(Y+1,Y,V),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ss=class n extends Sn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let A=new O,b=new O,C=new O;for(let T=0;T<e.length;T+=3)f(e[T+0],A),f(e[T+1],b),f(e[T+2],C),l(A,b,C,y)}function l(y,A,b,C){let T=C+1,x=[];for(let w=0;w<=T;w++){x[w]=[];let U=y.clone().lerp(b,w/T),I=A.clone().lerp(b,w/T),H=T-w;for(let q=0;q<=H;q++)q===0&&w===T?x[w][q]=U:x[w][q]=U.clone().lerp(I,q/H)}for(let w=0;w<T;w++)for(let U=0;U<2*(T-w)-1;U++){let I=Math.floor(U/2);U%2===0?(u(x[w][I+1]),u(x[w+1][I]),u(x[w][I])):(u(x[w][I+1]),u(x[w+1][I+1]),u(x[w+1][I]))}}function c(y){let A=new O;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(y),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function h(){let y=new O;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let b=g(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;a.push(b,1-C)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){let A=a[y+0],b=a[y+2],C=a[y+4],T=Math.max(A,b,C),x=Math.min(A,b,C);T>.9&&x<.1&&(A<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,A){let b=y*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function m(){let y=new O,A=new O,b=new O,C=new O,T=new dt,x=new dt,w=new dt;for(let U=0,I=0;U<r.length;U+=9,I+=6){y.set(r[U+0],r[U+1],r[U+2]),A.set(r[U+3],r[U+4],r[U+5]),b.set(r[U+6],r[U+7],r[U+8]),T.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),C.copy(y).add(A).add(b).divideScalar(3);let H=g(C);M(T,I+0,y,H),M(x,I+2,A,H),M(w,I+4,b,H)}}function M(y,A,b,C){C<0&&y.x===1&&(a[A]=y.x-1),b.x===0&&b.z===0&&(a[A]=C/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new be;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cl=class extends br{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var fd=new O,pd=new O,sh=new Zh,rh=new Zh,ah=new Zh,Sr=class extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pd.subVectors(s[0],s[1]).add(s[0]),c=pd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),sh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,M,g),rh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,M,g),ah.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,M,g)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),rh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ah.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(sh.calc(l),rh.calc(l),ah.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function md(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Bm(n,t){let e=1-n;return e*e*t}function km(n,t){return 2*(1-n)*n*t}function zm(n,t){return n*n*t}function oa(n,t,e,i){return Bm(n,t)+km(n,e)+zm(n,i)}function Gm(n,t){let e=1-n;return e*e*e*t}function Vm(n,t){let e=1-n;return 3*e*e*n*t}function Hm(n,t){return 3*(1-n)*n*n*t}function Wm(n,t){return n*n*n*t}function la(n,t,e,i,s){return Gm(n,t)+Vm(n,e)+Hm(n,i)+Wm(n,s)}var va=class extends Fn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(la(t,s.x,r.x,a.x,o.x),la(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Fn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(la(t,s.x,r.x,a.x,o.x),la(t,s.y,r.y,a.y,o.y),la(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Fn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Fn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Fn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(oa(t,s.x,r.x,a.x),oa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Fn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(oa(t,s.x,r.x,a.x),oa(t,s.y,r.y,a.y),oa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(md(o,l.x,c.x,h.x,d.x),md(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:Sr,CubicBezierCurve:va,CubicBezierCurve3:hl,EllipseCurve:br,LineCurve:Ma,LineCurve3:ul,QuadraticBezierCurve:ba,QuadraticBezierCurve3:dl,SplineCurve:Sa}),fl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wa=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ma(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ba(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new va(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Sa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new br(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ki=class extends wa{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}};function Xm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=mf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Jm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],m=n[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ta(r,a,e,o,l,c,0),a}function mf(n,t,e,i,s){let r;if(s===og(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=gd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=gd(a/i|0,n[a],n[a+1],r);return r&&wr(r,r.next)&&(Ea(r),r=r.next),r}function Rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wr(e,e.next)||He(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ta(n,t,e,i,s,r,a){if(!n)return;!a&&r&&eg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?qm(n,i,s,r):$m(n)){t.push(l.i,n.i,c.i),Ea(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ym(Rs(n),t),Ta(n,t,e,i,s,r,2)):a===2&&Zm(n,t,e,i,s,r):Ta(Rs(n),t,e,i,s,r,1);break}}}function $m(n){let t=n.prev,e=n,i=n.next;if(He(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&sa(s,o,r,l,a,c,m.x,m.y)&&He(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(He(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),M=Math.max(o,l,c),g=Math.max(h,d,u),p=ph(f,m,t,e,i),y=ph(M,g,t,e,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=p&&b&&b.z<=y;){if(A.x>=f&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&sa(o,h,l,d,c,u,A.x,A.y)&&He(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&sa(o,h,l,d,c,u,b.x,b.y)&&He(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&sa(o,h,l,d,c,u,A.x,A.y)&&He(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&sa(o,h,l,d,c,u,b.x,b.y)&&He(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ym(n,t){let e=n;do{let i=e.prev,s=e.next.next;!wr(i,s)&&_f(i,e,e.next,s)&&Aa(i,s)&&Aa(s,i)&&(t.push(i.i,e.i,s.i),Ea(e),Ea(e.next),e=n=s),e=e.next}while(e!==n);return Rs(e)}function Zm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sg(a,o)){let l=xf(a,o);a=Rs(a,a.next),l=Rs(l,l.next),Ta(a,t,e,i,s,r,0),Ta(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Jm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=mf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ig(c))}s.sort(Km);for(let r=0;r<s.length;r++)e=jm(s[r],e);return e}function Km(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function jm(n,t){let e=Qm(n,t);if(!e)return t;let i=xf(e,n);return Rs(i,i.next),Rs(e,e.next)}function Qm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(wr(n,e))return e;do{if(wr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&gf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Aa(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&tg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function tg(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function eg(n,t,e,i){let s=n;do s.z===0&&(s.z=ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ng(s)}function ng(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ig(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function sa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&gf(n,t,e,i,s,r,a,o)}function sg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!rg(n,t)&&(Aa(n,t)&&Aa(t,n)&&ag(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||wr(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wr(n,t){return n.x===t.x&&n.y===t.y}function _f(n,t,e,i){let s=Go(He(n,t,e)),r=Go(He(n,t,i)),a=Go(He(e,i,n)),o=Go(He(e,i,t));return!!(s!==r&&a!==o||s===0&&zo(n,e,t)||r===0&&zo(n,i,t)||a===0&&zo(e,n,i)||o===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Go(n){return n>0?1:n<0?-1:0}function rg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&_f(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Aa(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function ag(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xf(n,t){let e=mh(n.i,n.x,n.y),i=mh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function gd(n,t,e,i){let s=mh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var gh=class{static triangulate(t,e,i=2){return Xm(t,e,i)}},xi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];_d(t),xd(i,t);let a=t.length;e.forEach(_d);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xd(i,e[l]);let o=gh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _d(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Tr=class n extends Ge{constructor(t=new ki([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:lg,A,b=!1,C,T,x,w;if(p){A=p.getSpacedPoints(h),b=!0,u=!1;let at=p.isCatmullRomCurve3?p.closed:!1;C=p.computeFrenetFrames(h,at),T=new O,x=new O,w=new O}u||(g=0,f=0,m=0,M=0);let U=o.extractPoints(c),I=U.shape,H=U.holes;!xi.isClockWise(I)&&(I=I.reverse());for(let at=0,gt=H.length;at<gt;at++){let xt=H[at];xi.isClockWise(xt)&&(H[at]=xt.reverse())}function V(at){let xt=10000000000000001e-36,Lt=at[0];for(let vt=1;vt<=at.length;vt++){let te=vt%at.length,Gt=at[te],Wt=Gt.x-Lt.x,qt=Gt.y-Lt.y,ee=Wt*Wt+qt*qt,z=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Lt.x),Math.abs(Lt.y)),Ue=xt*z*z;if(ee<=Ue){at.splice(te,1),vt--;continue}Lt=Gt}}V(I),H.forEach(V);let Y=H.length,K=I;for(let at=0;at<Y;at++){let gt=H[at];I=I.concat(gt)}function st(at,gt,xt){return gt||Yt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(gt,xt)}let J=I.length;function lt(at,gt,xt){let Lt,vt,te,Gt=at.x-gt.x,Wt=at.y-gt.y,qt=xt.x-at.x,ee=xt.y-at.y,z=Gt*Gt+Wt*Wt,Ue=Gt*ee-Wt*qt;if(Math.abs(Ue)>Number.EPSILON){let le=Math.sqrt(z),Ae=Math.sqrt(qt*qt+ee*ee),yt=gt.x-Wt/le,Fe=gt.y+Gt/le,Xt=xt.x-ee/Ae,jt=xt.y+qt/Ae,R=((Xt-yt)*ee-(jt-Fe)*qt)/(Gt*ee-Wt*qt);Lt=yt+Gt*R-at.x,vt=Fe+Wt*R-at.y;let v=Lt*Lt+vt*vt;if(v<=2)return new dt(Lt,vt);te=Math.sqrt(v/2)}else{let le=!1;Gt>Number.EPSILON?qt>Number.EPSILON&&(le=!0):Gt<-Number.EPSILON?qt<-Number.EPSILON&&(le=!0):Math.sign(Wt)===Math.sign(ee)&&(le=!0),le?(Lt=-Wt,vt=Gt,te=Math.sqrt(z)):(Lt=Gt,vt=Wt,te=Math.sqrt(z/2))}return new dt(Lt/te,vt/te)}let j=[];for(let at=0,gt=K.length,xt=gt-1,Lt=at+1;at<gt;at++,xt++,Lt++)xt===gt&&(xt=0),Lt===gt&&(Lt=0),j[at]=lt(K[at],K[xt],K[Lt]);let ct=[],St,Dt=j.concat();for(let at=0,gt=Y;at<gt;at++){let xt=H[at];St=[];for(let Lt=0,vt=xt.length,te=vt-1,Gt=Lt+1;Lt<vt;Lt++,te++,Gt++)te===vt&&(te=0),Gt===vt&&(Gt=0),St[Lt]=lt(xt[Lt],xt[te],xt[Gt]);ct.push(St),Dt=Dt.concat(St)}let Qt;if(g===0)Qt=xi.triangulateShape(K,H);else{let at=[],gt=[];for(let xt=0;xt<g;xt++){let Lt=xt/g,vt=f*Math.cos(Lt*Math.PI/2),te=m*Math.sin(Lt*Math.PI/2)+M;for(let Gt=0,Wt=K.length;Gt<Wt;Gt++){let qt=st(K[Gt],j[Gt],te);Vt(qt.x,qt.y,-vt),Lt===0&&at.push(qt)}for(let Gt=0,Wt=Y;Gt<Wt;Gt++){let qt=H[Gt];St=ct[Gt];let ee=[];for(let z=0,Ue=qt.length;z<Ue;z++){let le=st(qt[z],St[z],te);Vt(le.x,le.y,-vt),Lt===0&&ee.push(le)}Lt===0&&gt.push(ee)}}Qt=xi.triangulateShape(at,gt)}let nt=Qt.length,At=m+M;for(let at=0;at<J;at++){let gt=u?st(I[at],Dt[at],At):I[at];b?(x.copy(C.normals[0]).multiplyScalar(gt.x),T.copy(C.binormals[0]).multiplyScalar(gt.y),w.copy(A[0]).add(x).add(T),Vt(w.x,w.y,w.z)):Vt(gt.x,gt.y,0)}for(let at=1;at<=h;at++)for(let gt=0;gt<J;gt++){let xt=u?st(I[gt],Dt[gt],At):I[gt];b?(x.copy(C.normals[at]).multiplyScalar(xt.x),T.copy(C.binormals[at]).multiplyScalar(xt.y),w.copy(A[at]).add(x).add(T),Vt(w.x,w.y,w.z)):Vt(xt.x,xt.y,d/h*at)}for(let at=g-1;at>=0;at--){let gt=at/g,xt=f*Math.cos(gt*Math.PI/2),Lt=m*Math.sin(gt*Math.PI/2)+M;for(let vt=0,te=K.length;vt<te;vt++){let Gt=st(K[vt],j[vt],Lt);Vt(Gt.x,Gt.y,d+xt)}for(let vt=0,te=H.length;vt<te;vt++){let Gt=H[vt];St=ct[vt];for(let Wt=0,qt=Gt.length;Wt<qt;Wt++){let ee=st(Gt[Wt],St[Wt],Lt);b?Vt(ee.x,ee.y+A[h-1].y,A[h-1].x+xt):Vt(ee.x,ee.y,d+xt)}}}Ut(),kt();function Ut(){let at=s.length/3;if(u){let gt=0,xt=J*gt;for(let Lt=0;Lt<nt;Lt++){let vt=Qt[Lt];Ie(vt[2]+xt,vt[1]+xt,vt[0]+xt)}gt=h+g*2,xt=J*gt;for(let Lt=0;Lt<nt;Lt++){let vt=Qt[Lt];Ie(vt[0]+xt,vt[1]+xt,vt[2]+xt)}}else{for(let gt=0;gt<nt;gt++){let xt=Qt[gt];Ie(xt[2],xt[1],xt[0])}for(let gt=0;gt<nt;gt++){let xt=Qt[gt];Ie(xt[0]+J*h,xt[1]+J*h,xt[2]+J*h)}}i.addGroup(at,s.length/3-at,0)}function kt(){let at=s.length/3,gt=0;mt(K,gt),gt+=K.length;for(let xt=0,Lt=H.length;xt<Lt;xt++){let vt=H[xt];mt(vt,gt),gt+=vt.length}i.addGroup(at,s.length/3-at,1)}function mt(at,gt){let xt=at.length;for(;--xt>=0;){let Lt=xt,vt=xt-1;vt<0&&(vt=at.length-1);for(let te=0,Gt=h+g*2;te<Gt;te++){let Wt=J*te,qt=J*(te+1),ee=gt+Lt+Wt,z=gt+vt+Wt,Ue=gt+vt+qt,le=gt+Lt+qt;Ht(ee,z,Ue,le)}}}function Vt(at,gt,xt){l.push(at),l.push(gt),l.push(xt)}function Ie(at,gt,xt){oe(at),oe(gt),oe(xt);let Lt=s.length/3,vt=y.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);de(vt[0]),de(vt[1]),de(vt[2])}function Ht(at,gt,xt,Lt){oe(at),oe(gt),oe(Lt),oe(gt),oe(xt),oe(Lt);let vt=s.length/3,te=y.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);de(te[0]),de(te[1]),de(te[3]),de(te[1]),de(te[2]),de(te[3])}function oe(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function de(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return cg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fh[s.type]().fromJSON(s)),new n(i,t.options)}},lg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],M=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-d),new dt(u,1-m),new dt(M,1-p)]:[new dt(o,1-l),new dt(h,1-d),new dt(f,1-m),new dt(g,1-p)]}};function cg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class n extends ll{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ra=class n extends Ge{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new O,u=new dt,f=new O,m=new O,M=new O,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(m)}for(let y=0;y<=e;y++){let A=i+y*h*s,b=Math.sin(A),C=Math.cos(A);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*b,d.y=t[T].y,d.z=t[T].x*C,a.push(d.x,d.y,d.z),u.x=y/e,u.y=T/(t.length-1),o.push(u.x,u.y);let x=l[3*T+0]*b,w=l[3*T+1],U=l[3*T+0]*C;c.push(x,w,U)}}for(let y=0;y<e;y++)for(let A=0;A<t.length-1;A++){let b=A+y*t.length,C=b,T=b+t.length,x=b+t.length+1,w=b+1;r.push(C,T,w),r.push(x,w,T)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var bi=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],M=[],g=[];for(let p=0;p<h;p++){let y=p*u-a;for(let A=0;A<c;A++){let b=A*d-r;m.push(b,-y,0),M.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let A=y+c*p,b=y+c*(p+1),C=y+1+c*(p+1),T=y+1+c*p;f.push(A,b,T),f.push(b,C,T)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ca=class n extends Ge{constructor(t=new ki([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;xi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];xi.isClockWise(y)===!0&&(m[g]=y.reverse())}let M=xi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=M.length;g<p;g++){let y=M[g],A=y[0]+d,b=y[1]+d,C=y[2]+d;i.push(A,b,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function hg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ni=class n extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,f=[],m=[],M=[],g=[];for(let p=0;p<=i;p++){let y=[],A=p/i,b=a+A*o,C=t*Math.cos(b),T=Math.sqrt(t*t-C*C),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let U=w/e,I=s+U*r;d.x=-T*Math.cos(I),d.y=C,d.z=T*Math.sin(I),m.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),g.push(U+x,1-A),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let A=h[p][y+1],b=h[p][y],C=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&f.push(A,b,T),(p!==i-1||l<Math.PI)&&f.push(b,C,T)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ii=class n extends Ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,m=new O;for(let M=0;M<=i;M++){let g=a+M/i*o;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){let p=(s+1)*M+g-1,y=(s+1)*(M-1)+g-1,A=(s+1)*(M-1)+g,b=(s+1)*M+g;l.push(p,y,b),l.push(y,A,b)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(yd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let s in i)t[s]=i[s]}return t}function yd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ug(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var yf={clone:Os,merge:gn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wn=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pa=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ml=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Vo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hh:r=t,o=2*e-i;break;case uh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:a=t,l=2*i-e;break;case uh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),M=m*m,g=M*m,p=-u*g+2*u*M-u*m,y=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*m+1,A=(-1-f)*g+(1.5+f)*M+.5*m,b=f*g-f*M;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+y*a[c+C]+A*a[l+C]+b*a[d+C];return r}},xl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},yl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends rs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],p=f*u+m*2,y=d[p],A=d[p+1],b=t*u+m*2,C=h[b],T=h[b+1],x=mg(i,e,y,C,s);r[m]=vf(x,M,A,T,g)}return r}};function vf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function pg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function mg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=vf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Vo(t.settings)&&(i.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break;case lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Vo(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Vo(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let M=e[d+m];if(M!==e[u+m]||M!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=nl;var as=class extends On{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ca;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="color";var bl=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="number";var Sl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ia=class extends On{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends On{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ca;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Da=class extends Ar{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},oh=new be,bd=new O,Sd=new O,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(bd),Sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(oh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ho=new O,Wo=new an,mi=new O,Na=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ho,Wo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ho,Wo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new O,wd=new dt,Td=new dt,mn=class extends Na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,wd,Td),e.subVectors(Td,wd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ra*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _h=class extends La{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Ps=class extends Ar{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ua=class extends Na{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xh=class extends La{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cr=-90,hr=1,Er=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new mn(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new mn(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new mn(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new mn(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new mn(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},El=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",gg=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",_g="[^"+Kh.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",jh),yg=/(WCOD+)?/.source.replace("WCOD",_g),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),bg=new RegExp("^"+xg+yg+vg+Mg+"$"),Sg=["material","materials","bones","map"],Xo=["__proto__","constructor","prototype"],yh=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xo.includes(i)||Xo.includes(e.objectIndex)||Xo.includes(s)||Xo.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=yh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var Ad=new be,Oa=class{constructor(t,e,i=0,s=1/0){this.ray=new ns(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ad),this}intersectObject(t,e=!0,i=[]){return vh(t,this,i,e),i.sort(Ed),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,i,e);return i.sort(Ed),i}};function Ed(n,t){return n.distance-t.distance}function vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)vh(r[a],t,e,!0)}}var Rr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Ba=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Qh(n,t,e,i){let s=wg(i);switch(e){case zh:return n*t;case Ll:return n*t/s.components*s.byteLength;case Nl:return n*t/s.components*s.byteLength;case ds:return n*t*2/s.components*s.byteLength;case Ul:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case ai:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:case zl:return Math.max(n,16)*Math.max(t,8)/4;case Ol:case kl:return Math.max(n,8)*Math.max(t,8)/2;case Gl:case Vl:case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hl:case $a:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oc:case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qa:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(n){switch(n){case Pn:case Fh:return{byteLength:1,components:1};case Ir:case Oh:case ri:return{byteLength:2,components:1};case Il:case Dl:return{byteLength:2,components:4};case si:case Pl:case An:return{byteLength:4,components:1};case Bh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ig(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let M=u[f],g=u[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,M=u.length;m<M;m++){let g=u[m];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xg=`#ifdef USE_IRIDESCENCE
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
#endif`,$g=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S0=`#ifdef USE_ANISOTROPY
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t_=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform float backgroundBlurriness;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,z_=`#define DISTANCE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,$_=`uniform vec3 diffuse;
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define LAMBERT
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Dg,alphahash_pars_fragment:Lg,alphamap_fragment:Ng,alphamap_pars_fragment:Ug,alphatest_fragment:Fg,alphatest_pars_fragment:Og,aomap_fragment:Bg,aomap_pars_fragment:kg,batching_pars_vertex:zg,batching_vertex:Gg,begin_vertex:Vg,beginnormal_vertex:Hg,bsdfs:Wg,iridescence_fragment:Xg,bumpmap_pars_fragment:$g,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:Zg,clipping_planes_vertex:Jg,color_fragment:Kg,color_pars_fragment:jg,color_pars_vertex:Qg,color_vertex:t0,common:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:_0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:y0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:M0,lights_pars_begin:b0,lights_toon_fragment:w0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:E0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:D0,lightprobes_pars_fragment:L0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:k0,map_particle_fragment:z0,map_particle_pars_fragment:G0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:H0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:$0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:K0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:t_,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:a_,premultiplied_alpha_fragment:o_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:h_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:__,skinning_pars_vertex:x_,skinning_vertex:y_,skinnormal_vertex:v_,specularmap_fragment:M_,specularmap_pars_fragment:b_,tonemapping_fragment:S_,tonemapping_pars_fragment:w_,transmission_fragment:T_,transmission_pars_fragment:A_,uv_pars_fragment:E_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:P_,background_vert:I_,background_frag:D_,backgroundCube_vert:L_,backgroundCube_frag:N_,cube_vert:U_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distance_vert:k_,distance_frag:z_,equirect_vert:G_,equirect_frag:V_,linedashed_vert:H_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:$_,meshlambert_vert:q_,meshlambert_frag:Y_,meshmatcap_vert:Z_,meshmatcap_frag:J_,meshnormal_vert:K_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},ja=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Ds});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===Ns&&(e.minFilter=Mn),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},mc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new ve(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gc(n,t,e){return new ja(n,{minFilter:Ns,generateMipmaps:t,type:ri,colorSpace:ha,depthBuffer:e})}function Nr(n,t,e){return new Xn({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:on,blending:Ds,depthTest:!1,depthWrite:!1})}function bf(n){return Nr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(n){return Nr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ux=256,wf=256,dx=512,nu=class{constructor(t){this._cubeMapGenerator=new mc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Za(6/r),16),ux),o=Math.min(2*a,wf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=gc(a,!1,!1),i.texture.minFilter=Mn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Za(s),wf),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fx(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ai={basic:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Jt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:gn([It.points,It.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:gn([It.common,It.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:gn([It.sprite,It.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:gn([It.common,It.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:gn([It.lights,It.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ai.physical={uniforms:gn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var fc={r:0,b:0,g:0},px=new be,Wf=new se;Wf.set(-1,0,0,0,1,0,0,0,1);function mx(n,t,e,i,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function M(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===zi||x===us||x===za||x===Ga)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(C):T=t.get(T)}return T}function g(C){let T=C.background,x=f.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(C,x));let w=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==w){let U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;m===null&&(m=new nu(n)),x.renderTarget=m.fromTexture(T,w,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function p(C){let T=!1,x=M(C);x===null?A(a,o):x&&x.isColor&&(A(x,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(C,T){let x=M(T);x&&x.isCubeTexture?(c===void 0&&(c=new ve(new Cn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Os(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wf),c.material.toneMapped=_e.getTransfer(x.colorSpace)!==Re,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ve(new bi(2,2),new Xn({name:"BackgroundMaterial",uniforms:Os(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,T){C.getRGB(fc,Jh(n)),e.buffers.color.setClear(fc.r,fc.g,fc.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:p,addToRenderList:y,dispose:b}}function gx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(H,q,V,Y,K){let st=!1,J=d(H,Y,V,q);r!==J&&(r=J,c(r.object)),st=f(H,Y,V,K),st&&m(H,Y,V,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,b(H,q,V,Y),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function d(H,q,V,Y){let K=Y.wireframe===!0,st=i[q.id];st===void 0&&(st={},i[q.id]=st);let J=H.isInstancedMesh===!0?H.id:0,lt=st[J];lt===void 0&&(lt={},st[J]=lt);let j=lt[V.id];j===void 0&&(j={},lt[V.id]=j);let ct=j[K];return ct===void 0&&(ct=u(l()),j[K]=ct),ct}function u(H){let q=[],V=[],Y=[];for(let K=0;K<e;K++)q[K]=0,V[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:V,attributeDivisors:Y,object:H,attributes:{},index:null}}function f(H,q,V,Y){let K=r.attributes,st=q.attributes,J=0,lt=V.getAttributes();for(let j in lt)if(lt[j].location>=0){let St=K[j],Dt=st[j];if(Dt===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(Dt=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(Dt=H.instanceColor)),St===void 0||St.attribute!==Dt||Dt&&St.data!==Dt.data)return!0;J++}return r.attributesNum!==J||r.index!==Y}function m(H,q,V,Y){let K={},st=q.attributes,J=0,lt=V.getAttributes();for(let j in lt)if(lt[j].location>=0){let St=st[j];St===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(St=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(St=H.instanceColor));let Dt={};Dt.attribute=St,St&&St.data&&(Dt.data=St.data),K[j]=Dt,J++}r.attributes=K,r.attributesNum=J,r.index=Y}function M(){let H=r.newAttributes;for(let q=0,V=H.length;q<V;q++)H[q]=0}function g(H){p(H,0)}function p(H,q){let V=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;V[H]=1,Y[H]===0&&(n.enableVertexAttribArray(H),Y[H]=1),K[H]!==q&&(n.vertexAttribDivisor(H,q),K[H]=q)}function y(){let H=r.newAttributes,q=r.enabledAttributes;for(let V=0,Y=q.length;V<Y;V++)q[V]!==H[V]&&(n.disableVertexAttribArray(V),q[V]=0)}function A(H,q,V,Y,K,st,J){J===!0?n.vertexAttribIPointer(H,q,V,K,st):n.vertexAttribPointer(H,q,V,Y,K,st)}function b(H,q,V,Y){M();let K=Y.attributes,st=V.getAttributes(),J=q.defaultAttributeValues;for(let lt in st){let j=st[lt];if(j.location>=0){let ct=K[lt];if(ct===void 0&&(lt==="instanceMatrix"&&H.instanceMatrix&&(ct=H.instanceMatrix),lt==="instanceColor"&&H.instanceColor&&(ct=H.instanceColor)),ct!==void 0){let St=ct.normalized,Dt=ct.itemSize,Qt=t.get(ct);if(Qt===void 0)continue;let nt=Qt.buffer,At=Qt.type,Ut=Qt.bytesPerElement,kt=At===n.INT||At===n.UNSIGNED_INT||ct.gpuType===Pl;if(ct.isInterleavedBufferAttribute){let mt=ct.data,Vt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ie=ct.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ht=0;Ht<j.locationSize;Ht++)p(j.location+Ht,mt.meshPerAttribute);H.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ht=0;Ht<j.locationSize;Ht++)g(j.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Ht=0;Ht<j.locationSize;Ht++)A(j.location+Ht,Dt/j.locationSize,At,St,Vt*Ut,(Ie+Dt/j.locationSize*Ht)*Ut,kt)}else{if(ct.isInstancedBufferAttribute){for(let mt=0;mt<j.locationSize;mt++)p(j.location+mt,ct.meshPerAttribute);H.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let mt=0;mt<j.locationSize;mt++)g(j.location+mt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let mt=0;mt<j.locationSize;mt++)A(j.location+mt,Dt/j.locationSize,At,St,Dt*Ut,Dt/j.locationSize*mt*Ut,kt)}}else if(J!==void 0){let St=J[lt];if(St!==void 0)switch(St.length){case 2:n.vertexAttrib2fv(j.location,St);break;case 3:n.vertexAttrib3fv(j.location,St);break;case 4:n.vertexAttrib4fv(j.location,St);break;default:n.vertexAttrib1fv(j.location,St)}}}}y()}function C(){U();for(let H in i){let q=i[H];for(let V in q){let Y=q[V];for(let K in Y){let st=Y[K];for(let J in st)h(st[J].object),delete st[J];delete Y[K]}}delete i[H]}}function T(H){if(i[H.id]===void 0)return;let q=i[H.id];for(let V in q){let Y=q[V];for(let K in Y){let st=Y[K];for(let J in st)h(st[J].object),delete st[J];delete Y[K]}}delete i[H.id]}function x(H){for(let q in i){let V=i[q];for(let Y in V){let K=V[Y];if(K[H.id]===void 0)continue;let st=K[H.id];for(let J in st)h(st[J].object),delete st[J];delete K[H.id]}}}function w(H){for(let q in i){let V=i[q],Y=H.isInstancedMesh===!0?H.id:0,K=V[Y];if(K!==void 0){for(let st in K){let J=K[st];for(let lt in J)h(J[lt].object),delete J[lt];delete K[st]}delete V[Y],Object.keys(V).length===0&&delete i[q]}}}function U(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function _x(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==An&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:b,maxSamples:C,samples:T}}function yx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new vn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,A=y*4,b=p.clippingState||null;l.value=b,b=h(m,u,A,f);for(let C=0;C!==A;++C)b[C]=e[C];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let p=f+M*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,b=f;A!==M;++A,b+=4)a.copy(d[A]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Tf=256,vx=3,Mx=20,Xf=256,$f=16,bx=3,Sx=new O,wx=new Jt,Lr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(wx));let g=new Er(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tf,Za(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===us?this._setSize(t.image.length===0?Tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=gc(t,!1,!1),i=Math.log2(t)-vx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ax());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-bx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ex());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Tx(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xf}u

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
	`)}function Ax(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function Ex(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Rx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===za||f===Ga)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new ja(m.height);return M.fromEquirectangularTexture(n,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===za||f===Ga,M=f===zi||f===us;if(m||M){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Lr(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||M&&y&&l(y)?(i===null&&(i=new Lr(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===za?u.mapping=zi:f===Ga&&(u.mapping=us),u}function l(u){let f=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Cx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_i("WebGLRenderer: "+i+" extension not supported."),s}}}function Px(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let g in M)t.update(M[g],n.ARRAY_BUFFER)}function d(m){let M=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=M!==null?M.count:g.count-1,A=g.count>=65535?vr:yr,b=new A(Math.ceil(y/3)*6,1),C=b.array;if(M!==null){let x=M.array;p=M.version;for(let w=0,U=0;w<y;w+=3){let I=x[w+0],H=x[w+1],q=x[w+2];C[U++]=I,C[U++]=H,C[U++]=H,C[U++]=q,C[U++]=q,C[U++]=I}}else{p=g.version;for(let x=0,w=0;x<y;x+=3){let U=x+0,I=x+1,H=x+2;C[w++]=U,C[w++]=I,C[w++]=I,C[w++]=H,C[w++]=H,C[w++]=U}}b.version=p;let T=r.get(m);T&&t.remove(T),r.set(m,b)}function u(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ix(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,t,e){let i=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let U=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),M===!0&&(A=3);let b=o.attributes.position.count*A,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*C*4*d),x=new fa(T,b,C,d);x.type=An,x.needsUpdate=!0;let w=A*4;for(let I=0;I<d;I++){let H=g[I],q=p[I],V=y[I],Y=b*C*4*I;for(let K=0;K<H.count;K++){let st=K*w;f===!0&&(s.fromBufferAttribute(H,K),T[Y+st+0]=s.x,T[Y+st+1]=s.y,T[Y+st+2]=s.z,T[Y+st+3]=0),m===!0&&(s.fromBufferAttribute(q,K),T[Y+st+4]=s.x,T[Y+st+5]=s.y,T[Y+st+6]=s.z,T[Y+st+7]=0),M===!0&&(s.fromBufferAttribute(V,K),T[Y+st+8]=s.x,T[Y+st+9]=s.y,T[Y+st+10]=s.z,T[Y+st+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new dt(b,C)},i.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Nx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ux={[Rh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[ka]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function Fx(n,t,e,i,s,r){let a=new Un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let d=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ve(h,d),f=new Ua(-1,1,1,-1,0,1),m=null,M=null,g=!1,p,y=null,A=[],b=!1,C=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let w=0;w<A.length;w++){let U=A[w];U.setSize&&U.setSize(T,x)}},this.setEffects=function(T){A=T,b=A.length>0&&A[0].isRenderPass===!0;let x=a.width,w=a.height;A.length>0&&o===null&&(o=new Un(x,w,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Un(x,w,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&A.some(I=>I.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Oi(x,w),r===!0&&(c.format=wi,c.type=Us)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let I=0;I<A.length;I++){let H=A[I];H.setSize&&H.setSize(x,w),U&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===Si&&A.length===0)return!1;if(y=x,x!==null){let w=x.width,U=x.height;(a.width!==w||a.height!==U)&&this.setSize(w,U)}return b===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Si,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=p,g=!0;let x=performance.now(),w=(x-C)/1e3;C=x;let U=a,I=o;for(let H=0;H<A.length;H++){let q=A[H];q.enabled!==!1&&(q.render(T,I,U,w),q.needsSwap!==!1&&(U=I,I=I===o?l:o))}if(m!==T.outputColorSpace||M!==T.toneMapping){m=T.outputColorSpace,M=T.toneMapping,d.defines={},_e.getTransfer(m)===Re&&(d.defines.SRGB_TRANSFER="");let H=Ux[M];H&&(d.defines[H]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(y),T.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var qf=new bn,Yf=new Oi(1,1),Zf=new xa(1),Jf=new fa,Kf=new rl,jf=new _a,Af=[],Ef=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xc(n,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function Gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Pf.set(i),n.uniformMatrix2fv(this.addr,!1,Pf),tn(e,i)}}function Vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Cf.set(i),n.uniformMatrix3fv(this.addr,!1,Cf),tn(e,i)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Rf.set(i),n.uniformMatrix4fv(this.addr,!1,Rf),tn(e,i)}}function Wx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function Yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function yc(n){return n.version===0&&(n.compareFunction=Wh,n.needsUpdate=!0),n}function jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yc(Yf):r=qf,e.setTexture2D(t||r,s)}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kf,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yc(Zf):r=jf,e.setTextureCube(t||r,s)}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function ny(n){switch(n){case 5126:return Ox;case 35664:return Bx;case 35665:return kx;case 35666:return zx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return $x;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(n,t){n.uniform1fv(this.addr,t)}function sy(n,t){let e=Ur(t,this.size,2);n.uniform2fv(this.addr,e)}function ry(n,t){let e=Ur(t,this.size,3);n.uniform3fv(this.addr,e)}function ay(n,t){let e=Ur(t,this.size,4);n.uniform4fv(this.addr,e)}function oy(n,t){let e=Ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ly(n,t){let e=Ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cy(n,t){let e=Ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hy(n,t){n.uniform1iv(this.addr,t)}function uy(n,t){n.uniform2iv(this.addr,t)}function dy(n,t){n.uniform3iv(this.addr,t)}function fy(n,t){n.uniform4iv(this.addr,t)}function py(n,t){n.uniform1uiv(this.addr,t)}function my(n,t){n.uniform2uiv(this.addr,t)}function gy(n,t){n.uniform3uiv(this.addr,t)}function _y(n,t){n.uniform4uiv(this.addr,t)}function xy(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=yc(Yf):a=qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yy(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kf,r[a])}function vy(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=yc(Zf):a=jf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function My(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jf,r[a])}function by(n){switch(n){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}var iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}},su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function If(n,t){n.seq.push(t),n.map[t.id]=t}function Sy(n,t,e){let i=n.name,s=i.length;for(tu.lastIndex=0;;){let r=tu.exec(i),a=tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){If(e,c===void 0?new iu(o,n,t):new su(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new ru(o),If(e,d)),e=d}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Sy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Df(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wy=37297,Ty=0;function Ay(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lf=new se;function Ey(n){_e._getMatrix(Lf,_e.workingColorSpace,n);let t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case ua:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ay(n.getShaderSource(t),o)}else return r}function Ry(n,t){let e=Ey(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cy={[Rh]:"Linear",[Ch]:"Reinhard",[Ph]:"Cineon",[ka]:"ACESFilmic",[Dh]:"AgX",[Lh]:"Neutral",[Ih]:"Custom"};function Py(n,t){let e=Cy[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pc=new O;function Iy(){_e.getLuminanceCoefficients(pc);let n=pc.x.toFixed(4),t=pc.y.toFixed(4),e=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Ly(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ny(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ka(n){return n!==""}function Uf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(n){return n.replace(Uy,Fy)}function Fy(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(n){return n.replace(Oy,By)}function By(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ky={[Is]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function zy(n){return ky[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gy={[us]:"ENVMAP_MODE_REFRACTION"};function Vy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hy={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function Wy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hy[n.combine]||"ENVMAP_BLENDING_NONE"}function Xy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vy(e),d=Wy(e),u=Dy(e),f=Ly(r),m=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ka).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ka).join(`
`),g.length>0&&(g+=`
`)):(M=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),g=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?pe.tonemapping_pars_fragment:"",e.toneMapping!==Si?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),a=au(a),a=Uf(a,e),a=Ff(a,e),o=au(o),o=Uf(o,e),o=Ff(o,e),a=Of(a),o=Of(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+M+a,A=p+g+o,b=Df(s,s.VERTEX_SHADER,y),C=Df(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(I){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(m)||"",q=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(C)||"",Y=H.trim(),K=q.trim(),st=V.trim(),J=!0,lt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,C);else{let j=Nf(s,b,"vertex"),ct=Nf(s,C,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+j+`
`+ct)}else Y!==""?Zt("WebGLProgram: Program Info Log:",Y):(K===""||st==="")&&(lt=!1);lt&&(I.diagnostics={runnable:J,programLog:Y,vertexShader:{log:K,prefix:M},fragmentShader:{log:st,prefix:g}})}s.deleteShader(b),s.deleteShader(C),x=new Dr(s,m),w=Ny(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,wy)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ty++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=C,this}var $y=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lu(t),e.set(t,i)),i}},lu=class{constructor(t){this.id=$y++,this.code=t,this.usedTimes=0}};function qy(n){return n===ds||n===$a||n===qa}function Yy(n,t,e,i,s,r){let a=new _r,o=new ou,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,U,I,H,q){let V=I.fog,Y=H.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,st=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=t.get(x.envMap||K,st),lt=u[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,St=ct!==void 0?ct.length:0,Dt=0;Y.morphAttributes.position!==void 0&&(Dt=1),Y.morphAttributes.normal!==void 0&&(Dt=2),Y.morphAttributes.color!==void 0&&(Dt=3);let Qt,nt,At,Ut;if(lt){let Et=Ai[lt];Qt=Et.vertexShader,nt=Et.fragmentShader}else{Qt=x.vertexShader,nt=x.fragmentShader;let Et=o.getVertexShaderStage(x),ie=o.getFragmentShaderStage(x);o.update(x,Et,ie),At=Et.id,Ut=ie.id}let kt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Vt=H.isInstancedMesh===!0,Ie=H.isBatchedMesh===!0,Ht=!!x.map,oe=!!x.matcap,de=!!J,at=de&&J.isPMREMTexture===!0,gt=!!x.aoMap,xt=!!x.lightMap,Lt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,te=!!x.displacementMap,Gt=!!x.emissiveMap,Wt=!!x.metalnessMap,qt=!!x.roughnessMap,ee=x.anisotropy>0,z=x.clearcoat>0,Ue=x.diffuseRoughness>0,le=x.dispersion>0,Ae=x.retroreflectivity>0,yt=x.iridescence>0,Fe=x.sheen>0,Xt=x.transmission>0,jt=ee&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,v=z&&!!x.clearcoatNormalMap,Z=z&&!!x.clearcoatRoughnessMap,pt=Ue&&!!x.diffuseRoughnessMap,ot=yt&&!!x.iridescenceMap,Mt=yt&&!!x.iridescenceThicknessMap,Tt=Fe&&!!x.sheenColorMap,it=Fe&&!!x.sheenRoughnessMap,rt=!!x.specularMap,bt=!!x.specularColorMap,Rt=!!x.specularIntensityMap,D=Xt&&!!x.transmissionMap,Q=Xt&&!!x.thicknessMap,ut=!!x.gradientMap,_t=!!x.alphaMap,wt=x.alphaTest>0,Ct=!!x.alphaHash,$t=!!x.extensions,ft=Si;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let ne=at?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ot={shaderID:lt,shaderType:x.type,shaderName:x.name,vertexShader:Qt,fragmentShader:nt,defines:x.defines,customVertexShaderID:At,customFragmentShaderID:Ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:Ie,batchingColor:Ie&&H._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&H.instanceColor!==null,instancingMorph:Vt&&H.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:oe,envMap:de,envMapMode:de&&J.mapping,envMapPMREM:at,envMapMaxLod:at?ne.length-1:null,envMapSize:at?ne[0].width:null,aoMap:gt,lightMap:xt,bumpMap:Lt,normalMap:vt,displacementMap:te,emissiveMap:Gt,normalMapObjectSpace:vt&&x.normalMapType===Qd,normalMapTangentSpace:vt&&x.normalMapType===Ya,packedNormalMap:vt&&x.normalMapType===Ya&&qy(x.normalMap.format),metalnessMap:Wt,roughnessMap:qt,anisotropy:ee,anisotropyMap:jt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:Z,diffuseRoughness:Ue,diffuseRoughnessMap:pt,dispersion:le,retroreflection:Ae,iridescence:yt,iridescenceMap:ot,iridescenceThicknessMap:Mt,sheen:Fe,sheenColorMap:Tt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:bt,specularIntensityMap:Rt,transmission:Xt,transmissionMap:D,thicknessMap:Q,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Pr&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:Ct,combine:x.combine,mapUv:Ht&&f(x.map.channel),aoMapUv:gt&&f(x.aoMap.channel),lightMapUv:xt&&f(x.lightMap.channel),bumpMapUv:Lt&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:te&&f(x.displacementMap.channel),emissiveMapUv:Gt&&f(x.emissiveMap.channel),metalnessMapUv:Wt&&f(x.metalnessMap.channel),roughnessMapUv:qt&&f(x.roughnessMap.channel),anisotropyMapUv:jt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(x.sheenRoughnessMap.channel),specularMapUv:rt&&f(x.specularMap.channel),specularColorMapUv:bt&&f(x.specularColorMap.channel),specularIntensityMapUv:Rt&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(vt||ee),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Ht||_t),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Dt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tn,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function M(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)w.push(U),w.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(g(w,x),p(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=u[x.type],U;if(w){let I=Ai[w];U=yf.clone(I.uniforms)}else U=x.uniforms;return U}function A(x,w){let U=h.get(w);return U!==void 0?++U.usedTimes:(U=new Xy(n,w,x,s),c.push(U),h.set(w,U)),U}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:T}}function Zy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Jy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,M,g,p){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:p},n[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=g,y.group=p),t++,y}function l(u,f,m,M,g,p,y){y.reversedDepth===!0&&(g=-g);let A=o(u,f,m,M,g,p);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(u,f,m,M,g,p){let y=o(u,f,m,M,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||Jy),i.length>1&&i.sort(f||kf),s.length>1&&s.sort(f||kf)}function d(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ky(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new zf,n.set(i,[a])):s>=r.length?(a=new zf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Jt};break;case"SpotLight":e={position:new O,direction:new O,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Qy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var tv=0;function ev(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nv(n){let t=new jy,e=Qy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new be,a=new be;function o(c){let h=0,d=0,u=0,f=0,m=0,M=0,g=0,p=0,y=0,A=0,b=0,C=0,T=0,x=0,w=0,U=0;c.sort(ev);for(let H=0,q=c.length;H<q;H++){let V=c[H],Y=V.color,K=V.intensity,st=V.distance,J=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ds?J=V.shadow.map.texture:J=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=Y.r*K,d+=Y.g*K,u+=Y.b*K;else if(V.isSunLight){let lt=t.get(V);if(lt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let j=V.shadow,ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[m]=ct,i.sunShadowMap[m]=J;let St=j.getViewportCount();for(let Dt=0;Dt<St;Dt++)i.sunShadowMatrix[M+Dt]=j.getMatrix(Dt),i.sunShadowCascade[M+Dt]=j._cascadeData[Dt];M+=St,m++}i.sun[f]=lt,f++}else if(V.isDirectionalLight){let lt=t.get(V);if(lt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let j=V.shadow,ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,i.directionalShadow[g]=ct,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=V.shadow.matrix,C++}i.directional[g]=lt,g++}else if(V.isSpotLight){let lt=t.get(V);lt.position.setFromMatrixPosition(V.matrixWorld),lt.color.copy(Y).multiplyScalar(K),lt.distance=st,lt.coneCos=Math.cos(V.angle),lt.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),lt.decay=V.decay,i.spot[y]=lt;let j=V.shadow;if(V.map&&(i.spotLightMap[w]=V.map,w++,j.updateMatrices(V),V.castShadow&&U++),i.spotLightMatrix[y]=j.matrix,V.castShadow){let ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,i.spotShadow[y]=ct,i.spotShadowMap[y]=J,x++}y++}else if(V.isRectAreaLight){let lt=t.get(V);lt.color.copy(Y).multiplyScalar(K),lt.halfWidth.set(V.width*.5,0,0),lt.halfHeight.set(0,V.height*.5,0),i.rectArea[A]=lt,A++}else if(V.isPointLight){let lt=t.get(V);if(lt.color.copy(V.color).multiplyScalar(V.intensity),lt.distance=V.distance,lt.decay=V.decay,V.castShadow){let j=V.shadow,ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,ct.shadowCameraNear=j.camera.near,ct.shadowCameraFar=j.camera.far,i.pointShadow[p]=ct,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=V.shadow.matrix,T++}i.point[p]=lt,p++}else if(V.isHemisphereLight){let lt=t.get(V);lt.skyColor.copy(V.color).multiplyScalar(K),lt.groundColor.copy(V.groundColor).multiplyScalar(K),i.hemi[b]=lt,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==A||I.hemiLength!==b||I.numSunShadows!==m||I.numDirectionalShadows!==C||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=A,i.point.length=p,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-U,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=U,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=y,I.rectAreaLength=A,I.hemiLength=b,I.numSunShadows=m,I.numDirectionalShadows=C,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=w,i.version=tv++)}function l(c,h){let d=0,u=0,f=0,m=0,M=0,g=0,p=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let b=c[y];if(b.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),u++}else if(b.isSpotLight){let C=i.spot[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let C=i.rectArea[M];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let C=i.hemi[g];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Gf(n){let t=new nv(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gf(n),t.set(s,[o])):r>=a.length?(o=new Gf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,av=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ov=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Vf=new be,Ja=new O,eu=new O;function lv(n,t,e){let i=new is,s=new dt,r=new dt,a=new Le,o=new ml,l=new gl,c={},h=e.maxTextureSize,d={[hs]:on,[on]:hs,[Tn]:Tn},u=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ve(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let p=this.type;this.render=function(T,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Pd&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let U=n.getRenderTarget(),I=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Ds),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let V=p!==this.type;V&&x.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(K=>K.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,K=T.length;Y<K;Y++){let st=T[Y],J=st.shadow;if(J===void 0){Zt("WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let lt=J.getFrameExtents();s.multiply(lt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,J.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=j,J.map===null||V===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Cr){if(st.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Un(s.x,s.y,{format:ds,type:ri,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),J.map.texture.name=st.name+".shadowMap",J.map.depthTexture=new Oi(s.x,s.y,An),J.map.depthTexture.name=st.name+".shadowMapDepth",J.map.depthTexture.format=yi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=We,J.map.depthTexture.magFilter=We}else st.isPointLight?(J.map=new ja(s.x),J.map.depthTexture=new xa(s.x,si)):(J.map=new Un(s.x,s.y),J.map.depthTexture=new Oi(s.x,s.y,si)),J.map.depthTexture.name=st.name+".shadowMap",J.map.depthTexture.format=yi,this.type===Is?(J.map.depthTexture.compareFunction=j?Hh:Vh,J.map.depthTexture.minFilter=Mn,J.map.depthTexture.magFilter=Mn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=We,J.map.depthTexture.magFilter=We);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ct=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();st.isPointLight!==!0&&J.updateMatrices(st,w);let St=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Dt=0;Dt<ct;Dt++){let Qt=J.getCamera(Dt);if(st.isPointLight){let nt=J.camera,At=J.matrix,Ut=st.distance||nt.far;Ut!==nt.far&&(nt.far=Ut,nt.updateProjectionMatrix()),Ja.setFromMatrixPosition(st.matrixWorld),nt.position.copy(Ja),eu.copy(nt.position),eu.add(av[Dt]),nt.up.copy(ov[Dt]),nt.lookAt(eu),nt.updateMatrixWorld(),At.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Vf.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Vf,nt.coordinateSystem,nt.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,Dt),n.clear();else{Dt===0&&(n.setRenderTarget(J.map),n.clear());let nt=J.getViewport(Dt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),q.viewport(a)}i=J.getFrustum(Dt),b(x,w,Qt,st,St,this.type)}J.isPointLightShadow!==!0&&this.type===Cr&&y(J,w),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(U,I,H)};function y(T,x){let w=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Un(s.x,s.y,{format:ds,type:ri}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,M,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,w,f,M,null)}function A(T,x,w,U){let I=null,H=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)I=H;else if(I=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=I.uuid,V=x.uuid,Y=c[q];Y===void 0&&(Y={},c[q]=Y);let K=Y[V];K===void 0&&(K=I.clone(),Y[V]=K,x.addEventListener("dispose",C)),I=K}if(I.visible=x.visible,I.wireframe=x.wireframe,U===Cr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=n.properties.get(I);q.light=w}return I}function b(T,x,w,U,I,H){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Cr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let Y=t.update(T),K=T.material;if(Array.isArray(K)){let st=Y.groups;for(let J=0,lt=st.length;J<lt;J++){let j=st[J],ct=K[j.materialIndex];if(ct&&ct.visible){let St=A(T,ct,U,H);T.onBeforeShadow(n,T,x,w,Y,St,j),n.renderBufferDirect(w,null,Y,St,T,j),T.onAfterShadow(n,T,x,w,Y,St,j)}}}else if(K.visible){let st=A(T,K,U,H);T.onBeforeShadow(n,T,x,w,Y,st,null),n.renderBufferDirect(w,null,Y,st,T,null),T.onAfterShadow(n,T,x,w,Y,st,null)}}let V=T.children;for(let Y=0,K=V.length;Y<K;Y++)b(V[Y],x,w,U,I,H)}function C(T){T.target.removeEventListener("dispose",C);for(let w in c){let U=c[w],I=T.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function cv(n,t){function e(){let D=!1,Q=new Le,ut=null,_t=new Le(0,0,0,0);return{setMask:function(wt){ut!==wt&&!D&&(n.colorMask(wt,wt,wt,wt),ut=wt)},setLocked:function(wt){D=wt},setClear:function(wt,Ct,$t,ft,ne){ne===!0&&(wt*=ft,Ct*=ft,$t*=ft),Q.set(wt,Ct,$t,ft),_t.equals(Q)===!1&&(n.clearColor(wt,Ct,$t,ft),_t.copy(Q))},reset:function(){D=!1,ut=null,_t.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,ut=null,_t=null,wt=null;return{setReversed:function(Ct){if(Q!==Ct){let $t=t.get("EXT_clip_control");Ct?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Q=Ct;let ft=wt;wt=null,this.setClear(ft)}},getReversed:function(){return Q},setTest:function(Ct){Ct?mt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(Ct){ut!==Ct&&!D&&(n.depthMask(Ct),ut=Ct)},setFunc:function(Ct){if(Q&&(Ct=uf[Ct]),_t!==Ct){switch(Ct){case Yo:n.depthFunc(n.NEVER);break;case Zo:n.depthFunc(n.ALWAYS);break;case Jo:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case Ko:n.depthFunc(n.EQUAL);break;case jo:n.depthFunc(n.GEQUAL);break;case Qo:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Ct}},setLocked:function(Ct){D=Ct},setClear:function(Ct){wt!==Ct&&(wt=Ct,Q&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){D=!1,ut=null,_t=null,wt=null,Q=!1}}}function s(){let D=!1,Q=null,ut=null,_t=null,wt=null,Ct=null,$t=null,ft=null,ne=null;return{setTest:function(Ot){D||(Ot?mt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Ot){Q!==Ot&&!D&&(n.stencilMask(Ot),Q=Ot)},setFunc:function(Ot,Et,ie){(ut!==Ot||_t!==Et||wt!==ie)&&(n.stencilFunc(Ot,Et,ie),ut=Ot,_t=Et,wt=ie)},setOp:function(Ot,Et,ie){(Ct!==Ot||$t!==Et||ft!==ie)&&(n.stencilOp(Ot,Et,ie),Ct=Ot,$t=Et,ft=ie)},setLocked:function(Ot){D=Ot},setClear:function(Ot){ne!==Ot&&(n.clearStencil(Ot),ne=Ot)},reset:function(){D=!1,Q=null,ut=null,_t=null,wt=null,Ct=null,$t=null,ft=null,ne=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],M=null,g=!1,p=null,y=null,A=null,b=null,C=null,T=null,x=null,w=new Jt(0,0,0),U=0,I=!1,H=null,q=null,V=null,Y=null,K=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,lt=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=lt>=1):j.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=lt>=2);let ct=null,St={},Dt=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),nt=new Le().fromArray(Dt),At=new Le().fromArray(Qt);function Ut(D,Q,ut,_t){let wt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(D,Ct),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<ut;$t++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(Q+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Ct}let kt={};kt[n.TEXTURE_2D]=Ut(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(dr),vt(!1),te(bh),mt(n.CULL_FACE),xt(Ds);function mt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Vt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ie(D,Q){return D===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Q&&u[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),u[n.DRAW_FRAMEBUFFER]=Q,u[n.READ_FRAMEBUFFER]=Q,!0):u[D]===Q?!1:(n.bindFramebuffer(D,Q),u[D]=Q,!0)}function Ht(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),u[D]||null}function oe(D,Q){let ut=m,_t=!1;if(D){ut=f.get(Q),ut===void 0&&(ut=[],f.set(Q,ut));let wt=D.textures;if(ut.length!==wt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,$t=wt.length;Ct<$t;Ct++)ut[Ct]=n.COLOR_ATTACHMENT0+Ct;ut.length=wt.length,_t=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,_t=!0);_t&&n.drawBuffers(ut)}function de(D){return M!==D?(n.useProgram(D),M=D,!0):!1}let at={[Ls]:n.FUNC_ADD,[Dd]:n.FUNC_SUBTRACT,[Ld]:n.FUNC_REVERSE_SUBTRACT};at[Nd]=n.MIN,at[Ud]=n.MAX;let gt={[Fd]:n.ZERO,[Od]:n.ONE,[Bd]:n.SRC_COLOR,[Ah]:n.SRC_ALPHA,[Wd]:n.SRC_ALPHA_SATURATE,[Vd]:n.DST_COLOR,[zd]:n.DST_ALPHA,[kd]:n.ONE_MINUS_SRC_COLOR,[Eh]:n.ONE_MINUS_SRC_ALPHA,[Hd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[$d]:n.ONE_MINUS_CONSTANT_COLOR,[qd]:n.CONSTANT_ALPHA,[Yd]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(D,Q,ut,_t,wt,Ct,$t,ft,ne,Ot){if(D===Ds){g===!0&&(Vt(n.BLEND),g=!1);return}if(g===!1&&(mt(n.BLEND),g=!0),D!==Id){if(D!==p||Ot!==I){if((y!==Ls||C!==Ls)&&(n.blendEquation(n.FUNC_ADD),y=Ls,C=Ls),Ot)switch(D){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sh:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",D);break}else switch(D){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",D);break}A=null,b=null,T=null,x=null,w.set(0,0,0),U=0,p=D,I=Ot}return}wt=wt||Q,Ct=Ct||ut,$t=$t||_t,(Q!==y||wt!==C)&&(n.blendEquationSeparate(at[Q],at[wt]),y=Q,C=wt),(ut!==A||_t!==b||Ct!==T||$t!==x)&&(n.blendFuncSeparate(gt[ut],gt[_t],gt[Ct],gt[$t]),A=ut,b=_t,T=Ct,x=$t),(ft.equals(w)===!1||ne!==U)&&(n.blendColor(ft.r,ft.g,ft.b,ne),w.copy(ft),U=ne),p=D,I=!1}function Lt(D,Q){D.side===Tn?Vt(n.CULL_FACE):mt(n.CULL_FACE);let ut=D.side===on;Q&&(ut=!ut),vt(ut),D.blending===Pr&&D.transparent===!1?xt(Ds):xt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let _t=D.stencilWrite;o.setTest(_t),_t&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Wt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(D){H!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),H=D)}function te(D){D!==Rd?(mt(n.CULL_FACE),D!==q&&(D===bh?n.cullFace(n.BACK):D===Cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),q=D}function Gt(D){D!==V&&(J&&n.lineWidth(D),V=D)}function Wt(D,Q,ut){D?(mt(n.POLYGON_OFFSET_FILL),(Y!==Q||K!==ut)&&(Y=Q,K=ut,a.getReversed()&&(Q=-Q,ut=-ut),n.polygonOffset(Q,ut))):Vt(n.POLYGON_OFFSET_FILL)}function qt(D){D?mt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function ee(D){D===void 0&&(D=n.TEXTURE0+st-1),ct!==D&&(n.activeTexture(D),ct=D)}function z(D,Q,ut){ut===void 0&&(ct===null?ut=n.TEXTURE0+st-1:ut=ct);let _t=St[ut];_t===void 0&&(_t={type:void 0,texture:void 0},St[ut]=_t),(_t.type!==D||_t.texture!==Q)&&(ct!==ut&&(n.activeTexture(ut),ct=ut),n.bindTexture(D,Q||kt[D]),_t.type=D,_t.texture=Q)}function Ue(){let D=St[ct];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function le(){try{n.compressedTexImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function yt(){try{n.texSubImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function R(){try{n.texStorage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function v(){try{n.texStorage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function Z(){try{n.texImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function pt(){try{n.texImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function ot(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function Mt(D,Q){d[D]!==Q&&(n.pixelStorei(D,Q),d[D]=Q)}function Tt(D){nt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),nt.copy(D))}function it(D){At.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),At.copy(D))}function rt(D,Q){let ut=c.get(Q);ut===void 0&&(ut=new WeakMap,c.set(Q,ut));let _t=ut.get(D);_t===void 0&&(_t=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,_t,_t),ut.set(D,_t))}function bt(D,Q,ut){let wt=c.get(Q).get(D);l[wt]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,ut),l[wt]=ut)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ct=null,St={},u={},l={},f=new WeakMap,m=[],M=null,g=!1,p=null,y=null,A=null,b=null,C=null,T=null,x=null,w=new Jt(0,0,0),U=0,I=!1,H=null,q=null,V=null,Y=null,K=null,nt.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Vt,bindFramebuffer:Ie,getBoundFramebuffer:Ht,drawBuffers:oe,useProgram:de,setBlending:xt,setMaterial:Lt,setFlipSided:vt,setCullFace:te,setLineWidth:Gt,setPolygonOffset:Wt,setScissorTest:qt,activeTexture:ee,bindTexture:z,unbindTexture:Ue,compressedTexImage2D:le,compressedTexImage3D:Ae,texImage2D:Z,texImage3D:pt,pixelStorei:Mt,getParameter:ot,updateUBOMapping:rt,uniformBlockBinding:bt,texStorage2D:R,texStorage3D:v,texSubImage2D:yt,texSubImage3D:Fe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:jt,scissor:Tt,viewport:it,reset:Rt}}function hv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,M=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return g?new OffscreenCanvas(R,v):da("canvas")}function y(R,v,Z){let pt=1,ot=jt(R);if((ot.width>Z||ot.height>Z)&&(pt=Z/Math.max(ot.width,ot.height)),pt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Mt=Math.floor(pt*ot.width),Tt=Math.floor(pt*ot.height);u===void 0&&(u=p(Mt,Tt));let it=v?p(Mt,Tt):u;return it.width=Mt,it.height=Tt,it.getContext("2d").drawImage(R,0,0,Mt,Tt),Zt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Mt+"x"+Tt+")."),it}else return"data"in R&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function A(R){return R.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,v,Z,pt,ot,Mt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Tt;pt&&(Tt=t.get("EXT_texture_norm16"),Tt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=v;if(v===n.RED&&(Z===n.FLOAT&&(it=n.R32F),Z===n.HALF_FLOAT&&(it=n.R16F),Z===n.UNSIGNED_BYTE&&(it=n.R8),Z===n.UNSIGNED_SHORT&&Tt&&(it=Tt.R16_EXT),Z===n.SHORT&&Tt&&(it=Tt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.R8UI),Z===n.UNSIGNED_SHORT&&(it=n.R16UI),Z===n.UNSIGNED_INT&&(it=n.R32UI),Z===n.BYTE&&(it=n.R8I),Z===n.SHORT&&(it=n.R16I),Z===n.INT&&(it=n.R32I)),v===n.RG&&(Z===n.FLOAT&&(it=n.RG32F),Z===n.HALF_FLOAT&&(it=n.RG16F),Z===n.UNSIGNED_BYTE&&(it=n.RG8),Z===n.UNSIGNED_SHORT&&Tt&&(it=Tt.RG16_EXT),Z===n.SHORT&&Tt&&(it=Tt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RG8UI),Z===n.UNSIGNED_SHORT&&(it=n.RG16UI),Z===n.UNSIGNED_INT&&(it=n.RG32UI),Z===n.BYTE&&(it=n.RG8I),Z===n.SHORT&&(it=n.RG16I),Z===n.INT&&(it=n.RG32I)),v===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Z===n.UNSIGNED_INT&&(it=n.RGB32UI),Z===n.BYTE&&(it=n.RGB8I),Z===n.SHORT&&(it=n.RGB16I),Z===n.INT&&(it=n.RGB32I)),v===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Z===n.UNSIGNED_INT&&(it=n.RGBA32UI),Z===n.BYTE&&(it=n.RGBA8I),Z===n.SHORT&&(it=n.RGBA16I),Z===n.INT&&(it=n.RGBA32I)),v===n.RGB&&(Z===n.UNSIGNED_SHORT&&Tt&&(it=Tt.RGB16_EXT),Z===n.SHORT&&Tt&&(it=Tt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),v===n.RGBA){let rt=Mt?ua:_e.getTransfer(ot);Z===n.FLOAT&&(it=n.RGBA32F),Z===n.HALF_FLOAT&&(it=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(it=rt===Re?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Tt&&(it=Tt.RGBA16_EXT),Z===n.SHORT&&Tt&&(it=Tt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(R,v){let Z;return R?v===null||v===si||v===Us?Z=n.DEPTH24_STENCIL8:v===An?Z=n.DEPTH32F_STENCIL8:v===Ir&&(Z=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===Us?Z=n.DEPTH_COMPONENT24:v===An?Z=n.DEPTH_COMPONENT32F:v===Ir&&(Z=n.DEPTH_COMPONENT16),Z}function w(R,v){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==Mn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function U(R){let v=new WeakRef(R);i.get(R).__ref=v,m.add(v),M.register(R,v,v)}function I(R){let v=i.get(R).__ref;v!==void 0&&(m.delete(v),M.unregister(v))}function H(R){V(R.target)}function q(R){Y(R.target)}function V(R){R.removeEventListener("dispose",H),I(R),st(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function Y(R){R.removeEventListener("dispose",q),I(R),lt(R)}function K(){for(let R of m){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?Y(v):V(v))}m.clear(),d.clear()}function st(R){let v=i.get(R);if(v.__webglInit===void 0)return;let Z=R.source,pt=f.get(Z);if(pt){let ot=pt[v.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&J(R),Object.keys(pt).length===0&&f.delete(Z)}i.remove(R)}function J(R){let v=i.get(R);n.deleteTexture(v.__webglTexture);let Z=R.source,pt=f.get(Z);delete pt[v.__cacheKey],a.memory.textures--}function lt(R){let v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Z=R.depthTexture;if(Z&&Z.renderTarget===R&&V(Z),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(v.__webglFramebuffer[ot]))for(let Mt=0;Mt<v.__webglFramebuffer[ot].length;Mt++)n.deleteFramebuffer(v.__webglFramebuffer[ot][Mt]);else n.deleteFramebuffer(v.__webglFramebuffer[ot]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ot])}else{if(Array.isArray(v.__webglFramebuffer))for(let ot=0;ot<v.__webglFramebuffer.length;ot++)n.deleteFramebuffer(v.__webglFramebuffer[ot]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ot=0;ot<v.__webglColorRenderbuffer.length;ot++)v.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ot]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let pt=R.textures;for(let ot=0,Mt=pt.length;ot<Mt;ot++){let Tt=i.get(pt[ot]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),a.memory.textures--),i.remove(pt[ot])}i.remove(R)}let j=0;function ct(){j=0}function St(){return j}function Dt(R){j=R}function Qt(){let R=j;return R>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function nt(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function At(R,v){let Z=i.get(R);if(R.isVideoTexture&&Fe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){let pt=R.image;if(pt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Z,R,v);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+v)}function Ut(R,v){let Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){xt(Z,R,v);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+v)}function kt(R,v){let Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){xt(Z,R,v);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+v)}function mt(R,v){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){Lt(Z,R,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+v)}let Vt={[es]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},Ie={[We]:n.NEAREST,[Cl]:n.NEAREST_MIPMAP_NEAREST,[Uh]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Kd]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},Ht={[ef]:n.NEVER,[Wh]:n.ALWAYS,[nf]:n.LESS,[Vh]:n.LEQUAL,[sf]:n.EQUAL,[Hh]:n.GEQUAL,[rf]:n.GREATER,[af]:n.NOTEQUAL};function oe(R,v){let Z=v.magFilter,pt=v.minFilter;if(v.type===An&&v.format!==yi&&v.format!==wi&&t.has("OES_texture_float_linear")===!1&&((Z!==We||pt!==We&&pt!==Cl)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=We,pt=pt!==We&&pt!==Mn&&v.mipmaps.length>0?Cl:We),n.texParameteri(R,n.TEXTURE_WRAP_S,Vt[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Vt[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Vt[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ie[Z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ie[pt]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===We||v.minFilter!==Uh&&v.minFilter!==Ns||v.type===An&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function de(R,v){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",H),U(v));let pt=v.source,ot=f.get(pt);ot===void 0&&(ot={},f.set(pt,ot));let Mt=nt(v);if(Mt!==R.__cacheKey){ot[Mt]===void 0&&(ot[Mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ot[Mt].usedTimes++;let Tt=ot[R.__cacheKey];Tt!==void 0&&(ot[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&J(v)),R.__cacheKey=Mt,R.__webglTexture=ot[Mt].texture}return Z}function at(R,v,Z){return Math.floor(Math.floor(R/Z)/v)}function gt(R,v,Z,pt){let Mt=R.updateRanges;if(Mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,Z,pt,v.data);else{Mt.sort((Rt,D)=>Rt.start-D.start);let Tt=0;for(let Rt=1;Rt<Mt.length;Rt++){let D=Mt[Tt],Q=Mt[Rt],ut=D.start+D.count,_t=at(Q.start,v.width,4),wt=at(D.start,v.width,4);Q.start<=ut+1&&_t===wt&&at(Q.start+Q.count-1,v.width,4)===_t?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++Tt,Mt[Tt]=Q)}Mt.length=Tt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Rt=0,D=Mt.length;Rt<D;Rt++){let Q=Mt[Rt],ut=Math.floor(Q.start/4),_t=Math.ceil(Q.count/4),wt=ut%v.width,Ct=Math.floor(ut/v.width),$t=_t,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,wt,Ct,$t,ft,Z,pt,v.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function xt(R,v,Z){let pt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(pt=n.TEXTURE_3D);let ot=de(R,v),Mt=v.source;e.bindTexture(pt,R.__webglTexture,n.TEXTURE0+Z);let Tt=i.get(Mt);if(Mt.version!==Tt.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ft=_e.getPrimaries(_e.workingColorSpace),ne=v.colorSpace===Gi?null:_e.getPrimaries(v.colorSpace),Ot=v.colorSpace===Gi||ft===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let rt=y(v.image,!1,s.maxTextureSize);rt=Xt(v,rt);let bt=r.convert(v.format,v.colorSpace),Rt=r.convert(v.type),D=T(v.internalFormat,bt,Rt,v.normalized,v.colorSpace,v.isVideoTexture);oe(pt,v);let Q,ut=v.mipmaps,_t=v.isVideoTexture!==!0,wt=Tt.__version===void 0||ot===!0,Ct=Mt.dataReady,$t=w(v,rt);if(v.isDepthTexture)D=x(v.format===wi,v.type),wt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,D,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,D,rt.width,rt.height,0,bt,Rt,null));else if(v.isDataTexture)if(ut.length>0){_t&&wt&&e.texStorage2D(n.TEXTURE_2D,$t,D,ut[0].width,ut[0].height);for(let ft=0,ne=ut.length;ft<ne;ft++)Q=ut[ft],_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,bt,Rt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,D,Q.width,Q.height,0,bt,Rt,Q.data);v.generateMipmaps=!1}else _t?(wt&&e.texStorage2D(n.TEXTURE_2D,$t,D,rt.width,rt.height),Ct&&gt(v,rt,bt,Rt)):e.texImage2D(n.TEXTURE_2D,0,D,rt.width,rt.height,0,bt,Rt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){_t&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,D,ut[0].width,ut[0].height,rt.depth);for(let ft=0,ne=ut.length;ft<ne;ft++)if(Q=ut[ft],v.format!==ai)if(bt!==null)if(_t){if(Ct)if(v.layerUpdates.size>0){let Ot=Qh(Q.width,Q.height,v.format,v.type);for(let Et of v.layerUpdates){let ie=Q.data.subarray(Et*Ot/Q.data.BYTES_PER_ELEMENT,(Et+1)*Ot/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Et,Q.width,Q.height,1,bt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,rt.depth,bt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,D,Q.width,Q.height,rt.depth,0,Q.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,rt.depth,bt,Rt,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,D,Q.width,Q.height,rt.depth,0,bt,Rt,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{_t&&wt&&e.texStorage2D(n.TEXTURE_2D,$t,D,ut[0].width,ut[0].height);for(let ft=0,ne=ut.length;ft<ne;ft++)Q=ut[ft],v.format!==ai?bt!==null?_t?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,bt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,D,Q.width,Q.height,0,Q.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,bt,Rt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,D,Q.width,Q.height,0,bt,Rt,Q.data)}else if(v.isDataArrayTexture)if(_t){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,D,rt.width,rt.height,rt.depth),Ct)if(v.layerUpdates.size>0){let ft=Qh(rt.width,rt.height,v.format,v.type);for(let ne of v.layerUpdates){let Ot=rt.data.subarray(ne*ft/rt.data.BYTES_PER_ELEMENT,(ne+1)*ft/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,rt.width,rt.height,1,bt,Rt,Ot)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,Rt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,rt.width,rt.height,rt.depth,0,bt,Rt,rt.data);else if(v.isData3DTexture)_t?(wt&&e.texStorage3D(n.TEXTURE_3D,$t,D,rt.width,rt.height,rt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,Rt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,D,rt.width,rt.height,rt.depth,0,bt,Rt,rt.data);else if(v.isFramebufferTexture){if(wt)if(_t)e.texStorage2D(n.TEXTURE_2D,$t,D,rt.width,rt.height);else{let ft=rt.width,ne=rt.height;for(let Ot=0;Ot<$t;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,D,ft,ne,0,bt,Rt,null),ft>>=1,ne>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ft){ft.appendChild(rt),d.add(v),ft.onpaint=ie=>{let Ve=ie.changedElements;for(let hn of d)Ve.includes(hn.image)&&(hn.needsUpdate=!0)},ft.requestPaint();return}let ne;try{ne=ft.getElementImageDefaultSize(rt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ft.requestPaint();return}let Ot=Math.ceil(ne.width),Et=Math.ceil(ne.height);if(Ot===0||Et===0)return;(wt||R.__width!==Ot||R.__height!==Et)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,Et,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ot,R.__height=Et),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,rt,{width:Ot,height:Et}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(_t&&wt){let ft=jt(ut[0]);e.texStorage2D(n.TEXTURE_2D,$t,D,ft.width,ft.height)}for(let ft=0,ne=ut.length;ft<ne;ft++)Q=ut[ft],_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,bt,Rt,Q):e.texImage2D(n.TEXTURE_2D,ft,D,bt,Rt,Q);v.generateMipmaps=!1}else if(_t){if(wt){let ft=jt(rt);e.texStorage2D(n.TEXTURE_2D,$t,D,ft.width,ft.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Rt,rt)}else e.texImage2D(n.TEXTURE_2D,0,D,bt,Rt,rt);A(v)&&v.mipmapsAutoUpdate===!0&&b(pt),Tt.__version=Mt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Lt(R,v,Z){if(v.image.length!==6)return;let pt=de(R,v),ot=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);let Mt=i.get(ot);if(ot.version!==Mt.__version||pt===!0){e.activeTexture(n.TEXTURE0+Z);let Tt=_e.getPrimaries(_e.workingColorSpace),it=v.colorSpace===Gi?null:_e.getPrimaries(v.colorSpace),rt=v.colorSpace===Gi||Tt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let bt=v.isCompressedTexture||v.image[0].isCompressedTexture,Rt=v.image[0]&&v.image[0].isDataTexture,D=[];for(let Et=0;Et<6;Et++)!bt&&!Rt?D[Et]=y(v.image[Et],!0,s.maxCubemapSize):D[Et]=Rt?v.image[Et].image:v.image[Et],D[Et]=Xt(v,D[Et]);let Q=D[0],ut=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),wt=T(v.internalFormat,ut,_t,v.normalized,v.colorSpace),Ct=v.isVideoTexture!==!0,$t=Mt.__version===void 0||pt===!0,ft=ot.dataReady,ne=w(v,Q);oe(n.TEXTURE_CUBE_MAP,v);let Ot;if(v.isDepthTexture){if(wt=x(v.format===wi,v.type),$t)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,Q.width,Q.height,0,ut,_t,null)}else if(bt){Ct&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,wt,Q.width,Q.height);for(let Et=0;Et<6;Et++){Ot=D[Et].mipmaps;for(let ie=0;ie<Ot.length;ie++){let Ve=Ot[ie];v.format!==ai?ut!==null?Ct?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie,0,0,Ve.width,Ve.height,ut,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie,wt,Ve.width,Ve.height,0,Ve.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie,0,0,Ve.width,Ve.height,ut,_t,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie,wt,Ve.width,Ve.height,0,ut,_t,Ve.data)}}}else{if(Ot=v.mipmaps,Ct&&$t){Ot.length>0&&ne++;let Et=jt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Rt){Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,D[Et].width,D[Et].height,ut,_t,D[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,D[Et].width,D[Et].height,0,ut,_t,D[Et].data);for(let ie=0;ie<Ot.length;ie++){let hn=Ot[ie].image[Et].image;Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie+1,0,0,hn.width,hn.height,ut,_t,hn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie+1,wt,hn.width,hn.height,0,ut,_t,hn.data)}}else{Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ut,_t,D[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,ut,_t,D[Et]);for(let ie=0;ie<Ot.length;ie++){let Ve=Ot[ie];Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie+1,0,0,ut,_t,Ve.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ie+1,wt,ut,_t,Ve.image[Et])}}}A(v)&&v.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Mt.__version=ot.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function vt(R,v,Z,pt,ot,Mt){let Tt=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),rt=T(Z.internalFormat,Tt,it,Z.normalized,Z.colorSpace),bt=i.get(v),Rt=i.get(Z);if(Rt.__renderTarget=v,!bt.__hasExternalTextures){let D=Math.max(1,v.width>>Mt),Q=Math.max(1,v.height>>Mt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,Mt,rt,D,Q,v.depth,0,Tt,it,null):e.texImage2D(ot,Mt,rt,D,Q,0,Tt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),yt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ot,Rt.__webglTexture,0,Ae(v)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ot,Rt.__webglTexture,Mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(R,v,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let pt=v.depthTexture,ot=pt&&pt.isDepthTexture?pt.type:null,Mt=x(v.stencilBuffer,ot),Tt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(v),Mt,v.width,v.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(v),Mt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,R)}else{let pt=v.textures;for(let ot=0;ot<pt.length;ot++){let Mt=pt[ot],Tt=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),rt=T(Mt.internalFormat,Tt,it,Mt.normalized,Mt.colorSpace);yt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(v),rt,v.width,v.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(v),rt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,rt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(R,v,Z){let pt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(v.depthTexture);ot.__renderTarget=v;let Mt=pt?v.depthTexture.image[0]:v.depthTexture.image;(!ot.__webglTexture||Mt.width!==v.width||Mt.height!==v.height)&&(Mt.width=v.width,Mt.height=v.height,v.depthTexture.needsUpdate=!0),pt?mt(v.depthTexture,0):At(v.depthTexture,0);let Tt=ot.__webglTexture,it=Ae(v),rt=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,bt=v.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===yi)yt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,rt,Tt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,bt,rt,Tt,0);else if(v.depthTexture.format===wi)yt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,rt,Tt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,bt,rt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(R){let v=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let pt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),pt){let ot=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,pt.removeEventListener("dispose",ot)};pt.addEventListener("dispose",ot),v.__depthDisposeCallback=ot}v.__boundDepthTexture=pt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(Z)for(let pt=0;pt<6;pt++)Gt(v.__webglFramebuffer[pt],R,pt);else R.texture.mipmaps.length>0?Gt(v.__webglFramebuffer[0],R,0):Gt(v.__webglFramebuffer,R,0);else if(Z){v.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[pt]),v.__webglDepthbuffer[pt]===void 0)v.__webglDepthbuffer[pt]=n.createRenderbuffer(),te(v.__webglDepthbuffer[pt],R,!1);else{let ot=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),te(v.__webglDepthbuffer,R,!1);else{let ot=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(R,v,Z){let pt=i.get(R);v!==void 0&&vt(pt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Wt(R)}function ee(R){let v=R.texture,Z=i.get(R),pt=i.get(v);R.addEventListener("dispose",q),U(R);let ot=R.textures,Mt=R.isWebGLCubeRenderTarget===!0,Tt=ot.length>1;if(Tt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=v.version,a.memory.textures++),Mt){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(v.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let rt=0;rt<v.mipmaps.length;rt++)Z.__webglFramebuffer[it][rt]=n.createFramebuffer()}else Z.__webglFramebuffer[it]=n.createFramebuffer()}else{if(v.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<v.mipmaps.length;it++)Z.__webglFramebuffer[it]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let it=0,rt=ot.length;it<rt;it++){let bt=i.get(ot[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let rt=ot[it];Z.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let bt=r.convert(rt.format,rt.colorSpace),Rt=r.convert(rt.type),D=T(rt.internalFormat,bt,Rt,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),Q=Ae(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,D,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),te(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),oe(n.TEXTURE_CUBE_MAP,v);for(let it=0;it<6;it++)if(v.mipmaps.length>0)for(let rt=0;rt<v.mipmaps.length;rt++)vt(Z.__webglFramebuffer[it][rt],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else vt(Z.__webglFramebuffer[it],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);A(v)?b(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let it=0,rt=ot.length;it<rt;it++){let bt=ot[it],Rt=i.get(bt),D=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,Rt.__webglTexture),oe(D,bt),vt(Z.__webglFramebuffer,R,bt,n.COLOR_ATTACHMENT0+it,D,0),A(bt)&&b(D)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,pt.__webglTexture),oe(it,v),v.mipmaps.length>0)for(let rt=0;rt<v.mipmaps.length;rt++)vt(Z.__webglFramebuffer[rt],R,v,n.COLOR_ATTACHMENT0,it,rt);else vt(Z.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,it,0);A(v)?b(it):v.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Wt(R)}function z(R){let v=R.textures;for(let Z=0,pt=v.length;Z<pt;Z++){let ot=v[Z];if(A(ot)&&ot.mipmapsAutoUpdate===!0){let Mt=C(R),Tt=i.get(ot).__webglTexture;e.bindTexture(Mt,Tt),b(Mt),e.unbindTexture()}}}let Ue=[];function le(R){if(R.samples>0){if(yt(R)===!1){let v=R.textures,Z=R.width,pt=R.height,ot=n.COLOR_BUFFER_BIT,Mt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(R),it=v.length>1;if(it)for(let bt=0;bt<v.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<v.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Rt=i.get(v[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,Z,pt,0,0,Z,pt,ot,n.NEAREST),l===!0&&(Ue.length=0,Ue.push(n.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ue.push(Mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<v.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Rt=i.get(v[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ae(R){return Math.min(s.maxSamples,R.samples)}function yt(R){let v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Xt(R,v){let Z=R.colorSpace,pt=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==ha&&Z!==Gi&&(_e.getTransfer(Z)===Re?(pt!==ai||ot!==Pn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",Z)),v}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=ct,this.getTextureUnits=St,this.setTextureUnits=Dt,this.setTexture2D=At,this.setTexture2DArray=Ut,this.setTexture3D=kt,this.setTextureCube=mt,this.rebindTextures=qt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=yt,this.dispose=K}function uv(n,t){function e(i,s=Gi){let r,a=_e.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===zh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===ai)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===Ll)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===ds)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Va||i===Ha||i===Wa||i===Xa)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Bl||i===kl||i===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===$a||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gl||i===Vl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$a)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===lc||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===uc||i===qa||i===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xn({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends ei{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,M=typeof XRWebGLBinding<"u",g=new cu,p={},y=e.getContextAttributes(),A=null,b=null,C=[],T=[],x=new dt,w=null,U=null,I=new mn;I.viewport=new Le;let H=new mn;H.viewport=new Le;let q=[I,H],V=new El,Y=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let At=C[nt];return At===void 0&&(At=new xr,C[nt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(nt){let At=C[nt];return At===void 0&&(At=new xr,C[nt]=At),At.getGripSpace()},this.getHand=function(nt){let At=C[nt];return At===void 0&&(At=new xr,C[nt]=At),At.getHandSpace()};function st(nt){let At=T.indexOf(nt.inputSource);if(At===-1)return;let Ut=C[At];Ut!==void 0&&(Ut.update(nt.inputSource,nt.frame,c||a),Ut.dispatchEvent({type:nt.type,data:nt.inputSource}))}function J(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",lt);for(let nt=0;nt<C.length;nt++){let At=T[nt];At!==null&&(T[nt]=null,C[nt].disconnect(At))}Y=null,K=null,g.reset();for(let nt in p)delete p[nt];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,b=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),U!==null){let nt=U.camera;nt.fov=U.fov,nt.zoom=U.zoom,nt.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",J),s.addEventListener("inputsourceschange",lt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,kt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=y.stencil?wi:yi,kt=y.stencil?Us:si);let Vt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Un(u.textureWidth,u.textureHeight,{format:ai,type:Pn,depthTexture:new Oi(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Un(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function lt(nt){for(let At=0;At<nt.removed.length;At++){let Ut=nt.removed[At],kt=T.indexOf(Ut);kt>=0&&(T[kt]=null,C[kt].disconnect(Ut))}for(let At=0;At<nt.added.length;At++){let Ut=nt.added[At],kt=T.indexOf(Ut);if(kt===-1){for(let Vt=0;Vt<C.length;Vt++)if(Vt>=T.length){T.push(Ut),kt=Vt;break}else if(T[Vt]===null){T[Vt]=Ut,kt=Vt;break}if(kt===-1)break}let mt=C[kt];mt&&mt.connect(Ut)}}function j(nt,At){At===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(At.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let At=nt.near,Ut=nt.far;g.texture!==null&&(g.depthNear>0&&(At=g.depthNear),g.depthFar>0&&(Ut=g.depthFar)),V.near=H.near=I.near=At,V.far=H.far=I.far=Ut,(Y!==V.near||K!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),Y=V.near,K=V.far),V.layers.mask=nt.layers.mask|6,I.layers.mask=V.layers.mask&-5,H.layers.mask=V.layers.mask&-3;let kt=nt.parent,mt=V.cameras;j(V,kt);for(let Vt=0;Vt<mt.length;Vt++)j(mt[Vt],kt);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&nt.isPerspectiveCamera&&(U={camera:nt,fov:nt.fov,zoom:nt.zoom}),ct(nt,V,kt)};function ct(nt,At,Ut){Ut===null?nt.matrix.copy(At.matrixWorld):(nt.matrix.copy(Ut.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(At.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(At.projectionMatrix),nt.projectionMatrixInverse.copy(At.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=mr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(nt){return p[nt]};let St=null;function Dt(nt,At){if(h=At.getViewerPose(c||a),m=At,h!==null){let Ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let kt=!1;Ut.length!==V.cameras.length&&(V.cameras.length=0,kt=!0);for(let Ht=0;Ht<Ut.length;Ht++){let oe=Ut[Ht],de=null;if(f!==null)de=f.getViewport(oe);else{let gt=d.getViewSubImage(u,oe);de=gt.viewport,Ht===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let at=q[Ht];at===void 0&&(at=new mn,at.layers.enable(Ht),at.viewport=new Le,q[Ht]=at),at.matrix.fromArray(oe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(oe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(de.x,de.y,de.width,de.height),Ht===0&&(V.matrix.copy(at.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),kt===!0&&V.cameras.push(at)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=i.getBinding();let Ht=d.getDepthInformation(Ut[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Ht=0;Ht<Ut.length;Ht++){let oe=Ut[Ht].camera;if(oe){let de=p[oe];de||(de=new ya,p[oe]=de);let at=d.getCameraImage(oe);de.sourceTexture=at}}}}for(let Ut=0;Ut<C.length;Ut++){let kt=T[Ut],mt=C[Ut];kt!==null&&mt!==void 0&&mt.update(kt,At,c||a)}St&&St(nt,At),At.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:At}),m=null}let Qt=new Hf;Qt.setAnimationLoop(Dt),this.setAnimationLoop=function(nt){St=nt},this.dispose=function(){}}},pv=new be,Qf=new se;Qf.set(-1,0,0,0,1,0,0,0,1);function mv(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Jh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),A=y.envMap,b=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gv(n,t,e,i){let s={},r={};function a(y,A){let b=A.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,A){let b=s[y.id];b===void 0&&(m(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let C=A.program;i.updateUBOMapping(y,C);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let A=n.createBuffer(),b=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,C),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],b=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,x=b.length;T<x;T++){let w=b[T];if(Array.isArray(w))for(let U=0,I=w.length;U<I;U++)h(w[U],T,U,C);else h(w,T,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,A,b,C){if(u(y,A,b,C)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let U=0;U<x.length;U++){let I=x[U],H=M(I,!0);d(I,y.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function d(y,A,b){typeof y=="number"||typeof y=="boolean"?A[b]=y:y.isMatrix3?(A[b]=y.elements[0],A[b+1]=y.elements[1],A[b+2]=y.elements[2],A[b+3]=0,A[b+4]=y.elements[3],A[b+5]=y.elements[4],A[b+6]=y.elements[5],A[b+7]=0,A[b+8]=y.elements[6],A[b+9]=y.elements[7],A[b+10]=y.elements[8],A[b+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-b),b):y.toArray(A,b)}function u(y,A,b,C){let T=y.value,x=A+"_"+b;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let w=C[x],U=!1;for(let I=0;I<T.length;I++)f(T[I],w,I)===!0&&(U=!0);return U}return f(T,C,x)}function f(y,A,b){if(A[b]===void 0)return typeof y=="number"||typeof y=="boolean"?A[b]=y:ArrayBuffer.isView(y)?A[b]=y.slice():A[b]=y.clone(),!0;{let C=A[b];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return A[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function m(y){let A=y.uniforms,b=0,C=16;for(let x=0,w=A.length;x<w;x++){let U=Array.isArray(A[x])?A[x]:[A[x]];for(let I=0,H=U.length;I<H;I++){let q=U[I],V=Array.isArray(q.value)?q.value:[q.value],Y=Array.isArray(A[x])||Array.isArray(q.value),K=b;for(let J=0,lt=V.length;J<lt;J++){let j=V[J],ct=M(j,Y),St=b%C,Dt=St%ct.boundary,Qt=St+Dt;b+=Dt,Qt!==0&&C-Qt<ct.storage&&(b+=C-Qt),J===0&&(K=b),b+=ct.storage}let st=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new st((b-K)/Float32Array.BYTES_PER_ELEMENT),q.__offset=K}}let T=b%C;return T>0&&(b+=C-T),y.__size=b,y.__cache={},this}function M(y,A){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let A=y.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function xv(){return Ti===null&&(Ti=new ma(_v,16,16,ds,ri),Ti.name="DFG_LUT",Ti.minFilter=Mn,Ti.magFilter=Mn,Ti.wrapS=gi,Ti.wrapT=gi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var _c=class{constructor(t={}){let{canvas:e=lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let M=f,g=new Set([Fl,Ul,Nl]),p=new Set([Pn,si,Ir,Us,Il,Dl]),y=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],w=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,H=!1,q=null,V=null,Y=null,K=null;this._outputColorSpace=yn;let st=0,J=0,lt=null,j=-1,ct=null,St=new Le,Dt=new Le,Qt=null,nt=new Jt(0),At=0,Ut=e.width,kt=e.height,mt=1,Vt=null,Ie=null,Ht=new Le(0,0,Ut,kt),oe=new Le(0,0,Ut,kt),de=!1,at=new is,gt=new al,xt=!1,Lt=!1,vt=new be,te=new O,Gt=new Le,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ee(){return lt===null?mt:1}let z=i;function Ue(_,E){return e.getContext(_,E)}let le,Ae,yt,Fe,Xt,jt,R,v,Z,pt,ot,Mt,Tt,it,rt,bt,Rt,D,Q,ut,_t,wt,Ct;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Et,!1),z===null){let E="webgl2";if(z=Ue(E,_),z===null)throw Ue(E)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(_){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Yt("WebGLRenderer: "+_.message),_}function $t(){le=new Cx(z),le.init(),_t=new uv(z,le),Ae=new xx(z,le,t,_t),yt=new cv(z,le),Ae.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),V=z.createFramebuffer(),Y=z.createFramebuffer(),K=z.createFramebuffer(),Fe=new Dx(z),Xt=new Zy,jt=new hv(z,le,yt,Xt,Ae,_t,Fe),R=new Rx(I),v=new Ig(z),wt=new gx(z,v),Z=new Px(z,v,Fe,wt),pt=new Nx(z,Z,v,wt,Fe),D=new Lx(z,Ae,jt),rt=new yx(Xt),ot=new Yy(I,R,le,Ae,wt,rt),Mt=new mv(I,Xt),Tt=new Ky,it=new iv(le),Rt=new mx(I,R,yt,pt,m,l),bt=new lv(I,pt,Ae),Ct=new gv(z,Fe,Ae,yt),Q=new _x(z,le,Fe),ut=new Ix(z,le,Fe),Fe.programs=ot.programs,I.capabilities=Ae,I.extensions=le,I.properties=Xt,I.renderLists=Tt,I.shadowMap=bt,I.state=yt,I.info=Fe}M!==Pn&&(U=new Fx(M,e.width,e.height,o,s,r));let ft=new hu(I,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=le.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=le.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(_){_===void 0||_===mt||(mt=_,this.setSize(Ut,kt,!1))},this.getSize=function(_){return _.set(Ut,kt)},this.setSize=function(_,E,N=!0){if(ft.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=_,kt=E,e.width=Math.floor(_*mt),e.height=Math.floor(E*mt),N===!0&&(e.style.width=_+"px",e.style.height=E+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,_,E)},this.getDrawingBufferSize=function(_){return _.set(Ut*mt,kt*mt).floor()},this.setDrawingBufferSize=function(_,E,N){Ut=_,kt=E,mt=N,e.width=Math.floor(_*N),e.height=Math.floor(E*N),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,_,E)},this.setEffects=function(_){if(M===Pn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let E=0;E<_.length;E++)if(_[E].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(St)},this.getViewport=function(_){return _.copy(Ht)},this.setViewport=function(_,E,N,F){_.isVector4?Ht.set(_.x,_.y,_.z,_.w):Ht.set(_,E,N,F),yt.viewport(St.copy(Ht).multiplyScalar(ee()).round())},this.getScissor=function(_){return _.copy(oe)},this.setScissor=function(_,E,N,F){_.isVector4?oe.set(_.x,_.y,_.z,_.w):oe.set(_,E,N,F),yt.scissor(Dt.copy(oe).multiplyScalar(ee()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(_){yt.setScissorTest(de=_)},this.setOpaqueSort=function(_){Vt=_},this.setTransparentSort=function(_){Ie=_},this.getClearColor=function(_){return _.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(_=!0,E=!0,N=!0){let F=0;if(_){let G=!1;if(lt!==null){let et=lt.texture.format;G=g.has(et)}if(G){let et=lt.texture.type,X=p.has(et),tt=Rt.getClearColor(),ht=Rt.getClearAlpha(),Nt=tt.r,zt=tt.g,me=tt.b;X?(y[0]=Nt,y[1]=zt,y[2]=me,y[3]=ht,z.clearBufferuiv(z.COLOR,0,y)):(A[0]=Nt,A[1]=zt,A[2]=me,A[3]=ht,z.clearBufferiv(z.COLOR,0,A))}else F|=z.COLOR_BUFFER_BIT}E&&(F|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(F|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&z.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),q=_},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),U!==null&&U.dispose(),Rt.dispose(),Tt.dispose(),it.dispose(),jt.dispose(),Xt.dispose(),R.dispose(),pt.dispose(),Z.dispose(),wt.dispose(),Ct.dispose(),ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",$n),ft.removeEventListener("sessionend",lo),qn.stop()};function ne(_){_.preventDefault(),$h("WebGLRenderer: Context Lost."),H=!0}function Ot(){$h("WebGLRenderer: Context Restored."),H=!1;let _=Fe.autoReset,E=bt.enabled,N=bt.autoUpdate,F=bt.needsUpdate,G=bt.type;$t(),Fe.autoReset=_,bt.enabled=E,bt.autoUpdate=N,bt.needsUpdate=F,bt.type=G}function Et(_){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ie(_){let E=_.target;E.removeEventListener("dispose",ie),Ve(E)}function Ve(_){hn(_),Xt.remove(_)}function hn(_){let E=Xt.get(_).programs;E!==void 0&&(E.forEach(function(N){ot.releaseProgram(N)}),(_.isShaderMaterial||_.isNodeMaterial)&&ot.releaseShaderCache(_))}this.renderBufferDirect=function(_,E,N,F,G,et){E===null&&(E=Wt);let X=G.isMesh&&G.matrixWorld.determinantAffine()<0,tt=B(_,E,N,F,G);yt.setMaterial(F,X);let ht=N.index,Nt=1;if(F.wireframe===!0){if(ht=Z.getWireframeAttribute(N),ht===void 0)return;Nt=2}let zt=N.drawRange,me=N.attributes.position,Ft=zt.start*Nt,re=(zt.start+zt.count)*Nt;et!==null&&(Ft=Math.max(Ft,et.start*Nt),re=Math.min(re,(et.start+et.count)*Nt)),ht!==null?(Ft=Math.max(Ft,0),re=Math.min(re,ht.count)):me!=null&&(Ft=Math.max(Ft,0),re=Math.min(re,me.count));let Oe=re-Ft;if(Oe<0||Oe===1/0)return;wt.setup(G,F,tt,N,ht);let De,Ee=Q;if(ht!==null&&(De=v.get(ht),Ee=ut,Ee.setIndex(De)),G.isMesh)F.wireframe===!0?(yt.setLineWidth(F.wireframeLinewidth*ee()),Ee.setMode(z.LINES)):Ee.setMode(z.TRIANGLES);else if(G.isLine){let Je=F.linewidth;Je===void 0&&(Je=1),yt.setLineWidth(Je*ee()),G.isLineSegments?Ee.setMode(z.LINES):G.isLineLoop?Ee.setMode(z.LINE_LOOP):Ee.setMode(z.LINE_STRIP)}else G.isPoints?Ee.setMode(z.POINTS):G.isSprite&&Ee.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Je=G._multiDrawStarts,Bt=G._multiDrawCounts,xn=G._multiDrawCount,Se=ht?v.get(ht).bytesPerElement:1,ms=Xt.get(F).currentProgram.getUniforms();for(let un=0;un<xn;un++)ms.setValue(z,"_gl_DrawID",un),Ee.render(Je[un]/Se,Bt[un])}else if(G.isInstancedMesh)Ee.renderInstances(Ft,Oe,G.count);else if(N.isInstancedBufferGeometry){let Je=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Bt=Math.min(N.instanceCount,Je);Ee.renderInstances(Ft,Oe,Bt)}else Ee.render(Ft,Oe)};function ci(_,E,N,F){q!==null&&_.isNodeMaterial&&q.setObject(F,_),xt===!0&&rt.setState(_,N,!1),_.transparent===!0&&_.side===Tn&&_.forceSinglePass===!1?(_.side=on,_.needsUpdate=!0,Ri(_,E,F),_.side=hs,_.needsUpdate=!0,Ri(_,E,F),_.side=Tn):Ri(_,E,F)}this.compile=function(_,E,N=null){N===null&&(N=_),q!==null&&q.renderStart(_,E,N),T=it.get(N),T.init(E),w.push(T),N.traverseVisible(function(G){G.isLight&&G.layers.test(E.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),_!==N&&_.traverseVisible(function(G){G.isLight&&G.layers.test(E.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),Lt=this.localClippingEnabled,xt=rt.init(this.clippingPlanes,Lt),xt===!0&&rt.setGlobalState(this.clippingPlanes,E),q!==null&&bt.render(T.state.shadowsArray,N,E);let F=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let et=G.material;if(et)if(Array.isArray(et))for(let X=0;X<et.length;X++){let tt=et[X];ci(tt,N,E,G),F.add(tt)}else ci(et,N,E,G),F.add(et)}),T=w.pop(),q!==null&&q.renderEnd(),F},this.compileAsync=function(_,E,N=null){let F=this.compile(_,E,N);return new Promise(G=>{function et(){if(F.forEach(function(X){let ht=Xt.get(X).currentProgram;(ht===void 0||ht.isReady())&&F.delete(X)}),F.size===0){G(_);return}setTimeout(et,10)}le.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Hs=null;function Ws(_){Hs&&Hs(_)}function $n(){qn.stop()}function lo(){qn.start()}let qn=new Hf;qn.setAnimationLoop(Ws),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(_){Hs=_,ft.setAnimationLoop(_),_===null?qn.stop():qn.start()},ft.addEventListener("sessionstart",$n),ft.addEventListener("sessionend",lo),this.render=function(_,E){if(E!==void 0&&E.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;q!==null&&q.renderStart(_,E);let N=ft.enabled===!0&&ft.isPresenting===!0,F=U!==null&&(lt===null||N)&&U.begin(I,lt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(E),E=ft.getCamera()),_.isScene===!0&&_.onBeforeRender(I,_,E,lt),T=it.get(_,w.length),T.init(E),T.state.textureUnits=jt.getTextureUnits(),w.push(T),vt.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),E.isArrayCamera?gt.setFromArrayCamera(E):at.setFromProjectionMatrix(vt,Hn,E.reversedDepth),Lt=this.localClippingEnabled,xt=rt.init(this.clippingPlanes,Lt),C=Tt.get(_,x.length),C.init(),x.push(C),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let X=I.xr.getDepthSensingMesh();X!==null&&qi(X,E,-1/0,I.sortObjects)}qi(_,E,0,I.sortObjects),C.finish(),q!==null&&q.updateLights(T.state.lightsArray),I.sortObjects===!0&&C.sort(Vt,Ie),qt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,qt&&Rt.addToRenderList(C,_),this.info.autoReset===!0&&this.info.reset(),xt===!0&&rt.beginShadows();let G=T.state.shadowsArray;if(bt.render(G,_,E),xt===!0&&rt.endShadows(),(F&&U.hasRenderPass())===!1){let X=C.opaque,tt=C.transmissive;if(T.setupLights(),E.isArrayCamera){let ht=E.cameras;if(tt.length>0)for(let Nt=0,zt=ht.length;Nt<zt;Nt++){let me=ht[Nt];$r(X,tt,_,me)}qt&&Rt.render(_);for(let Nt=0,zt=ht.length;Nt<zt;Nt++){let me=ht[Nt];Ei(C,_,me,me.viewport)}}else tt.length>0&&$r(X,tt,_,E),qt&&Rt.render(_),Ei(C,_,E)}lt!==null&&J===0&&(jt.updateMultisampleRenderTarget(lt),jt.updateRenderTargetMipmap(lt)),F&&U.end(I),_.isScene===!0&&_.onAfterRender(I,_,E),wt.resetDefaultState(),j=-1,ct=null,w.pop(),w.length>0?(T=w[w.length-1],jt.setTextureUnits(T.state.textureUnits),xt===!0&&rt.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,q!==null&&q.renderEnd()};function qi(_,E,N,F){if(_.visible===!1)return;if(_.layers.test(E.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(E);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let X=E.isArrayCamera?gt:at;if(!_.frustumCulled||_.intersectsFrustum(X)){F&&Gt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(vt);let tt=pt.update(_),ht=_.material;ht.visible&&C.push(_,tt,ht,N,Gt.z,null,E)}}else if(_.isMesh||_.isLine||_.isPoints){let X=E.isArrayCamera?gt:at;if(!_.frustumCulled||_.intersectsFrustum(X)){let tt=pt.update(_),ht=_.material;if(F&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Gt.copy(_.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),Gt.copy(tt.boundingSphere.center)),Gt.applyMatrix4(_.matrixWorld).applyMatrix4(vt)),Array.isArray(ht)){let Nt=tt.groups;for(let zt=0,me=Nt.length;zt<me;zt++){let Ft=Nt[zt],re=ht[Ft.materialIndex];re&&re.visible&&C.push(_,tt,re,N,Gt.z,Ft,E)}}else ht.visible&&C.push(_,tt,ht,N,Gt.z,null,E)}}}let et=_.children;for(let X=0,tt=et.length;X<tt;X++)qi(et[X],E,N,F)}function Ei(_,E,N,F){let{opaque:G,transmissive:et,transparent:X}=_;T.setupLightsView(N),xt===!0&&rt.setGlobalState(I.clippingPlanes,N),F&&yt.viewport(St.copy(F)),G.length>0&&hi(G,E,N),et.length>0&&hi(et,E,N),X.length>0&&hi(X,E,N),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function $r(_,E,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let Ft=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new Un(1,1,{generateMipmaps:!0,type:Ft?ri:Pn,minFilter:Ns,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let et=T.state.transmissionRenderTarget[F.id],X=F.viewport||St;et.setSize(X.z*I.transmissionResolutionScale,X.w*I.transmissionResolutionScale);let tt=I.getRenderTarget(),ht=I.getActiveCubeFace(),Nt=I.getActiveMipmapLevel();I.setRenderTarget(et),I.getClearColor(nt),At=I.getClearAlpha(),At<1&&I.setClearColor(16777215,.5),I.clear(),qt&&Rt.render(N);let zt=I.toneMapping;I.toneMapping=Si;let me=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),xt===!0&&rt.setGlobalState(I.clippingPlanes,F),hi(_,N,F),jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let re=0,Oe=E.length;re<Oe;re++){let De=E[re],{object:Ee,geometry:Je,material:Bt,group:xn}=De;if(Bt.side===Tn&&Ee.layers.test(F.layers)){let Se=Bt.side;Bt.side=on,Bt.needsUpdate=!0,qr(Ee,N,F,Je,Bt,xn),Bt.side=Se,Bt.needsUpdate=!0,Ft=!0}}Ft===!0&&(jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et))}I.setRenderTarget(tt,ht,Nt),I.setClearColor(nt,At),me!==void 0&&(F.viewport=me),I.toneMapping=zt}function hi(_,E,N){let F=E.isScene===!0?E.overrideMaterial:null;for(let G=0,et=_.length;G<et;G++){let X=_[G],{object:tt,geometry:ht,group:Nt}=X,zt=X.material;zt.allowOverride===!0&&F!==null&&(zt=F),tt.layers.test(N.layers)&&qr(tt,E,N,ht,zt,Nt)}}function qr(_,E,N,F,G,et){q!==null&&G.isNodeMaterial&&q.setObject(_,G),_.onBeforeRender(I,E,N,F,G,et),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(I,E,N,F,_,et),G.transparent===!0&&G.side===Tn&&G.forceSinglePass===!1?(G.side=on,G.needsUpdate=!0,I.renderBufferDirect(N,E,F,G,_,et),G.side=hs,G.needsUpdate=!0,I.renderBufferDirect(N,E,F,G,_,et),G.side=Tn):I.renderBufferDirect(N,E,F,G,_,et),_.onAfterRender(I,E,N,F,G,et)}function Yr(_){let E=0;for(let N of _)N.texture!==null&&E++;return E}function Ri(_,E,N){E.isScene!==!0&&(E=Wt);let F=Xt.get(_),G=T.state.lights,et=T.state.shadowsArray,X=G.state.version,tt=ot.getParameters(_,G.state,et,E,N,T.state.lightProbeGridArray),ht=ot.getProgramCacheKey(tt),Nt=F.programs;F.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,F.fog=E.fog;let zt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;F.envMap=R.get(_.envMap||F.environment,zt),F.envMapRotation=F.environment!==null&&_.envMap===null?E.environmentRotation:_.envMapRotation,Nt===void 0&&(_.addEventListener("dispose",ie),Nt=new Map,F.programs=Nt,F.programVariants=new Map);let me=Nt.get(ht);if(me!==void 0){if(F.currentProgram===me&&F.lightsStateVersion===X)return L(_,tt),me}else tt.uniforms=ot.getUniforms(_),q!==null&&_.isNodeMaterial&&q.build(_,N,tt),_.onBeforeCompile(tt,I),me=ot.acquireProgram(tt,ht),Nt.set(ht,me),F.uniforms=tt.uniforms;let Ft=F.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ft.clippingPlanes=rt.uniform),L(_,tt),F.needsLights=W(_),F.lightsStateVersion=X,F.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.sunLights.value=G.state.sun,Ft.sunLightShadows.value=G.state.sunShadow,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.sunShadowMatrix.value=G.state.sunShadowMatrix,Ft.sunShadowCascade.value=G.state.sunShadowCascade,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),F.numLightProbeGrids=Yr(T.state.lightProbeGridArray),F.currentProgram=me,F.uniformsList=null,me}function Dc(_,E,N,F,G){let et=Xt.get(_),X=et.currentProgram.id+","+F+","+G,tt=et.programVariants.get(X);return tt===void 0?(tt=Ri(_,E,N),et.programVariants.set(X,tt)):(et.currentProgram=tt,et.uniformsList=null,et.outputColorSpace=F,et.toneMapping=G),tt}function S(_){if(_.uniformsList===null){let E=_.currentProgram.getUniforms();_.uniformsList=Dr.seqWithValue(E.seq,_.uniforms)}return _.uniformsList}function L(_,E){let N=Xt.get(_);N.outputColorSpace=E.outputColorSpace,N.batching=E.batching,N.batchingColor=E.batchingColor,N.instancing=E.instancing,N.instancingColor=E.instancingColor,N.instancingMorph=E.instancingMorph,N.skinning=E.skinning,N.morphTargets=E.morphTargets,N.morphNormals=E.morphNormals,N.morphColors=E.morphColors,N.morphTargetsCount=E.morphTargetsCount,N.numClippingPlanes=E.numClippingPlanes,N.numIntersection=E.numClipIntersection,N.vertexAlphas=E.vertexAlphas,N.vertexTangents=E.vertexTangents,N.toneMapping=E.toneMapping}function B(_,E,N,F,G){E.isScene!==!0&&(E=Wt),jt.resetTextureUnits();let et=E.fog,X=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?E.environment:null,tt=lt===null?I.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_e.workingColorSpace,ht=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Nt=R.get(F.envMap||X,ht),zt=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,me=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ft=!!N.morphAttributes.position,re=!!N.morphAttributes.normal,Oe=!!N.morphAttributes.color,De=Si;F.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(De=I.toneMapping);let Ee=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Je=Ee!==void 0?Ee.length:0,Bt=Xt.get(F),xn=T.state.lights;if(xt===!0&&(Lt===!0||_!==ct)){let Be=_===ct&&F.id===j;rt.setState(F,_,Be)}let Se=!1,ms=!1;F.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==xn.state.version||G.isBatchedMesh&&Bt.batching===!1||!G.isBatchedMesh&&Bt.batching===!0||G.isBatchedMesh&&Bt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Bt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Bt.instancing===!1||!G.isInstancedMesh&&Bt.instancing===!0||G.isSkinnedMesh&&Bt.skinning===!1||!G.isSkinnedMesh&&Bt.skinning===!0||G.isInstancedMesh&&Bt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Bt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Bt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Bt.instancingMorph===!1&&G.morphTexture!==null||Bt.envMap!==Nt||F.fog===!0&&Bt.fog!==et||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==rt.numPlanes||Bt.numIntersection!==rt.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==me||Bt.morphTargets!==Ft||Bt.morphNormals!==re||Bt.morphColors!==Oe||Bt.morphTargetsCount!==Je||Bt.numLightProbeGrids!==Yr(T.state.lightProbeGridArray)?Se=!0:(Bt.outputColorSpace!==tt||Bt.toneMapping!==De)&&(ms=!0):(Se=!0,Bt.__version=F.version);let un=Bt.currentProgram;(Se===!0||ms===!0)&&(un=ms===!0?Dc(F,E,G,tt,De):Ri(F,E,G),q&&F.isNodeMaterial&&q.onUpdateProgram(F,un,Bt));let co=!1,Yi=!1,gs=!1,ye=un.getUniforms(),sn=Bt.uniforms;if(yt.useProgram(un.program)&&(co=!0,Yi=!0,gs=!0),F.id!==j&&(j=F.id,Yi=!0),co||ct!==_){yt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",_.projectionMatrix),ye.setValue(z,"viewMatrix",_.matrixWorldInverse);let Ke=ye.map.cameraPosition;Ke!==void 0&&Ke.setValue(z,te.setFromMatrixPosition(_.matrixWorld)),Ae.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ye.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),ct!==_&&(ct=_,Yi=!0,gs=!0)}if(Bt.needsLights&&(xn.state.sunShadowMap.length>0&&ye.setValue(z,"sunShadowMap",xn.state.sunShadowMap,jt),xn.state.directionalShadowMap.length>0&&ye.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,jt),xn.state.spotShadowMap.length>0&&ye.setValue(z,"spotShadowMap",xn.state.spotShadowMap,jt),xn.state.pointShadowMap.length>0&&ye.setValue(z,"pointShadowMap",xn.state.pointShadowMap,jt)),G.isSkinnedMesh){ye.setOptional(z,G,"bindMatrix"),ye.setOptional(z,G,"bindMatrixInverse");let Be=G.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ye.setValue(z,"boneTexture",Be.boneTexture,jt))}G.isBatchedMesh&&(ye.setOptional(z,G,"batchingTexture"),ye.setValue(z,"batchingTexture",G._matricesTexture,jt),ye.setOptional(z,G,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",G._indirectTexture,jt),ye.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",G._colorsTexture,jt));let Yn=N.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&D.update(G,N,un),(Yi||Bt.receiveShadow!==G.receiveShadow)&&(Bt.receiveShadow=G.receiveShadow,ye.setValue(z,"receiveShadow",G.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&E.environment!==null&&(sn.envMapIntensity.value=E.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=xv()),Yi){if(ye.setValue(z,"toneMappingExposure",I.toneMappingExposure),Bt.needsLights&&k(sn,gs),et&&F.fog===!0&&Mt.refreshFogUniforms(sn,et),Mt.refreshMaterialUniforms(sn,F,mt,kt,T.state.transmissionRenderTarget[_.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Be=b,Ke=0;for(let ui of T.state.lightProbeGridArray)ui.texture!==null&&(Be.textures[Ke]=ui.texture,Be.min[Ke]=ui.boundingBox.min,Be.max[Ke]=ui.boundingBox.max,Be.resolution[Ke]=ui.resolution,Be.intensity[Ke]=ui.intensity,Ke++);for(let ui in Be)Be[ui].length=Ke;sn.probesSH.value=Be.textures,sn.probesMin.value=Be.min,sn.probesMax.value=Be.max,sn.probesResolution.value=Be.resolution,sn.probesIntensity.value=Be.intensity}Dr.upload(z,S(Bt),sn,jt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Dr.upload(z,S(Bt),sn,jt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ye.setValue(z,"center",G.center),ye.setValue(z,"modelViewMatrix",G.modelViewMatrix),ye.setValue(z,"normalMatrix",G.normalMatrix),ye.setValue(z,"modelMatrix",G.matrixWorld),F.uniformsGroups!==void 0){let Be=F.uniformsGroups;for(let Ke=0,ui=Be.length;Ke<ui;Ke++){let Pu=Be[Ke];Ct.update(Pu,un),Ct.bind(Pu,un)}}return un}function k(_,E){_.ambientLightColor.needsUpdate=E,_.sunLights.needsUpdate=E,_.sunLightShadows.needsUpdate=E,_.directionalLights.needsUpdate=E,_.directionalLightShadows.needsUpdate=E,_.pointLights.needsUpdate=E,_.pointLightShadows.needsUpdate=E,_.spotLights.needsUpdate=E,_.spotLightShadows.needsUpdate=E,_.rectAreaLights.needsUpdate=E,_.hemisphereLights.needsUpdate=E}function W(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(_,E,N){let F=Xt.get(_);F.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Xt.get(_.texture).__webglTexture=E,Xt.get(_.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:N,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,E){let N=Xt.get(_);N.__webglFramebuffer=E,N.__useDefaultFramebuffer=E===void 0},this.setRenderTarget=function(_,E=0,N=0){lt=_,st=E,J=N;let F=null,G=!1,et=!1;if(_){let tt=Xt.get(_);if(tt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,tt.__webglFramebuffer),St.copy(_.viewport),Dt.copy(_.scissor),Qt=_.scissorTest,yt.viewport(St),yt.scissor(Dt),yt.setScissorTest(Qt),j=-1;return}else if(tt.__webglFramebuffer===void 0)jt.setupRenderTarget(_);else if(tt.__hasExternalTextures)jt.rebindTextures(_,Xt.get(_.texture).__webglTexture,Xt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let zt=_.depthTexture;if(tt.__boundDepthTexture!==zt){if(zt!==null&&Xt.has(zt)&&(_.width!==zt.image.width||_.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(_)}}let ht=_.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(et=!0);let Nt=Xt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Nt[E])?F=Nt[E][N]:F=Nt[E],G=!0):_.samples>0&&jt.useMultisampledRTT(_)===!1?F=Xt.get(_).__webglMultisampledFramebuffer:Array.isArray(Nt)?F=Nt[N]:F=Nt,St.copy(_.viewport),Dt.copy(_.scissor),Qt=_.scissorTest}else St.copy(Ht).multiplyScalar(mt).round(),Dt.copy(oe).multiplyScalar(mt).round(),Qt=de;if(N!==0&&(F=V),yt.bindFramebuffer(z.FRAMEBUFFER,F)&&yt.drawBuffers(_,F),yt.viewport(St),yt.scissor(Dt),yt.setScissorTest(Qt),G){let tt=Xt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+E,tt.__webglTexture,N)}else if(et){let tt=E;for(let ht=0;ht<_.textures.length;ht++){let Nt=Xt.get(_.textures[ht]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ht,Nt.__webglTexture,N,tt)}}else if(_!==null&&N!==0){let tt=Xt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tt.__webglTexture,N)}j=-1};function $(_){let E=Xt.get(_);return(E.__readFormat!==_.format||E.__readType!==_.type)&&(E.__readFormat=_.format,E.__readType=_.type,E.__formatReadable=Ae.textureFormatReadable(_.format),E.__typeReadable=Ae.textureTypeReadable(_.type)),E}this.readRenderTargetPixels=function(_,E,N,F,G,et,X,tt=0){if(!(_&&_.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Xt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&X!==void 0&&(ht=ht[X]),Array.isArray(ht)&&(ht=ht[0]),ht){let Nt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,ht);try{let zt=_.textures[tt],me=zt.format,Ft=zt.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+tt);let re=$(zt);if(re.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}E>=0&&E<=_.width-F&&N>=0&&N<=_.height-G&&z.readPixels(E,N,F,G,_t.convert(me),_t.convert(Ft),et)}finally{yt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(_,E,N,F,G,et,X,tt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Xt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&X!==void 0&&(ht=ht[X]),Array.isArray(ht)&&(ht=ht[0]),ht)if(E>=0&&E<=_.width-F&&N>=0&&N<=_.height-G){let Nt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,ht);let zt=_.textures[tt],me=zt.format,Ft=zt.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+tt);let re=$(zt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,et.byteLength,z.STREAM_READ),z.readPixels(E,N,F,G,_t.convert(me),_t.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let De=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hf(z,De,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Oe),z.deleteSync(De),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,E=null,N=0){let F=Math.pow(2,-N),G=Math.floor(_.image.width*F),et=Math.floor(_.image.height*F),X=E!==null?E.x:0,tt=E!==null?E.y:0;jt.setTexture2D(_,0),yt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,N,0,0,X,tt,G,et),yt.unbindTexture()},this.copyTextureToTexture=function(_,E,N=null,F=null,G=0,et=0){let X,tt,ht,Nt,zt,me,Ft,re,Oe,De=_.isCompressedTexture?_.mipmaps[et]:_.image;if(N!==null)X=N.max.x-N.min.x,tt=N.max.y-N.min.y,ht=N.isBox3?N.max.z-N.min.z:1,Nt=N.min.x,zt=N.min.y,me=N.isBox3?N.min.z:0;else{let ye=Math.pow(2,-G);X=Math.floor(_.width*ye),tt=Math.floor(_.height*ye),_.isDataArrayTexture?ht=De.depth:_.isData3DTexture?ht=Math.floor(De.depth*ye):ht=1,Nt=0,zt=0,me=0}F!==null?(Ft=F.x,re=F.y,Oe=F.z):(Ft=0,re=0,Oe=0);let Ee=_t.convert(E.format),Je=_t.convert(E.type),Bt;E.isData3DTexture?(jt.setTexture3D(E,0),Bt=z.TEXTURE_3D):E.isDataArrayTexture||E.isCompressedArrayTexture?(jt.setTexture2DArray(E,0),Bt=z.TEXTURE_2D_ARRAY):(jt.setTexture2D(E,0),Bt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,E.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,E.unpackAlignment);let xn=yt.getParameter(z.UNPACK_ROW_LENGTH),Se=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),ms=yt.getParameter(z.UNPACK_SKIP_PIXELS),un=yt.getParameter(z.UNPACK_SKIP_ROWS),co=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Nt),yt.pixelStorei(z.UNPACK_SKIP_ROWS,zt),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,me);let Yi=_.isDataArrayTexture||_.isData3DTexture,gs=E.isDataArrayTexture||E.isData3DTexture;if(_.isDepthTexture){let ye=Xt.get(_),sn=Xt.get(E),Yn=Xt.get(ye.__renderTarget),Be=Xt.get(sn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Yn.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ke=0;Ke<ht;Ke++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(_).__webglTexture,G,me+Ke),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,et,Oe+Ke)),z.blitFramebuffer(Nt,zt,Nt+X,zt+tt,Ft,re,Ft+X,re+tt,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||Xt.has(_)){let ye=Xt.get(_),sn=Xt.get(E);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Y),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,K);for(let Yn=0;Yn<ht;Yn++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,G,me+Yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,G),gs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,et,Oe+Yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,et),G!==0?z.blitFramebuffer(Nt,zt,Nt+X,zt+tt,Ft,re,Ft+X,re+tt,z.COLOR_BUFFER_BIT,z.NEAREST):gs?z.copyTexSubImage3D(Bt,et,Ft,re,Oe+Yn,Nt,zt,X,tt):z.copyTexSubImage2D(Bt,et,Ft,re,Nt,zt,X,tt);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else gs?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(Bt,et,Ft,re,Oe,X,tt,ht,Ee,Je,De.data):E.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,et,Ft,re,Oe,De.width,De.height,ht,Ee,De.data):z.texSubImage3D(Bt,et,Ft,re,Oe,X,tt,ht,Ee,Je,De):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,et,Ft,re,X,tt,Ee,Je,De.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,et,Ft,re,De.width,De.height,Ee,De.data):z.texSubImage2D(z.TEXTURE_2D,et,Ft,re,X,tt,Ee,Je,De);yt.pixelStorei(z.UNPACK_ROW_LENGTH,xn),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,ms),yt.pixelStorei(z.UNPACK_SKIP_ROWS,un),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,co),et===0&&E.generateMipmaps===!0&&E.mipmapsAutoUpdate===!0&&z.generateMipmap(Bt),yt.unbindTexture()},this.initRenderTarget=function(_){Xt.get(_).__webglFramebuffer===void 0&&jt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?jt.setTextureCube(_,0):_.isData3DTexture?jt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?jt.setTexture2DArray(_,0):jt.setTexture2D(_,0),yt.unbindTexture()},this.resetState=function(){st=0,J=0,lt=null,yt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var ep={type:"change"},du={type:"start"},ip={type:"end"},vc=new ns,np=new vn,yv=Math.cos(70*Vi.DEG2RAD),en=new O,In=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uu=1e-6,Mc=class extends Ba{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new an,this._lastTargetPosition=new O,this._quat=new an().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new O,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new O,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mv.bind(this),this._onPointerDown=vv.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Cv.bind(this),this._onMouseWheel=Tv.bind(this),this._onKeyDown=Av.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Rv.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=wv.bind(this),this._interceptControlDown=Pv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ep),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=In:i>Math.PI&&(i-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=en.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(vc.origin.copy(this.object.position),vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vc.direction))<yv?this.object.lookAt(this.target):(np.setFromNormalAndCoplanarPoint(this.object.up,this.target),vc.intersectPlane(np,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uu||this._lastTargetPosition.distanceToSquared(this.target)>uu?(this.dispatchEvent(ep),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function vv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function bv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ip),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Te.DOLLY;break;case ls.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Te.ROTATE}break;case ls.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(du)}function wv(n){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Tv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(n.preventDefault(),this.dispatchEvent(du),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ip))}function Av(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ev(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1){this.state=Te.NONE;break}this._handleTouchStartRotate(n),this.state=Te.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1){this.state=Te.NONE;break}this._handleTouchStartPan(n),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Te.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(du)}function Rv(n){switch(this._trackPointer(n),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Te.NONE}}function Cv(n){this.enabled!==!1&&n.preventDefault()}function Pv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var bc=class extends Ts{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Cn;t.deleteAttribute("uv");let e=new wn({side:on}),i=new wn,s=new Ps(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ve(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new As(t,i,6),o=new je;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ve(t,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ve(t,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ve(t,Fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ve(t,Fr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new ve(t,Fr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new ve(t,Fr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fr(n){return new Pa({color:0,emissive:16777215,emissiveIntensity:n})}function rp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=sp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][u]);let m=sp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function sp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new qe(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let M=h.getComponent(u,m);o.setComponent(u+d,m,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Dv=new Float64Array(1),l1=new Int32Array(Dv.buffer);var _n=[{emb:"\u05DE\u05D2\u05D3\u05DC",c:12071466,css:"#c8443a",d:10889760,d2:15773770},{emb:"\u05D0\u05DC\u05D5\u05DF",c:3112262,css:"#3f9a5a",d:2916424,d2:14278794},{emb:"\u05E0\u05E5",c:2842536,css:"#4a86d4",d:2777773,d2:12574962},{emb:"\u05E1\u05D5\u05E1",c:8011676,css:"#a066c4",d:7158418,d2:15185886}];function fu(n,t=256,e=1){let i=document.createElement("canvas");i.width=i.height=t,n(i.getContext("2d"),t);let s=new Es(i);return s.wrapS=s.wrapT=es,s.repeat.set(e,e),s.colorSpace=yn,s.anisotropy=4,s}var pu=(n,t,e,i)=>{let s=n.getImageData(0,0,t,t);for(let r=0;r<s.data.length;r+=4){let a=(Math.random()-.5)*e+i;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}n.putImageData(s,0,0)},lp=n=>fu((t,e)=>{t.fillStyle="#d8d0c8",t.fillRect(0,0,e,e);for(let i=0;i<90;i++){let s=Math.random()*e;t.strokeStyle=`rgba(60,35,20,${Math.random()*.3})`,t.lineWidth=.5+Math.random()*2,t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(e*.3,s+Math.random()*14-7,e*.6,s+Math.random()*14-7,e,s),t.stroke()}pu(t,e,16,0)},256,n),ap=fu((n,t)=>{n.fillStyle="#cfcfcf",n.fillRect(0,0,t,t);for(let e=0;e<8;e++)for(let i=-1;i<5;i++){let s=t/4,r=t/8,a=190+Math.random()*55|0;n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(i*s+e%2*s/2+1.5,e*r+1.5,s-3,r-3)}pu(n,t,34,0)}),Or=fu((n,t)=>{n.fillStyle="#e4e4e4",n.fillRect(0,0,t,t),pu(n,t,44,0)}),Hi=n=>new wn({vertexColors:!0,...n}),wc={wood:Hi({map:lp(1),roughness:.72}),stone:Hi({map:ap,bumpMap:ap,bumpScale:.6,roughness:.92}),rock:Hi({map:Or,bumpMap:Or,bumpScale:1.2,roughness:.95,flatShading:!0}),metal:Hi({map:Or,metalness:.85,roughness:.34}),gold:Hi({metalness:1,roughness:.24}),cloth:Hi({map:Or,roughness:1,side:Tn}),paint:Hi({roughness:.5}),leaf:Hi({map:Or,roughness:.95,flatShading:!0}),scale:Hi({bumpMap:Or,bumpScale:1.5,roughness:.42,metalness:.12}),glow:new Fi({vertexColors:!0})},Tc=new wn({map:lp(3),color:5913126,roughness:.55}),Sc=new Jt,Lv=new be,Nv=new an,Uv=new Wn,Fv=new O,op=new O,xe=class{constructor(){this.p={}}add(t,e,i,s=0,r=0,a=0,o=[0,0,0],l=1){let c=e.index?e.toNonIndexed():e.clone();for(let u of Object.keys(c.attributes))["position","normal","uv"].includes(u)||c.deleteAttribute(u);let h=c.attributes.position.count,d=new Float32Array(h*3);Sc.set(i);for(let u=0;u<h;u++){let f=1+(Math.random()-.5)*.02;d[u*3]=Sc.r*f,d[u*3+1]=Sc.g*f,d[u*3+2]=Sc.b*f}return c.setAttribute("color",new qe(d,3)),c.attributes.uv||c.setAttribute("uv",new qe(new Float32Array(h*2),2)),c.applyMatrix4(Lv.compose(Fv.set(s,r,a),Nv.setFromEuler(Uv.set(...o)),Array.isArray(l)?op.set(...l):op.set(l,l,l))),(this.p[t]??=[]).push(c),this}geo(){return Object.fromEntries(Object.entries(this.p).map(([t,e])=>[t,rp(e)]))}build(){return Qa(this.geo())}};function Qa(n,t=!0){let e=new rn;for(let i in n){let s=new ve(n[i],wc[i]);s.castShadow=t&&i!=="glow",s.receiveShadow=i!=="glow",e.add(s)}return e}var he=(n,t,e)=>new Cn(n,t,e),ge=(n,t,e,i=10)=>new Sn(n,t,e,i),nn=(n,t,e=10)=>new ss(n,t,e),Me=(n,t=12,e=9)=>new ni(n,t,e),Bn=(n,t=0)=>new Cs(n,t),mu=(n,t,e)=>{let i=new ki;i.moveTo(-n/2,0),i.lineTo(0,t),i.lineTo(n/2,0),i.closePath();let s=new Tr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s};function oi(n,t,e=26,i=10){let s=new Sr(n.map(h=>new O(...h))),r=s.computeFrenetFrames(e),a=[],o=[],l=[];for(let h=0;h<=e;h++){let d=h/e,u=s.getPoint(d),f=d*(t.length-1),m=Math.min(t.length-2,Math.floor(f)),M=Vi.lerp(t[m],t[m+1],Vi.smoothstep(f-m,0,1));for(let g=0;g<=i;g++){let p=g/i*Math.PI*2,y=Math.cos(p)*M,A=Math.sin(p)*M;if(a.push(u.x+y*r.normals[h].x+A*r.binormals[h].x,u.y+y*r.normals[h].y+A*r.binormals[h].y,u.z+y*r.normals[h].z+A*r.binormals[h].z),l.push(g/i*2,d*6),h<e&&g<i){let b=h*(i+1)+g;o.push(b,b+1,b+i+1,b+1,b+i+2,b+i+1)}}}let c=new Ge;return c.setAttribute("position",new fe(a,3)),c.setAttribute("uv",new fe(l,2)),c.setIndex(o),c.computeVertexNormals(),c}var Ov={},ln=(n,t)=>Qa(Ov[n]??=t().geo()),Bv=[0,11565637,12170924,8885414],kv=[0,"wood","stone","stone"],zv=[0,9062954,5073528,3096408],cp=(n,t)=>ln(n+t,()=>{let e=new xe,i=Bv[t],s=kv[t],r=zv[t],a=t===3?"gold":"wood",o=t===3?15909194:7029795,l=16767370;if(e.add("stone",ge(1.02,1.1,.14,16),11117715,0,.07),n==="warehouse"){let c=.62+t*.12;e.add(s,he(1.25,c,.95),i,0,.14+c/2).add("wood",mu(1.5,.5,1.15),r,0,.14+c,0,[0,Math.PI/2,0]).add("wood",he(.42,.5,.05),5912608,0,.4,.49).add(a,he(.5,.06,.07),o,0,.67,.5);for(let h=0;h<t;h++)e.add("wood",he(.24,.24,.24),12618318,.62+h%2*.22,.26+(h>1?.24:0),.52-h%2*.2,[0,h,0]);t>1&&e.add("stone",ge(.2,.22,c+.5),i,-.62,.14+(c+.5)/2,-.3).add("wood",nn(.28,.34),r,-.62,c+.8,-.3)}else if(n==="mine")e.add("rock",Bn(.78,1),8221800,-.05,.42,-.25,[.3,.5,0],[1,.85+t*.12,.8]).add("rock",Bn(.45,1),9142901,.55,.3,-.2).add("wood",he(.1,.62,.1),7029795,-.25,.42,.42).add("wood",he(.1,.62,.1),7029795,.25,.42,.42).add("wood",he(.72,.1,.14),8147504,0,.76,.42).add("paint",he(.42,.56,.06),1380623,0,.4,.38),e.add("metal",he(.05,.03,.7),8028812,-.1,.16,.72).add("metal",he(.05,.03,.7),8028812,.1,.16,.72).add("metal",he(.3,.2,.34),5858159,0,.3,.72).add("rock",Bn(.13),t===3?15909194:t===2?11122630:10129280,0,.43,.72),t>1&&e.add("stone",ge(.17,.2,.9),12170924,-.68,.55,.1).add("wood",nn(.26,.3),r,-.68,1.13,.1),t>2&&e.add("gold",Bn(.12),15909194,.5,.68,.1).add("gold",Bn(.09),15909194,.28,.95,-.1).add("glow",Me(.06),l,0,.66,.52);else if(n==="market"){for(let c=0;c<1+t;c++){let h=(c-t/2)*.85,d=Math.sin(h)*.62,u=Math.cos(h)*.55-.25;e.add("wood",he(.5,.24,.34),10119740,d,.27,u,[0,h,0]);for(let f of[-.22,.22])e.add("wood",ge(.02,.02,.6,5),7029795,d+Math.cos(h)*f,.44,u-Math.sin(h)*f);for(let f=0;f<4;f++)e.add("cloth",he(.14,.03,.46),f%2?15985364:[12729134,3112330,14194222,8011676][c],d+Math.cos(h)*(f-1.5)*.14,.75,u-Math.sin(h)*(f-1.5)*.14,[.25,h,0]);for(let f=0;f<4;f++)e.add("paint",Me(.055,7,5),[12597547,15051067,7317583,14250030][(f+c)%4],d+Math.cos(h)*(f-1.5)*.11,.43,u-Math.sin(h)*(f-1.5)*.11)}e.add(s,ge(.24,.28,.3+t*.3,8),i,0,.29+t*.15,-.55).add(a,Me(.12),o,0,.52+t*.3,-.55)}else if(n==="academy"){let c=.7+t*.22;e.add(s,ge(.55,.6,c,8),i,0,.14+c/2).add(s,ge(.38,.42,.4,8),i,0,c+.32).add(t===3?"gold":"wood",new ni(.42,14,8,0,6.3,0,1.6),t===3?15909194:r,0,c+.5).add(a,ge(.02,.02,.3,5),o,0,c+1.05);for(let h=0;h<5;h++){let d=h*1.256;e.add("glow",he(.1,.2,.03),l,Math.sin(d)*.565,.5,Math.cos(d)*.565,[0,d,0])}e.add("paint",he(.34,.05,.24),16183260,.55,.2,.55,[0,.6,0]).add("paint",he(.3,.05,.2),10238770,.55,.25,.55,[0,.9,0])}else if(n==="treasury"){let c=.5+t*.14;e.add(s,ge(.68,.74,c,6),i,0,.14+c/2).add(t===1?"wood":"metal",nn(.82,.5,6),t===1?r:5202552,0,.39+c).add(t===1?"metal":"gold",ge(.22,.22,.08,14),t===1?9082016:15909194,0,.44,.62,[Math.PI/2,0,0]);for(let h=0;h<4+t*5;h++)e.add("gold",ge(.075,.075,.03,10),15909194,.6+Math.random()*.3,.16+h*.012,.35+Math.random()*.35,[Math.random()*.4,0,Math.random()*.4]);t>2&&e.add("gold",Bn(.14),16765534,0,.75+c,0)}else{let c=.8+t*.3;e.add(s,he(.95,c,.85),i,0,.14+c/2);for(let[h,d]of[[-.52,-.46],[.52,-.46],[-.52,.46],[.52,.46]].slice(0,t===1?2:4))e.add(s,ge(.21,.25,c+.35,9),i,h,.14+(c+.35)/2,d).add("wood",nn(.3,.5,9),r,h,c+.72,d).add(a,Me(.045),o,h,c+.99,d);for(let h=0;h<4;h++)e.add(s,he(.16,.14,.86),i,-.36+h*.24,c+.2);e.add("wood",he(.32,.46,.05),4927004,0,.37,.44).add("glow",he(.09,.2,.02),l,-.25,c*.75,.44).add("glow",he(.09,.2,.02),l,.25,c*.75,.44),t>2&&e.add(s,ge(.24,.28,.9,9),i,0,c+.55).add("gold",nn(.34,.6,9),15909194,0,c+1.28)}return e}),hp=()=>ln("plot",()=>{let n=new xe;n.add("stone",ge(.98,1.04,.08,16),10260338,0,.04);for(let[t,e]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])n.add("wood",ge(.03,.04,.34,5),9068344,t,.2,e);for(let t of[0,1,2,3])n.add("cloth",he(1.2,.015,.015),15260864,Math.sin(t*Math.PI/2)*.6,.3,Math.cos(t*Math.PI/2)*.6,[0,t*Math.PI/2,0]);return n}),Wi=n=>ln("r"+n,()=>{let t=new xe;if(n==="wood")t.add("wood",ge(.1,.1,.5,9),10512952,0,.1,.1,[0,0,1.57]).add("wood",ge(.1,.1,.5,9),9658415,0,.1,-.1,[0,0,1.57]).add("wood",ge(.1,.1,.5,9),11368e3,0,.27,0,[0,0,1.57]);else if(n==="stone")t.add("rock",Bn(.2,0),10988978,-.06,.15,0,[.3,.2,0]).add("rock",Bn(.13,0),9410204,.16,.1,.08);else if(n==="iron"){let e=he(.42,.12,.17);t.add("metal",e,8230836,0,.07,.1).add("metal",e,8230836,0,.07,-.1).add("metal",e,9217730,0,.2,0)}else t.add("paint",Me(.2,12,8),13865023,0,.13,0,[0,0,0],[1.25,.7,.8]).add("paint",he(.03,.02,.22),15781776,-.09,.27,0,[0,.5,0]).add("paint",he(.03,.02,.22),15781776,.06,.27,0,[0,.5,0]);return t}),gu=()=>ln("coin",()=>new xe().add("gold",ge(.14,.14,.035,18),16106577).add("gold",new ii(.12,.015,5,18),16768646,0,.02,0,[1.57,0,0]));function to(n,t){let e=n+t,i=ln("b"+e,()=>{let a=new xe,o=n==="soldier";return a.add(o?"metal":"cloth",ge(.085,.135,.3,9),o?10135220:t,0,.33).add("cloth",ge(.137,.15,.08,9),t,0,.2).add("paint",Me(.095,12,9),15317389,0,.57),o?a.add("metal",new ni(.108,12,7,0,6.3,0,1.55),12108751,0,.59).add("cloth",nn(.035,.15,6),t,0,.74).add("wood",ge(.012,.012,.8,5),8016432,.17,.4,.05).add("metal",nn(.035,.13,6),14015974,.17,.86,.05).add("paint",ge(.12,.12,.03,14),t,-.16,.34,.06,[1.57,0,.5]).add("gold",Me(.03,7,5),15909194,-.17,.34,.085):a.add("cloth",nn(.13,.1,10),n==="worker"?14268518:8079914,0,.67).add("paint",Me(.04,6,5),15317389,.13,.34,.05).add("paint",Me(.04,6,5),15317389,-.13,.34,.05),a}),s=new rn;s.add(i);let r=[-1,1].map(a=>{let o=ln("leg",()=>new xe().add("cloth",ge(.04,.045,.2,6),4863784,0,-.1));return o.position.set(a*.06,.2,0),s.add(o),o});return s.userData.walk=(a,o)=>{let l=o?Math.sin(a*15)*.75:0;r[0].rotation.x=l,r[1].rotation.x=-l,i.position.y=o?Math.abs(Math.sin(a*15))*.045:0,i.rotation.x=o?.13:0},s}function _u(n,t){let{d:e,d2:i}=_n[t],s=new rn,r="d"+n+t;if(!n)return s.add(ln(r,()=>{let m=new xe().add("scale",Me(.42,18,14),i,0,.5,0,[0,0,0],[1,1.32,1]);for(let M=0;M<12;M++){let g=M*2.4,p=-.7+M*.125,y=Math.sqrt(1-p*p);m.add("scale",Me(.085,7,5),e,Math.cos(g)*y*.39,.5+p*.52,Math.sin(g)*y*.39)}return m})),s.userData.anim=m=>{let M=Math.max(0,Math.sin(m*.9)-.8)*5;s.rotation.z=Math.sin(m*22)*.07*M},s;let a=n>1,o=n===3,l=new Jt(e).multiplyScalar(.6).getHex(),c=o?16106577:15392708,h=o?"gold":"paint",d=ln(r+"b",()=>{let m=new xe;m.add("scale",oi(a?[[0,.95,.95],[0,.75,.35],[0,.7,-.3],[0,.5,-1],[.25,.22,-1.7],[.75,.12,-2.1]]:[[0,.75,.45],[0,.5,.15],[0,.45,-.25],[.1,.25,-.7],[.35,.12,-1]],a?[.2,.34,.4,.24,.11,.02]:[.2,.34,.33,.14,.02]),e),m.add("scale",Me(1,14,10),i,0,a?.62:.42,a?.12:0,[a?.1:.3,0,0],a?[.3,.33,.55]:[.27,.3,.3]);for(let g of[-1,1])for(let p of a?[.4,-.4]:[.18,-.22]){let y=a?.62:.36;m.add("scale",oi([[g*.2,y,p],[g*.36,y*.55,p+.1],[g*.32,.05,p-.02]],a?[.18,.12,.07]:[.13,.1,.07],10,8),e).add("scale",Me(.1,8,6),l,g*.32,.05,p+.06,[0,0,0],[1,.55,1.5])}let M=a?12:5;for(let g=0;g<M;g++){let p=g/M;m.add(h,nn(.055*(1.4-p),.2*(1.5-p)*(o?1.4:1),5),c,0,a?1.1-p*.8-Math.max(0,.15-p):.82-p*.55,a?.55-p*1.75:.1-p*.75,[-.5,0,0])}return m}),u=new rn;u.add(ln(r+"h",()=>{let m=new xe,M=a?1:1.12;a&&m.add("scale",oi([[0,-.55,-.18],[0,-.2,.06],[0,.05,.06]],[.2,.16,.15],10,9),e),m.add("scale",Me(.23*M,14,10),e,0,.08,.1,[0,0,0],[.95,.85,1.1]).add("scale",Me(.16,12,8),e,0,.02,.36,[.1,0,0],[.85,.55,1.35]).add("scale",Me(.14,10,7),i,0,-.05,.3,[0,0,0],[.8,.35,1.3]);for(let g of[-1,1])m.add("paint",Me(a?.06:.085,9,7),16774084,g*.15,.15,.22).add("paint",Me(a?.032:.05,7,6),1709072,g*.175,.155,.265).add(h,oi([[g*.1,.22,0],[g*.17,.4,-.12],[g*.15,.55,-.32]].map(p=>a?p:[p[0],.22+(p[1]-.22)*.5,p[2]*.5]),o?[.075,.05,.008]:[.055,.035,.008],8,6),c).add("paint",Me(.022,5,4),2758418,g*.055,.07,.545);return o&&m.add("gold",nn(.05,.3,5),c,0,.36,.02,[-.35,0,0]),m})),u.position.set(0,a?1.42:.92,a?1.1:.5),s.add(d,u);let f=[-1,1].map(m=>{let M=new rn;return M.add(ln(r+"w"+m,()=>{let g=new xe,p=a?o?2:1.6:.6,y=new ki;y.moveTo(0,.1),y.quadraticCurveTo(p*.4,p*.32,p,p*.16),y.quadraticCurveTo(p*.82,-p*.06,p*.78,-p*.36),y.quadraticCurveTo(p*.6,-p*.16,p*.48,-p*.42),y.quadraticCurveTo(p*.3,-p*.18,p*.16,-p*.36),y.lineTo(0,-.12);let A=new Ca(y,10);A.rotateX(-Math.PI/2),m<0&&A.scale(-1,1,1),A.computeVertexNormals(),g.add("cloth",A,i);for(let[b,C]of[[p,-p*.16],[p*.78,p*.36],[p*.48,p*.42]])g.add("scale",oi([[0,0,0],[m*b*.5,.06,C*.3-p*.12],[m*b,0,C]],[.05,.035,.012],9,6),e);return g})),M.position.set(m*.16,a?.98:.66,a?.15:0),s.add(M),M});return s.userData.anim=(m,M)=>{let g=M?Math.sin(m*9)*.75:Math.sin(m*1.6)*.06;f.forEach((p,y)=>{let A=y?1:-1;p.rotation.z=A*(M?.15+g:.95+g),p.rotation.y=A*(M?0:-.35)}),u.rotation.y=M?0:Math.sin(m*.7)*.4,u.rotation.x=Math.sin(m*1.6)*.05,d.scale.y=1+Math.sin(m*1.6)*.012},s.scale.setScalar([0,.85,.85,1.12][n]),s.userData.mouth=u,s}var up=n=>{let t=_n[n].c,e=new xe,i=5.1,s=22;for(let r=0;r<s;r++){let a=r/s*Math.PI*2;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.2)continue;let l=Math.sin(a)*i,c=Math.cos(a)*i;e.add("stone",he(1.5,.62,.26),11906459,l,.28,c,[0,a,0]);for(let h of[-.5,0,.5])e.add("stone",he(.26,.16,.28),12893353,l+Math.cos(a)*h,.66,c-Math.sin(a)*h,[0,a,0]);r%4===2&&e.add("stone",ge(.36,.42,1.15,10),11182737,l,.5,c).add("cloth",nn(.5,.55,10),t,l,1.35,c).add("gold",Me(.05,7,5),15909194,l,1.65,c)}for(let r of[-1,1])e.add("stone",ge(.38,.44,1.45,10),11182737,r*.95,.7,i).add("cloth",nn(.52,.62,10),t,r*.95,1.72,i).add("gold",Me(.055,7,5),15909194,r*.95,2.06,i);return e.add("wood",he(1.3,.14,.3),7029795,0,1.15,i),e.build()},dp=()=>ln("nest",()=>{let n=new xe().add("rock",ge(1.15,1.5,.8,9),8747884,0,.3);for(let t=0;t<26;t++){let e=t/26*6.28;n.add("wood",ge(.035,.05,.8,5),t%3?9069112:11042378,Math.sin(e)*.88,.74+t%3*.08,Math.cos(e)*.88,[1.5,e+1.57+(t%5-2)*.14,0])}return n}),xu=n=>{let t=new xe;t.add("cloth",nn(.62,.8,6),n,-.75,.4,-.2).add("cloth",nn(.2,.28,6),15786688,-.75,.8,-.2);for(let e=0;e<7;e++)t.add("rock",Bn(.08),8222315,Math.sin(e*.9)*.28,.04,Math.cos(e*.9)*.28);for(let e=0;e<3;e++)t.add("wood",ge(.04,.05,.42,6),5912608,0,.1,0,[1.35,e*2.1,0]);return t.build()},fp=()=>ln("inf",()=>new xe().add("cloth",mu(.95,.7,1.1),16052196,0,0).add("cloth",he(.09,.34,.02),12729134,0,.3,.57).add("cloth",he(.28,.09,.02),12729134,0,.33,.572)),pp=n=>ln("horse"+n,()=>{let t=new xe().add("scale",Me(.2,10,8),n,0,.42,0,[0,0,0],[.8,.85,1.5]).add("scale",oi([[0,.5,.2],[0,.72,.34],[0,.78,.4]],[.11,.08,.08],8,8),n).add("scale",Me(.085,8,6),n,0,.76,.48,[.6,0,0],[.8,.8,1.6]).add("cloth",he(.03,.24,.16),2891028,0,.72,.27,[.6,0,0]).add("cloth",oi([[0,.5,-.28],[0,.4,-.38],[0,.2,-.38]],[.03,.05,.01],6,6),2891028);for(let[e,i]of[[-.09,.18],[.09,.18],[-.09,-.2],[.09,-.2]])t.add("scale",ge(.035,.03,.34,6),n,e,.17,i);return t}),mp=n=>{let t=new rn;t.add(new xe().add("wood",ge(.035,.05,1.9,6),7029795,0,.95).add("gold",Me(.07,8,6),15909194,0,1.94).build());let e=new xe().add("cloth",new bi(.75,.45,8,2),n,.4,1.65).build();t.add(e);let i=e.children[0].geometry.attributes.position,s=i.array.slice();return t.userData.anim=r=>{for(let a=0;a<i.count;a++)i.setZ(a,s[a*3+2]+Math.sin(r*5-s[a*3]*7)*.09*s[a*3]);i.needsUpdate=!0},t},Ac=n=>{let t=new xe;if(n==="pine")t.add("wood",ge(.06,.09,.4,6),7031342,0,.2).add("leaf",nn(.42,.7,7),3107644,0,.62).add("leaf",nn(.33,.6,7),3701317,0,.98).add("leaf",nn(.21,.5,7),4622930,0,1.32);else if(n==="palm"){t.add("wood",oi([[0,0,0],[.08,.6,0],[.24,1.15,0]],[.08,.055,.05],9,6),10122312);for(let e=0;e<7;e++){let i=e*.9;t.add("leaf",oi([[.24,1.15,0],[.24+Math.cos(i)*.35,1.28,Math.sin(i)*.35],[.24+Math.cos(i)*.65,1,Math.sin(i)*.65]],[.03,.07,.005],6,4),5216840)}}else t.add("wood",ge(.07,.1,.5,6),8017204,0,.25).add("leaf",Bn(.42,1),5937727,0,.82).add("leaf",Bn(.28,1),7122508,.26,.66,.1).add("leaf",Bn(.26,1),5213496,-.24,.7,-.1);return t.geo()},yu=(n,t)=>ln("house"+n+t,()=>new xe().add("stone",he(.7,.45,.55),n,0,.22).add("wood",mu(.72,.36,.82),t,0,.45,0,[0,Math.PI/2,0]).add("wood",he(.14,.26,.02),5912608,0,.14,.285).add("glow",he(.1,.1,.02),16767370,.2,.28,.285).add("stone",he(.1,.3,.1),10129280,.2,.72,-.12)),gp=()=>{let n=new rn;n.add(new xe().add("stone",ge(.34,.55,1.5,9),15327954,0,.75).add("wood",nn(.45,.5,9),10238770,0,1.74).add("wood",he(.2,.36,.03),5912608,0,.2,.53).build());let t=new xe;for(let i=0;i<4;i++){let s=i*Math.PI/2;t.add("wood",he(.05,1.15,.04),8016432,Math.sin(s)*.58,Math.cos(s)*.58,0,[0,0,-s]).add("cloth",he(.26,.85,.02),16051416,Math.sin(s)*.68+Math.cos(s)*.15,Math.cos(s)*.68-Math.sin(s)*.15,0,[0,0,-s])}let e=t.build();return e.position.set(0,1.45,.52),n.add(e),n.userData.blades=e,n},_p=()=>ln("sheep",()=>{let n=new xe().add("leaf",Bn(.2,1),16184040,0,.26,0,[0,0,0],[.9,.85,1.25]).add("paint",Me(.09,8,6),3813418,0,.32,.27,[.3,0,0],[.8,.9,1.2]);for(let[t,e]of[[-.08,.12],[.08,.12],[-.08,-.12],[.08,-.12]])n.add("paint",ge(.022,.022,.14,5),3813418,t,.07,e);return n}),xp=()=>ln("camel",()=>{let t=new xe().add("scale",Me(.22,10,8),13212251,0,.58,0,[0,0,0],[.8,.8,1.5]).add("scale",Me(.13,8,6),13212251,0,.78,0,[0,0,0],[.8,1.1,1]).add("scale",oi([[0,.58,.28],[0,.55,.45],[0,.85,.52],[0,.92,.56]],[.1,.07,.06,.07],10,7),13212251).add("scale",Me(.075,8,6),13212251,0,.92,.63,[.2,0,0],[.8,.8,1.5]).add("cloth",he(.36,.05,.3),12071466,0,.72,0);for(let[e,i]of[[-.1,.2],[.1,.2],[-.1,-.22],[.1,-.22]])t.add("scale",ge(.035,.03,.48,6),13212251,e,.24,i);return t}),yp=n=>{let t=new ki;t.moveTo(-.38,0),t.quadraticCurveTo(-.34,.9,0,1.25),t.quadraticCurveTo(.34,.9,.38,0),t.lineTo(.3,-.9),t.lineTo(-.3,-.9),t.closePath();let e=new Tr(t,{depth:.35,bevelEnabled:!1});e.rotateX(Math.PI/2);let i=new bi(.95,.85,6,4),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.22*(1-(s.getX(r)/.48)**2));return i.computeVertexNormals(),new xe().add("wood",e,8015404,0,.38,0).add("wood",he(.55,.22,.4),9396278,0,.45,-.65).add("wood",ge(.03,.045,1.7,6),7029795,0,1.15,.1).add("cloth",i,15985364,0,1.3,.12).add("cloth",he(.95,.14,.02),n,0,1.3,.36).add("cloth",nn(.09,.28,4),n,.12,2.02,.1,[0,0,-1.57]).build()},vp=()=>ln("whale",()=>new xe().add("scale",oi([[0,.05,1],[0,.15,.5],[0,.12,-.2],[0,.1,-.9],[0,.35,-1.4]],[.12,.48,.5,.2,.05],20,12),4023424).add("scale",Me(.4,12,8),14674412,0,-.08,.35,[0,0,0],[.9,.7,1.8]).add("scale",Me(.3,8,6),4023424,.2,.38,-1.5,[0,.5,.3],[1,.15,.5]).add("scale",Me(.3,8,6),4023424,-.2,.38,-1.5,[0,-.5,-.3],[1,.15,.5]).add("paint",Me(.04,6,5),1380623,.42,.2,.6).add("paint",Me(.04,6,5),1380623,-.42,.2,.6)),Mp=()=>{let n=new xe,t=12;for(let e=0;e<t;e++){let i=new ni(1,3,14,e/t*6.2832,6.2832/t);n.add("cloth",i,e%2?15315260:12071466,0,2.2,0,[0,0,0],[1,1.15,1])}for(let[e,i]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])n.add("wood",ge(.012,.012,.9,4),3811868,e*1.5,.8,i*1.5,[i*.6,0,-e*.6]);return n.add("wood",he(.46,.34,.46),11040834,0,.3).build()};var cn,eo,vu,Xi=!0;try{Xi=localStorage.getItem("dk-sound")!=="0"}catch{}function Sp(){Xi=!Xi;try{localStorage.setItem("dk-sound",Xi?"1":"0")}catch{}return Xi}function Br(){if(!cn){cn=new(window.AudioContext||window.webkitAudioContext),eo=cn.createGain(),eo.gain.value=.32,eo.connect(cn.destination),vu=cn.createBuffer(1,cn.sampleRate,cn.sampleRate);let n=vu.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}cn.state==="suspended"&&cn.resume()}function ze(n,t,{t:e=0,to:i=n,type:s="sine",v:r=.5}={}){let a=cn.createOscillator(),o=cn.createGain(),l=cn.currentTime+e;a.type=s,a.frequency.setValueAtTime(n,l),a.frequency.exponentialRampToValueAtTime(Math.max(20,i),l+t),o.gain.setValueAtTime(1e-4,l),o.gain.exponentialRampToValueAtTime(r,l+.012),o.gain.exponentialRampToValueAtTime(1e-4,l+t),a.connect(o).connect(eo),a.start(l),a.stop(l+t+.05)}function fs(n,t,{t:e=0,v:i=.5,to:s=t,q:r=1,type:a="bandpass"}={}){let o=cn.createBufferSource(),l=cn.createBiquadFilter(),c=cn.createGain(),h=cn.currentTime+e;o.buffer=vu,o.loop=!0,l.type=a,l.Q.value=r,l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(s,h+n),c.gain.setValueAtTime(i,h),c.gain.exponentialRampToValueAtTime(1e-4,h+n),o.connect(l).connect(c).connect(eo),o.start(h,Math.random()),o.stop(h+n)}var bp={coin:()=>{[1320,1760,2100].forEach((n,t)=>ze(n,.22,{t:t*.07,v:.22,type:"triangle"}))},pick:()=>ze(420,.1,{to:640,v:.22,type:"triangle"}),paper:()=>fs(.16,3800,{v:.18}),thud:()=>{ze(120,.25,{to:45,v:.8}),fs(.2,500,{v:.35})},roar:()=>{ze(150,.9,{to:62,type:"sawtooth",v:.3}),fs(.9,650,{to:200,v:.55,q:.8})},egg:()=>{ze(900,.07,{v:.2}),ze(1200,.07,{t:.1,v:.2})},fire:()=>fs(1,900,{to:300,v:.7,q:.5}),horn:()=>{ze(196,.5,{type:"sawtooth",v:.13}),ze(294,.5,{t:.12,type:"sawtooth",v:.12})},drum:()=>[0,.14,.28].forEach(n=>ze(110,.14,{t:n,to:60,v:.5})),clash:()=>[0,.13,.27,.42,.6].forEach((n,t)=>{fs(.09,5200,{t:n,v:.3,q:6}),ze(1900+t*210,.12,{t:n,v:.1,type:"square"})}),cheer:()=>[523,659,784].forEach((n,t)=>ze(n,.3,{t:t*.08,v:.22,type:"triangle"})),fail:()=>{ze(320,.28,{to:200,type:"triangle",v:.3}),ze(210,.4,{t:.2,to:130,type:"triangle",v:.3})},win:()=>[523,659,784,1047,784,1047].forEach((n,t)=>ze(n,.4,{t:t*.15,v:.28,type:"triangle"})),baa:()=>ze(430,.45,{to:360,type:"sawtooth",v:.1}),camel:()=>ze(140,.5,{to:105,type:"sawtooth",v:.2}),horse:()=>{ze(900,.5,{to:420,type:"sawtooth",v:.08}),fs(.4,1500,{v:.12})},whale:()=>ze(150,1.3,{to:330,v:.4}),boom:()=>{ze(90,.9,{to:28,v:1}),fs(.9,380,{v:.7,to:90})},whoosh:()=>fs(.7,500,{to:1900,v:.35}),hey:()=>{ze(520,.1,{v:.2,type:"triangle"}),ze(780,.16,{t:.1,v:.2,type:"triangle"})},drop:()=>ze(700,.12,{to:260,v:.2}),turn:()=>{ze(587,.16,{v:.25,type:"triangle"}),ze(880,.3,{t:.13,v:.25,type:"triangle"})},tap:()=>ze(500,.045,{v:.1,type:"triangle"})};function ue(n){Xi&&cn&&bp[n]&&bp[n]()}var ae=(n,t,e)=>new O(n,t,e),{lerp:zn,smoothstep:Ze,clamp:m1}=Vi,Kt=(n,t)=>n+Math.random()*(t-n),Tp=14.2,kr=-.25,kn=[0,Math.PI,Math.PI/2,-Math.PI/2],Gr=n=>ae(Math.sin(kn[n])*Tp,1.15,Math.cos(kn[n])*Tp),Vr=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Mu=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=Ze(n-e,0,1),r=Ze(t-i,0,1);return zn(zn(Vr(e,i),Vr(e+1,i),s),zn(Vr(e,i+1),Vr(e+1,i+1),s),r)},Bs=(n,t)=>Mu(n,t)*.55+Mu(n*2.1,t*2.1)*.3+Mu(n*4.3,t*4.3)*.15,Vv=[[13.4,13.4,6.4,5.2],[-13.6,13,3.4,5.4],[13,-13.6,3.6,5],[-13.4,-13.4,7.4,5.4]];function zr(n,t){let e=Math.hypot(n,t),i=23.5+(Bs(n*.22+9,t*.22)-.5)*5,s=zn(-1.5,.75,Ze(i-e,-1.2,2.2))+(Bs(n*.3,t*.3)-.5)*.8*Ze(i-e,0,4);for(let[a,o,l,c]of Vv){let h=Math.hypot(n-a,t-o)/c;h<1&&(s+=l*(1-h)**1.7*(.65+Bs(n*.55,t*.55)*.75))}let r=Math.abs(n+t*-.12-6.9-Math.sin(t*.3)*1);t<-3&&r<1.7&&(s=zn(-.75,s,Ze(r,.45,1.7)));for(let a=0;a<4;a++){let o=Gr(a),l=Math.hypot(n-o.x,t-o.z);s=zn(1.15,s,Ze(l,6.6,8.6));let c=kn[a],h=n*Math.sin(c)+t*Math.cos(c),d=Math.abs(n*Math.cos(c)-t*Math.sin(c));h>0&&h<9&&(s=zn(.95,s,Ze(d,.7,1.7)))}return zn(.95,s,Ze(e,4.1,5.6))-Ze(e,25.5,28.5)*.9}function Ap(n){let t=matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<820,e=matchMedia("(prefers-reduced-motion: reduce)").matches,i=new _c({canvas:n,antialias:!0,powerPreference:"high-performance"}),s=Math.min(devicePixelRatio,t?1.6:2);i.setPixelRatio(s),i.shadowMap.enabled=!0,i.shadowMap.type=Is,i.toneMapping=ka,i.toneMappingExposure=1.05;let r=new Ts,a=new mn(38,1,.5,260),o=new Mc(a,n),l=new Lr(i);r.environment=l.fromScene(new bc,.05).texture,r.environmentIntensity=.38,r.background=new Jt(10274520),o.enableDamping=!0,o.dampingFactor=.07,o.minDistance=9,o.maxDistance=92,o.maxPolarAngle=1.38,o.minPolarAngle=.15,o.enablePan=!1;let c=new Fa(16773336,3),h=new Da(13625077,7035454,.9);c.castShadow=!0,c.shadow.mapSize.setScalar(t?1536:3072),Object.assign(c.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:4,far:150}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,r.add(c,c.target,h);{let S=t?190:260,L=58,B=new bi(L,L,S,S);B.rotateX(-Math.PI/2);let k=B.attributes.position,W=new Float32Array(k.count*3),$=new Jt,_=new Jt;for(let et=0;et<k.count;et++){let X=k.getX(et),tt=k.getZ(et),ht=zr(X,tt);k.setY(et,ht)}B.computeVertexNormals();let E=B.attributes.normal;for(let et=0;et<k.count;et++){let X=k.getX(et),tt=k.getZ(et),ht=k.getY(et),Nt=E.getY(et),zt=Bs(X*1.1,tt*1.1),me=Math.hypot(X,tt);$.set(8233546).lerp(_.set(6261308),zt),ht<.25&&$.lerp(_.set(14863253),Ze(.25-ht,0,.25)),ht<-.35&&$.lerp(_.set(1922400),Ze(-.35-ht,0,1)),ht>2&&$.lerp(_.set(9076849),Ze(ht,2,3.2)),$.lerp(_.set(8747625),Ze(.86-Nt,0,.16)),ht>4.4&&Nt>.5&&$.lerp(_.set(16251644),Ze(ht,4.3,5.2));for(let Ft=0;Ft<4;Ft++){let re=kn[Ft],Oe=X*Math.sin(re)+tt*Math.cos(re),De=Math.abs(X*Math.cos(re)-tt*Math.sin(re));Oe>2&&Oe<9.8&&$.lerp(_.set(12756598),.85*(1-Ze(De+zt*.4,.55,1)));let Ee=Gr(Ft),Je=Math.hypot(X-Ee.x,tt-Ee.z);Je<5.2&&$.lerp(_.set(12033908),.75*(1-Ze(Je+zt,4.5,5.5)))}me<4.6&&$.lerp(_.set(13221026),1-Ze(me,4,4.6)),$.toArray(W,et*3)}B.setAttribute("color",new qe(W,3));let N=B.attributes.uv;for(let et=0;et<N.count;et++)N.setXY(et,N.getX(et)*14,N.getY(et)*14);let F=wc.leaf.clone();F.flatShading=!1,F.bumpMap=F.map,F.bumpScale=1.4;let G=new ve(B,F);G.receiveShadow=G.castShadow=!0,r.add(G)}let d=document.createElement("canvas");d.width=d.height=256;{let S=d.getContext("2d"),L=S.createImageData(256,256),B=6.28318/256,k=(W,$)=>Math.sin(W*B*3+Math.sin($*B*2)*2)+Math.sin($*B*5+Math.sin(W*B*4)*1.5)*.7+Math.sin((W+$)*B*7)*.4+Math.sin((W*9-$*6)*B)*.3;for(let W=0;W<256;W++)for(let $=0;$<256;$++){let _=(W*256+$)*4,E=k($,W);L.data[_]=128+(E-k($+1,W))*420,L.data[_+1]=128+(E-k($,W+1))*420,L.data[_+2]=255,L.data[_+3]=255}S.putImageData(L,0,0)}let u=new Es(d);u.wrapS=u.wrapT=es,u.repeat.set(5,5),u.anisotropy=8;let f=new ve(new Bi(43,72),new wn({color:2064268,roughness:.16,metalness:.08,normalMap:u,normalScale:new dt(.2,.2),transparent:!0,opacity:.87}));f.rotation.x=-Math.PI/2,f.position.y=kr,f.receiveShadow=!0,r.add(f);let m=new ve(new Bi(43,48),new wn({color:1922400,roughness:1}));m.rotation.x=-Math.PI/2,m.position.y=-1.7,r.add(m);let M=new ve(new Ra([[42.6,-3.2],[42.6,.1],[43,.55],[44.4,.62],[45,.2],[45.3,-3.2]].map(S=>new dt(...S)),96),new wn({map:Tc.map.clone(),color:9067062,roughness:.45,side:Tn}));M.material.map.repeat.set(24,1),M.castShadow=M.receiveShadow=!0,r.add(M);let g=new ve(new ii(43.7,.09,6,120),new wn({color:14857036,metalness:1,roughness:.28}));g.rotation.x=Math.PI/2,g.position.y=.62,r.add(g);let p=new ve(new Bi(150,48),Tc);p.rotation.x=-Math.PI/2,p.position.y=-3.2,p.receiveShadow=!0,r.add(p);let y=[],A=[],b=(S,L,B,k=zr(L,B),W=0,$=1)=>(S.position.set(L,k,B),S.rotation.y=W,S.scale.multiplyScalar($),r.add(S),S),C=(S,L,B)=>(S.userData.toy=L,A[L]=B,S.traverse(k=>{k.userData.root=S}),S);{let S={pine:[],oak:[],palm:[]};for(let B=0;B<5200&&S.pine.length+S.oak.length<(t?260:420);B++){let k=Kt(0,6.283),W=Math.sqrt(Kt(.05,1))*24,$=Math.sin(k)*W,_=Math.cos(k)*W,E=zr($,_);E<.45||E>3.6||W<6.2||[0,1,2,3].some(N=>{let F=Gr(N),G=kn[N],et=$*Math.sin(G)+_*Math.cos(G),X=Math.abs($*Math.cos(G)-_*Math.sin(G));return Math.hypot($-F.x,_-F.z)<7.6||et>0&&et<9&&X<1.6})||Bs($*.35+40,_*.35)<.44||Math.abs(zr($+.3,_)-E)>.45||S[E>1.7||_<0?"pine":"oak"].push([$,E,_])}for(let B=0;B<26;B++){let k=Kt(0,6.28),W=Kt(21.5,24),$=Math.sin(k)*W,_=Math.cos(k)*W,E=zr($,_);E>.05&&E<.6&&S.palm.push([$,E,_])}let L=new je;for(let B in S){let k=Ac(B);for(let W in k){let $=new As(k[W],wc[W],S[B].length);$.castShadow=$.receiveShadow=!0,S[B].forEach(([_,E,N],F)=>{L.position.set(_,E-.04,N),L.rotation.y=Vr(_,N)*6,L.scale.setScalar(.75+Vr(N,_)*.65),L.updateMatrix(),$.setMatrixAt(F,L.matrix)}),r.add($)}}}let T=new xe;T.add("stone",new Sn(3.6,3.75,.16,40),12892318,0,1).add("gold",new ii(3.45,.035,5,60),14857036,0,1.09,0,[1.57,0,0]).add("stone",new Sn(.7,.85,.3,20),11182218,0,1.2);for(let S=0;S<5;S++){let L=S/5*6.283;T.add("stone",new Sn(.55,.64,.42,14),13813680,Math.sin(L)*2.3,1.25,Math.cos(L)*2.3).add("gold",new ii(.53,.025,5,26),14857036,Math.sin(L)*2.3,1.46,Math.cos(L)*2.3,[1.57,0,0])}r.add(T.build());let x=new xe().add("cloth",new ni(.62,16,12),10115636,0,1.78,0,[0,0,0],[1,.88,1]).add("cloth",new Sn(.34,.2,.36,12,1,!0),11102271,0,2.42).add("gold",new ii(.21,.035,6,18),14857036,0,2.26,0,[1.57,0,0]).build();r.add(x),x.traverse(S=>{S.userData.pick={tab:"market"}});let w=S=>ae(Math.sin(S/5*6.283)*2.3,1.48,Math.cos(S/5*6.283)*2.3),U=[],I=(S,L,B,k,W)=>{let $=new ni(B,30,14),_=$.attributes.position;for(let N=0;N<_.count;N++){let F=_.getX(N),G=_.getZ(N),et=.85+Bs(F*.8+S,G*.8+L)*.35;_.setXYZ(N,F*et,Math.max(-1,_.getY(N)/B)*k*(_.getY(N)>0?1:2),G*et)}$.computeVertexNormals();let E=new xe().add("leaf",$,W,0,0,0).build();return E.position.set(S,kr-.05,L),r.add(E),E},H=[],q=(S,L,B,k,W)=>{let $=to("villager",W);r.add($),H.push({o:$,cx:S,cz:L,r:B,y:k,a:Kt(0,6),w:0,tx:S,tz:L,wave:0}),C($,"v"+H.length,()=>{let _=H.find(E=>E.o===$);_.wave=1.6,ue("hey")})},V=(S,L)=>[Math.sin(S)*L,Math.cos(S)*L],Y=Math.PI/4,K=[];{let[S,L]=V(Y,34);I(S,L,4.6,1.1,8825685);let B=b(gp(),S-.6,L-.8,.72,-2.3,1.15),k=1;y.push((W,$)=>{k=zn(k,1,$*.4),B.userData.blades.rotation.z+=$*.7*k}),C(B,"mill",()=>{k=14,ue("whoosh")}),b(yu(15326400,10701362),S+1.7,L-1,.62,-2.2);for(let W=0;W<6;W++){let $=b(_p(),S+Math.sin(W*1.3)*2,L+Math.cos(W*1.3)*1.6+.6,.72,W),_=0,E=.72-Math.abs(Math.sin(W))*.12;y.push((N,F)=>{_=Math.max(0,_-F),$.position.y=E+Math.abs(Math.sin(_*9))*_*.9,$.rotation.y+=Math.sin(N*.3+W*2)*F*.3}),C($,"sheep"+W,()=>{_=1.4,ue("baa")})}q(S,L,2.6,.7,5209504),q(S,L,2.4,.7,12087354)}{let[S,L]=V(-Y,34);I(S,L,4.4,.6,14730892);for(let $=0;$<3;$++)b(yu([14279910,15785156,15255992][$],[4158597,12084015,8208950][$]),S-1.6+$*1.5,L-1+$%2*.6,.3,-.8-$*.3);let B=new xe;for(let $=0;$<7;$++)B.add("wood",new Cn(.6,.06,.34),10121029,0,.12,$*.38).add("wood",new Sn(.04,.04,.9,5),7029795,$%2?.3:-.3,-.2,$*.38);let k=b(B.build(),S+2.2,L-2.6,kr+.25,2.4),W=new xe().add("stone",new Sn(.24,.36,1.9,12),15920608,0,.95).add("stone",new Sn(.29,.33,.35,12),12071466,0,1).add("glow",new Sn(.17,.17,.3,10),16769952,0,2.05).add("cloth",new ss(.3,.3,12),12071466,0,2.34).build();C(b(W,S-2.2,L+1.6,.25),"light",()=>{ue("horn"),mt(ae(S-2.2,2.6,L+1.6),16769952,26,3)}),q(S,L,2.5,.3,4158597),q(S,L,2.5,.3,13672512),q(S,L,2.2,.3,10238802)}{let[S,L]=V(3*Y,34);I(S,L,4.5,.75,15256974);let B=Ac("palm");for(let W=0;W<6;W++)b(Qa(B),S+Math.sin(W*1.05)*1.3+.8,L+Math.cos(W*1.05)*1.3,.45,W);let k=new ve(new Bi(.9,24),f.material);k.rotation.x=-Math.PI/2,k.position.set(S+.8,.52,L),r.add(k);for(let W=0;W<4;W++){let $=xp();r.add($);let _=0,E=W*.42;y.push((N,F)=>{_=Math.max(0,_-F);let G=N*.12+E;$.position.set(S+Math.sin(G)*3.1,.3+Math.abs(Math.sin(_*8))*_*.6,L+Math.cos(G)*2.9),$.rotation.y=G+1.57,$.rotation.z=Math.sin(N*3+W)*.03}),C($,"camel"+W,()=>{_=1.2,ue("camel")})}b(xu(12084015),S-1.4,L+.4,.5,1),q(S,L,2,.5,15260864),q(S,L,2,.5,7158418)}{let[S,L]=V(-3*Y,34);I(S,L,4.8,.8,6258499);let B=new ss(2.3,3,18,6,!0),k=B.attributes.position;for(let _=0;_<k.count;_++)if(k.getY(_)>.95){let N=Math.hypot(k.getX(_),k.getZ(_))||1;k.setXYZ(_,k.getX(_)/N*.72||.5,.95,k.getZ(_)/N*.72)}else k.setX(_,k.getX(_)*(1+Bs(k.getX(_),k.getZ(_))*.15));B.computeVertexNormals();let W=new xe().add("rock",B,6968904,0,1.4).add("glow",new Bi(.66,16),16742954,0,2.3,0,[-1.57,0,0]).build();C(b(W,S,L,.2),"volcano",()=>{ue("boom");for(let _=0;_<5;_++)setTimeout(()=>mt(ae(S,2.8,L),[16738847,16757053,16727327][_%3],34,6.5),_*170);de=.5}),y.push(_=>{Math.random()<.05&&Vt(ae(S,2.7,L),9274752,1.1)});let $=Ac("palm");for(let _=0;_<7;_++){let E=_*.9;b(Qa($),S+Math.sin(E)*3.5,L+Math.cos(E)*3.4,.1,_)}q(S,L,3,.22,14250030),q(S,L,3,.22,3112262)}for(let S=0;S<4;S++){let L=yp([12071466,2842536,14194222,3112262][S]);r.add(L);let B=0,k=S*1.6,W=28.6+S%2*11,$=k;y.push((_,E)=>{B=Math.max(0,B-E),$+=E*(.035+B*.12)*(S%2?1:-1),L.position.set(Math.sin($)*W,kr+Math.sin(_*1.3+S)*.05,Math.cos($)*W),L.rotation.set(Math.sin(_*1.1+S)*.04,$+(S%2?1.57:-1.57),Math.sin(_*.9+S)*.05)}),C(L,"ship"+S,()=>{B=3,ue("horn")})}{let S=vp();r.add(S);let L=0;y.push((B,k)=>{L=Math.max(0,L-k);let W=-B*.05;S.position.set(Math.sin(W)*37.5,kr-.28+Math.sin(B*.5)*.16+Math.sin(Math.min(1,L/1.6)*3.14)*1.1,Math.cos(W)*37.5),S.rotation.set(Math.cos(B*.5)*.06-(L>0?Math.cos(L/1.6*3.14)*.5:0),W-1.57,0)}),C(S,"whale",()=>{L=1.6,ue("whale");let B=S.position.clone();B.y+=.8;for(let k=0;k<6;k++)setTimeout(()=>mt(B,14086647,16,4.2,.55),k*90)})}{let S=Mp();r.add(S);let L=0;y.push((B,k)=>{L=Math.max(0,L-k);let W=B*.045+1;S.position.set(Math.sin(W)*27,9.5+Math.sin(B*.4)*.7+L,Math.cos(W)*27),S.rotation.y+=k*(.1+L*4),S.rotation.z=Math.sin(B*.7)*.04}),C(S,"balloon",()=>{L=2,ue("cheer");let B=S.position.clone();for(let k of[15909194,13124666,4884180,4168282])mt(B,k,26,5,1.6)})}let st=[];{let S=new Ge;S.setAttribute("position",new fe([0,0,.1,.42,.06,-.05,0,0,-.1,0,0,.1,0,0,-.1,-.42,.06,-.05],3)),S.computeVertexNormals();let L=new Fi({color:16185072,side:Tn});for(let B=0;B<12;B++){let k=new ve(S,L);r.add(k),st.push(k)}}let J=[];{let S=new wn({color:16777215,roughness:1,emissive:5595238});for(let L=0;L<5;L++){let B=new rn;for(let k=0;k<5;k++){let W=new ve(new Cs(1,2),S);W.position.set((k-2)*.95,Math.sin(k*2)*.25,Math.cos(k*3)*.5),W.scale.set(1.1-Math.abs(k-2)*.25,.62-Math.abs(k-2)*.1,.85),B.add(W)}B.scale.setScalar(.8),r.add(B),J.push(B)}}let lt=t?700:1500,j=new Ge,ct=new Float32Array(lt*3).fill(-99),St=new Float32Array(lt*3),Dt=new Float32Array(lt),Qt=Array.from({length:lt},()=>({l:0})),nt=0;j.setAttribute("position",new qe(ct,3)),j.setAttribute("color",new qe(St,3)),j.setAttribute("size",new qe(Dt,1));let At=new ga(j,new Xn({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*k/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c,smoothstep(.5,.2,d));
#include <colorspace_fragment>
}`}));At.frustumCulled=!1,r.add(At);let Ut=new Jt;function kt(S,L,B,k,W,$=9){let _=Qt[nt],E=nt;nt=(nt+1)%lt,Object.assign(_,{l:W,m:W,v:L,g:$,s:k}),ct[E*3]=S.x,ct[E*3+1]=S.y,ct[E*3+2]=S.z,Ut.set(B).toArray(St,E*3)}function mt(S,L,B=20,k=4,W=1){for(let $=0;$<B;$++){let _=Kt(0,6.28),E=Kt(.2,1);kt(S,ae(Math.cos(_)*k*.45*E,Kt(.5,1)*k,Math.sin(_)*k*.45*E),L,Kt(.1,.24),W*Kt(.6,1.2))}}function Vt(S,L,B=.7){kt(S,ae(Kt(-.2,.2),Kt(.5,1),Kt(-.2,.2)),L,B,Kt(1,2),-.1)}let Ie=(S,L=14)=>{for(let B=0;B<L;B++){let k=B/L*6.28;kt(S,ae(Math.cos(k)*1.7,Kt(.2,.9),Math.sin(k)*1.7),13350026,Kt(.35,.7),Kt(.5,.9),1)}},Ht=new Set,oe=1,de=0,at=(S,L)=>new Promise(B=>Ht.add({t:0,d:S,f:L,r:B})),gt=S=>at(S,()=>{}),xt=S=>S*S*(3-2*S),Lt=(S,L,B,k,W=2)=>at(k,$=>{let _=xt($);S.position.lerpVectors(L,B,_),S.position.y+=Math.sin($*Math.PI)*W});async function vt(S,L,B=4.2){for(let k=1;k<L.length;k++){let W=L[k-1],$=L[k],_=W.distanceTo($);if(_<.05)continue;let E=Math.atan2($.x-W.x,$.z-W.z);await at(_/B,N=>{S.position.lerpVectors(W,$,N),S.position.y=Math.max(zr(S.position.x,S.position.z),zn(W.y,$.y,N)>1.5?0:-9),S.rotation.y+=Math.atan2(Math.sin(E-S.rotation.y),Math.cos(E-S.rotation.y))*.25,S.userData.moving=ee})}}let te={citadel:[0,-.9],warehouse:[2.85,1.3],mine:[-2.9,-1.5],market:[2.9,-1.6],academy:[-0,-3.55],treasury:[-2.85,1.35]},Gt={warehouse:[2.6,1],mine:[-2.6,-1],market:[2.4,-2.2],academy:[0,-.9]},Wt=[],qt=null,ee=0;function z(S,L,B){let k=new rn,W=kn[S]+Math.PI,$=Gr(S),_={i:S,g:k,b:{},plots:{},stock:[],men:{guard:[],out:[],hurt:[]},workers:[],dr:null,stage:-1,away:!1};k.position.copy($),k.rotation.y=W,r.add(k);let E=B==="family"?Gt:te;_.at=(et,X,tt=0)=>k.localToWorld(ae(et,tt,X)),k.updateMatrixWorld(),k.add(up(S));let N=mp(_n[S].c);N.position.set(-1.5,0,3.9),N.scale.setScalar(1.25),k.add(N),_.flag=N;for(let et of Jn({mode:B})){let X=hp();X.position.set(E[et][0],0,E[et][1]),X.traverse(tt=>{tt.userData.pick={tab:"build",id:et,k:S}}),k.add(X),_.plots[et]=X}let F=dp();if(F.position.set(-7.4,-.15,2.6),k.add(F),_.nest=ae(-7.4,.72,2.6),B==="full"){let et=xu(_n[S].c);et.position.set(3.4,0,6.1),k.add(et),_.fire=_.at(3.4,6.1,.15);for(let tt of[0,1]){let ht=pp([8015404,14273976,4862756,10251071][(S+tt)%4]);ht.position.set(4.5+tt*.7,0,5.4+tt*.5),ht.rotation.y=2+tt*.5,C(ht,"horse"+S+tt,()=>{ue("horse"),mt(ht.getWorldPosition(ae()),13350026,10,2)}),k.add(ht)}let X=fp();X.position.set(1.5,0,3.2),X.rotation.y=-.5,k.add(X)}let G=new xe;for(let et=0;et<3;et++)G.add("wood",new Cn(.62,.07,.62),9068600,5.95,.05,.2+et*.78-.78,[0,0,0]);G.add("wood",new Cn(.06,.3,2.7),12071466,6.42,.15,.2),k.add(G.build());for(let et=0;et<2;et++){let X=to("worker",_n[S].c);X.userData.home=_.at(et?1:-1,1.6),X.position.copy(X.userData.home),r.add(X),_.workers.push(X)}return _}let Ue={guard:(S,L)=>{let B=.5+S*.42;return L.at(Math.sin(B*(S%2?1:-1))*5.75,Math.cos(B)*5.75)},out:(S,L)=>L.at(2.4+S%5*.42,6.9+Math.floor(S/5)*.45),hurt:(S,L)=>L.at(1+S*.4,4.05)};function le(S,L,B){let k=S.men[L];for(;k.length>B;)r.remove(k.pop());for(;k.length<B;){let W=to("soldier",_n[S.i].c);W.position.copy(Ue[L](k.length,S)),L==="hurt"?(W.rotation.x=-1.45,W.position.y+=.12):W.rotation.y=kn[S.i]+Math.PI,r.add(W),k.push(W)}}function Ae(S,L,B,k){let W=S.b[L];if(W?.l===B)return;if(W&&S.g.remove(W.m),!B){delete S.b[L],S.plots[L].visible=!0;return}let $=cp(L,B),_=S.plots[L].position;if($.position.copy(_),$.rotation.y=_.x*-.12,$.scale.setScalar(L==="citadel"?1.45:1.2),$.traverse(E=>{E.userData.pick={tab:"build",id:L,k:S.i}}),S.g.add($),S.b[L]={l:B,m:$},S.plots[L].visible=!1,k){let E=$.scale.x,N=S.g.localToWorld(_.clone());at(.5,F=>{let G=F*F;$.position.y=(1-G)*5,$.scale.setScalar(E)}).then(()=>{Ie(N,20),de=.25,ue("thud"),at(.25,F=>{let G=Math.sin(F*3.14)*.16;$.scale.set(E*(1+G),E*(1-G),E*(1+G))})})}}function yt(S,L,B){if(S.stage===L)return;S.dr&&r.remove(S.dr),S.stage=L;let k=S.dr=_u(L,S.i);if(k.position.copy(S.g.localToWorld(S.nest.clone())),k.rotation.y=kn[S.i]+Math.PI+.7,r.add(k),C(k,"dragon"+S.i,()=>{ue(L?"roar":"egg"),L&&Fe(S,14)}),B){let W=k.scale.x;mt(k.position.clone().add(ae(0,1,0)),_n[S.i].d2,50,6,1.4),mt(k.position.clone().add(ae(0,1,0)),15909194,30,5,1.2),ue("roar"),at(.7,$=>k.scale.setScalar(W*(.3+.7*(1+Math.sin($*9)*.2*(1-$))*xt($))))}}function Fe(S,L,B){let k=S.dr.userData.mouth;if(!k)return;let W=k.getWorldPosition(ae()),$=B?B.clone().sub(W).normalize():ae(0,.1,1).applyQuaternion(S.dr.getWorldQuaternion(new an));W.addScaledVector($,.7);for(let _=0;_<L;_++)setTimeout(()=>{for(let E=0;E<3;E++)kt(W,$.clone().multiplyScalar(Kt(6,10)).add(ae(Kt(-1,1),Kt(-.6,1),Kt(-1,1))),[16734751,16753966,16769162][E],Kt(.25,.65),Kt(.35,.7),-1)},_*22)}function Xt(S,L){let B=JSON.stringify([Gn(L),L.gold]);if(S.sk===B)return;S.sk=B,S.stock.forEach(_=>S.g.remove(_)),S.stock=[];let{wh:k,yard:W}=Gn(L),$=0;for(let _ of L.keep)for(let E=0;E<k[_];E++){let N=Wi(_);N.position.set(2.2+$%4*.5,.02+Math.floor($/4)*0,2.55+Math.floor($/4)*.5),N.rotation.y=$,S.g.add(N),S.stock.push(N),$++}$=0;for(let _ of L.keep)for(let E=0;E<W[_]&&$<3;E++){let N=Wi(_);N.position.set(5.95,.1,.2+$*.78-.78),S.g.add(N),S.stock.push(N),$++}for(let _=0;_<L.gold;_++){let E=gu();E.position.set(-1.15+_%2*.3,.05+Math.floor(_/2)*.045,2.2),E.rotation.y=_,S.g.add(E),S.stock.push(E)}}function jt(S){U.forEach(L=>r.remove(L)),U=S.map((L,B)=>{let k=Wi(L);return k.position.copy(w(B)),k.scale.setScalar(1.7),k.traverse(W=>{W.userData.pick={tab:"market",i:B}}),r.add(k),k})}function R(){Wt.forEach(S=>{r.remove(S.g,S.dr,...S.workers,...S.men.guard,...S.men.out,...S.men.hurt)}),Wt=[],qt=null}function v(S){(!qt||qt.n!==S.players.length||qt.mode!==S.mode)&&(R(),qt={n:S.players.length,mode:S.mode},Wt=S.players.map((L,B)=>z(B,S.players.length,S.mode))),S.players.forEach((L,B)=>{let k=Wt[B];for(let W of Jn(S))Ae(k,W,L.b[W]);if(yt(k,L.dragon),Xt(k,L),le(k,"guard",L.guards),le(k,"out",L.out),le(k,"hurt",L.hurt),L.dOut!==k.away){k.away=L.dOut;let W=k.away?k.at(-3,8.2,.1):k.g.localToWorld(k.nest.clone());k.dr.position.copy(W)}}),S.market.join()!==qt.mk&&(qt.mk=S.market.join(),jt(S.market)),qt.turn=S.over?S.winner:S.turn}let Z=(S,L)=>{let B=Math.PI,k=kn[S],W=kn[L],$=ae(Math.sin(k)*5,1,Math.cos(k)*5),_=ae(Math.sin(W)*5,1,Math.cos(W)*5),E=$.clone().add(_);return E.lengthSq()<1?E.set(Math.cos(k)*4.4,1,-Math.sin(k)*4.4):E.normalize().multiplyScalar(4.6),[$,E,_]},pt=(S,L)=>{ue("coin");for(let B=0;B<L;B++){let k=gu();r.add(k);let W=S.at(-1+Kt(-.4,.4),2.2+Kt(-.4,.4),5+B*.5),$=Kt(-9,9);at(.95,_=>{let E=_<.55?1-(_/.55)**2:Math.sin((_-.55)/.45*Math.PI)*.16;k.position.set(W.x,1.2+E*(W.y-1.2),W.z),k.rotation.set($*(1-_),$*_,0)}).then(()=>r.remove(k))}},ot=async(S,L,B)=>{let k=S.workers,W=Z(S.i,S.i===0?1:0)[0];await Promise.all(L.slice(0,2).map(async($,_)=>{let E=k[_],N=Wi($),F=B||w(_),G=E.userData.home;N.scale.setScalar(1.3),r.add(N);let et=W.clone().add(ae(Kt(-.4,.4),0,Kt(-.4,.4)));E.position.copy(et),await Lt(N,F.clone(),et.clone().add(ae(0,1.1,0)),.3,1),E.add(N),N.position.set(0,.8,0),ue("pick"),await vt(E,[et,S.at(_?.3:-.3,5.3),G],11),E.remove(N)}))};async function Mt(S,L){let B=Wt[S.p],k=ae(0,0,0);if(!(!B&&!["harvest","fair","wild","bag2"].includes(S.k))){if(S.k==="turn")if(qt.turn=S.p,S.got.length){let W="mine",$=B.b[W]?B.g.localToWorld(B.b[W].m.position.clone()):B.at(0,0);await Promise.all(S.got.map(async(_,E)=>{let N=Wi(_);N.scale.setScalar(1.4),r.add(N),await Lt(N,$,B.at(2.4+E*.5,2.6),.45,2.4),r.remove(N)})),ue("pick")}else await gt(.15);else if(S.k==="take")S.blind&&mt(ae(0,2.6,0),14857036,12,3),await ot(B,S.res,S.blind?ae(0,2.4,0):null);else if(S.k==="build")Ae(B,S.id,S.l,!0),await gt(.85),S.l===3&&mt(B.g.localToWorld(B.plots[S.id].position.clone()).add(ae(0,2,0)),15909194,40,5,1.3);else if(S.k==="buy")ue("paper"),await gt(.35);else if(S.k==="complete"){pt(B,Math.min(6,S.gold));let W=B.at(0,3,2);for(let $ of[_n[B.i].c,15909194,16777215])mt(W,$,S.vp?26:9,S.vp?6:4,1.3);S.vp&&ue("cheer"),await gt(S.vp?1.1:.8)}else if(S.k==="feed")yt(B,S.l,!0),await gt(1.1);else if(S.k==="recruit"){let W=Array.from({length:S.n},()=>{let _=to("soldier",_n[B.i].c);return r.add(_),_}),$=B.men.guard.length;ue("drum"),await Promise.all(W.map((_,E)=>vt(_,[B.at(0,.6-E*.4),B.at(0,5.6),Ue.guard($+E,B)],7))),B.men.guard.push(...W)}else if(S.k==="out"||S.k==="back"||S.k==="starve"){let W=S.k==="out"?"guard":"out",$=W==="out"?"guard":"out",_=B.men[W].splice(-S.n),E=B.men[$].length;ue("drum"),await Promise.all(_.map((N,F)=>vt(N,[N.position.clone(),Ue[$](E+F,B)],6))),B.men[$].push(..._)}else if(S.k==="attack")await Tt(S,B,Wt[S.to]);else if(S.k==="dout")ue("roar"),await it(B,B.at(-3,8.2,.1),.9),B.away=!0;else if(S.k==="dattack")await rt(S,B,Wt[S.to]);else if(S.k==="heal")mt(B.at(1.4,3.6,.6),9429130,14,2.5),ue("pick"),await gt(.3);else if(S.k==="gold")pt(B,1),await gt(.5);else if(S.k==="bank"||S.k==="food"||S.k==="cook"){let W=Wi(S.get||"food");W.scale.setScalar(1.5),r.add(W),ue("pick"),await Lt(W,ae(0,2,0),B.at(2.4,2.6),.5,3),r.remove(W)}else if(S.k==="deal"){let W=Wt[S.to],$=(_,E,N)=>Object.entries(_).filter(F=>F[1]).map(async([F])=>{let G=Wi(F);G.scale.setScalar(1.8),r.add(G),await Lt(G,E.at(0,3,1),N.at(0,3,1),1,7),r.remove(G)});ue("coin"),await Promise.all([...$(S.give,B,W),...$(S.get,W,B)])}else if(S.k==="spill")mt(B.at(5.9,.2,.5),13350026,14,3),await gt(.25);else if(S.k==="wild")await bt(S);else if(S.k==="harvest")ue("cheer"),Wt.forEach(W=>mt(W.at(0,0,3),15775294,40,5,1.5)),await gt(.9);else if(S.k==="fair"){ue("cheer");for(let W of[13124666,4884180,15909194])mt(ae(0,2.5,0),W,30,6,1.4);await gt(.8)}else if(S.k==="bag2")mt(ae(0,2.6,0),8230836,40,5,1.3),ue("thud"),await gt(.6);else if(S.k==="over"){qt.turn=S.p,ue("win");for(let W=0;W<9;W++)setTimeout(()=>{for(let $ of[15909194,_n[S.p].c,16777215])mt(B.at(Kt(-4,4),Kt(-4,4),Kt(4,7)),$,30,6,1.8)},W*260);it(B,B.g.localToWorld(B.nest.clone()),2.6,11),await gt(1.6)}}}async function Tt(S,L,B){let k=L.men.out.splice(-S.A),[W,$,_]=Z(L.i,B.i),E=B.at(0,6.4);ue("horn"),wt(B.at(0,5),.8),await Promise.all(k.map((F,G)=>{let et=ae(Kt(-.6,.6),0,Kt(-.6,.6)),X=[L.at(1.2,7.4),W,$,_,E].map(tt=>tt.clone().add(et));return vt(F,[F.position.clone(),...X],8.5+G*.2)})),ue("clash");for(let F=0;F<7;F++)mt(E.clone().add(ae(Kt(-1,1),.7,Kt(-1,1))),F%2?16770984:14015974,9,3.5,.5),k.forEach(G=>{G.rotation.y+=Kt(-.7,.7),G.position.x+=Kt(-.12,.12)}),await gt(.13);S.ok?(ue("cheer"),mt(E.clone().add(ae(0,1.6,0)),_n[L.i].c,40,6,1.3),mt(E.clone().add(ae(0,1.6,0)),15909194,24,6,1.3),k.forEach((F,G)=>{if(S.loot[G]){let et=Wi(S.loot[G]);et.position.set(0,.85,0),et.scale.setScalar(1.2),F.add(et)}})):(ue("fail"),Ie(E,24)),await gt(.35);let N=L.men.guard.length;await Promise.all(k.map((F,G)=>vt(F,[F.position.clone(),_,$,W,Ue.guard(N+G,L)],13))),k.forEach(F=>r.remove(F))}let it=async(S,L,B,k=5)=>{let W=S.dr,$=W.position.clone(),_=Math.atan2(L.x-$.x,L.z-$.z);W.userData.fly=!0,await at(B,E=>{W.position.lerpVectors($,L,xt(E)),W.position.y+=Math.sin(E*Math.PI)*k,Math.hypot(L.x-$.x,L.z-$.z)>.5?W.rotation.y+=Math.atan2(Math.sin(_-W.rotation.y),Math.cos(_-W.rotation.y))*.2:W.rotation.y+=.05}),W.userData.fly=!1};async function rt(S,L,B){let k=B.at(0,5.5,5),W=B.at(2.6,1.4,.6);if(ue("roar"),wt(B.at(0,2),.9),await it(L,k,1.6,7),L.dr.userData.fly=!0,L.dr.rotation.y=Math.atan2(W.x-k.x,W.z-k.z),Fe(L,34,W),ue("fire"),await gt(.5),S.ok){de=.4;for(let $=0;$<12;$++)mt(W.clone().add(ae(Kt(-1,1),0,Kt(-1,1))),[16734751,16753966][$%2],8,4,.8),Vt(W.clone().add(ae(Kt(-1,1),.8,Kt(-1,1))),4866880,1.1),await gt(.05)}else ue("fail"),mt(W.clone().add(ae(0,2,0)),10473727,50,6),await gt(.4);await it(L,L.g.localToWorld(L.nest.clone()),1.5,7),L.away=!1}async function bt(S){let L=_u(3,1);L.scale.multiplyScalar(1.25),L.traverse(W=>{W.isMesh&&(W.material=W.material.clone(),W.material.color.set(5591114))}),r.add(L),ue("roar"),wt(ae(0,0,0),0);let B=new Set(S.hit.map(W=>W[0])),k=0;await at(4.4,W=>{let $=W*6.9-.3,_=ae(Math.sin($)*13,6+Math.sin(W*9)*.8+(W<.1?(1-W*10)*14:0)+(W>.9?(W-.9)*140:0),Math.cos($)*13);L.rotation.y=$+1.57,L.position.copy(_),L.userData.anim(ee,!0),Wt.forEach(E=>{if(B.has(E.i)&&Math.hypot(E.g.position.x-_.x,E.g.position.z-_.z)<3.5&&ee>k){k=ee+.09;let N=E.at(5.9,.2,.4);kt(_.clone(),N.clone().sub(_).multiplyScalar(1.6),16742954,.8,.6,0),mt(N,16753966,6,3,.6)}})}),r.remove(L)}let Rt=null,D=0,Q=-99,ut=!0,_t=()=>{let S=a.aspect,L=S<.8?66:S<1.3?54:47;return{t:ae(0,0,0),p:ae(Math.sin(kn[D]+.22)*L*.78,L*.66,Math.cos(kn[D]+.22)*L*.78)}};o.addEventListener("start",()=>{Rt=null,Q=ee,ut=!1});function wt(S,L=.6){if(ee-Q<7)return;let B=_t();Rt={t:B.t.lerp(S,L*.7),p:B.p.multiplyScalar(1-L*.3).add(S.clone().multiplyScalar(L*.35))}}function Ct(S){if(ut=!1,Q=ee,S<0||!Wt[S]){Rt=_t();return}let L=Gr(S),B=a.aspect<.8?40:22,k=kn[S]+(a.aspect<.8?.25:.5);Rt={t:L.clone(),p:L.clone().add(ae(Math.sin(k+Math.PI)*B*.72,B*.78,Math.cos(k+Math.PI)*B*.72))}}let $t=0,ft=0;function ne(){let S=innerWidth,L=innerHeight;i.setSize(S,L,!1),a.aspect=S/L,a.setViewOffset(S,L,ft/2,$t/2,S,L),a.updateProjectionMatrix(),At.material.uniforms.k.value=L*s*1.45}addEventListener("resize",()=>{ne(),(ut||ee-Q>7)&&(Rt=_t())}),ne();{let S=_t();a.position.copy(S.p).multiplyScalar(1.12)}let Ot=new Oa,Et=new dt,ie=null,Ve=()=>{},hn=()=>{};n.addEventListener("pointerdown",S=>{ie=[S.clientX,S.clientY,performance.now()]}),n.addEventListener("pointerup",S=>{if(!ie||Math.hypot(S.clientX-ie[0],S.clientY-ie[1])>9||performance.now()-ie[2]>500)return;Et.set(S.clientX/innerWidth*2-1,1-S.clientY/innerHeight*2),Ot.setFromCamera(Et,a);for(let B of Ot.intersectObjects(r.children,!0)){if(B.object===At)continue;let k=B.object.userData.root;if(k?.userData.toy){Ws(k.userData.toy),hn(k.userData.toy);return}if(B.object.userData.pick){Ve(B.object.userData.pick);return}if(B.object!==f){let W=Hs(S.clientX,S.clientY);W&&(Ws(W),hn(W));return}}let L=Hs(S.clientX,S.clientY);L?(Ws(L),hn(L)):(Ot.ray.intersectPlane(new vn(ae(0,1,0),-kr),ci),ci.length()<42&&(mt(ci,13496053,12,2.4,.5),ue("drop")))});let ci=ae(0,0,0);function Hs(S,L){let B=null,k=26;return r.traverse(W=>{if(!W.userData.toy)return;W.getWorldPosition(ci).project(a);let $=Math.hypot((ci.x+1)/2*innerWidth-S,(1-ci.y)/2*innerHeight-L);ci.z<1&&$<k&&(k=$,B=W.userData.toy)}),B}let Ws=S=>{Object.hasOwn(A,S)&&A[S]()},$n=new ve(new ii(6.9,.09,6,72),new Fi({color:16767352,transparent:!0}));$n.rotation.x=Math.PI/2,$n.visible=!1,r.add($n);let lo=[0,1].map(()=>{let S=new Ps(16747066,0,9,1.6);return r.add(S),S}),qn=300,qi=new Jt,Ei=new Jt,$r=performance.now(),hi=0,qr=0,Yr=qn*.22,Ri=ae(0,0,0);function Dc(S){let L=Math.min(.5,(S-$r)/1e3);$r=S;let B=Math.min(.1,L);ee+=B;let k=ee;for(let X of Ht)X.t=Math.min(1,X.t+L*oe/X.d),X.f(X.t),X.t>=1&&(Ht.delete(X),X.r());let W=(Yr+k)/qn%1,$=Math.sin(W*6.283),_=W*6.283,E=Ze($,-.12,.3),N=1-Ze(Math.abs($),.05,.45),F=Math.cos(_)*46,G=Math.max(.34,Math.abs($))*58;c.position.set($>0?F:-F,G,24),c.intensity=zn(.75,3.1,E)*Ze(Math.abs($),0,.1)+.12,c.color.copy(qi.set(10336511).lerp(Ei.set(16773596),E).lerp(Ei.set(16754016),N*.65*E)),h.intensity=zn(.42,.95,E),h.color.copy(qi.set(6191288).lerp(Ei.set(13625077),E)),r.environmentIntensity=zn(.16,.4,E),r.background.copy(qi.set(1450047).lerp(Ei.set(10472412),E).lerp(Ei.set(15309420),N*.5)),Tc.color.copy(qi.set(2759704).lerp(Ei.set(7030060),E)),u.offset.set(k*.008,k*.011);for(let X of y)X(k,B);for(let X of H){X.wave=Math.max(0,X.wave-B);let tt=X.tx-X.o.position.x,ht=X.tz-X.o.position.z,Nt=Math.hypot(tt,ht);if(X.init||(X.init=1,X.o.position.set(X.cx+Math.sin(X.a)*X.r*.7,X.y,X.cz+Math.cos(X.a)*X.r*.7)),X.wave>0)X.o.position.y=X.y+Math.abs(Math.sin(X.wave*10))*.28,X.o.rotation.y+=B*7,X.o.userData.walk(k,!1);else if(Nt<.12){if(X.w-=B,X.o.userData.walk(k,!1),X.w<0){X.a=Kt(0,6.28);let zt=X.r*Kt(.4,1);X.tx=X.cx+Math.sin(X.a)*zt,X.tz=X.cz+Math.cos(X.a)*zt,X.w=Kt(.5,4)}}else X.o.position.x+=tt/Nt*B*.7,X.o.position.z+=ht/Nt*B*.7,X.o.position.y=X.y,X.o.rotation.y=Math.atan2(tt,ht),X.o.userData.walk(k*.6,!0)}st.forEach((X,tt)=>{let ht=tt<6?0:1,Nt=k*(.13+ht*.03)+ht*3,zt=tt%6-2.5;X.position.set(Math.sin(Nt+Math.abs(zt)*-.03)*(19+ht*11+zt*.9),8.5+ht*2+Math.sin(k+tt)*.3,Math.cos(Nt+Math.abs(zt)*-.03)*(19+ht*11+zt*.9)),X.rotation.y=Nt+1.57,X.scale.set(1,Math.sin(k*9+tt)*2.4,1)}),J.forEach((X,tt)=>{let ht=k*.012+tt*1.26;X.position.set(Math.sin(ht)*(33+tt%2*4),7.5+tt%3*1.4,Math.cos(ht)*(33+tt%2*4)),X.rotation.y=ht}),Wt.forEach((X,tt)=>{X.flag.userData.anim(k+tt),X.dr?.userData.anim(k+tt*1.7,X.dr.userData.fly);for(let ht of X.workers)ht.userData.walk(k,ee-(ht.userData.moving??-9)<.06);for(let ht of["guard","out"])for(let Nt of X.men[ht])Nt.userData.walk(k+Nt.id,ee-(Nt.userData.moving??-9)<.06);X.fire&&X.men.out.length&&Math.random()<.35&&kt(X.fire,ae(Kt(-.2,.2),Kt(1,1.8),Kt(-.2,.2)),Math.random()<.5?16742954:16760906,Kt(.15,.32),.5,-1)});let et=Wt.filter(X=>X.fire&&X.men.out.length);lo.forEach((X,tt)=>{let ht=et[tt];X.intensity=ht?9+Math.sin(k*17+tt)*2.5:0,ht&&(X.position.copy(ht.fire).y+=.7)}),U.forEach((X,tt)=>{X.rotation.y=k*.5+tt,X.position.y=1.5+Math.sin(k*1.6+tt)*.05}),qt&&Wt[qt.turn]?($n.visible=!0,$n.position.copy(Wt[qt.turn].g.position).y+=.12,$n.material.opacity=.55+Math.sin(k*3)*.3,$n.material.color.set(_n[qt.turn].css)):$n.visible=!1;for(let X=0;X<lt;X++){let tt=Qt[X];if(tt.l<=0){Dt[X]&&(Dt[X]=0);continue}tt.l-=B,tt.v.y-=tt.g*B,ct[X*3]+=tt.v.x*B,ct[X*3+1]+=tt.v.y*B,ct[X*3+2]+=tt.v.z*B,Dt[X]=tt.s*Math.min(1,tt.l/tt.m*2)}if(j.attributes.position.needsUpdate=j.attributes.size.needsUpdate=j.attributes.color.needsUpdate=!0,Rt){let X=e?1:1-Math.exp(-B*2.6);a.position.lerp(Rt.p,X),o.target.lerp(Rt.t,X),a.position.distanceTo(Rt.p)<.15&&(Rt=null)}else if(ut&&!e){let X=.035*B,tt=a.position.x,ht=a.position.z;a.position.x=tt*Math.cos(X)+ht*Math.sin(X),a.position.z=ht*Math.cos(X)-tt*Math.sin(X)}o.update(),de=e?0:Math.max(0,de-B),Ri.set(Kt(-1,1),Kt(-1,1),0).multiplyScalar(de*.35),a.position.add(Ri),i.render(r,a),a.position.sub(Ri),++qr>40&&document.visibilityState==="visible"&&(hi=hi*.96+L*.04,hi>.034&&s>.8&&(s=Math.max(.8,s*.8),i.setPixelRatio(s),ne(),s<1.1&&c.shadow.mapSize.x>1024&&(c.shadow.mapSize.setScalar(1024),c.shadow.map?.dispose(),c.shadow.map=null),qr=-40,hi=.02))}return i.setAnimationLoop(Dc),{sync:v,play:Mt,focus:Ct,poke:Ws,reset:R,follow:wt,kpos:Gr,set speed(S){oe=S},set seat(S){D=S,Rt=_t(),ut=!1,Q=-99},overview(){Rt=_t(),Q=-99},idle(){ut=!0,Rt=_t()},set onPick(S){Ve=S},set onToy(S){hn=S},inset(S,L){S===ft&&L===$t||(ft=S,$t=L,ne())},set day(S){Yr=qn*S-ee},info:()=>({...i.info.render,pr:s,slow:hi}),cam:a,ctl:o}}var Ep="https://enhqzgjqqyubgfysnjib.supabase.co",Hv="sb_publishable_w3aqbIxj_ECmMOUhANPebw_thGqD9o1";async function Ec(n){let t;try{t=await fetch(Ep+"/functions/v1/dragons",{method:"POST",body:JSON.stringify(n),signal:AbortSignal.timeout(15e3)})}catch{throw new Error("\u05D0\u05D9\u05DF \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E9\u05E8\u05EA. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8 \u05D5\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1")}let e=await t.json().catch(()=>({error:"\u05EA\u05E7\u05DC\u05D4 \u05D1\u05E9\u05E8\u05EA"}));if(!t.ok)throw new Error(e.error||"\u05EA\u05E7\u05DC\u05D4 \u05D1\u05E9\u05E8\u05EA");return e}function Rp(n,t,e){let i="realtime:dk-"+n,s,r=0,a,o=!1,l=0,c=(d,u,f=i)=>{s?.readyState===1&&s.send(JSON.stringify({topic:f,event:d,payload:u,ref:String(++r),join_ref:"1"}))},h=()=>{o||(s=new WebSocket(`${Ep.replace("https","wss")}/realtime/v1/websocket?apikey=${Hv}&vsn=1.0.0`),s.onopen=()=>{l=0,c("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},private:!1}}),clearInterval(a),a=setInterval(()=>c("heartbeat",{},"phoenix"),25e3),e()},s.onmessage=d=>{let u=JSON.parse(d.data);u.event==="broadcast"&&t(u.payload.event,u.payload.payload||{})},s.onclose=()=>{clearInterval(a),o||setTimeout(h,Math.min(15e3,800*2**l++))})};return h(),{send:(d,u)=>c("broadcast",{type:"broadcast",event:d,payload:u}),close:()=>{o=!0,clearInterval(a),s?.close()}}}var li=n=>document.querySelector(n),Vs=li("#ui"),Ne=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),$e={wood:"\u05E2\u05E5",stone:"\u05D0\u05D1\u05DF",iron:"\u05D1\u05E8\u05D6\u05DC",food:"\u05DE\u05D6\u05D5\u05DF"},Xr={warehouse:"\u05DE\u05D7\u05E1\u05DF",mine:"\u05DE\u05DB\u05E8\u05D4",market:"\u05E9\u05D5\u05E7",academy:"\u05D0\u05E7\u05D3\u05DE\u05D9\u05D4",treasury:"\u05D1\u05D9\u05EA \u05D0\u05D5\u05E6\u05E8",citadel:"\u05DE\u05E6\u05D5\u05D3\u05D4"},Tu=["\u05D1\u05D9\u05E6\u05D4","\u05D3\u05E8\u05E7\u05D5\u05DF \u05E6\u05E2\u05D9\u05E8","\u05D3\u05E8\u05E7\u05D5\u05DF \u05D1\u05D5\u05D2\u05E8","\u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05D2\u05D3\u05D9"],Wv={army:"3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD",dragon:"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E6\u05E2\u05D9\u05E8",building:"\u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 2"},Au={easy:"\u05E7\u05DC",mid:"\u05D1\u05D9\u05E0\u05D5\u05E0\u05D9",hard:"\u05E7\u05E9\u05D4"},so=[,["\u05D2\u05E9\u05E8 \u05E2\u05E5 \u05E2\u05DC \u05D4\u05E0\u05D7\u05DC","\u05D8\u05D7\u05E0\u05EA \u05E7\u05DE\u05D7","\u05D1\u05D0\u05E8 \u05DC\u05DB\u05E4\u05E8","\u05D2\u05D3\u05E8 \u05DC\u05E2\u05D3\u05E8","\u05E1\u05DB\u05DB\u05EA \u05D3\u05D9\u05D9\u05D2\u05D9\u05DD","\u05E8\u05E4\u05EA \u05D7\u05DC\u05D1","\u05E9\u05D1\u05D9\u05DC \u05DC\u05D9\u05E2\u05E8","\u05EA\u05E0\u05D5\u05E8 \u05DC\u05D7\u05DD"],["\u05D3\u05E8\u05DA \u05D0\u05D1\u05DF \u05DC\u05E2\u05D9\u05E8","\u05E0\u05DE\u05DC \u05D3\u05D9\u05D9\u05D2\u05D9\u05DD","\u05DE\u05D2\u05D3\u05DC \u05E9\u05E2\u05D5\u05DF","\u05D0\u05DB\u05E1\u05E0\u05D9\u05D4 \u05DC\u05E1\u05D5\u05D7\u05E8\u05D9\u05DD","\u05D1\u05D9\u05EA \u05DE\u05E8\u05D7\u05E5","\u05D2\u05E9\u05E8 \u05D0\u05D1\u05DF","\u05D7\u05D5\u05DE\u05EA \u05D4\u05DB\u05E4\u05E8","\u05DE\u05E7\u05D3\u05E9 \u05D4\u05DB\u05E4\u05E8"],["\u05E9\u05E2\u05E8 \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4","\u05DE\u05D1\u05E6\u05E8 \u05D4\u05D4\u05E8\u05D9\u05DD","\u05DE\u05DB\u05E8\u05D4 \u05D4\u05DB\u05E1\u05E3","\u05D7\u05D2\u05D9\u05D2\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD","\u05E1\u05D5\u05DC\u05DC\u05EA \u05D4\u05D7\u05D5\u05E3","\u05D4\u05D9\u05DB\u05DC \u05D4\u05D0\u05D1\u05D9\u05E8\u05D9\u05DD","\u05DE\u05D2\u05D3\u05DC \u05D4\u05E7\u05D5\u05E1\u05DD","\u05D0\u05D5\u05DC\u05DD \u05D4\u05DB\u05EA\u05E8"]],Cp=(n,t)=>({warehouse:`\u05E9\u05D5\u05DE\u05E8 ${Pt.wh[t]} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05DE\u05E4\u05E0\u05D9 \u05D2\u05E0\u05D1\u05D9\u05DD`,mine:["","\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3 \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8","2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8","2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8, \u05D2\u05DD \u05D1\u05E8\u05D6\u05DC"][t],market:`${[0,3,2,1][t]} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D4\u05D5\u05E4\u05DB\u05D9\u05DD \u05DC\u05DE\u05D6\u05D5\u05DF`,academy:["","\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4","\u05DE\u05D1\u05E0\u05D9\u05DD \u05D6\u05D5\u05DC\u05D9\u05DD \u05D1\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3","\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4"][t],treasury:`\u05E2\u05D5\u05D3 ${t} \u05D6\u05D4\u05D1 \u05E2\u05DC \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4`,citadel:`${Pt.citadelVp[t]} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA`})[n],Xv={wood:'<g fill="#b87a42" stroke="#6b3f1c" stroke-width="1.4"><rect x="3" y="14" width="20" height="7" rx="3.5"/><rect x="9" y="6" width="20" height="7" rx="3.5"/></g><g fill="#e9c592" stroke="#6b3f1c"><circle cx="6.5" cy="17.5" r="2.4"/><circle cx="12.5" cy="9.5" r="2.4"/></g>',stone:'<path d="M4 21l4-10 8-4 7 4 5 10z" fill="#a9b1b7" stroke="#59646b" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 11l6 3 9-3M14 14l1 7" fill="none" stroke="#59646b" stroke-width="1.2"/>',iron:'<g stroke="#38506b" stroke-width="1.4" stroke-linejoin="round"><path d="M3 21l3-7h9l3 7z" fill="#7f9fc2"/><path d="M15 21l3-7h8l3 7z" fill="#6d8db1"/><path d="M9 13l3-7h9l3 7z" fill="#a5c1de"/></g>',food:'<path d="M3 17c0-7 6-10 13-10s13 3 13 10c0 3-2 4-4 4H7c-2 0-4-1-4-4z" fill="#e2a440" stroke="#85540f" stroke-width="1.4"/><path d="M11 9l-2 6M17 8l-1 7M23 10l0 6" stroke="#fbe3a8" stroke-width="2" stroke-linecap="round"/>',gold:'<circle cx="16" cy="14" r="10" fill="#e6b450" stroke="#85590f" stroke-width="1.6"/><circle cx="16" cy="14" r="6.4" fill="none" stroke="#85590f" stroke-width="1.3"/>'},ro=n=>`<svg viewBox="0 0 32 28" role="img" aria-label="${$e[n]||"\u05D6\u05D4\u05D1"}">${Xv[n]}</svg>`,$v={market:'<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',build:'<path d="M4 20V9l3-2 3 2v3h4V9l3-2 3 2v11zM10 20v-4h4v4"/>',quest:'<path d="M6 3h11a3 3 0 013 3v1h-4M6 3a3 3 0 00-2 3v12a3 3 0 003 3h8a3 3 0 003-3v-1M8 8h5M8 12h6M8 16h4"/>',dragon:'<path d="M4 19c4 0 5-4 5-7 0-4 3-7 8-7l3 4-4 2c3 3 1 9-5 9M9 12L4 6l1 7"/>',army:'<path d="M5 4l10 10M15 14l3-1M14 15l-1 3M19 4L9 14M9 14l-3-1M10 15l1 3M15 15l4 4M9 15l-4 4"/>',trade:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',on:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.500a8 8 0 010 11"/>',off:'<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>',help:'<path d="M9 9a3 3 0 116 0c0 2-3 2.500-3 5M12 17.500v.5"/><circle cx="12" cy="12" r="9.500"/>',map:'<path d="M3 11l9-7 9 7M6 9v10h12V9"/>',exit:'<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>',fast:'<path d="M4 5l8 7-8 7zM12 5l8 7-8 7z"/>'},no=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$v[n]}</svg>`,Up=n=>`<svg class="shield" viewBox="0 0 24 28" aria-hidden="true"><path d="M2 2h20v12c0 7-5 10-10 13C7 24 2 21 2 14z" fill="${_n[n].css}" stroke="#fff8" stroke-width="1.5"/><path d="${["M8 20V9h2v2h1V9h2v2h1V9h2v11z","M12 20v-5M12 6a4 4 0 014 5 3 3 0 01-4 4 3 3 0 01-4-4 4 4 0 014-5z","M5 10c4 0 6 3 7 5 1-2 3-5 7-5-2 5-4 8-7 9-3-1-5-4-7-9z","M8 20c0-4 1-5 2-6l-3-1c1-4 4-6 7-6l1-2 1 3c2 3 2 8 1 12z"][n]}" fill="#fff" stroke="#fff" stroke-width="1.4"/></svg>`,bu=location.hash==="#test2"?"b-":"",Dn={get:n=>{try{return JSON.parse(localStorage.getItem(bu+n))}catch{return null}},set:(n,t)=>{try{t==null?localStorage.removeItem(bu+n):localStorage.setItem(bu+n,JSON.stringify(t))}catch{}}},$i=(n,t)=>`<span class="cost">${we.filter(e=>t[e]).map(e=>`<span class="${n&&n.res[e]<t[e]?"miss":""}" ${n&&n.res[e]<t[e]?`title="\u05D7\u05E1\u05E8 ${t[e]-n.res[e]}"`:""}>${ro(e)}${t[e]}</span>`).join("")}</span>`,Pp,ps=n=>{let t=li("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Pp),Pp=setTimeout(()=>t.classList.remove("on"),2600)},qv=()=>{let n=()=>{};return{sync:n,play:()=>new Promise(t=>setTimeout(t,500)),focus:n,poke:n,reset:n,overview:n,idle:n,inset:n}},Pe;try{Pe=Ap(li("#c"))}catch(n){console.warn(n),Pe=qv(),document.body.classList.add("flat")}var P={scr:"home",name:Dn.get("dk-name")||"",mode:"full",level:"mid",n:3,st:null,shown:null,me:0,seen:0,busy:!1,wait:!1,tab:null,sel:[],blind:0,qty:{recruit:1,out:1},tgt:-1,log:[],room:null,ch:null,tip:null,help:!1,fast:!1,give:{},get:{},tr:{give:"wood",get:"stone"}},Pc=()=>!!P.room,oo=()=>P.shown.players[P.me],Wr=()=>P.shown&&!P.shown.over&&P.shown.turn===P.me&&!P.busy&&!P.wait,ks=n=>n===P.me?"\u05D0\u05EA\u05D4":P.shown.players[n].name,Ip=n=>n===1?"\u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3":`${n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD`,Gs=n=>{let t={};return n.forEach(e=>t[e]=(t[e]||0)+1),Object.entries(t).map(([e,i])=>i>1?`${i} ${$e[e]}`:$e[e]).join(" \u05D5")},Dp=n=>Gs(we.flatMap(t=>Array(n[t]||0).fill(t)));function Lp(n){let t=n.p===P.me,e=n.p!=null?Ne(ks(n.p)):"",i=(s,r)=>`${e}: ${t?s:r||s}`;switch(n.k){case"turn":return`${t?"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA":"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC "+e}${n.got.length?`, \u05E0\u05DB\u05E0\u05E1\u05D5 ${Gs(n.got)}`:""}`;case"take":return i(`\u05DC\u05E7\u05D9\u05D7\u05EA ${Gs(n.res)}${n.blind?" \u05DE\u05D4\u05E9\u05E7":""}`);case"build":return i(n.l===1?`\u05E0\u05D1\u05E0\u05D4 ${Xr[n.id]}`:`${Xr[n.id]} \u05E2\u05DC\u05D4 \u05DC\u05E8\u05DE\u05D4 ${n.l}`);case"buy":return i(`\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D7\u05D3\u05E9\u05D4, ${so[n.m.tier][n.m.n]}`);case"complete":return i(`\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4 "${so[n.m.tier][n.m.n]}"${n.vp?`, ${n.vp} \u05E0\u05E7\u05F3`:""}`);case"feed":return i(`\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D2\u05D3\u05DC! \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D4\u05D5\u05D0 ${Tu[n.l]}`);case"recruit":return i(n.n===1?"\u05D2\u05D5\u05D9\u05E1 \u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3":`\u05D2\u05D5\u05D9\u05E1\u05D5 ${n.n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD`);case"out":return i(n.n===1?"\u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3 \u05D9\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4":`${n.n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05E6\u05D0\u05D5 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4`);case"back":return i("\u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D7\u05D6\u05E8\u05D5 \u05D4\u05D1\u05D9\u05EA\u05D4");case"starve":return i("\u05D0\u05D9\u05DF \u05DE\u05D6\u05D5\u05DF, \u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D7\u05D6\u05E8\u05D5 \u05D4\u05D1\u05D9\u05EA\u05D4");case"attack":return n.ok?`${e} \u05E0\u05D9\u05E6\u05D7 \u05D0\u05EA ${Ne(ks(n.to))} (${n.A} \u05DE\u05D5\u05DC ${n.D})${n.flag?", \u05D3\u05D2\u05DC!":""}${n.loot.length?` \u05E9\u05DC\u05DC: ${Gs(n.loot)}`:""}`:`${Ne(ks(n.to))} \u05D4\u05D3\u05E3 \u05D0\u05EA ${e} (${n.A} \u05DE\u05D5\u05DC ${n.D})`;case"dout":return i("\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D9\u05E6\u05D0 \u05DC\u05E9\u05D7\u05E8 \u05DC\u05D8\u05E8\u05E3");case"dattack":return n.ok?`\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E9\u05DC ${e} \u05EA\u05E7\u05E3 \u05D0\u05EA ${Ne(ks(n.to))}${n.burn.length?` \u05D5\u05E9\u05E8\u05E3 ${Gs(n.burn)}`:""}`:`${Ne(ks(n.to))} \u05D4\u05D3\u05E3 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E9\u05DC ${e}`;case"heal":return i("\u05D7\u05D9\u05D9\u05DC \u05D4\u05D7\u05DC\u05D9\u05DD");case"bank":return i(`3 ${$e[n.give]} \u05D4\u05D5\u05D7\u05DC\u05E4\u05D5 \u05D1${$e[n.get]}`);case"gold":return i(`2 ${$e[n.give]} \u05D4\u05E4\u05DB\u05D5 \u05DC\u05D6\u05D4\u05D1`);case"food":return i(`\u05E0\u05E7\u05E0\u05D5 ${n.n} \u05DE\u05D6\u05D5\u05DF`);case"cook":return i(`${$e[n.give]} \u05D4\u05E4\u05DA \u05DC\u05BE${n.n} \u05DE\u05D6\u05D5\u05DF`);case"offer":return i(`\u05DE\u05E6\u05D9\u05E2 ${Dp(n.give)} \u05EA\u05DE\u05D5\u05E8\u05EA ${Dp(n.get)}`);case"deal":return`${e} \u05D5${Ne(ks(n.to))} \u05E1\u05D2\u05E8\u05D5 \u05E2\u05E1\u05E7\u05D4`;case"spill":return i(`\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD, ${Gs(n.res)} \u05D7\u05D6\u05E8\u05D5 \u05DC\u05E9\u05E7`);case"harvest":return"\u05D9\u05D5\u05DD \u05E7\u05E6\u05D9\u05E8: \u05DB\u05D5\u05DC\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05DE\u05D6\u05D5\u05DF";case"fair":return"\u05D9\u05E8\u05D9\u05D3: \u05DB\u05DC \u05D4\u05E9\u05D5\u05E7 \u05DE\u05EA\u05D7\u05DC\u05E3";case"bag2":return"\u05D4\u05E9\u05E7 \u05D4\u05E9\u05E0\u05D9 \u05E0\u05E4\u05EA\u05D7: \u05D9\u05D5\u05EA\u05E8 \u05D1\u05E8\u05D6\u05DC, \u05D5\u05D2\u05DD \u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0";case"wild":return n.coop?n.hit.length?"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! \u05DC\u05D0 \u05D4\u05D9\u05D4 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05D6\u05D5\u05DF, \u05D5\u05D4\u05D5\u05D0 \u05DC\u05E7\u05D7 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD":"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! \u05D4\u05D0\u05DB\u05DC\u05EA\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D9\u05D7\u05D3 \u05D5\u05D4\u05D5\u05D0 \u05E2\u05E3 \u05DE\u05E9\u05DD":`\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! ${n.hit.length?"\u05E0\u05E4\u05D2\u05E2\u05D5: "+n.hit.map(s=>Ne(ks(s[0]))).join(", "):"\u05DB\u05D5\u05DC\u05DD \u05DE\u05D5\u05D2\u05E0\u05D9\u05DD"}`;case"over":return`${e} ${t?"\u05E0\u05D9\u05E6\u05D7\u05EA!":"\u05E0\u05D9\u05E6\u05D7 \u05D1\u05DE\u05E9\u05D7\u05E7"}`;default:return""}}var io=null,Eu=!1;function Cu(n){io=n,Eu||Yv()}async function Yv(){for(Eu=!0,P.busy=!0;io;){let n=io;io=null,n.seq<P.seen&&(P.seen=0,Pe.reset(),P.log=[]);let t=n.evs.filter(s=>s.s>P.seen),e=!P.shown||P.scr!=="game"||document.hidden||t.length&&t[0].s>P.seen+1;if(P.scr!=="game"&&(P.scr="game",Pe.seat=P.me),P.shown||(P.shown=n,Pe.sync(n)),e)t.forEach(s=>{let r=Lp(s);r&&P.log.unshift(r)});else{Pe.speed=(P.fast?3:1.25)*(t.length>24?1.6:1),t.some(r=>r.p!=null&&r.p!==P.me&&r.k!=="turn")&&Pe.overview(),En();for(let r of t){let a=Lp(r);if(a){P.log.unshift(a);let o=li(".say");o&&(o.innerHTML=a)}await Promise.race([Pe.play(r,n).catch(console.error),new Promise(o=>setTimeout(o,9e3))])}}P.log.length=Math.min(P.log.length,60),P.seen=n.seq;let i=P.shown.turn;P.shown=n,Pe.sync(n),!n.over&&n.turn===P.me&&(i!==P.me||e)&&(ue("turn"),P.sel=[],P.blind=0)}Eu=!1,P.busy=!1,En()}async function Xe(n,t){if(Br(),!P.wait){if(P.tip=null,!Pc()){let e=fi(P.st,P.me,n);if(e){ps(e);return}Fc(P.st),P.sel=[],P.blind=0,Dn.set("dk-local",P.st),n.t==="prefs"?(P.shown=structuredClone(Jr(P.st)),Pe.sync(P.shown),En()):Cu(structuredClone(Jr(P.st)));return}P.wait=!0,t||En();try{let e=await Ec({a:"move",code:P.room.code,token:P.room.token,m:n});P.wait=!1,P.sel=[],P.blind=0,Ic(e),n.t==="prefs"&&(P.shown=e.state,Pe.sync(e.state),En())}catch(e){P.wait=!1,ps(e.message),ao(),En()}}}function Ic(n){!P.room||n.v<P.room.v||(P.room.v=n.v,P.room.idle=Date.now()-(n.idle||0),!n.same&&(P.room.seats=n.seats,P.room.mode=n.mode,P.me=Math.max(0,n.me),P.room.in=n.me>=0,n.state?Cu(n.state):(P.scr="lobby",En())))}var Su=!1;async function ao(){if(!(!P.room||Su)){Su=!0;try{if(Ic(await Ec({a:"get",code:P.room.code,token:P.room.token,v:P.room.v})),P.scr==="game"){let n=li("#nudge");n&&(n.hidden=!Fp())}}catch(n){n.message==="\u05D4\u05D7\u05D3\u05E8 \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0"&&(ps(n.message),Op())}Su=!1}}var Fp=()=>Pc()&&P.shown&&!P.shown.over&&P.shown.turn!==P.me&&Date.now()-P.room.idle>62e3;setInterval(()=>{P.room&&!document.hidden&&ao()},9e3);document.addEventListener("visibilitychange",()=>{document.hidden||ao()});function Np(n,t){P.room={code:n.code,token:t,v:0,seats:n.seats,mode:n.mode,idle:Date.now(),in:n.me>=0},Dn.set("dk-room-"+n.code,t),Dn.set("dk-last",n.code),history.replaceState(null,"","?room="+n.code+location.hash),P.shown=null,P.seen=0,P.log=[],P.ch?.close(),P.ch=Rp(n.code,(e,i)=>{e==="v"?i.v<=P.room?.v||ao():e==="toy"&&Pe.poke(String(i.id))},ao),Ic(n)}var Ru=async(n,t)=>{Br(),t&&(t.disabled=!0);try{return await Ec(n)}catch(e){return ps(e.message),t&&(t.disabled=!1),null}};function Op(){P.ch?.close(),P.ch=null,P.room=null,P.st=P.shown=null,P.seen=0,P.tab=null,P.scr="home",io=null,history.replaceState(null,"",location.pathname),Pe.reset(),Pe.idle(),zp(),En()}var Hr=async(n,t={})=>{let e=await Ru({a:n,code:P.room.code,token:P.room.token,...t});e&&Ic(e)};Pe.onToy=n=>{Br(),P.ch&&P.ch.send("toy",{id:n})};Pe.onPick=n=>{P.scr==="game"&&(n.k!=null&&n.k!==P.me?(Pe.focus(n.k),P.peek=n.k,P.tab="peek"):(P.tab=n.tab,n.tab==="market"&&n.i!=null&&Wr()&&Bp(n.i)),En())};var Bp=n=>{P.sel=P.sel.includes(n)?P.sel.filter(t=>t!==n):[...P.sel,n].slice(-2),P.sel.length+P.blind>2&&(P.blind=2-P.sel.length)},Rc=(n,t,e)=>`<div class="seg" role="group">${Object.entries(t).map(([i,s])=>`<button data-set="${n}" data-v="${i}" aria-pressed="${String(e)===i}">${s}</button>`).join("")}</div>`;function Zv(){let n=new URLSearchParams(location.search).get("room"),t=Dn.get("dk-last"),e=Dn.get("dk-local");return`<main class="home"><h1>\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD</h1>${document.body.classList.contains("flat")?"<p>\u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05EA\u05E6\u05D5\u05D2\u05D4 \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3\u05D9\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D4\u05DC\u05D5\u05D7\u05D5\u05EA \u05D1\u05DC\u05D1\u05D3.</p>":""}<p>${n?"\u05D4\u05D5\u05D6\u05DE\u05E0\u05EA \u05DC\u05E9\u05D7\u05E7. \u05DB\u05EA\u05D5\u05D1 \u05D0\u05EA \u05D4\u05E9\u05DD \u05E9\u05DC\u05DA \u05D5\u05D4\u05D9\u05DB\u05E0\u05E1.":"\u05D1\u05D5\u05E0\u05D9\u05DD \u05DE\u05DE\u05DC\u05DB\u05D4, \u05DE\u05D2\u05D3\u05DC\u05D9\u05DD \u05D3\u05E8\u05E7\u05D5\u05DF, \u05D5\u05DE\u05E0\u05E1\u05D9\u05DD \u05DC\u05D4\u05E7\u05D3\u05D9\u05DD \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD."}</p>
  <label class="field">\u05D4\u05E9\u05DD \u05E9\u05DC\u05DA<input id="name" maxlength="14" autocomplete="nickname" value="${Ne(P.name)}"></label>
  ${n?`<button class="btn go" data-do="join" data-code="${Ne(n)}">\u05D4\u05D9\u05DB\u05E0\u05E1 \u05DC\u05D7\u05D3\u05E8 ${Ne(n)}</button><button class="btn ghost" data-do="noinv">\u05DC\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9</button>`:P.scr==="solo"?`<div class="field">\u05DB\u05DE\u05D4 \u05D9\u05E8\u05D9\u05D1\u05D9\u05DD${Rc("n",{1:"\u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9\u05D9\u05DD",3:"\u05E9\u05DC\u05D5\u05E9\u05D4"},P.n)}</div><div class="field">\u05E8\u05DE\u05EA \u05D4\u05D9\u05E8\u05D9\u05D1\u05D9\u05DD${Rc("level",Au,P.level)}</div><div class="field">\u05E1\u05D5\u05D2 \u05D4\u05DE\u05E9\u05D7\u05E7${Rc("mode",{full:"\u05DE\u05DC\u05D0",family:"\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9"},P.mode)}</div><p class="modeN">${Jv()}</p><button class="btn go" data-do="solo">\u05D4\u05EA\u05D7\u05DC \u05DC\u05E9\u05D7\u05E7</button><button class="btn ghost" data-do="home">\u05D7\u05D6\u05E8\u05D4</button>`:`<button class="btn go" data-do="create">\u05E4\u05EA\u05D7 \u05DE\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D7\u05D1\u05E8\u05D9\u05DD</button><div class="row"><button class="btn" data-do="gosolo">\u05E9\u05D7\u05E7 \u05DE\u05D5\u05DC \u05D4\u05DE\u05D7\u05E9\u05D1</button><button class="btn" data-do="askcode">\u05D4\u05E6\u05D8\u05E8\u05E3 \u05E2\u05DD \u05E7\u05D5\u05D3</button></div>${t&&Dn.get("dk-room-"+t)?`<button class="btn ghost" data-do="join" data-code="${Ne(t)}">\u05D7\u05D6\u05D5\u05E8 \u05DC\u05D7\u05D3\u05E8 ${Ne(t)}</button>`:""}${e&&!e.over?'<button class="btn ghost" data-do="resume">\u05D4\u05DE\u05E9\u05DA \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05E9\u05E9\u05DE\u05E8\u05EA</button>':""}`}</main>`}var Jv=()=>P.mode==="family"?"\u05D1\u05DC\u05D9 \u05E6\u05D1\u05D0 \u05D5\u05D1\u05DC\u05D9 \u05EA\u05E7\u05D9\u05E4\u05D5\u05EA, 4 \u05DE\u05D1\u05E0\u05D9\u05DD, \u05E2\u05D3 12 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DE\u05EA\u05D0\u05D9\u05DD \u05DE\u05D2\u05D9\u05DC 6.":"\u05DB\u05D5\u05DC\u05DC \u05E6\u05D1\u05D0, \u05EA\u05E7\u05D9\u05E4\u05D5\u05EA \u05D5\u05BE6 \u05DE\u05D1\u05E0\u05D9\u05DD, \u05E2\u05D3 15 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.";function Kv(){let n=P.room,t=P.me===0;return`<main class="home"><div class="field">\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D3\u05E8<div class="code">${Ne(n.code)}</div></div><button class="btn go" data-do="share">\u05E9\u05DC\u05D7 \u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D7\u05D1\u05E8\u05D9\u05DD</button><div>${n.seats.map((e,i)=>`<div class="seat">${Up(i)}<b>${Ne(e.name)}${i===P.me?" (\u05D0\u05EA\u05D4)":""}</b>${e.ai?`<span>\u05DE\u05D7\u05E9\u05D1, ${Au[e.ai]}</span>`:""}${t&&i?`<button class="btn sm" data-do="kick" data-i="${i}" aria-label="\u05D4\u05E1\u05E8 \u05D0\u05EA ${Ne(e.name)}">\u05D4\u05E1\u05E8</button>`:""}</div>`).join("")}</div>
  ${t?`${n.seats.length<4?`<div class="field">\u05D4\u05D5\u05E1\u05E3 \u05E9\u05D7\u05E7\u05DF \u05DE\u05D7\u05E9\u05D1<div class="row">${Object.entries(Au).map(([e,i])=>`<button class="btn sm" data-do="ai" data-l="${e}">${i}</button>`).join("")}</div></div>`:""}<div class="field">\u05E1\u05D5\u05D2 \u05D4\u05DE\u05E9\u05D7\u05E7${Rc("rmode",{full:"\u05DE\u05DC\u05D0",family:"\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9"},n.mode)}</div><button class="btn go" data-do="start" ${n.seats.length<2?"disabled":""}>${n.seats.length<2?"\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC\u05E9\u05D7\u05E7\u05DF \u05E0\u05D5\u05E1\u05E3":"\u05D4\u05EA\u05D7\u05DC \u05DC\u05E9\u05D7\u05E7"}</button>`:`<p>${n.in?`\u05DE\u05D7\u05DB\u05D9\u05DD \u05E9${Ne(n.seats[0].name)} \u05D9\u05EA\u05D7\u05D9\u05DC \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7.`:"\u05D0\u05EA\u05D4 \u05E6\u05D5\u05E4\u05D4 \u05D1\u05D7\u05D3\u05E8 \u05D4\u05D6\u05D4."}</p>`}<button class="btn ghost" data-do="leave">\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D3\u05E8</button></main>`}function jv(){let n=P.shown,t=oo(),e=Wr()&&n.acts>0,i=l=>l?"":"disabled",s=(l,c)=>`<div class="hd"><h2>${l}</h2><button class="close" data-do="close" aria-label="\u05E1\u05D2\u05D5\u05E8">\xD7</button></div>${c?`<p class="note">${c}</p>`:""}`;if(P.tab==="market"){let l=P.sel.length+P.blind;return s("\u05E9\u05D5\u05E7","\u05D1\u05D7\u05E8 \u05E2\u05D3 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DE\u05D4\u05E9\u05E7 \u05E9\u05D5\u05DC\u05E4\u05D9\u05DD \u05D1\u05D4\u05E4\u05EA\u05E2\u05D4.")+`<div class="mk">${n.market.map((c,h)=>`<button class="tok" data-do="pick" data-i="${h}" aria-pressed="${P.sel.includes(h)}" ${i(e)}>${ro(c)}${$e[c]}</button>`).join("")}<button class="tok" data-do="blind" aria-pressed="${P.blind>0}" ${i(e)}><svg viewBox="0 0 32 28" aria-hidden="true"><path d="M11 4h10l-2 5c5 3 8 7 8 12 0 4-4 5-11 5S5 25 5 21C5 16 8 12 13 9z" fill="#a9683f" stroke="#5a3015" stroke-width="1.5"/></svg>\u05E9\u05E7${P.blind?" \xD7"+P.blind:""}</button></div><button class="btn go" data-do="take" ${i(e&&l)}>${l?`\u05E7\u05D7 ${l===1?"\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3":"2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}`:"\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}</button>`}if(P.tab==="build")return s("\u05D1\u05E0\u05D9\u05D9\u05D4",`\u05E8\u05DE\u05D4 3 \u05E9\u05D5\u05D5\u05D4 ${Pt.l3vp} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05E9\u05DC\u05D5\u05E9\u05D4 \u05DE\u05D1\u05E0\u05D9\u05DD \u05D1\u05E8\u05DE\u05D4 3 \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E2\u05D5\u05D3 ${Pt.l3set}.`)+`<div class="list">${Jn(n).map(l=>{let c=t.b[l],h=Zi(t,l);return`<div class="it"><div class="t"><span>${Xr[l]}</span><span class="pips" role="img" aria-label="\u05E8\u05DE\u05D4 ${c} \u05DE\u05EA\u05D5\u05DA 3">${[1,2,3].map(d=>`<i class="${c>=d?"f":""}"></i>`).join("")}</span></div>${c?`<p class="note">\u05E2\u05DB\u05E9\u05D9\u05D5: ${Cp(l,c)}</p>`:""}${h?`<p class="note">${c?"\u05D0\u05D7\u05E8\u05D9 \u05E9\u05D3\u05E8\u05D5\u05D2":"\u05E0\u05D5\u05EA\u05DF"}: ${Cp(l,c+1)}</p><button class="btn" data-do="build" data-id="${l}" ${i(e&&dn(t,h))}>${c?"\u05E9\u05D3\u05E8\u05D2":"\u05D1\u05E0\u05D4"} ${$i(t,h)}</button>`:'<p class="note"><b>\u05D4\u05D2\u05D9\u05E2 \u05DC\u05E9\u05D9\u05D0</b></p>'}</div>`}).join("")}</div>`;if(P.tab==="quest"){let l=(c,h,d)=>{let u=ys(t,c),f=Ys(t,c),m=t.hand.length>=qs(t);return`<div class="it t${c.tier}"><div class="t"><span>${so[c.tier][c.n]}</span><span class="pts">${Pt.mVp[c.tier]?`${Pt.mVp[c.tier]} \u05E0\u05E7\u05F3`:""}</span></div><div>${$i(d?t:null,u)}</div><p class="note">${Pt.mGold[c.tier]?`\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${Pt.mGold[c.tier]+t.b.treasury} \u05D6\u05D4\u05D1, \u05D5`:"\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD "}\u05D4\u05E0\u05D7\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4 \u05E2\u05DC ${$e[c.sym]}.${c.req?` <b>\u05D3\u05D5\u05E8\u05E9 ${Wv[c.req]}${f?" (\u05D9\u05E9 \u05DC\u05DA)":""}.</b>`:""}</p>${d?`<button class="btn go" data-do="complete" data-i="${h}" ${i(e&&f&&dn(t,u))}>\u05D4\u05E9\u05DC\u05DD</button>`:`<button class="btn" data-do="buy" data-t="${c.tier}" data-i="${h}" ${i(e&&!m&&t.gold>=Pt.price[c.tier])}>${m?"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05D1\u05D9\u05D3":`\u05E7\u05D7 \u05EA\u05DE\u05D5\u05E8\u05EA ${Pt.price[c.tier]} \u05D6\u05D4\u05D1`}</button>`}</div>`};return s("\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA",`\u05D1\u05D9\u05D3 ${t.hand.length} \u05DE\u05EA\u05D5\u05DA ${qs(t)}. \u05E7\u05D5\u05E0\u05D9\u05DD \u05D1\u05D6\u05D4\u05D1, \u05D5\u05DE\u05E9\u05DC\u05D9\u05DE\u05D9\u05DD \u05E2\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD.`)+(t.hand.length?`<b>\u05D1\u05D9\u05D3 \u05E9\u05DC\u05DA</b><div class="list">${t.hand.map((c,h)=>l(c,h,!0)).join("")}</div>`:"")+[3,2,1].map(c=>`<b>${["","\u05E7\u05DC\u05D5\u05EA","\u05D1\u05D9\u05E0\u05D5\u05E0\u05D9\u05D5\u05EA","\u05E7\u05E9\u05D5\u05EA"][c]}</b><div class="list">${n.rows[c].map((h,d)=>l(h,d,!1)).join("")}</div>`).join("")}let r=n.players.map((l,c)=>c).filter(l=>l!==P.me&&n.shield!==l);r.includes(P.tgt)||(P.tgt=r[0]??-1);let a=`<select data-ch="tgt" aria-label="\u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3">${r.map(l=>`<option value="${l}" ${l===P.tgt?"selected":""}>${Ne(n.players[l].name)}, \u05D4\u05D2\u05E0\u05D4 ${Rn(n.players[l])}, \u05DE\u05D5\u05DC \u05D3\u05E8\u05E7\u05D5\u05DF ${di(n.players[l])}</option>`).join("")||"<option>\u05DB\u05D5\u05DC\u05DD \u05DE\u05D5\u05D2\u05E0\u05D9\u05DD</option>"}</select>`,o=n.players[P.tgt];if(P.tab==="dragon"){let l=Zs(t);return s(Tu[t.dragon],["\u05DE\u05D0\u05DB\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05D9\u05E6\u05D4 \u05D5\u05D4\u05D9\u05D0 \u05D1\u05D5\u05E7\u05E2\u05EA. \u05DB\u05DC \u05E9\u05DC\u05D1 \u05E9\u05D5\u05D5\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.","\u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D4\u05D1\u05D9\u05EA \u05DB\u05DE\u05D5 \u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3.","\u05DE\u05D1\u05D9\u05D0 \u05DE\u05E9\u05D0\u05D1 \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8, \u05D5\u05D9\u05DB\u05D5\u05DC \u05DC\u05EA\u05E7\u05D5\u05E3.","\u05E9\u05D9\u05D0 \u05D4\u05DB\u05D5\u05D7. \u05E9\u05D5\u05E8\u05E3 3 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05EA\u05E7\u05D9\u05E4\u05D4."][t.dragon]+` \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D4\u05D5\u05D0 \u05E9\u05D5\u05D5\u05D4 ${Pt.dragonVp[t.dragon]} \u05E0\u05E7\u05F3.`)+(l?`<button class="btn go" data-do="feed" ${i(e&&Js(t))}>\u05D4\u05D0\u05DB\u05DC ${$i(t,l)}</button>${t.dragon===1?'<p class="note">\u05DC\u05E9\u05DC\u05D1 \u05D4\u05D1\u05D0 \u05E6\u05E8\u05D9\u05DA \u05D2\u05DD \u05DE\u05D1\u05E0\u05D4 \u05D0\u05D7\u05D3 \u05D1\u05E8\u05DE\u05D4 2.</p>':""}<p class="note">\u05D1\u05E9\u05DC\u05D1 \u05D4\u05D1\u05D0: ${Pt.dragonVp[t.dragon+1]} \u05E0\u05E7\u05F3.</p>`:"")+(n.mode==="full"&&t.dragon>=2?t.dOut?`<div class="row">${a}</div><button class="btn war" data-do="dattack" ${i(e&&t.dReady&&o)}>${t.dReady?o?`\u05E9\u05DC\u05D7 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF (${t.dragon} \u05DE\u05D5\u05DC ${di(o)})`:"\u05D0\u05D9\u05DF \u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3":"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D9\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0"}</button>`:`<button class="btn" data-do="dout" ${i(e&&t.res.food>=Pt.dragonOut)}>\u05D4\u05D5\u05E6\u05D0 \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4, 3 \u05DE\u05D6\u05D5\u05DF</button><p class="note">\u05D4\u05D5\u05D0 \u05D9\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05E2\u05D3 \u05D0\u05D6 \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D4\u05D1\u05D9\u05EA.</p>`:"")}if(P.tab==="army"){let l=Math.min(t.pool,Math.floor(t.gold/Pt.soldier)),c=P.qty;c.recruit=Math.max(1,Math.min(c.recruit,l||1)),c.out=Math.max(1,Math.min(c.out,t.guards||1));let h=(d,u)=>`<span class="stp"><button data-do="q" data-k="${d}" data-d="-1" aria-label="\u05E4\u05D7\u05D5\u05EA" ${i(c[d]>1)}>\u2212</button><b>${c[d]}</b><button data-do="q" data-k="${d}" data-d="1" aria-label="\u05D9\u05D5\u05EA\u05E8" ${i(c[d]<u)}>+</button></span>`;return s("\u05E6\u05D1\u05D0",`\u05EA\u05E7\u05D9\u05E4\u05D4 \u05DE\u05E6\u05DC\u05D9\u05D7\u05D4 \u05DB\u05E9\u05D9\u05E9 \u05DC\u05DA \u05D9\u05D5\u05EA\u05E8 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05DE\u05D4\u05D4\u05D2\u05E0\u05D4. \u05D3\u05D2\u05DC \u05E9\u05D5\u05D5\u05D4 ${Pt.flagVp} \u05E0\u05E7\u05F3, \u05E2\u05D3 ${Pt.flagCap} \u05DE\u05DB\u05DC \u05D9\u05E8\u05D9\u05D1.`)+`<div class="army"><div><b>${t.guards}</b>\u05E9\u05D5\u05DE\u05E8\u05D9\u05DD</div><div><b>${t.out}</b>\u05D1\u05D7\u05D5\u05E5</div><div><b>${t.hurt}</b>\u05E4\u05E6\u05D5\u05E2\u05D9\u05DD</div><div><b>${t.pool}</b>\u05D1\u05DE\u05D0\u05D2\u05E8</div></div><div class="row">${h("recruit",l)}<button class="btn" data-do="recruit" ${i(e&&l)}>\u05D2\u05D9\u05D9\u05E1, ${c.recruit*Pt.soldier} \u05D6\u05D4\u05D1</button></div><div class="row">${h("out",t.guards)}<button class="btn" data-do="out" ${i(e&&t.guards)}>\u05D4\u05D5\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4</button>${t.out?`<button class="btn" data-do="back" ${i(e)}>\u05D4\u05D7\u05D6\u05E8</button>`:""}</div>${t.out?`<p class="note">\u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8: ${Zr(t.out)} \u05DE\u05D6\u05D5\u05DF \u05DC\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05D1\u05D7\u05D5\u05E5.</p><div class="row">${a}</div><button class="btn war" data-do="attack" ${i(e&&t.ready&&o)}>${t.ready?o?`\u05EA\u05E7\u05D5\u05E3 (${t.ready} \u05DE\u05D5\u05DC ${Rn(o)}${t.ready>Rn(o)?", \u05EA\u05E0\u05E6\u05D7":", \u05EA\u05E4\u05E1\u05D9\u05D3"})`:"\u05D0\u05D9\u05DF \u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3":"\u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0"}</button>`:'<p class="note">\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05D9\u05E6\u05D0\u05D5 \u05D4\u05D9\u05D5\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05EA\u05E7\u05D5\u05E3 \u05E8\u05E7 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05DB\u05D5\u05DC\u05DD \u05E8\u05D5\u05D0\u05D9\u05DD \u05D0\u05D5\u05EA\u05DD \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD.</p>'}${t.hurt?`<button class="btn" data-do="heal" ${i(Wr()&&t.res.food)}>\u05E8\u05E4\u05D0 \u05D7\u05D9\u05D9\u05DC, \u05DE\u05D6\u05D5\u05DF 1 (\u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D4)</button>`:""}`}if(P.tab==="trade"){let l=Wr()&&!n.traded,c=(u,f)=>`<select data-ch="${u}">${we.map(m=>`<option value="${m}" ${m===f?"selected":""}>${$e[m]}</option>`).join("")}</select>`,h=P.tr.give,d=(u,f)=>`<span class="cost">${ro(f)}</span><span class="stp"><button data-do="of" data-k="${u}" data-r="${f}" data-d="-1" aria-label="\u05E4\u05D7\u05D5\u05EA ${$e[f]}" ${i(P[u][f])}>\u2212</button><b>${P[u][f]||0}</b><button data-do="of" data-k="${u}" data-r="${f}" data-d="1" aria-label="\u05D9\u05D5\u05EA\u05E8 ${$e[f]}" ${i((P[u][f]||0)<(u==="give"?t.res[f]:6))}>+</button></span>`;return s("\u05E1\u05D7\u05E8",n.traded?"\u05DB\u05D1\u05E8 \u05E1\u05D7\u05E8\u05EA \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4.":"\u05E2\u05E1\u05E7\u05D4 \u05D0\u05D7\u05EA \u05D1\u05EA\u05D5\u05E8. \u05D4\u05D9\u05D0 \u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D4.")+`<div class="it"><b>\u05E2\u05DD \u05D4\u05D1\u05E0\u05E7</b><div class="row">\u05EA\u05DF ${c("trgive",h)} \u05E7\u05D1\u05DC ${c("trget",P.tr.get)}</div><button class="btn" data-do="bank" ${i(l&&t.res[h]>=3&&h!==P.tr.get)}>3 ${$e[h]} \u05EA\u05DE\u05D5\u05E8\u05EA 1 ${$e[P.tr.get]}</button><button class="btn" data-do="gold" ${i(l&&t.res[h]>=2&&t.gold<Pt.goldCap)}>2 ${$e[h]} \u05EA\u05DE\u05D5\u05E8\u05EA \u05D6\u05D4\u05D1</button>${Ji(t)&&h!=="food"?`<button class="btn" data-do="cook" ${i(l&&t.res[h]>=Ji(t))}>${Ji(t)} ${$e[h]} \u05EA\u05DE\u05D5\u05E8\u05EA \u05DE\u05D6\u05D5\u05DF, \u05E2\u05D3 3 \u05E4\u05E2\u05DE\u05D9\u05DD</button>`:""}<button class="btn" data-do="food" ${i(l&&t.gold)}>\u05D6\u05D4\u05D1 \u05EA\u05DE\u05D5\u05E8\u05EA ${ho(t)} \u05DE\u05D6\u05D5\u05DF</button></div><div class="it"><b>\u05E2\u05DD \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD</b><div class="row">\u05D0\u05E0\u05D9 \u05E0\u05D5\u05EA\u05DF</div><div class="row">${we.map(u=>d("give",u)).join("")}</div><div class="row">\u05D0\u05E0\u05D9 \u05DE\u05E7\u05D1\u05DC</div><div class="row">${we.map(u=>d("get",u)).join("")}</div><button class="btn go" data-do="offer" ${i(l&&we.some(u=>P.give[u])&&we.some(u=>P.get[u]))}>${n.offer?.p===P.me?"\u05D4\u05D4\u05E6\u05E2\u05D4 \u05E0\u05E9\u05DC\u05D7\u05D4":"\u05D4\u05E6\u05E2 \u05DC\u05DB\u05D5\u05DC\u05DD"}</button></div>`}if(P.tab==="peek"){let l=n.players[P.peek],c=Zn(l),{wh:h,yard:d}=Gn(l);return s(Ne(l.name),`\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA ${c.missions}, \u05DE\u05D1\u05E0\u05D9\u05DD ${c.buildings}, \u05D3\u05E8\u05E7\u05D5\u05DF ${c.dragon}, \u05D3\u05D2\u05DC\u05D9\u05DD ${c.flags}.`)+`<div class="it"><b>${Tu[l.dragon]}${l.dOut?", \u05D9\u05E6\u05D0 \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4":""}</b><p class="note">${n.mode==="full"?`${l.guards} \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD, ${l.out} \u05D1\u05D7\u05D5\u05E5. \u05D4\u05D2\u05E0\u05D4 ${Rn(l)}, \u05DE\u05D5\u05DC \u05D3\u05E8\u05E7\u05D5\u05DF ${di(l)}.${n.shield===P.peek?" <b>\u05DE\u05D5\u05D2\u05DF \u05DE\u05EA\u05E7\u05D9\u05E4\u05D4 \u05DB\u05E8\u05D2\u05E2.</b>":""}`:""}</p><div>\u05DE\u05D5\u05D2\u05DF \u05D1\u05DE\u05D7\u05E1\u05DF: ${$i(null,h)}</div><div>\u05D1\u05D7\u05E6\u05E8: ${$i(null,d)}</div><p class="note">${Jn(n).filter(u=>l.b[u]).map(u=>`${Xr[u]} ${l.b[u]}`).join(", ")}</p></div>`}if(P.tab==="mine"){let{wh:l,yard:c}=Gn(t),h=Zn(t);return s("\u05D4\u05DE\u05DE\u05DC\u05DB\u05D4 \u05E9\u05DC\u05DA",`\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA ${h.missions}, \u05DE\u05D1\u05E0\u05D9\u05DD ${h.buildings}, \u05D3\u05E8\u05E7\u05D5\u05DF ${h.dragon}, \u05D3\u05D2\u05DC\u05D9\u05DD ${h.flags}.`)+`<div class="it"><div>\u05DE\u05D5\u05D2\u05DF \u05D1\u05DE\u05D7\u05E1\u05DF: ${$i(null,l)}</div><div>\u05D7\u05E9\u05D5\u05E3 \u05D1\u05D7\u05E6\u05E8: ${$i(null,c)}</div><p class="note">\u05D9\u05E9 \u05DE\u05E7\u05D5\u05DD \u05DC\u05BE${$s(t)} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DE\u05D4 \u05E9\u05DC\u05D0 \u05E0\u05DB\u05E0\u05E1 \u05D7\u05D5\u05D6\u05E8 \u05DC\u05E9\u05E7 \u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8.</p><div class="row">\u05DC\u05E9\u05DE\u05D5\u05E8 \u05E7\u05D5\u05D3\u05DD \u05D1\u05DE\u05D7\u05E1\u05DF <select data-ch="keep">${we.map(d=>`<option value="${d}" ${t.keep[0]===d?"selected":""}>${$e[d]}</option>`).join("")}</select></div>${t.b.mine||t.dragon>=2?`<div class="row">\u05D4\u05DE\u05DB\u05E8\u05D4 \u05D5\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DE\u05D1\u05D9\u05D0\u05D9\u05DD <select data-ch="want"><option value="">\u05DE\u05D4 \u05E9\u05D7\u05E1\u05E8 \u05DC\u05D9</option>${we.map(d=>`<option value="${d}" ${t.want===d?"selected":""}>${$e[d]}</option>`).join("")}</select></div>`:""}<p class="note">\u05D4\u05E0\u05D7\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA: ${we.filter(d=>t.disc[d]).map(d=>`${t.disc[d]} ${$e[d]}`).join(", ")||"\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF"}</p></div>`}return""}var Qv=n=>{if(!Wr()||P.shown.acts<1)return!1;let t=oo(),e=P.shown;return n==="build"?Jn(e).some(i=>{let s=Zi(t,i);return s&&dn(t,s)}):n==="quest"?t.hand.some(i=>Ys(t,i)&&dn(t,ys(t,i))):n==="dragon"?Js(t)||t.dReady&&e.players.some((i,s)=>s!==P.me&&e.shield!==s&&t.dragon>di(i)):n==="army"?t.ready>0&&e.players.some((i,s)=>s!==P.me&&e.shield!==s&&t.ready>Rn(i)):!1},kp=()=>matchMedia("(min-width:900px),(orientation:landscape) and (max-height:520px)").matches;function tM(){!P.tab&&kp()&&(P.tab="mine");let n=P.shown,t=oo(),{yard:e}=Gn(t),i=Wr(),s=n.mode==="full",r=n.offer,a=r&&r.p!==P.me&&!P.busy&&P.dismiss!==n.seq?`<div class="offer"><b>${Ne(n.players[r.p].name)} \u05DE\u05E6\u05D9\u05E2 \u05DC\u05DA \u05E2\u05E1\u05E7\u05D4</b><div>\u05EA\u05E7\u05D1\u05DC: ${$i(null,r.give)}</div><div>\u05EA\u05D9\u05EA\u05DF: ${$i(t,r.get)}</div><div class="row"><button class="btn go" data-do="accept" ${dn(t,r.get)?"":"disabled"}>${dn(t,r.get)?"\u05E7\u05D1\u05DC":"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DC\u05DA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}</button><button class="btn" data-do="dismiss">\u05DC\u05D0 \u05E2\u05DB\u05E9\u05D9\u05D5</button></div></div>`:"";return`<header class="top"><div class="plq">${n.players.map((o,l)=>{let c=Zn(o).total;return`<button class="pl ${n.turn===l&&!n.over?"on":""}" style="--s:${_n[l].css}" data-do="peek" data-i="${l}" aria-label="${Ne(o.name)}, ${c} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA">${Up(l)}<span class="n">${Ne(l===P.me?o.name||"\u05D0\u05EA\u05D4":o.name)}</span><span class="v">${c}</span><span class="x"><span>${o.gold} \u05D6\u05D4\u05D1</span>${s?`<span>${n.shield===l?"\u05DE\u05D5\u05D2\u05DF":`\u05D4\u05D2\u05E0\u05D4 ${Rn(o)}`}</span>`:""}<span class="hide">${we.reduce((h,d)=>h+o.res[d],0)} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD</span></span><span class="bar"><i style="width:${Math.min(100,c/n.target*100)}%"></i></span></button>`}).join("")}</div>
  <div class="line"><div class="say">${P.log[0]||"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05EA\u05D7\u05D9\u05DC"}</div><button class="ic" data-do="fast" aria-pressed="${P.fast}" aria-label="${P.fast?"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05E8\u05D2\u05D9\u05DC\u05D4":"\u05D4\u05E8\u05E5 \u05DE\u05D4\u05E8"}" style="${P.fast?"color:var(--brass)":""}">${no("fast")}</button><button class="ic" data-do="map" aria-label="\u05D4\u05E6\u05D2 \u05D0\u05EA \u05DB\u05DC \u05D4\u05DC\u05D5\u05D7">${no("map")}</button><button class="ic" data-do="sound" aria-label="${Xi?"\u05D4\u05E9\u05EA\u05E7":"\u05D4\u05E4\u05E2\u05DC \u05E6\u05DC\u05D9\u05DC"}">${no(Xi?"on":"off")}</button><button class="ic" data-do="help" aria-label="\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD">${no("help")}</button></div></header>
  ${a}<section class="dock" aria-label="\u05D4\u05DC\u05D5\u05D7 \u05E9\u05DC\u05DA">${P.tab?`<div class="sheet" id="sheet">${jv()}</div>`:""}${P.tip?`<div class="tip"><span>${P.tip.text}</span><button class="btn sm" data-do="dotip">\u05E2\u05E9\u05D4 \u05D0\u05EA \u05D6\u05D4</button></div>`:""}
  <div class="rack"><button class="well r" data-do="mine" aria-label="\u05D4\u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05E9\u05DC\u05DA" style="color:inherit;gap:9px;justify-content:space-around">${we.map(o=>`<span style="display:inline-flex;align-items:center;gap:2px">${ro(o)}${t.res[o]}</span>`).join("")}</button><div class="well">${ro("gold")}${t.gold}</div></div>
  <div class="rack" style="align-items:center"><div class="acts" role="img" aria-label="\u05E0\u05E9\u05D0\u05E8\u05D5 ${i?n.acts:0} \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA">${Array.from({length:Pt.actions},(o,l)=>`<span class="dot ${i&&l<n.acts?"f":""}"></span>`).join("")}</div><span style="flex:1;min-width:0;font-size:14px">${i?n.acts?`\u05E0\u05E9\u05D0\u05E8\u05D5 \u05DC\u05DA ${n.acts===1?"\u05E4\u05E2\u05D5\u05DC\u05D4 \u05D0\u05D7\u05EA":n.acts+" \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA"}`:"\u05E0\u05D2\u05DE\u05E8\u05D5 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05E2\u05D5\u05D3 \u05DC\u05E1\u05D7\u05D5\u05E8.":P.wait?"\u05E9\u05D5\u05DC\u05D7\u2026":n.over?"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D2\u05DE\u05E8":P.busy?"\u05E8\u05D5\u05D0\u05D9\u05DD \u05DE\u05D4 \u05E7\u05E8\u05D4\u2026":`\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC${Ne(n.players[n.turn].name)}. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05E7 \u05D1\u05E2\u05D5\u05DC\u05DD \u05DE\u05E1\u05D1\u05D9\u05D1.`}</span>${Pc()?`<button class="btn sm" id="nudge" data-do="nudge" ${Fp()?"":"hidden"}>\u05D4\u05DE\u05D7\u05E9\u05D1 \u05D9\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5</button>`:""}${i&&n.acts?'<button class="btn sm" data-do="tip">\u05E8\u05E2\u05D9\u05D5\u05DF</button>':""}<button class="btn sm ${i&&!n.acts?"go":""}" data-do="end" ${i?"":"disabled"}>\u05E1\u05D9\u05D9\u05DD \u05EA\u05D5\u05E8</button></div>
  <nav class="tabs">${[["market","\u05E9\u05D5\u05E7"],["build","\u05D1\u05E0\u05D9\u05D9\u05D4"],["quest","\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA"],["dragon","\u05D3\u05E8\u05E7\u05D5\u05DF"],...s?[["army","\u05E6\u05D1\u05D0"]]:[],["trade","\u05E1\u05D7\u05E8"]].map(([o,l])=>`<button class="tab" data-do="tab" data-k="${o}" aria-pressed="${P.tab===o}">${no(o)}${l}${Qv(o)?'<i class="can"></i>':""}</button>`).join("")}</nav></section>${n.over&&!P.busy?eM():""}`}var eM=()=>{let n=P.shown,t=n.players.map((e,i)=>({i,p:e,b:Zn(e)})).sort((e,i)=>(i.i===n.winner)-(e.i===n.winner)||i.b.total-e.b.total);return P.look?"":`<div class="over"><div class="card"><h2>${n.winner===P.me?"\u05E0\u05D9\u05E6\u05D7\u05EA!":`${Ne(n.players[n.winner].name)} \u05E0\u05D9\u05E6\u05D7`}</h2><table><tr><th>\u05E9\u05D7\u05E7\u05DF</th><th>\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA</th><th>\u05DE\u05D1\u05E0\u05D9\u05DD</th><th>\u05D3\u05E8\u05E7\u05D5\u05DF</th>${n.mode==="full"?"<th>\u05D3\u05D2\u05DC\u05D9\u05DD</th>":""}<th>\u05E1\u05D4\u05F4\u05DB</th></tr>${t.map(e=>`<tr><td>${Ne(e.p.name)}</td><td>${e.b.missions}</td><td>${e.b.buildings}</td><td>${e.b.dragon}</td>${n.mode==="full"?`<td>${e.b.flags}</td>`:""}<td><b>${e.b.total}</b></td></tr>`).join("")}</table><div class="row"><button class="btn go" data-do="again">\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D5\u05E1\u05E3</button><button class="btn" data-do="look">\u05D4\u05E1\u05EA\u05DB\u05DC \u05E2\u05DC \u05D4\u05DC\u05D5\u05D7</button><button class="btn" data-do="leave">\u05DC\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9</button></div></div></div>`},nM=()=>`<div class="over"><div class="card"><h2>\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD</h2><ul><li>\u05DE\u05D9 \u05E9\u05DE\u05D2\u05D9\u05E2 \u05E8\u05D0\u05E9\u05D5\u05DF \u05DC\u05BE${P.shown?.target||Pt.target[P.mode]} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DE\u05E0\u05E6\u05D7, \u05D1\u05E1\u05D5\u05E3 \u05D4\u05E1\u05D1\u05D1.</li><li>\u05D1\u05DB\u05DC \u05EA\u05D5\u05E8 \u05D9\u05E9 2 \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA: \u05DC\u05E7\u05D7\u05EA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD, \u05DC\u05D1\u05E0\u05D5\u05EA, \u05DE\u05E9\u05D9\u05DE\u05D4, \u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05D5 \u05E6\u05D1\u05D0. \u05D7\u05D5\u05E5 \u05DE\u05D6\u05D4 \u05DE\u05D5\u05EA\u05E8 \u05DC\u05E1\u05D7\u05D5\u05E8 \u05E4\u05E2\u05DD \u05D0\u05D7\u05EA.</li><li><b>\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA:</b> \u05E7\u05D5\u05E0\u05D9\u05DD \u05D1\u05D6\u05D4\u05D1 \u05D5\u05DE\u05E9\u05DC\u05D9\u05DE\u05D9\u05DD \u05E2\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4 \u05E0\u05D5\u05EA\u05E0\u05EA \u05D2\u05DD \u05D4\u05E0\u05D7\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4.</li><li><b>\u05DE\u05D1\u05E0\u05D9\u05DD:</b> \u05E8\u05DE\u05D4 1 \u05D1\u05E2\u05E5, \u05E8\u05DE\u05D4 2 \u05D1\u05D0\u05D1\u05DF, \u05E8\u05DE\u05D4 3 \u05D1\u05D1\u05E8\u05D6\u05DC. \u05D1\u05E8\u05DE\u05D4 3 \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</li><li><b>\u05D3\u05E8\u05E7\u05D5\u05DF:</b> \u05DE\u05D0\u05DB\u05D9\u05DC\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D5\u05D4\u05D5\u05D0 \u05D2\u05D3\u05DC. \u05DB\u05DC \u05E9\u05DC\u05D1 \u05E9\u05D5\u05D5\u05D4 \u05D9\u05D5\u05EA\u05E8.</li>${(P.shown?.mode||P.mode)==="full"?"<li><b>\u05E6\u05D1\u05D0:</b> \u05DE\u05D5\u05E6\u05D9\u05D0\u05D9\u05DD \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D0\u05D7\u05D3 \u05D5\u05EA\u05D5\u05E7\u05E4\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05EA\u05E7\u05D9\u05E4\u05D4 \u05DE\u05D5\u05E6\u05DC\u05D7\u05EA \u05E0\u05D5\u05EA\u05E0\u05EA \u05D3\u05D2\u05DC, \u05D6\u05D4\u05D1 \u05D5\u05E9\u05DC\u05DC \u05DE\u05D4\u05D7\u05E6\u05E8.</li><li>\u05DE\u05D9 \u05E9\u05D4\u05D5\u05EA\u05E7\u05E3 \u05DE\u05D5\u05D2\u05DF \u05E2\u05D3 \u05E9\u05E9\u05D7\u05E7\u05DF \u05D0\u05D7\u05E8 \u05DE\u05D5\u05EA\u05E7\u05E3.</li><li>\u05D4\u05DE\u05D7\u05E1\u05DF \u05DE\u05D5\u05D2\u05DF \u05DE\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD, \u05D0\u05D1\u05DC \u05DC\u05D0 \u05DE\u05D3\u05E8\u05E7\u05D5\u05DF.</li>":""}<li><b>\u05D4\u05E2\u05D5\u05DC\u05DD \u05DE\u05E1\u05D1\u05D9\u05D1 \u05D7\u05D9.</b> \u05D2\u05E2 \u05D1\u05DC\u05D5\u05D5\u05D9\u05D9\u05EA\u05DF, \u05D1\u05DB\u05D1\u05E9\u05D9\u05DD, \u05D1\u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9, \u05D1\u05E1\u05E4\u05D9\u05E0\u05D5\u05EA \u05D0\u05D5 \u05D1\u05DB\u05D3\u05D5\u05E8 \u05D4\u05E4\u05D5\u05E8\u05D7.</li></ul><div class="row"><button class="btn go" data-do="help">\u05D4\u05D1\u05E0\u05EA\u05D9</button>${P.scr==="game"?'<button class="btn" data-do="leave">\u05E6\u05D0 \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7</button>':""}</div></div></div>`;function En(){let n=li("#sheet"),t=n?.scrollTop,e=n?.dataset.k,i=document.activeElement?.closest?.("[data-do]"),s=i&&JSON.stringify(i.dataset);Vs.innerHTML=(P.scr==="game"&&P.shown?tM():P.scr==="lobby"?Kv():Zv())+(P.help?nM():"");let r=li("#sheet");r&&(r.dataset.k=P.tab,e===P.tab&&(r.scrollTop=t)),s&&[...Vs.querySelectorAll("[data-do]")].find(l=>JSON.stringify(l.dataset)===s)?.focus({preventScroll:!0});let a=li(".dock"),o=kp();a?Pe.inset(o?-a.offsetWidth:0,o?-40:Math.min(a.offsetHeight,innerHeight*.45)-60):Pe.inset(innerWidth>=820&&innerHeight>=560?380:0,innerWidth>=820&&innerHeight>=560?0:innerHeight*.34)}var iM=n=>{let t=oo(),e=P.shown;switch(n.t){case"take":return`\u05E7\u05D7 ${Gs(n.i.map(i=>e.market[i]))} \u05DE\u05D4\u05E9\u05D5\u05E7`;case"build":return t.b[n.id]?`\u05E9\u05D3\u05E8\u05D2 \u05D0\u05EA \u05D4${Xr[n.id]}`:`\u05D1\u05E0\u05D4 ${Xr[n.id]}`;case"buy":return`\u05E7\u05D7 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D9\u05DE\u05D4 "${so[n.tier][e.rows[n.tier][n.i].n]}"`;case"complete":return`\u05D4\u05E9\u05DC\u05DD \u05D0\u05EA "${so[t.hand[n.i].tier][t.hand[n.i].n]}"`;case"feed":return"\u05D4\u05D0\u05DB\u05DC \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF";case"recruit":return`\u05D2\u05D9\u05D9\u05E1 ${Ip(n.n)}`;case"out":return`\u05D4\u05D5\u05E6\u05D0 ${Ip(n.n)}, \u05D5\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0`;case"back":return"\u05D4\u05D7\u05D6\u05E8 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D4\u05D1\u05D9\u05EA\u05D4";case"attack":return`\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA ${Ne(e.players[n.to].name)}`;case"dout":return"\u05D4\u05D5\u05E6\u05D0 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4";case"dattack":return`\u05E9\u05DC\u05D7 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05DC ${Ne(e.players[n.to].name)}`;case"heal":return"\u05E8\u05E4\u05D0 \u05D7\u05D9\u05D9\u05DC";case"bank":return`\u05D4\u05D7\u05DC\u05E3 3 ${$e[n.give]} \u05D1${$e[n.get]}`;case"gold":return`\u05D4\u05D7\u05DC\u05E3 2 ${$e[n.give]} \u05D1\u05D6\u05D4\u05D1`;case"cook":return`\u05D4\u05E4\u05D5\u05DA ${$e[n.give]} \u05DC\u05DE\u05D6\u05D5\u05DF`;case"food":return"\u05E7\u05E0\u05D4 \u05DE\u05D6\u05D5\u05DF \u05D1\u05D6\u05D4\u05D1";default:return"\u05E1\u05D9\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D5\u05E8"}},zs=()=>(P.name=(li("#name")?.value||P.name).trim(),Dn.set("dk-name",P.name),P.name||"\u05E9\u05D7\u05E7\u05DF"),Cc={home:()=>{zs(),P.scr="home"},gosolo:()=>{zs(),P.scr="solo"},noinv:()=>{history.replaceState(null,"",location.pathname)},solo:()=>{let n=["\u05D0\u05D5\u05E8\u05D9","\u05D1\u05EA-\u05D0\u05DC","\u05D2\u05D9\u05DC"],t=["missions","army","buildings","dragon"].sort(()=>Math.random()-.5);P.me=0,P.st=fo({players:[{name:zs()},...n.slice(0,+P.n).map((e,i)=>({name:e,ai:P.level,bias:t[i]}))],mode:P.mode,seed:Math.random()*2**31|0}),wu(),Dn.get("dk-seen")||(Dn.set("dk-seen",1),P.help=!0)},resume:()=>{P.st=Dn.get("dk-local"),P.me=0,Fc(P.st),wu()},create:async n=>{let t=await Ru({a:"create",name:zs(),mode:P.mode},n);t&&(Pe.reset(),Np(t,t.token))},join:async n=>{let t=n.dataset.code.toUpperCase(),e=Dn.get("dk-room-"+t),i=await Ru({a:e?"get":"join",code:t,token:e,name:zs()},n);if(i){if(Pe.reset(),e&&i.me<0)return Dn.set("dk-room-"+t,null),Cc.join(n);Np(i,i.token||e)}},askcode:()=>{zs();let n=Vs.querySelector("main");return n.innerHTML='<h1>\u05D4\u05E6\u05D8\u05E8\u05E3 \u05DC\u05D7\u05D3\u05E8</h1><label class="field">\u05E7\u05D5\u05D3 \u05D1\u05DF 5 \u05EA\u05D5\u05D5\u05D9\u05DD<input id="code" maxlength="5" autocapitalize="characters" autocomplete="off" dir="ltr"></label><button class="btn go" data-do="joincode">\u05D4\u05D9\u05DB\u05E0\u05E1</button><button class="btn ghost" data-do="home">\u05D7\u05D6\u05E8\u05D4</button>',li("#code").focus(),!1},joincode:n=>{let t=li("#code").value.trim();return t.length!==5?(ps("\u05D4\u05E7\u05D5\u05D3 \u05D4\u05D5\u05D0 5 \u05EA\u05D5\u05D5\u05D9\u05DD"),!1):(n.dataset.code=t,Cc.join(n))},share:async()=>{let n=`${location.origin}${location.pathname}?room=${P.room.code}`;try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:"\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D1\u05D5\u05D0 \u05DC\u05E9\u05D7\u05E7 \u05D0\u05D9\u05EA\u05D9 \u05D1\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD",url:n}):(await navigator.clipboard.writeText(n),ps("\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7"))}catch(t){t.name!=="AbortError"&&ps(n)}return!1},ai:n=>Hr("ai",{level:n.dataset.l}),kick:n=>Hr("kick",{i:+n.dataset.i}),start:()=>Hr("start"),nudge:()=>Hr("nudge"),leave:()=>(P.help=!1,Op(),!1),again:()=>{if(P.look=!1,Pc())return Hr("again");P.st=fo({players:P.st.players.map(n=>({name:n.name,ai:n.ai,bias:n.bias})),mode:P.st.mode,seed:Math.random()*2**31|0}),wu()},look:()=>{P.look=!0,P.tab=null},tab:n=>{P.tab=P.tab===n.dataset.k?null:n.dataset.k,P.tab==="build"||P.tab==="dragon"||P.tab==="army"?Pe.focus(P.me):P.tab==="market"&&Pe.overview()},close:()=>{P.tab=null},mine:()=>{P.tab=P.tab==="mine"?null:"mine"},peek:n=>{let t=+n.dataset.i;Pe.focus(t),t===P.me?P.tab="mine":(P.peek=t,P.tab="peek")},map:()=>{Pe.overview(),P.tab=null},sound:()=>{Sp(),Br()},help:()=>{P.help=!P.help},fast:()=>{P.fast=!P.fast,Pe.speed=P.fast?3:1.25},pick:n=>Bp(+n.dataset.i),blind:()=>{P.blind=P.sel.length+P.blind<2?P.blind+1:P.blind?0:(P.sel.pop(),1)},take:()=>Xe({t:"take",i:P.sel,blind:P.blind}),build:n=>Xe({t:"build",id:n.dataset.id}),buy:n=>Xe({t:"buy",tier:+n.dataset.t,i:+n.dataset.i}),complete:n=>Xe({t:"complete",i:+n.dataset.i}),feed:()=>Xe({t:"feed"}),dout:()=>Xe({t:"dout"}),back:()=>Xe({t:"back"}),heal:()=>Xe({t:"heal"}),attack:()=>Xe({t:"attack",to:P.tgt}),dattack:()=>Xe({t:"dattack",to:P.tgt}),recruit:()=>Xe({t:"recruit",n:P.qty.recruit}),out:()=>Xe({t:"out",n:P.qty.out}),q:n=>{P.qty[n.dataset.k]+=+n.dataset.d},end:()=>(P.tab=innerWidth<900?null:P.tab,Xe({t:"end"})),bank:()=>Xe({t:"bank",...P.tr}),gold:()=>Xe({t:"gold",give:P.tr.give}),cook:()=>Xe({t:"cook",give:P.tr.give}),food:()=>Xe({t:"food"}),of:n=>{let t=P[n.dataset.k],e=n.dataset.r;t[e]=Math.max(0,(t[e]||0)+ +n.dataset.d)},offer:async()=>{let n={t:"offer",give:{...P.give},get:{...P.get}};P.give={},P.get={},await Xe(n),(P.shown.offer||P.st?.offer)&&ps("\u05D4\u05D4\u05E6\u05E2\u05D4 \u05E0\u05E9\u05DC\u05D7\u05D4. \u05D0\u05E3 \u05D0\u05D7\u05D3 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E7\u05D9\u05D1\u05DC")},accept:()=>Xe({t:"accept"}),dismiss:()=>{P.dismiss=P.shown.seq},tip:()=>{let n=mo({...P.shown,bag:[],decks:{1:[],2:[],3:[]},evs:[]},P.me,"hard");P.tip={m:n,text:iM(n)}},dotip:()=>{let n=P.tip.m;return P.tip=null,Xe(n)}};function wu(){Dn.set("dk-local",P.st),P.shown=null,P.seen=0,P.log=[],P.tab=null,P.look=!1,Pe.reset(),Cu(structuredClone(Jr(P.st)))}Vs.addEventListener("click",async n=>{let t=n.target.closest("[data-set]");if(Br(),t)return ue("tap"),t.dataset.set==="rmode"?Hr("mode",{mode:t.dataset.v}):(zs(),P[t.dataset.set]=t.dataset.v,En());let e=n.target.closest("[data-do]");!e||e.disabled||(ue("tap"),await Cc[e.dataset.do](e)!==!1&&En())});Vs.addEventListener("change",n=>{let t=n.target.dataset.ch,e=n.target.value;if(t){if(t==="tgt")P.tgt=+e;else if(t==="trgive")P.tr.give=e;else if(t==="trget")P.tr.get=e;else{if(t==="keep")return Xe({t:"prefs",keep:[e,...oo().keep.filter(i=>i!==e)]},!0);if(t==="want")return Xe({t:"prefs",want:e||null},!0)}En()}});Vs.addEventListener("keydown",n=>{n.key==="Enter"&&n.target.tagName==="INPUT"&&Vs.querySelector(".btn.go")?.click()});function zp(){let n=fo({players:["missions","buildings","army","dragon"].map(t=>({name:t,ai:"mid",bias:t})),seed:77});for(let t=0;t<400&&n.round<13&&!n.over;t++)fi(n,n.turn,mo(n,n.turn,"mid",()=>.5))&&fi(n,n.turn,{t:"end"});Pe.sync(Jr(n))}zp();En();document.fonts?.ready.then(En);location.hash.startsWith("#test")&&Object.assign(window,{X:P,W:Pe,DO:Cc,act:Xe,moves:Uc,render:En});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
