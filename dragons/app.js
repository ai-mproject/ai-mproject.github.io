var Se=["wood","stone","iron","food"],_s=["warehouse","mine","market","academy","treasury","citadel"],Gp=["warehouse","mine","market","academy"],Et={target:{full:15,family:12},actions:2,maxRounds:40,goldCap:10,wh:[0,4,6,8],yard:3,hand:2,market:5,row:3,build:[3,3,3],citadelExtra:1,citadelVp:[0,1,3,5],l3vp:2,l3set:2,flagVp:2,trackCap:8,price:[0,1,2,3],mGold:[0,2,3,0],mVp:[0,0,1,4],mCost:[0,3,5,8],soldier:2,pool:10,infirmary:3,flagCap:2,dragonFlagCap:1,loot:2,lootGold:1,feed:[{food:3},{food:4},{food:6,iron:1}],dragonVp:[0,1,3,6],dragonOut:3,burn:[0,0,2,3],bag1:{wood:20,stone:15,food:14,iron:6},bag2:{wood:8,stone:14,iron:16,food:10,wild:2,harvest:2,fair:2}},Jr=n=>n===0?0:n<=4?1:n<=6?2:n<=8?3:5,Vp=["wood","stone","iron"],Xs=()=>({wood:0,stone:0,iron:0,food:0}),po=n=>{let t=0;for(let e in n)t+=n[e];return t};function gs(n,t){n.rng=n.rng+1831565813|0;let e=n.rng;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),Math.floor(((e^e>>>14)>>>0)/4294967296*t)}var Hp=(n,t)=>{for(let e=t.length-1;e>0;e--){let i=gs(n,e+1);[t[e],t[i]]=[t[i],t[e]]}return t},Bu=n=>Object.entries(n).flatMap(([t,e])=>Array(e).fill(t));function Wp(n,t,e){let i=Xs(),s=[,["wood","wood","stone","food"],["wood","stone","stone","iron","food"],["stone","iron","iron","food","wood"]][t];for(let a=0;a<Et.mCost[t];a++)i[s[gs(n,s.length)]]++;let r={id:e,tier:t,n:gs(n,8),cost:i,sym:t===1?["wood","stone","food"][gs(n,3)]:Se[gs(n,4)]};return t===3&&(r.req=(n.mode==="family"?["dragon","building"]:["army","dragon","building"])[e%(n.mode==="family"?2:3)]),r}function mo({players:n,mode:t="full",seed:e=1,target:i}){let s={v:4,mode:t,target:i||Et.target[t],rng:e|0,round:1,turn:0,acts:Et.actions,traded:!1,over:!1,winner:null,shield:null,offer:null,bag:[],market:[],decks:{1:[],2:[],3:[]},rows:{1:[],2:[],3:[]},seq:0,evs:[],players:[]};s.bag=Bu(Et.bag1);let r=0;for(let a of[1,2,3]){for(let o=0;o<[0,18,15,12][a];o++)s.decks[a].push(Wp(s,a,++r));Hp(s,s.decks[a])}for(let a of n){let o={name:a.name,ai:a.ai||null,bias:a.bias||null,res:Xs(),gold:3,b:Object.fromEntries(_s.map(l=>[l,l==="warehouse"?1:0])),disc:Xs(),hand:[s.decks[1].pop()],done:0,vpM:0,dragon:0,dOut:!1,dReady:!1,pool:Et.pool,guards:0,out:0,ready:0,hurt:0,flags:n.map(()=>0),dFlags:n.map(()=>0),keep:["iron","stone","food","wood"]};for(let l=0;l<5;l++)o.res[s.bag.splice(gs(s,s.bag.length),1)[0]]++;s.players.push(o)}for(let a of[1,2,3])for(;s.rows[a].length<Et.row;)s.rows[a].push(s.decks[a].pop());return zu(s),Gu(s),s}var Re=(n,t,e={})=>{n.evs.push({s:++n.seq,k:t,...e}),n.evs.length>80&&n.evs.shift()};function ku(n){for(;n.bag.length;){let t=n.bag.splice(gs(n,n.bag.length),1)[0];if(Se.includes(t))return t;Xp(n,t)}return null}function Xp(n,t){if(t==="harvest")n.players.forEach(e=>e.res.food++),Re(n,"harvest");else if(t==="fair")n.bag.push(...n.market),n.market=[],Re(n,"fair");else if(n.mode==="family"){let e=6,i=n.players.length,s=Array(i).fill(0);for(let a=0;a<6&&e;a++)for(let o=0;o<i&&e;o++){let l=(n.turn+o)%i,c=n.players[l];c.res.food>0&&(c.res.food--,s[l]++,e--)}let r=[];e&&n.players.forEach((a,o)=>{if(a.dragon>=1)return;let l=Du(a);l&&(n.bag.push(l),r.push([o,l]))}),Re(n,"wild",{coop:!0,gave:s,hit:r})}else{let e=[],i=[];n.players.forEach((s,r)=>{if(s.guards>=2)s.gold=Math.min(Et.goldCap,s.gold+1),i.push(r);else if(Rn(s)===0){let a=Du(s);a&&(n.bag.push(a),e.push([r,a]))}}),Re(n,"wild",{hit:e,won:i})}}function Du(n){let t=Gn(n).yard;for(let e of[...n.keep].reverse())if(t[e]>0)return n.res[e]--,e;return null}function zu(n){let t=0;for(;n.market.length<Et.market&&n.bag.length&&t++<30;){let e=ku(n);e&&n.market.push(e)}}function En(n){let t=0;for(let s of _s)s!=="citadel"&&n.b[s]>=3&&t++;let e=t*Et.l3vp+(t>=3?Et.l3set:0)+Et.citadelVp[n.b.citadel],i={missions:n.vpM,buildings:e,dragon:Et.dragonVp[n.dragon],flags:po(n.flags)*Et.flagVp};for(let s in i)i[s]=Math.min(Et.trackCap,i[s]);return i.total=i.missions+i.buildings+i.dragon+i.flags,i}function Gn(n){let t=Xs(),e=Xs(),i=Et.wh[n.b.warehouse],s=Et.yard;for(let r of n.keep){let a=Math.min(n.res[r],i);t[r]=a,i-=a}for(let r of n.keep){let a=Math.min(n.res[r]-t[r],s);e[r]=a,s-=a}return{wh:t,yard:e}}var $s=n=>Et.wh[n.b.warehouse]+Et.yard,Rn=n=>n.guards+(n.dragon>=1&&!n.dOut?1:0),li=n=>(n.dOut?0:n.dragon)+(n.guards>=3?1:0),qs=n=>Et.hand+(n.b.academy>=1?1:0)+(n.b.academy>=3?1:0);function $i(n,t){let e=n.b[t];if(e>=3)return null;let i=Vp[e];return{[i]:Math.max(1,Et.build[e]+(t==="citadel"?Et.citadelExtra:0)-n.disc[i]-(n.b.academy>=2?1:0))}}function xs(n,t){let e=Xs();for(let i of Se)e[i]=Math.max(0,t.cost[i]-n.disc[i]);return po(e)||(e[Se.reduce((i,s)=>t.cost[s]>t.cost[i]?s:i,"wood")]=1),e}var dn=(n,t)=>{for(let e in t)if(n.res[e]<t[e])return!1;return!0},Ys=(n,t)=>!t.req||(t.req==="army"?n.guards+n.out>=3:t.req==="dragon"?n.dragon>=1:_s.some(e=>n.b[e]>=2)),Zs=n=>Et.feed[n.dragon]||null,Js=n=>{let t=Zs(n);return!!t&&dn(n,t)&&(n.dragon!==1||_s.some(e=>n.b[e]>=2))},Yn=n=>n.mode==="family"?Gp:_s,qi=n=>[0,3,2,1][n.b.market],fo=n=>[2,2,3,4][n.b.mine],Nc=(n,t,e)=>{for(let i in e)t.res[i]-=e[i]},Lu=(n,t,e)=>Number.isInteger(e)&&e!==t&&!!n.players[e]&&n.shield!==e;function $p(n){let t=null,e=99;for(let i of n.hand){let s=xs(n,i),r=0;for(let a of Se)r+=Math.max(0,s[a]-n.res[a]);r&&r<e&&(e=r,t=s)}return t?Se.reduce((i,s)=>t[s]-n.res[s]>(i?t[i]-n.res[i]:0)?s:i,null):null}function Nu(n,t){let e=n.want&&(n.want!=="iron"||t)?n.want:$p(n);return(!e||e==="iron"&&!t)&&(e=["wood","stone","food"].reduce((i,s)=>n.res[s]<n.res[i]?s:i)),n.res[e]++,e}function Gu(n){let t=n.players[n.turn];n.acts=Et.actions,n.traded=!1,n.offer=null,t.ready=t.out,t.dReady=t.dOut;let e=[];for(let i=0;i<[0,1,2,2][t.b.mine];i++)e.push(Nu(t,t.b.mine>=3));t.dragon>=2&&e.push(Nu(t,!0)),Re(n,"turn",{p:n.turn,round:n.round,got:e})}function qp(n){let t=n.turn,e=n.players[t],i=Jr(e.out);i&&(e.res.food>=i?(e.res.food-=i,Re(n,"upkeep",{p:t,n:i})):(Re(n,"starve",{p:t,n:e.out}),e.guards+=e.out,e.out=e.ready=0));let s=[];for(let r=po(e.res)-$s(e);r>0;r--){let a=[...e.keep].reverse().find(o=>e.res[o]>0);e.res[a]--,n.bag.push(a),s.push(a)}if(s.length&&Re(n,"spill",{p:t,res:s}),n.shield===t&&n.players.length===2&&(n.shield=null),n.turn=(t+1)%n.players.length,n.turn===0){if(n.players.some(r=>En(r).total>=n.target)||n.round>=Et.maxRounds)return Yp(n);n.round++,n.round===3&&(n.bag.push(...Bu(Et.bag2)),Re(n,"bag2"))}Gu(n)}function Yp(n){let t=n.players.map((e,i)=>[En(e).total,e.dragon,e.done,e.gold,i]).sort((e,i)=>i[0]-e[0]||i[1]-e[1]||i[2]-e[2]||i[3]-e[3]);n.over=!0,n.winner=t[0][4],Re(n,"over",{p:n.winner})}var Uu=(n,t)=>{let e=Math.min(Et.infirmary-n.hurt,t);n.hurt+=e,n.pool+=t-e},Fu={take(n,t,e,i,s){let r=i.i;if(!Array.isArray(r)||r.length>2||new Set(r).size!==r.length||r.some(l=>!Number.isInteger(l)||l<0||!n.market[l]))return"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";let a=Math.max(0,Math.min(2-r.length,i.blind|0));if(!r.length&&!a)return"\u05DC\u05D0 \u05E0\u05D1\u05D7\u05E8 \u05D3\u05D1\u05E8";let o=r.map(l=>n.market[l]);if(n.market=n.market.filter((l,c)=>!r.includes(c)),o.forEach(l=>t.res[l]++),!s){Re(n,"take",{p:e,res:o});for(let l=0;l<a;l++){let c=ku(n);c&&(t.res[c]++,Re(n,"take",{p:e,res:[c],blind:!0}))}zu(n)}},build(n,t,e,i){if(!Yn(n).includes(i.id))return"\u05D0\u05D9\u05DF \u05DE\u05D1\u05E0\u05D4 \u05DB\u05D6\u05D4";let s=$i(t,i.id);if(!s)return"\u05D4\u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8";if(!dn(t,s))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";Nc(n,t,s),t.b[i.id]++,Re(n,"build",{p:e,id:i.id,l:t.b[i.id],cost:s})},buy(n,t,e,i,s){let r=[1,2,3].includes(i.tier)&&n.rows[i.tier],a=r&&Number.isInteger(i.i)&&r[i.i];if(!a)return"\u05D0\u05D9\u05DF \u05DE\u05E9\u05D9\u05DE\u05D4 \u05DB\u05D6\u05D0\u05EA";if(t.gold<Et.price[i.tier])return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";if(t.hand.length>=qs(t))return"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4";t.gold-=Et.price[i.tier],t.hand.push(a),r.splice(i.i,1),!s&&(n.decks[i.tier].length&&r.splice(i.i,0,n.decks[i.tier].pop()),Re(n,"buy",{p:e,m:a}))},complete(n,t,e,i){let s=Number.isInteger(i.i)&&t.hand[i.i];if(!s)return"\u05D0\u05D9\u05DF \u05DE\u05E9\u05D9\u05DE\u05D4 \u05DB\u05D6\u05D0\u05EA";if(!Ys(t,s))return"\u05D4\u05D3\u05E8\u05D9\u05E9\u05D4 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05EA\u05E7\u05D9\u05D9\u05DE\u05EA";let r=xs(t,s);if(!dn(t,r))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";Nc(n,t,r),t.hand.splice(i.i,1),t.done++,t.disc[s.sym]++;let a=Et.mGold[s.tier]+t.b.treasury;t.gold=Math.min(Et.goldCap,t.gold+a),t.vpM+=Et.mVp[s.tier],Re(n,"complete",{p:e,m:s,vp:Et.mVp[s.tier],gold:a})},feed(n,t,e){let i=Zs(t);if(!i)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DB\u05D1\u05E8 \u05D0\u05D2\u05D3\u05D9";if(!Js(t))return t.dragon===1&&dn(t,i)?"\u05E6\u05E8\u05D9\u05DA \u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 2":"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";Nc(n,t,i),t.dragon++,Re(n,"feed",{p:e,l:t.dragon})},recruit(n,t,e,i){let s=i.n|0;if(s<1||s>t.pool||t.gold<s*Et.soldier)return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";t.gold-=s*Et.soldier,t.pool-=s,t.guards+=s,Re(n,"recruit",{p:e,n:s})},out(n,t,e,i){let s=i.n|0;if(s<1||s>t.guards)return"\u05D0\u05D9\u05DF \u05DE\u05E1\u05E4\u05D9\u05E7 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD";t.guards-=s,t.out+=s,Re(n,"out",{p:e,n:s})},back(n,t,e){if(!t.out)return"\u05D0\u05D9\u05DF \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05D7\u05D5\u05E5";let i=t.out;t.guards+=i,t.out=t.ready=0,Re(n,"back",{p:e,n:i})},attack(n,t,e,i){if(!Lu(n,e,i.to))return"\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA \u05D4\u05E9\u05D7\u05E7\u05DF \u05D4\u05D6\u05D4";if(!t.ready)return"\u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD";let s=n.players[i.to],r=t.ready,a=Rn(s),o=r>a,l=Math.min(r,Math.ceil(a/2)),c=0,h=[],d=!1,u=0;if(o){c=Math.floor(s.guards/2),s.guards-=c,Uu(s,c);let f=Gn(s).yard;for(let g of t.keep)for(;f[g]>0&&h.length<Et.loot;)f[g]--,s.res[g]--,t.res[g]++,h.push(g);t.flags[i.to]<Et.flagCap&&(t.flags[i.to]++,d=!0),u=Math.min(Et.lootGold,Et.goldCap-t.gold),t.gold+=u,n.shield=i.to}t.out-=r,t.ready=0,Uu(t,l),t.guards+=r-l,Re(n,"attack",{p:e,to:i.to,A:r,D:a,ok:o,hurt:l,lost:c,loot:h,flag:d,gold:u})},dout(n,t,e){if(t.dragon<2)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E2\u05D5\u05D3 \u05E6\u05E2\u05D9\u05E8";if(t.dOut)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DB\u05D1\u05E8 \u05D1\u05D7\u05D5\u05E5";if(t.res.food<Et.dragonOut)return"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";t.res.food-=Et.dragonOut,t.dOut=!0,Re(n,"dout",{p:e})},dattack(n,t,e,i){if(!Lu(n,e,i.to))return"\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA \u05D4\u05E9\u05D7\u05E7\u05DF \u05D4\u05D6\u05D4";if(!t.dReady)return"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05DE\u05D5\u05DB\u05DF";let s=n.players[i.to],r=t.dragon,a=li(s),o=r>a,l=[],c=!1;if(o){let h=Gn(s).wh;for(let d of[...s.keep].reverse())for(;h[d]>0&&l.length<Et.burn[r];)h[d]--,s.res[d]--,n.bag.push(d),l.push(d);t.flags[i.to]<Et.flagCap&&t.dFlags[i.to]<Et.dragonFlagCap&&(t.flags[i.to]++,t.dFlags[i.to]++,c=!0),n.shield=i.to}t.dOut=t.dReady=!1,Re(n,"dattack",{p:e,to:i.to,A:r,D:a,ok:o,burn:l,flag:c})}},Zp=["recruit","out","back","attack","dout","dattack"],Ou={heal(n,t,e){if(!t.hurt)return"\u05D0\u05D9\u05DF \u05E4\u05E6\u05D5\u05E2\u05D9\u05DD";if(!t.res.food)return"\u05D7\u05E1\u05E8 \u05DE\u05D6\u05D5\u05DF";t.hurt--,t.guards++,t.res.food--,Re(n,"heal",{p:e})},end(n){qp(n)},bank(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!Se.includes(i.give)||!Se.includes(i.get)||i.give===i.get||t.res[i.give]<3)return"\u05E6\u05E8\u05D9\u05DA 3 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD";t.res[i.give]-=3,t.res[i.get]++,n.traded=!0,Re(n,"bank",{p:e,give:i.give,get:i.get})},gold(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!Se.includes(i.give)||t.res[i.give]<2||t.gold>=Et.goldCap)return"\u05E6\u05E8\u05D9\u05DA 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD";t.res[i.give]-=2,t.gold++,n.traded=!0,Re(n,"gold",{p:e,give:i.give})},food(n,t,e){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(t.gold<1)return"\u05D7\u05E1\u05E8 \u05D6\u05D4\u05D1";t.gold--,t.res.food+=fo(t),n.traded=!0,Re(n,"food",{p:e,n:fo(t)})},cook(n,t,e,i){let s=qi(t);if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";if(!s)return"\u05E6\u05E8\u05D9\u05DA \u05E9\u05D5\u05E7";if(!Se.includes(i.give)||i.give==="food")return"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";let r=Math.min(3,Math.floor(t.res[i.give]/s));if(!r)return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";t.res[i.give]-=r*s,t.res.food+=r,n.traded=!0,Re(n,"cook",{p:e,give:i.give,n:r})},offer(n,t,e,i){if(n.traded)return"\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";let s=r=>r&&typeof r=="object"&&Object.entries(r).every(([a,o])=>Se.includes(a)&&Number.isInteger(o)&&o>=0&&o<=9)&&po(r)>0;if(!s(i.give)||!s(i.get))return"\u05D4\u05E6\u05E2\u05D4 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9\u05EA";if(!dn(t,i.give))return"\u05D0\u05D9\u05DF \u05DC\u05DA \u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05E2";n.offer={p:e,give:i.give,get:i.get},Re(n,"offer",{p:e,give:i.give,get:i.get})},unoffer(n){n.offer=null}};function ci(n,t,e,i){if(n.over)return"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D2\u05DE\u05E8";let s=n.players[t];if(!s||!e||typeof e.t!="string")return"\u05DE\u05D4\u05DC\u05DA \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";if(e.t==="prefs"){if(e.keep){if(!Array.isArray(e.keep)||[...e.keep].sort().join()!==[...Se].sort().join())return"\u05E1\u05D3\u05E8 \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";s.keep=[...e.keep]}"want"in e&&(s.want=Se.includes(e.want)?e.want:null);return}if(e.t==="accept"){let a=n.offer;if(!a||a.p===t)return"\u05D0\u05D9\u05DF \u05D4\u05E6\u05E2\u05D4";let o=n.players[a.p];if(!dn(s,a.get))return"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DC\u05DA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD";if(!dn(o,a.give))return"\u05D4\u05D4\u05E6\u05E2\u05D4 \u05DB\u05D1\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05E4\u05D4";for(let l in a.give)o.res[l]-=a.give[l],s.res[l]+=a.give[l];for(let l in a.get)s.res[l]-=a.get[l],o.res[l]+=a.get[l];n.traded=!0,n.offer=null,Re(n,"deal",{p:a.p,to:t,give:a.give,get:a.get});return}if(t!==n.turn)return"\u05D6\u05D4 \u05DC\u05D0 \u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA";if(Object.hasOwn(Ou,e.t))return Ou[e.t](n,s,t,e);if(!Object.hasOwn(Fu,e.t))return"\u05DE\u05D4\u05DC\u05DA \u05DC\u05D0 \u05D7\u05D5\u05E7\u05D9";if(n.mode==="family"&&Zp.includes(e.t))return"\u05D0\u05D9\u05DF \u05E6\u05D1\u05D0 \u05D1\u05DE\u05E6\u05D1 \u05D4\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9";if(n.acts<1)return"\u05E0\u05D2\u05DE\u05E8\u05D5 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4";let r=Fu[e.t](n,s,t,e,i);return r||n.acts--,r}function Kr(n){let{rng:t,bag:e,decks:i,...s}=n;return{...s,bagN:e.length,bag2:n.round>=3}}var go=n=>{let t=0;for(let e in n)t+=n[e];return t};function Hu(n){return{...n,market:n.market.slice(),rows:{1:n.rows[1].slice(),2:n.rows[2].slice(),3:n.rows[3].slice()},bag:[],decks:{1:[],2:[],3:[]},evs:[],players:n.players.map(t=>({...t,res:{...t.res},b:{...t.b},disc:{...t.disc},hand:t.hand.slice(),flags:t.flags.slice(),dFlags:t.dFlags.slice()}))}}var Jp={missions:{missions:1.35},buildings:{buildings:1.5},army:{flags:1.5},dragon:{dragon:1.5}};function Uc(n,t){let e=0,i=0;for(let s in t)e+=t[s],i+=Math.min(n.res[s],t[s]);return e?i/e:1}function jr(n,t){let e=n.players[t],i=Jp[e.bias]||{},s=i.missions||1,r=i.buildings||1,a=i.flags||1,o=i.dragon||1,l=En(e),c=Math.max(...n.players.map(p=>En(p).total)),h=Math.max(1.5,Math.min(14-n.round*.5,(n.target-c)*.9)),d=1/h,u=10*(l.missions*(1+(s-1)*.4)+l.buildings*(1+(r-1)*.4)+l.flags*(1+(a-1)*.4)+l.dragon*(1+(o-1)*.4));l.total>=n.target&&(u+=200);let f=Math.max(0,go(e.res)-$s(e));u+=Math.min(go(e.res),$s(e))*.9-f*.3;for(let p of Se)u+=Math.min(e.res[p],3)*(p==="iron"?.45:.2);u+=Math.min(e.gold,6)*1.3+Math.max(0,e.gold-6)*.3,u+=[0,1,2,2.4][e.b.mine]*h*.75+(e.dragon>=2?h*.8:0)+e.b.treasury*h*.35*s+[0,.5,1.6,2][e.b.academy]*h*.3+[0,.3,.8,1.5][e.b.market]*h*.2+e.b.warehouse*h*.25;for(let p of Se)u+=e.disc[p]*h*.45;e.hand.map(p=>{let y=Uc(e,xs(e,p)),E=Ys(e,p)?1:.45;return(Et.mVp[p.tier]*10+(Et.mGold[p.tier]+e.b.treasury)*1.3+h*.45)*E*(.22+.5*y*y)*s}).sort((p,y)=>y-p).forEach((p,y)=>u+=p*[1,.55,.3,.2][y]);let g=0;for(let p of Yn(n)){let y=$i(e,p);if(!y)continue;let E=e.b[p],S=p==="citadel"?(Et.citadelVp[E+1]-Et.citadelVp[E])*10:E===2?Et.l3vp*10+4:3+E*2;g=Math.max(g,S*.5*Uc(e,y)**2)}u+=g*r;let b=Zs(e);if(b&&(u+=[4,9,22][e.dragon]*o*.45*Uc(e,b)**2*(e.dragon===1&&!_s.some(p=>e.b[p]>=2)?.5:1)),u+=[0,4,9,9][e.dragon]*o,n.mode==="full"){let p=n.players.map((S,P)=>P!==t&&e.flags[P]<Et.flagCap?P:-1).filter(S=>S>=0),y=(S,P)=>{let A=0;for(let x of p){let T=n.players[x],O=P?li(T):Rn(T);if(P&&e.dFlags[x]>=Et.dragonFlagCap)continue;let L=(S>O?S>O+1?.8:.62:0)*(n.shield===x?.35:1);A=Math.max(A,L*(10*Et.flagVp+1+Math.min(2,go(Gn(T).yard))))}return A};u+=y(e.out,!1)*.8*a+y(e.guards,!1)*.42*a+(e.dOut?y(e.dragon,!0)*.8*o:e.dragon>=2?y(e.dragon,!0)*.35*o:0),u+=(e.guards+e.out+e.hurt*.4)*1.1*a-Jr(e.out)*1.3-Math.max(0,e.guards+e.out-6)*1.5;let E=0;n.players.forEach((S,P)=>{P===t||n.shield===t||S.flags[t]>=Et.flagCap||(S.out>Rn(e)?E=Math.max(E,6):S.guards>Rn(e)&&(E=Math.max(E,1.8)),S.dOut&&S.dragon>li(e)&&(E=Math.max(E,5)))}),u-=E}let _=0;return n.players.forEach((p,y)=>{y!==t&&(_=Math.max(_,En(p).total+go(p.res)*.05))}),u-_*2*(1+d*2)}function Fc(n,t){let e=n.players[t],i=[],s=n.mode==="full";e.hand.forEach((a,o)=>i.push({t:"complete",i:o}));for(let a of Yn(n))$i(e,a)&&dn(e,$i(e,a))&&i.push({t:"build",id:a});if(e.hand.length<qs(e))for(let a of[1,2,3])e.gold>=Et.price[a]&&n.rows[a].forEach((o,l)=>i.push({t:"buy",tier:a,i:l}));Js(e)&&i.push({t:"feed"});let r=new Set;for(let a=0;a<n.market.length;a++)for(let o=a+1;o<n.market.length;o++){let l=[n.market[a],n.market[o]].sort().join();r.has(l)||(r.add(l),i.push({t:"take",i:[a,o]}))}if(n.market.length===1&&i.push({t:"take",i:[0]}),s){for(let a=1;a<=Math.min(3,e.pool,Math.floor(e.gold/Et.soldier));a++)i.push({t:"recruit",n:a});for(let a=1;a<=e.guards;a++)i.push({t:"out",n:a});e.out&&i.push({t:"back"}),e.dragon>=2&&!e.dOut&&e.res.food>=Et.dragonOut&&i.push({t:"dout"}),n.players.forEach((a,o)=>{o===t||n.shield===o||(e.ready>Rn(a)&&i.push({t:"attack",to:o}),e.dReady&&e.dragon>li(a)&&i.push({t:"dattack",to:o}))})}return i}var Vu=(n,t)=>{let e=n.players[t],i=[];if(n.traded)return i;for(let s of Se){if(e.res[s]>=3)for(let r of Se)r!==s&&i.push({t:"bank",give:s,get:r});e.res[s]>=2&&i.push({t:"gold",give:s}),s!=="food"&&qi(e)&&e.res[s]>=qi(e)&&i.push({t:"cook",give:s})}return e.gold>=1&&i.push({t:"food"}),i},Kp={easy:9,mid:2.5,hard:0};function _o(n,t,e="mid",i=Math.random){let s=n.players[t],r=()=>(i()-.5)*2*Kp[e],a=(h,d)=>{let u=Hu(h);return ci(u,t,d,!0)?null:u};if(s.hurt&&s.res.food>=3)return{t:"heal"};let o=jr(n,t);if(n.acts<1){let h=null,d=o+.8;if(e!=="easy")for(let u of Vu(n,t)){let f=a(n,u);if(f){let g=jr(f,t);g>d&&(d=g,h=u)}}return h||{t:"end"}}let l=(h,d)=>{let u=[];for(let f of[...Fc(h,t),...d?Vu(h,t):[]]){let g=a(h,f);g&&u.push({m:f,f:g,v:jr(g,t)+r()})}return u.sort((f,g)=>g.v-f.v)},c=l(n,e!=="easy");if(!c.length)return{t:"end"};if(e==="hard"||n.acts>0){for(let h of c.slice(0,e==="hard"?10:e==="mid"?4:0))if(h.f.acts>0){let d=l(h.f,!1)[0];d&&(h.v=Math.max(h.v,d.v))}}return c.sort((h,d)=>d.v-h.v),c[0].m}function jp(n,t){let e=Hu(n);return!ci(e,t,{t:"accept"})&&jr(e,t)>jr(n,t)+1}function Oc(n,t=Math.random){if(n.offer){let e=n.players.findIndex((i,s)=>i.ai&&s!==n.offer.p&&jp(n,s));e>=0&&ci(n,e,{t:"accept"})}for(let e=0;e<200&&!n.over&&n.players[n.turn].ai;e++)Qp(n,n.players[n.turn].ai,t)}function Qp(n,t,e=Math.random){let i=n.turn;ci(n,i,_o(n,i,t,e))&&ci(n,i,{t:"end"})}var rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cd=0,Sh=1,Pd=2;var Ps=1,Id=2,Cr=3,os=0,on=1,wn=2,Is=0,Pr=1,wh=2,Th=3,Ah=4,Dd=5;var Ds=100,Ld=101,Nd=102,Ud=103,Fd=104,Od=200,Bd=201,kd=202,zd=203,Eh=204,Rh=205,Gd=206,Vd=207,Hd=208,Wd=209,Xd=210,$d=211,qd=212,Yd=213,Zd=214,Jo=0,Ko=1,jo=2,dr=3,Qo=4,tl=5,el=6,nl=7,Pl=0,Jd=1,Kd=2,yi=0,Ch=1,Ph=2,Ih=3,za=4,Dh=5,Lh=6,Nh=7;var Uh=300,Ui=301,ls=302,Ga=303,Va=304,ji=1e3,di=1001,il=1002,Ve=1003,Il=1004;var Fh=1005;var vn=1006,jd=1007;var Ls=1008;var Pn=1009,Oh=1010,Bh=1011,Ir=1012,Dl=1013,ni=1014,Tn=1015,ii=1016,Ll=1017,Nl=1018,Ns=1020,kh=35902,zh=35899,Gh=1021,Vh=1022,si=1023,mi=1026,vi=1027,Ul=1028,Fl=1029,cs=1030,Ol=1031;var Bl=1033,Ha=33776,Wa=33777,Xa=33778,$a=33779,kl=35840,zl=35841,Gl=35842,Vl=35843,Hl=36196,Wl=37492,Xl=37496,$l=37488,ql=37489,qa=37490,Yl=37491,Zl=37808,Jl=37809,Kl=37810,jl=37811,Ql=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,ac=37819,oc=37820,lc=37821,cc=36492,hc=36494,uc=36495,dc=36283,fc=36284,Ya=36285,pc=36286;var ha=2300,sl=2301,Yo=2302,ch=2303,hh=2400,uh=2401,dh=2402;var Qd=3200;var Za=0,tf=1,Fi="",xn="srgb",ua="srgb-linear",da="linear",Ee="srgb";var Zo=7680;var ef=519,nf=512,sf=513,rf=514,Hh=515,af=516,of=517,Wh=518,Xh=519,lf=35044;var $h="300 es",Hn=2e3,fr=2001;function tm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(em.Float16Array=Float16Array);function nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){let n=fa("canvas");return n.style.display="block",n}var Wu={},pr=null;function qh(...n){let t="THREE."+n.shift();pr?pr("log",t,...n):console.log(t,...n)}function hf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=hf(n);let t="THREE."+n.shift();if(pr)pr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=hf(n);let t="THREE."+n.shift();if(pr)pr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fi(...n){let t=n.join(" ");t in Wu||(Wu[t]=!0,Yt(...n))}function uf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var df={[Jo]:Jo,[jo]:el,[Qo]:Qo,[dr]:tl,[Ko]:Ko,[el]:jo,[nl]:nl,[tl]:dr},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,aa=Math.PI/180,mr=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Yh(n,t){return(n%t+t)%t}function im(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sm(n,t,e){return n!==t?(e-n)/(t-n):0}function oa(n,t,e){return(1-e)*n+e*t}function rm(n,t,e,i){return oa(n,t,1-Math.exp(-e*i))}function am(n,t=1){return t-Math.abs(Yh(n,t*2)-t)}function om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function lm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function cm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hm(n,t){return n+Math.random()*(t-n)}function um(n){return n*(.5-Math.random())}function dm(n){n!==void 0&&(Xu=n);let t=Xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(n){return n*aa}function pm(n){return n*mr}function mm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function gm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ja(n){return Math.pow(2,Math.floor(Math.log2(n)))}function _m(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function pf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Oi={DEG2RAD:aa,RAD2DEG:mr,generateUUID:Us,clamp:oe,euclideanModulo:Yh,mapLinear:im,inverseLerp:sm,lerp:oa,damp:rm,pingpong:am,smoothstep:om,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:dm,degToRad:fm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:Ja,setQuaternionFromProperEuler:_m,normalize:pf,denormalize:ff},ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(d!==b||l!==u||c!==f||h!==g){let _=l*u+c*f+h*g+d*b;_<0&&(u=-u,f=-f,g=-g,b=-b,_=-_);let p=1-o;if(_<.9995){let y=Math.acos(_),E=Math.sin(y);p=Math.sin(p*y)/E,o=Math.sin(o*y)/E,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+b*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+b*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new z,$u=new an,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],b=s[0],_=s[3],p=s[6],y=s[1],E=s[4],S=s[7],P=s[2],A=s[5],x=s[8];return r[0]=a*b+o*y+l*P,r[3]=a*_+o*E+l*A,r[6]=a*p+o*S+l*x,r[1]=c*b+h*y+d*P,r[4]=c*_+h*E+d*A,r[7]=c*p+h*S+d*x,r[2]=u*b+f*y+g*P,r[5]=u*_+f*E+g*A,r[8]=u*p+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=d*b,t[1]=(s*c-h*i)*b,t[2]=(o*i-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=f*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new ee,qu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let n={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ua]:{primaries:t,whitePoint:i,transfer:da,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var me=xm();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ks===void 0&&(Ks=fa("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zc(s[a].image)):r.push(zc(s[a]))}else r=zc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var vm=0,Gc=new z,Mn=class n extends Qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=di,s=di,r=vn,a=Ls,o=si,l=Pn,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Us(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Uh;Mn.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],b=l[2],_=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(g+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(f+1)/2,P=(p+1)/2,A=(h+u)/4,x=(d+b)/4,T=(g+_)/4;return E>S&&E>P?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=x/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=T/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=x/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((_-g)*(_-g)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(_-g)/y,this.y=(d-b)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends al{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pa=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,g,b,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,b,_)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,b,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=b,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,b=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,b=c*d;e[0]=u+b*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,b=c*d;e[0]=u-b*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,b=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+b,e[1]=l*d,e[5]=b*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,b=o*c;e[0]=l*h,e[4]=b-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-b*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,b=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+b,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=b*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,bm)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Yi.crossVectors(i,Nn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Yi.crossVectors(i,Nn)),Yi.normalize(),xo.crossVectors(Nn,Yi),s[0]=Yi.x,s[4]=xo.x,s[8]=Nn.x,s[1]=Yi.y,s[5]=xo.y,s[9]=Nn.y,s[2]=Yi.z,s[6]=xo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],b=i[6],_=i[10],p=i[14],y=i[3],E=i[7],S=i[11],P=i[15],A=s[0],x=s[4],T=s[8],O=s[12],L=s[1],W=s[5],X=s[9],V=s[13],$=s[2],Z=s[6],et=s[10],Y=s[14],at=s[3],K=s[7],ot=s[11],wt=s[15];return r[0]=a*A+o*L+l*$+c*at,r[4]=a*x+o*W+l*Z+c*K,r[8]=a*T+o*X+l*et+c*ot,r[12]=a*O+o*V+l*Y+c*wt,r[1]=h*A+d*L+u*$+f*at,r[5]=h*x+d*W+u*Z+f*K,r[9]=h*T+d*X+u*et+f*ot,r[13]=h*O+d*V+u*Y+f*wt,r[2]=g*A+b*L+_*$+p*at,r[6]=g*x+b*W+_*Z+p*K,r[10]=g*T+b*X+_*et+p*ot,r[14]=g*O+b*V+_*Y+p*wt,r[3]=y*A+E*L+S*$+P*at,r[7]=y*x+E*W+S*Z+P*K,r[11]=y*T+E*X+S*et+P*ot,r[15]=y*O+E*V+S*Y+P*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],b=t[7],_=t[11],p=t[15],y=l*f-c*u,E=o*f-c*d,S=o*u-l*d,P=a*f-c*h,A=a*u-l*h,x=a*d-o*h;return e*(b*y-_*E+p*S)-i*(g*y-_*P+p*A)+s*(g*E-b*P+p*x)-r*(g*S-b*A+_*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],b=t[13],_=t[14],p=t[15],y=e*o-i*a,E=e*l-s*a,S=e*c-r*a,P=i*l-s*o,A=i*c-r*o,x=s*c-r*l,T=h*b-d*g,O=h*_-u*g,L=h*p-f*g,W=d*_-u*b,X=d*p-f*b,V=u*p-f*_,$=y*V-E*X+S*W+P*L-A*O+x*T;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/$;return t[0]=(o*V-l*X+c*W)*Z,t[1]=(s*X-i*V-r*W)*Z,t[2]=(b*x-_*A+p*P)*Z,t[3]=(u*A-d*x-f*P)*Z,t[4]=(l*L-a*V-c*O)*Z,t[5]=(e*V-s*L+r*O)*Z,t[6]=(_*S-g*x-p*E)*Z,t[7]=(h*x-u*S+f*E)*Z,t[8]=(a*X-o*L+c*T)*Z,t[9]=(i*L-e*X-r*T)*Z,t[10]=(g*A-b*S+p*y)*Z,t[11]=(d*S-h*A-f*y)*Z,t[12]=(o*O-a*W-l*T)*Z,t[13]=(e*W-i*O+s*T)*Z,t[14]=(b*E-g*P-_*y)*Z,t[15]=(h*P-d*E+u*y)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,b=a*h,_=a*d,p=o*d,y=l*c,E=l*h,S=l*d,P=i.x,A=i.y,x=i.z;return s[0]=(1-(b+p))*P,s[1]=(f+S)*P,s[2]=(g-E)*P,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(u+p))*A,s[6]=(_+y)*A,s[7]=0,s[8]=(g+E)*x,s[9]=(_-y)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,d=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===fr)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===Hn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===fr)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},js=new z,Zn=new ve,Mm=new z(0,0,0),bm=new z(1,1,1),Yi=new z,xo=new z,Nn=new z,Zu=new ve,Ju=new an,Wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,Ku=new z,Qs=new an,wi=new ve,yo=new z,Qr=new z,wm=new z,Tm=new an,ju=new z(1,0,0),Qu=new z(0,1,0),td=new z(0,0,1),ed={type:"added"},Am={type:"removed"},tr={type:"childadded",child:null},Vc={type:"childremoved",child:null},Hc=!0,Wc=!0,Je=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Wn,i=new an,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ee}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yo.copy(t):yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Qr,yo,this.up):wi.lookAt(yo,Qr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(wi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),tr.child=t,this.dispatchEvent(tr),tr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=t}};Je.DEFAULT_UP=new z(0,1,0);var Ze=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let _=e.getJointPose(b,i),p=this._getHandJoint(c,b);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=Yh(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xc(a,r,t+1/3),this.g=Xc(a,r,t),this.b=Xc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let i=mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return me.workingToColorSpace(pn.copy(this),t),Math.round(oe(pn.r*255,0,255))*65536+Math.round(oe(pn.g*255,0,255))*256+Math.round(oe(pn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=xn){me.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(ys),Jn.s===0&&(Jn.h=ys.h),ys.s===0&&(ys.h=Jn.h);let i=oa(Jn.h,ys.h,e),s=oa(Jn.s,ys.s,e),r=oa(Jn.l,ys.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Zt;Zt.NAMES=mf;var ws=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new z,Ti=new z,$c=new z,Ai=new z,er=new z,nr=new z,nd=new z,qc=new z,Yc=new z,Zc=new z,Jc=new De,Kc=new De,jc=new De,ma=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),Ti.subVectors(i,e),$c.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ti),l=Kn.dot($c),c=Ti.dot(Ti),h=Ti.dot($c),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Jc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,i),jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(Kc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),Ti.subVectors(t,e),Kn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Kn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,i),nr.subVectors(r,i),qc.subVectors(t,i);let l=er.dot(qc),c=nr.dot(qc);if(l<=0&&c<=0)return e.copy(i);Yc.subVectors(t,s);let h=er.dot(Yc),d=nr.dot(Yc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(er,a);Zc.subVectors(t,r);let f=er.dot(Zc),g=nr.dot(Zc);if(g>=0&&f<=g)return e.copy(r);let b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(nr,o);let _=h*g-f*d;if(_<=0&&d-h>=0&&f-g>=0)return nd.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(nd,o);let p=1/(_+b+u);return a=b*p,o=u*p,e.copy(i).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ta),Mo.subVectors(this.max,ta),ir.subVectors(t.a,ta),sr.subVectors(t.b,ta),rr.subVectors(t.c,ta),!Qc(Rm,ir,sr,rr,Mo)))return!1;Zi.subVectors(sr,ir),Ji.subVectors(rr,sr),vs.subVectors(ir,rr);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-vs.z,vs.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,vs.z,0,-vs.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-vs.y,vs.x,0];return Qc(e,ir,sr,rr,Mo)?(bo.crossVectors(Zi,Ji),e=[bo.x,bo.y,bo.z],Qc(e,ir,sr,rr,Mo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new z,new z,new z,new z,new z,new z,new z,new z],jn=new z,vo=new gi,ir=new z,sr=new z,rr=new z,Zi=new z,Ji=new z,vs=new z,ta=new z,Mo=new z,bo=new z,Ms=new z,Rm=[1,0,0,0,1,0,0,0,1];function Qc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ms.fromArray(n,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new z,So=new ht,Cm=0,Xe=class extends Qn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var yr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pm=new gi,ea=new z,th=new z,Pi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(th)),this.expandByPoint(ea.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Vn=new ve,eh=new Je,ar=new z,Un=new gi,na=new gi,hi=new z,wo=new z,To=new z,ke=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,Un.min),To.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(wo),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(wo.addVectors(Un.min,na.min),To.addVectors(Un.max,na.max),Un.expandByPoint(wo),Un.expandByPoint(To)):(Un.expandByPoint(na.min),Un.expandByPoint(na.max))}Un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(t,c),hi.add(ar)),s=Math.max(s,i.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new z,l[O]=new z;let h=new z,d=new z,u=new z,f=new ht,g=new ht,b=new ht,_=new z,p=new z;function y(O,L,W){c[O]=c[L]=c[W]=1,h.fromBufferAttribute(i,O),d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,W),f.fromBufferAttribute(r,O),g.fromBufferAttribute(r,L),b.fromBufferAttribute(r,W),d.sub(h),u.sub(h),g.sub(f),b.sub(f);let X=1/(g.x*b.y-b.x*g.y);isFinite(X)&&(_.copy(d).multiplyScalar(b.y).addScaledVector(u,-g.y).multiplyScalar(X),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-b.x).multiplyScalar(X),o[O].add(_),o[L].add(_),o[W].add(_),l[O].add(p),l[L].add(p),l[W].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,L=E.length;O<L;++O){let W=E[O],X=W.start,V=W.count;for(let $=X,Z=Math.min(t.count,X+V);$<Z;$+=3)y(t.getX($+0),t.getX($+1),t.getX($+2))}let S=new z,P=new z,A=new z,x=new z;function T(O){A.fromBufferAttribute(s,O),x.copy(A);let L=o[O];S.copy(L),S.sub(A.multiplyScalar(A.dot(L))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),P.crossVectors(x,L);let X=P.dot(l[O])<0?-1:1;a.setXYZW(O,S.x,S.y,S.z,X)}for(let O=0,L=i.count;O<L;++O)c[O]&&T(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),b=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,_),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,_),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let b=0,_=l.length;b<_;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nh=new z,Dm=new z,Lm=new ee,yn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nh.subVectors(i,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Lm.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nm=0,_i=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Pr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new z,ih=new z,Ao=new z,Eo=new z,Qi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ih.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ao),o=Eo.dot(this.direction),l=-Eo.dot(Ao),c=Eo.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ih).addScaledVector(Ao,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,b=e.y-a.y,_=e.z-a.z,p=i.x-a.x,y=i.y-a.y,E=i.z-a.z,S=Math.abs(l),P=Math.abs(c),A=Math.abs(h),x,T,O,L,W,X,V,$,Z,et,Y,at;if(S>=P&&S>=A?(O=l,X=d,Z=g,at=p,l>=0?(x=c,T=h,L=u,W=f,V=b,$=_,et=y,Y=E):(x=h,T=c,L=f,W=u,V=_,$=b,et=E,Y=y)):P>=A?(O=c,X=u,Z=b,at=y,c>=0?(x=h,T=l,L=f,W=d,V=_,$=g,et=E,Y=p):(x=l,T=h,L=d,W=f,V=g,$=_,et=p,Y=E)):(O=h,X=f,Z=_,at=E,h>=0?(x=l,T=c,L=d,W=u,V=g,$=b,et=p,Y=y):(x=c,T=l,L=u,W=d,V=b,$=g,et=y,Y=p)),O===0)return null;let K=x/O,ot=T/O,wt=1/O,It=L-K*X,jt=W-ot*X,tt=V-K*Z,Rt=$-ot*Z,Nt=et-K*at,Bt=Y-ot*at,pt=Nt*Rt-Bt*tt,zt=It*Bt-jt*Nt,Pe=tt*jt-Rt*It;if(s){if(pt<0||zt<0||Pe<0)return null}else if((pt<0||zt<0||Pe<0)&&(pt>0||zt>0||Pe>0))return null;let Gt=pt+zt+Pe;if(Gt===0)return null;let re=wt*(pt*X+zt*Z+Pe*at);return(Gt>0?re<0:re>0)?null:this.at(re/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new ve,bs=new Qi,Ro=new Pi,sd=new z,Co=new z,Po=new z,Io=new z,rd=new z,ad=new z,od=new z,Do=new ht,Lo=new ht,No=new ht,sh=new De,Uo=new De,ld=new z,Fo=new z,xe=class extends Je{constructor(t=new ke,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Uo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(sh.fromBufferAttribute(a[c],e),o?Uo.addScaledVector(sh,d):Uo.addScaledVector(sh.sub(i),d))}i.add(Uo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ro.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ro,sd)===null||bs.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),bs.copy(t.ray).applyMatrix4(id),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let _=u[g],p=a[_.materialIndex],y=Math.max(_.start,f.start),E=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let S=y,P=E;S<P;S+=3){let A=o.getX(S),x=o.getX(S+1),T=o.getX(S+2);s=Oo(this,p,t,i,c,h,d,A,x,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let _=g,p=b;_<p;_+=3){let y=o.getX(_),E=o.getX(_+1),S=o.getX(_+2);s=Oo(this,a,t,i,c,h,d,y,E,S),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let _=u[g],p=a[_.materialIndex],y=Math.max(_.start,f.start),E=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let S=y,P=E;S<P;S+=3){let A=S,x=S+1,T=S+2;s=Oo(this,p,t,i,c,h,d,A,x,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let _=g,p=b;_<p;_+=3){let y=_,E=_+1,S=_+2;s=Oo(this,a,t,i,c,h,d,y,E,S),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Um(n,t,e,i,s,r,a,o){let l;if(t.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:n}}function Oo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Co),n.getVertexAttribute("position",l,Po),n.getVertexAttribute("position",c,Io);let h=Um(n,t,e,i,Co,Po,Io,ld);if(h){let d=new z;ma.getBarycoord(ld,Co,Po,Io,d),s&&(n.getVertexAttribute("uv",o,Do),n.getVertexAttribute("uv",l,Lo),n.getVertexAttribute("uv",c,No),h.uv=new ht().addScaledVector(Do,d.x).addScaledVector(Lo,d.y).addScaledVector(No,d.z)),r&&(n.getVertexAttribute("uv1",o,Do),n.getVertexAttribute("uv1",l,Lo),n.getVertexAttribute("uv1",c,No),h.uv1=new ht().addScaledVector(Do,d.x).addScaledVector(Lo,d.y).addScaledVector(No,d.z)),a&&(n.getVertexAttribute("normal",o,rd),n.getVertexAttribute("normal",l,ad),n.getVertexAttribute("normal",c,od),h.normal=new z().addScaledVector(rd,d.x).addScaledVector(ad,d.y).addScaledVector(od,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};ma.getNormal(Co,Po,Io,u.normal),h.face=u,h.barycoord=d}return h}var ga=class extends Mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ve,h=Ve,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new ve,cd=new ve,Bo=[],hd=new gi,Fm=new ve,ia=new xe,sa=new Pi,Ts=class extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),hd.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),sa.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(i),t.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),cd.multiplyMatrices(i,or),ia.matrixWorld=cd,ia.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,Ul,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new Pi,Om=new ht(.5,.5),ko=new z,ts=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],b=r[9],_=r[10],p=r[11],y=r[12],E=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,p-g,P-y).normalize(),s[1].setComponents(c+a,f+h,p+g,P+y).normalize(),s[2].setComponents(c+o,f+d,p+b,P+E).normalize(),s[3].setComponents(c-o,f-d,p-b,P-E).normalize(),i)s[4].setComponents(l,u,_,S).normalize(),s[5].setComponents(c-l,f-u,p-_,P-S).normalize();else if(s[4].setComponents(c-l,f-u,p-_,P-S).normalize(),e===Hn)s[5].setComponents(c+l,f+u,p+_,P+S).normalize();else if(e===fr)s[5].setComponents(l,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=Om.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new ve,ll=class n{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ts),i[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var cl=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dd=new ve,fh=new Qi,zo=new Pi,Go=new z,_a=class extends Je{constructor(t=new ke,e=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;dd.copy(s).invert(),fh.copy(t.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,b=f;g<b;g++){let _=c.getX(g);Go.fromBufferAttribute(d,_),fd(Go,_,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,b=f;g<b;g++)Go.fromBufferAttribute(d,g),fd(Go,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fd(n,t,e,i,s,r,a){let o=fh.distanceSqToPoint(n);if(o<e){let l=new z;fh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends Mn{constructor(t=[],e=Ui,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},As=class extends Mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Mn{constructor(t,e,i=ni,s,r,a,o=Ve,l=Ve,c,h=mi,d=1){if(h!==mi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends Di{constructor(t,e=ni,i=Ui,s,r,a=Ve,o=Ve,l,c=mi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function g(b,_,p,y,E,S,P,A,x,T,O){let L=S/x,W=P/T,X=S/2,V=P/2,$=A/2,Z=x+1,et=T+1,Y=0,at=0,K=new z;for(let ot=0;ot<et;ot++){let wt=ot*W-V;for(let It=0;It<Z;It++){let jt=It*L-X;K[b]=jt*y,K[_]=wt*E,K[p]=$,c.push(K.x,K.y,K.z),K[b]=0,K[_]=0,K[p]=A>0?1:-1,h.push(K.x,K.y,K.z),d.push(It/x),d.push(1-ot/T),Y+=1}}for(let ot=0;ot<T;ot++)for(let wt=0;wt<x;wt++){let It=u+wt+Z*ot,jt=u+wt+Z*(ot+1),tt=u+(wt+1)+Z*(ot+1),Rt=u+(wt+1)+Z*ot;l.push(It,jt,Rt),l.push(jt,tt,Rt),at+=6}o.addGroup(f,at,O),f+=at,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Li=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,b=[],_=i/2,p=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function y(){let S=new z,P=new z,A=0,x=(e-t)/i;for(let T=0;T<=r;T++){let O=[],L=T/r,W=L*(e-t)+t;for(let X=0;X<=s;X++){let V=X/s,$=V*l+o,Z=Math.sin($),et=Math.cos($);P.x=W*Z,P.y=-L*i+_,P.z=W*et,d.push(P.x,P.y,P.z),S.set(Z,x,et).normalize(),u.push(S.x,S.y,S.z),f.push(V,1-L),O.push(g++)}b.push(O)}for(let T=0;T<s;T++)for(let O=0;O<r;O++){let L=b[O][T],W=b[O+1][T],X=b[O+1][T+1],V=b[O][T+1];(t>0||O!==0)&&(h.push(L,W,V),A+=3),(e>0||O!==r-1)&&(h.push(W,X,V),A+=3)}c.addGroup(p,A,0),p+=A}function E(S){let P=g,A=new ht,x=new z,T=0,O=S===!0?t:e,L=S===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,_*L,0),u.push(0,L,0),f.push(.5,.5),g++;let W=g;for(let X=0;X<=s;X++){let $=X/s*l+o,Z=Math.cos($),et=Math.sin($);x.x=O*et,x.y=_*L,x.z=O*Z,d.push(x.x,x.y,x.z),u.push(0,L,0),A.x=Z*.5+.5,A.y=et*.5*L+.5,f.push(A.x,A.y),g++}for(let X=0;X<s;X++){let V=P+X,$=W+X;S===!0?h.push($,$+1,V):h.push($+1,$,V),T+=3}c.addGroup(p,T,S===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class n extends bn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class n extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new z,S=new z,P=new z;for(let A=0;A<e.length;A+=3)f(e[A+0],E),f(e[A+1],S),f(e[A+2],P),l(E,S,P,y)}function l(y,E,S,P){let A=P+1,x=[];for(let T=0;T<=A;T++){x[T]=[];let O=y.clone().lerp(S,T/A),L=E.clone().lerp(S,T/A),W=A-T;for(let X=0;X<=W;X++)X===0&&T===A?x[T][X]=O:x[T][X]=O.clone().lerp(L,X/W)}for(let T=0;T<A;T++)for(let O=0;O<2*(A-T)-1;O++){let L=Math.floor(O/2);O%2===0?(u(x[T][L+1]),u(x[T+1][L]),u(x[T][L])):(u(x[T][L+1]),u(x[T+1][L+1]),u(x[T+1][L]))}}function c(y){let E=new z;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(y),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let y=new z;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let S=_(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(S,1-P)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let E=a[y+0],S=a[y+2],P=a[y+4],A=Math.max(E,S,P),x=Math.min(E,S,P);A>.9&&x<.1&&(E<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,E){let S=y*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function g(){let y=new z,E=new z,S=new z,P=new z,A=new ht,x=new ht,T=new ht;for(let O=0,L=0;O<r.length;O+=9,L+=6){y.set(r[O+0],r[O+1],r[O+2]),E.set(r[O+3],r[O+4],r[O+5]),S.set(r[O+6],r[O+7],r[O+8]),A.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),T.set(a[L+4],a[L+5]),P.copy(y).add(E).add(S).divideScalar(3);let W=_(P);b(A,L+0,y,W),b(x,L+2,E,W),b(T,L+4,S,W)}}function b(y,E,S,P){P<0&&y.x===1&&(a[E]=y.x-1),S.x===0&&S.z===0&&(a[E]=P/2/Math.PI+.5)}function _(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new ve;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends br{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var pd=new z,md=new z,rh=new Jh,ah=new Jh,oh=new Jh,Sr=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(md.subVectors(s[0],s[1]).add(s[0]),c=md);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),_<1e-4&&(_=b),rh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,b,_),ah.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,b,_),oh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,b,_)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ah.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),oh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(rh.calc(l),ah.calc(l),oh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Bm(n,t){let e=1-n;return e*e*t}function km(n,t){return 2*(1-n)*n*t}function zm(n,t){return n*n*t}function la(n,t,e,i){return Bm(n,t)+km(n,e)+zm(n,i)}function Gm(n,t){let e=1-n;return e*e*e*t}function Vm(n,t){let e=1-n;return 3*e*e*n*t}function Hm(n,t){return 3*(1-n)*n*n*t}function Wm(n,t){return n*n*n*t}function ca(n,t,e,i,s){return Gm(n,t)+Vm(n,e)+Hm(n,i)+Wm(n,s)}var Ma=class extends On{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends On{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y),ca(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends On{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends On{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends On{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends On{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y),la(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(gd(o,l.x,c.x,h.x,d.x),gd(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Sr,CubicBezierCurve:Ma,CubicBezierCurve3:dl,EllipseCurve:br,LineCurve:ba,LineCurve3:fl,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:pl,SplineCurve:wa}),ml=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ph[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ta=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ba(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Sa(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ma(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new br(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ni=class extends Ta{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ta().fromJSON(s))}return this}};function Xm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=gf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Jm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Aa(r,a,e,o,l,c,0),a}function gf(n,t,e,i,s){let r;if(s===og(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=_d(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=_d(a/i|0,n[a],n[a+1],r);return r&&wr(r,r.next)&&(Ra(r),r=r.next),r}function Es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Aa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&eg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?qm(n,i,s,r):$m(n)){t.push(l.i,n.i,c.i),Ra(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ym(Es(n),t),Aa(n,t,e,i,s,r,2)):a===2&&Zm(n,t,e,i,s,r):Aa(Es(n),t,e,i,s,r,1);break}}}function $m(n){let t=n.prev,e=n,i=n.next;if(Ge(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ra(s,o,r,l,a,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),b=Math.max(o,l,c),_=Math.max(h,d,u),p=mh(f,g,t,e,i),y=mh(b,_,t,e,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=p&&S&&S.z<=y;){if(E.x>=f&&E.x<=b&&E.y>=g&&E.y<=_&&E!==s&&E!==a&&ra(o,h,l,d,c,u,E.x,E.y)&&Ge(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=b&&S.y>=g&&S.y<=_&&S!==s&&S!==a&&ra(o,h,l,d,c,u,S.x,S.y)&&Ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=b&&E.y>=g&&E.y<=_&&E!==s&&E!==a&&ra(o,h,l,d,c,u,E.x,E.y)&&Ge(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=b&&S.y>=g&&S.y<=_&&S!==s&&S!==a&&ra(o,h,l,d,c,u,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ym(n,t){let e=n;do{let i=e.prev,s=e.next.next;!wr(i,s)&&xf(i,e,e.next,s)&&Ea(i,s)&&Ea(s,i)&&(t.push(i.i,e.i,s.i),Ra(e),Ra(e.next),e=n=s),e=e.next}while(e!==n);return Es(e)}function Zm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sg(a,o)){let l=yf(a,o);a=Es(a,a.next),l=Es(l,l.next),Aa(a,t,e,i,s,r,0),Aa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Jm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=gf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ig(c))}s.sort(Km);for(let r=0;r<s.length;r++)e=jm(s[r],e);return e}function Km(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function jm(n,t){let e=Qm(n,t);if(!e)return t;let i=yf(e,n);return Es(i,i.next),Es(e,e.next)}function Qm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(wr(n,e))return e;do{if(wr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&_f(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Ea(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&tg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function tg(n,t){return Ge(n.prev,n,t.prev)<0&&Ge(t.next,n,n.next)<0}function eg(n,t,e,i){let s=n;do s.z===0&&(s.z=mh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ng(s)}function ng(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function mh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ig(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _f(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ra(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&_f(n,t,e,i,s,r,a,o)}function sg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!rg(n,t)&&(Ea(n,t)&&Ea(t,n)&&ag(n,t)&&(Ge(n.prev,n,t.prev)||Ge(n,t.prev,t))||wr(n,t)&&Ge(n.prev,n,n.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wr(n,t){return n.x===t.x&&n.y===t.y}function xf(n,t,e,i){let s=Ho(Ge(n,t,e)),r=Ho(Ge(n,t,i)),a=Ho(Ge(e,i,n)),o=Ho(Ge(e,i,t));return!!(s!==r&&a!==o||s===0&&Vo(n,e,t)||r===0&&Vo(n,i,t)||a===0&&Vo(e,n,i)||o===0&&Vo(e,t,i))}function Vo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function rg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&xf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ea(n,t){return Ge(n.prev,n,n.next)<0?Ge(n,t,n.next)>=0&&Ge(n,n.prev,t)>=0:Ge(n,t,n.prev)<0||Ge(n,n.next,t)<0}function ag(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function yf(n,t){let e=gh(n.i,n.x,n.y),i=gh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _d(n,t,e,i){let s=gh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var _h=class{static triangulate(t,e,i=2){return Xm(t,e,i)}},pi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];xd(t),yd(i,t);let a=t.length;e.forEach(xd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yd(i,e[l]);let o=_h.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Tr=class n extends ke{constructor(t=new Ni([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:lg,E,S=!1,P,A,x,T;if(p){E=p.getSpacedPoints(h),S=!0,u=!1;let st=p.isCatmullRomCurve3?p.closed:!1;P=p.computeFrenetFrames(h,st),A=new z,x=new z,T=new z}u||(_=0,f=0,g=0,b=0);let O=o.extractPoints(c),L=O.shape,W=O.holes;!pi.isClockWise(L)&&(L=L.reverse());for(let st=0,mt=W.length;st<mt;st++){let _t=W[st];pi.isClockWise(_t)&&(W[st]=_t.reverse())}function V(st){let _t=10000000000000001e-36,Lt=st[0];for(let bt=1;bt<=st.length;bt++){let Qt=bt%st.length,kt=st[Qt],Vt=kt.x-Lt.x,Xt=kt.y-Lt.y,te=Vt*Vt+Xt*Xt,G=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Lt.x),Math.abs(Lt.y)),Ne=_t*G*G;if(te<=Ne){st.splice(Qt,1),bt--;continue}Lt=kt}}V(L),W.forEach(V);let $=W.length,Z=L;for(let st=0;st<$;st++){let mt=W[st];L=L.concat(mt)}function et(st,mt,_t){return mt||qt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(mt,_t)}let Y=L.length;function at(st,mt,_t){let Lt,bt,Qt,kt=st.x-mt.x,Vt=st.y-mt.y,Xt=_t.x-st.x,te=_t.y-st.y,G=kt*kt+Vt*Vt,Ne=kt*te-Vt*Xt;if(Math.abs(Ne)>Number.EPSILON){let ae=Math.sqrt(G),Te=Math.sqrt(Xt*Xt+te*te),vt=mt.x-Vt/ae,Ue=mt.y+kt/ae,Wt=_t.x-te/Te,Kt=_t.y+Xt/Te,C=((Wt-vt)*te-(Kt-Ue)*Xt)/(kt*te-Vt*Xt);Lt=vt+kt*C-st.x,bt=Ue+Vt*C-st.y;let M=Lt*Lt+bt*bt;if(M<=2)return new ht(Lt,bt);Qt=Math.sqrt(M/2)}else{let ae=!1;kt>Number.EPSILON?Xt>Number.EPSILON&&(ae=!0):kt<-Number.EPSILON?Xt<-Number.EPSILON&&(ae=!0):Math.sign(Vt)===Math.sign(te)&&(ae=!0),ae?(Lt=-Vt,bt=kt,Qt=Math.sqrt(G)):(Lt=kt,bt=Vt,Qt=Math.sqrt(G/2))}return new ht(Lt/Qt,bt/Qt)}let K=[];for(let st=0,mt=Z.length,_t=mt-1,Lt=st+1;st<mt;st++,_t++,Lt++)_t===mt&&(_t=0),Lt===mt&&(Lt=0),K[st]=at(Z[st],Z[_t],Z[Lt]);let ot=[],wt,It=K.concat();for(let st=0,mt=$;st<mt;st++){let _t=W[st];wt=[];for(let Lt=0,bt=_t.length,Qt=bt-1,kt=Lt+1;Lt<bt;Lt++,Qt++,kt++)Qt===bt&&(Qt=0),kt===bt&&(kt=0),wt[Lt]=at(_t[Lt],_t[Qt],_t[kt]);ot.push(wt),It=It.concat(wt)}let jt;if(_===0)jt=pi.triangulateShape(Z,W);else{let st=[],mt=[];for(let _t=0;_t<_;_t++){let Lt=_t/_,bt=f*Math.cos(Lt*Math.PI/2),Qt=g*Math.sin(Lt*Math.PI/2)+b;for(let kt=0,Vt=Z.length;kt<Vt;kt++){let Xt=et(Z[kt],K[kt],Qt);zt(Xt.x,Xt.y,-bt),Lt===0&&st.push(Xt)}for(let kt=0,Vt=$;kt<Vt;kt++){let Xt=W[kt];wt=ot[kt];let te=[];for(let G=0,Ne=Xt.length;G<Ne;G++){let ae=et(Xt[G],wt[G],Qt);zt(ae.x,ae.y,-bt),Lt===0&&te.push(ae)}Lt===0&&mt.push(te)}}jt=pi.triangulateShape(st,mt)}let tt=jt.length,Rt=g+b;for(let st=0;st<Y;st++){let mt=u?et(L[st],It[st],Rt):L[st];S?(x.copy(P.normals[0]).multiplyScalar(mt.x),A.copy(P.binormals[0]).multiplyScalar(mt.y),T.copy(E[0]).add(x).add(A),zt(T.x,T.y,T.z)):zt(mt.x,mt.y,0)}for(let st=1;st<=h;st++)for(let mt=0;mt<Y;mt++){let _t=u?et(L[mt],It[mt],Rt):L[mt];S?(x.copy(P.normals[st]).multiplyScalar(_t.x),A.copy(P.binormals[st]).multiplyScalar(_t.y),T.copy(E[st]).add(x).add(A),zt(T.x,T.y,T.z)):zt(_t.x,_t.y,d/h*st)}for(let st=_-1;st>=0;st--){let mt=st/_,_t=f*Math.cos(mt*Math.PI/2),Lt=g*Math.sin(mt*Math.PI/2)+b;for(let bt=0,Qt=Z.length;bt<Qt;bt++){let kt=et(Z[bt],K[bt],Lt);zt(kt.x,kt.y,d+_t)}for(let bt=0,Qt=W.length;bt<Qt;bt++){let kt=W[bt];wt=ot[bt];for(let Vt=0,Xt=kt.length;Vt<Xt;Vt++){let te=et(kt[Vt],wt[Vt],Lt);S?zt(te.x,te.y+E[h-1].y,E[h-1].x+_t):zt(te.x,te.y,d+_t)}}}Nt(),Bt();function Nt(){let st=s.length/3;if(u){let mt=0,_t=Y*mt;for(let Lt=0;Lt<tt;Lt++){let bt=jt[Lt];Pe(bt[2]+_t,bt[1]+_t,bt[0]+_t)}mt=h+_*2,_t=Y*mt;for(let Lt=0;Lt<tt;Lt++){let bt=jt[Lt];Pe(bt[0]+_t,bt[1]+_t,bt[2]+_t)}}else{for(let mt=0;mt<tt;mt++){let _t=jt[mt];Pe(_t[2],_t[1],_t[0])}for(let mt=0;mt<tt;mt++){let _t=jt[mt];Pe(_t[0]+Y*h,_t[1]+Y*h,_t[2]+Y*h)}}i.addGroup(st,s.length/3-st,0)}function Bt(){let st=s.length/3,mt=0;pt(Z,mt),mt+=Z.length;for(let _t=0,Lt=W.length;_t<Lt;_t++){let bt=W[_t];pt(bt,mt),mt+=bt.length}i.addGroup(st,s.length/3-st,1)}function pt(st,mt){let _t=st.length;for(;--_t>=0;){let Lt=_t,bt=_t-1;bt<0&&(bt=st.length-1);for(let Qt=0,kt=h+_*2;Qt<kt;Qt++){let Vt=Y*Qt,Xt=Y*(Qt+1),te=mt+Lt+Vt,G=mt+bt+Vt,Ne=mt+bt+Xt,ae=mt+Lt+Xt;Gt(te,G,Ne,ae)}}}function zt(st,mt,_t){l.push(st),l.push(mt),l.push(_t)}function Pe(st,mt,_t){re(st),re(mt),re(_t);let Lt=s.length/3,bt=y.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);he(bt[0]),he(bt[1]),he(bt[2])}function Gt(st,mt,_t,Lt){re(st),re(mt),re(Lt),re(mt),re(_t),re(Lt);let bt=s.length/3,Qt=y.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);he(Qt[0]),he(Qt[1]),he(Qt[3]),he(Qt[1]),he(Qt[2]),he(Qt[3])}function re(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function he(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return cg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ph[s.type]().fromJSON(s)),new n(i,t.options)}},lg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],b=t[r*3],_=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-d),new ht(u,1-g),new ht(b,1-p)]:[new ht(o,1-l),new ht(h,1-d),new ht(f,1-g),new ht(_,1-p)]}};function cg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Rs=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ca=class n extends ke{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new z,u=new ht,f=new z,g=new z,b=new z,_=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:_=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-_,f.z=p*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:_=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-_,f.z=p*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(g)}for(let y=0;y<=e;y++){let E=i+y*h*s,S=Math.sin(E),P=Math.cos(E);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*S,d.y=t[A].y,d.z=t[A].x*P,a.push(d.x,d.y,d.z),u.x=y/e,u.y=A/(t.length-1),o.push(u.x,u.y);let x=l[3*A+0]*S,T=l[3*A+1],O=l[3*A+0]*P;c.push(x,T,O)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let S=E+y*t.length,P=S,A=S+t.length,x=S+t.length+1,T=S+1;r.push(P,A,T),r.push(x,T,A)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var xi=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],b=[],_=[];for(let p=0;p<h;p++){let y=p*u-a;for(let E=0;E<c;E++){let S=E*d-r;g.push(S,-y,0),b.push(0,0,1),_.push(E/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let E=y+c*p,S=y+c*(p+1),P=y+1+c*(p+1),A=y+1+c*p;f.push(E,S,A),f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pa=class n extends ke{constructor(t=new Ni([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;pi.isClockWise(f)===!1&&(f=f.reverse());for(let _=0,p=g.length;_<p;_++){let y=g[_];pi.isClockWise(y)===!0&&(g[_]=y.reverse())}let b=pi.triangulateShape(f,g);for(let _=0,p=g.length;_<p;_++){let y=g[_];f=f.concat(y)}for(let _=0,p=f.length;_<p;_++){let y=f[_];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let _=0,p=b.length;_<p;_++){let y=b[_],E=y[0]+d,S=y[1]+d,P=y[2]+d;i.push(E,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function hg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ti=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,u=new z,f=[],g=[],b=[],_=[];for(let p=0;p<=i;p++){let y=[],E=p/i,S=a+E*o,P=t*Math.cos(S),A=Math.sqrt(t*t-P*P),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let O=T/e,L=s+O*r;d.x=-A*Math.cos(L),d.y=P,d.z=A*Math.sin(L),g.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),_.push(O+x,1-E),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let E=h[p][y+1],S=h[p][y],P=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&f.push(E,S,A),(p!==i-1||l<Math.PI)&&f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ei=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new z,f=new z,g=new z;for(let b=0;b<=i;b++){let _=a+b/i*o;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(t+e*Math.cos(_))*Math.cos(y),f.y=(t+e*Math.cos(_))*Math.sin(y),f.z=e*Math.sin(_),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(b/i)}}for(let b=1;b<=i;b++)for(let _=1;_<=s;_++){let p=(s+1)*b+_-1,y=(s+1)*(b-1)+_-1,E=(s+1)*(b-1)+_,S=(s+1)*b+_;l.push(p,y,S),l.push(y,E,S)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vd(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=Fs(n[e]);for(let s in i)t[s]=i[s]}return t}function vd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ug(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var vf={clone:Fs,merge:gn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gl=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ia=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_l=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:r=t,o=2*e-i;break;case dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:a=t,l=2*i-e;break;case dh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),b=g*g,_=b*g,p=-u*_+2*u*b-u*g,y=(1+u)*_+(-1.5-2*u)*b+(-.5+u)*g+1,E=(-1-f)*_+(1.5+f)*b+.5*g,S=f*_-f*b;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+y*a[c+P]+E*a[l+P]+S*a[d+P];return r}},vl=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ml=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bl=class extends ns{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),b=1-g;for(let _=0;_!==o;++_)r[_]=a[c+_]*b+a[l+_]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let b=a[c+g],_=a[l+g],p=f*u+g*2,y=d[p],E=d[p+1],S=t*u+g*2,P=h[S],A=h[S+1],x=mg(i,e,y,P,s);r[g]=Mf(x,b,E,A,_)}return r}};function Mf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function pg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function mg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Mf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Wo(t.settings)&&(i.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break;case ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Wo(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Wo(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let b=e[d+g];if(b!==e[u+g]||b!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=sl;var is=class extends Bn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ha;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="color";var wl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="number";var Tl=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Da=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Bn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ha;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="vector";var El=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new El,Rl=class{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},La=class extends Ar{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lh=new ve,Sd=new z,wd=new z,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xo=new z,$o=new an,ui=new z,Ua=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,$o,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,$o,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xo,$o,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,$o,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new z,Td=new ht,Ad=new ht,mn=class extends Ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ad),e.subVectors(Ad,Td)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(aa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xh=class extends Na{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Cs=class extends Ar{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fa=class extends Ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends Na{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cr=-90,hr=1,Er=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new mn(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new mn(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new mn(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new mn(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new mn(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Cl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jh="\\[\\]\\.:\\/",gg=new RegExp("["+jh+"]","g"),Qh="[^"+jh+"]",_g="[^"+jh.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",Qh),yg=/(WCOD+)?/.source.replace("WCOD",_g),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),bg=new RegExp("^"+xg+yg+vg+Mg+"$"),Sg=["material","materials","bones","map"],qo=["__proto__","constructor","prototype"],vh=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qo.includes(i)||qo.includes(e.objectIndex)||qo.includes(s)||qo.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=vh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var Ed=new ve,Ba=class{constructor(t,e,i=0,s=1/0){this.ray=new Qi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ed.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(t,e=!0,i=[]){return Mh(t,this,i,e),i.sort(Rd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mh(t[s],this,i,e);return i.sort(Rd),i}};function Rd(n,t){return n.distance-t.distance}function Mh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Mh(r[a],t,e,!0)}}var Rr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var ka=class extends Qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function tu(n,t,e,i){let s=wg(i);switch(e){case Gh:return n*t;case Ul:return n*t/s.components*s.byteLength;case Fl:return n*t/s.components*s.byteLength;case cs:return n*t*2/s.components*s.byteLength;case Ol:return n*t*2/s.components*s.byteLength;case Vh:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case Bl:return n*t*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xa:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case kl:case Gl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Wl:case $l:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:case qa:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case cc:case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(n){switch(n){case Pn:case Oh:return{byteLength:1,components:1};case Ir:case Bh:case ii:return{byteLength:2,components:1};case Ll:case Nl:return{byteLength:2,components:4};case ni:case Dl:case Tn:return{byteLength:4,components:1};case kh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ig(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let b=u[f],_=u[g];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++f,u[f]=_)}u.length=f+1;for(let g=0,b=u.length;g<b;g++){let _=u[g];n.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Dg=`#ifdef USE_ALPHAHASH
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
}`,fe={alphahash_fragment:Dg,alphahash_pars_fragment:Lg,alphamap_fragment:Ng,alphamap_pars_fragment:Ug,alphatest_fragment:Fg,alphatest_pars_fragment:Og,aomap_fragment:Bg,aomap_pars_fragment:kg,batching_pars_vertex:zg,batching_vertex:Gg,begin_vertex:Vg,beginnormal_vertex:Hg,bsdfs:Wg,iridescence_fragment:Xg,bumpmap_pars_fragment:$g,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:Zg,clipping_planes_vertex:Jg,color_fragment:Kg,color_pars_fragment:jg,color_pars_vertex:Qg,color_vertex:t0,common:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:_0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:y0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:M0,lights_pars_begin:b0,lights_toon_fragment:w0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:E0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:D0,lightprobes_pars_fragment:L0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:k0,map_particle_fragment:z0,map_particle_pars_fragment:G0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:H0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:$0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:K0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:t_,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:a_,premultiplied_alpha_fragment:o_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:h_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:__,skinning_pars_vertex:x_,skinning_vertex:y_,skinnormal_vertex:v_,specularmap_fragment:M_,specularmap_pars_fragment:b_,tonemapping_fragment:S_,tonemapping_pars_fragment:w_,transmission_fragment:T_,transmission_pars_fragment:A_,uv_pars_fragment:E_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:P_,background_vert:I_,background_frag:D_,backgroundCube_vert:L_,backgroundCube_frag:N_,cube_vert:U_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distance_vert:k_,distance_frag:z_,equirect_vert:G_,equirect_frag:V_,linedashed_vert:H_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:$_,meshlambert_vert:q_,meshlambert_frag:Y_,meshmatcap_vert:Z_,meshmatcap_frag:J_,meshnormal_vert:K_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},Qa=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Is});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===Ls&&(e.minFilter=vn),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},_c=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new xe(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ui||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(n,t,e){return new Qa(n,{minFilter:Ls,generateMipmaps:t,type:ii,colorSpace:ua,depthBuffer:e})}function Nr(n,t,e){return new Xn({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:on,blending:Is,depthTest:!1,depthWrite:!1})}function Sf(n){return Nr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(n){return Nr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ux=256,Tf=256,dx=512,iu=class{constructor(t){this._cubeMapGenerator=new _c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ja(6/r),16),ux),o=Math.min(2*a,Tf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=xc(a,!1,!1),i.texture.minFilter=vn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ja(s),Tf),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fx(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},bi={basic:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:gn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:gn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:gn([Pt.points,Pt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:gn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:gn([Pt.common,Pt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:gn([Pt.sprite,Pt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:gn([Pt.common,Pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:gn([Pt.lights,Pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};bi.physical={uniforms:gn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var mc={r:0,b:0,g:0},px=new ve,Xf=new ee;Xf.set(-1,0,0,0,1,0,0,0,1);function mx(n,t,e,i,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function b(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Ui||x===ls||x===Ga||x===Va)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=_(P):A=t.get(A)}return A}function _(P){let A=P.background,x=f.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(P,x));let T=P.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==T){let O=A.image;if(!(O&&(A.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;g===null&&(g=new iu(n)),x.renderTarget=g.fromTexture(A,T,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(P){let A=!1,x=b(P);x===null?E(a,o):x&&x.isColor&&(E(x,1),A=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(P,A){let x=b(A);x&&x.isCubeTexture?(c===void 0&&(c=new xe(new Cn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Fs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,O,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=me.getTransfer(x.colorSpace)!==Ee,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xe(new xi(2,2),new Xn({name:"BackgroundMaterial",uniforms:Fs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function E(P,A){P.getRGB(mc,Kh(n)),e.buffers.color.setClear(mc.r,mc.g,mc.b,A,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,A=1){a.set(P),o=A,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,E(a,o)},render:p,addToRenderList:y,dispose:S}}function gx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(W,X,V,$,Z){let et=!1,Y=d(W,$,V,X);r!==Y&&(r=Y,c(r.object)),et=f(W,$,V,Z),et&&g(W,$,V,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,S(W,X,V,$),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(W){return n.bindVertexArray(W)}function h(W){return n.deleteVertexArray(W)}function d(W,X,V,$){let Z=$.wireframe===!0,et=i[X.id];et===void 0&&(et={},i[X.id]=et);let Y=W.isInstancedMesh===!0?W.id:0,at=et[Y];at===void 0&&(at={},et[Y]=at);let K=at[V.id];K===void 0&&(K={},at[V.id]=K);let ot=K[Z];return ot===void 0&&(ot=u(l()),K[Z]=ot),ot}function u(W){let X=[],V=[],$=[];for(let Z=0;Z<e;Z++)X[Z]=0,V[Z]=0,$[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:V,attributeDivisors:$,object:W,attributes:{},index:null}}function f(W,X,V,$){let Z=r.attributes,et=X.attributes,Y=0,at=V.getAttributes();for(let K in at)if(at[K].location>=0){let wt=Z[K],It=et[K];if(It===void 0&&(K==="instanceMatrix"&&W.instanceMatrix&&(It=W.instanceMatrix),K==="instanceColor"&&W.instanceColor&&(It=W.instanceColor)),wt===void 0||wt.attribute!==It||It&&wt.data!==It.data)return!0;Y++}return r.attributesNum!==Y||r.index!==$}function g(W,X,V,$){let Z={},et=X.attributes,Y=0,at=V.getAttributes();for(let K in at)if(at[K].location>=0){let wt=et[K];wt===void 0&&(K==="instanceMatrix"&&W.instanceMatrix&&(wt=W.instanceMatrix),K==="instanceColor"&&W.instanceColor&&(wt=W.instanceColor));let It={};It.attribute=wt,wt&&wt.data&&(It.data=wt.data),Z[K]=It,Y++}r.attributes=Z,r.attributesNum=Y,r.index=$}function b(){let W=r.newAttributes;for(let X=0,V=W.length;X<V;X++)W[X]=0}function _(W){p(W,0)}function p(W,X){let V=r.newAttributes,$=r.enabledAttributes,Z=r.attributeDivisors;V[W]=1,$[W]===0&&(n.enableVertexAttribArray(W),$[W]=1),Z[W]!==X&&(n.vertexAttribDivisor(W,X),Z[W]=X)}function y(){let W=r.newAttributes,X=r.enabledAttributes;for(let V=0,$=X.length;V<$;V++)X[V]!==W[V]&&(n.disableVertexAttribArray(V),X[V]=0)}function E(W,X,V,$,Z,et,Y){Y===!0?n.vertexAttribIPointer(W,X,V,Z,et):n.vertexAttribPointer(W,X,V,$,Z,et)}function S(W,X,V,$){b();let Z=$.attributes,et=V.getAttributes(),Y=X.defaultAttributeValues;for(let at in et){let K=et[at];if(K.location>=0){let ot=Z[at];if(ot===void 0&&(at==="instanceMatrix"&&W.instanceMatrix&&(ot=W.instanceMatrix),at==="instanceColor"&&W.instanceColor&&(ot=W.instanceColor)),ot!==void 0){let wt=ot.normalized,It=ot.itemSize,jt=t.get(ot);if(jt===void 0)continue;let tt=jt.buffer,Rt=jt.type,Nt=jt.bytesPerElement,Bt=Rt===n.INT||Rt===n.UNSIGNED_INT||ot.gpuType===Dl;if(ot.isInterleavedBufferAttribute){let pt=ot.data,zt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Pe=ot.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Gt=0;Gt<K.locationSize;Gt++)p(K.location+Gt,pt.meshPerAttribute);W.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Gt=0;Gt<K.locationSize;Gt++)_(K.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Gt=0;Gt<K.locationSize;Gt++)E(K.location+Gt,It/K.locationSize,Rt,wt,zt*Nt,(Pe+It/K.locationSize*Gt)*Nt,Bt)}else{if(ot.isInstancedBufferAttribute){for(let pt=0;pt<K.locationSize;pt++)p(K.location+pt,ot.meshPerAttribute);W.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let pt=0;pt<K.locationSize;pt++)_(K.location+pt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let pt=0;pt<K.locationSize;pt++)E(K.location+pt,It/K.locationSize,Rt,wt,It*Nt,It/K.locationSize*pt*Nt,Bt)}}else if(Y!==void 0){let wt=Y[at];if(wt!==void 0)switch(wt.length){case 2:n.vertexAttrib2fv(K.location,wt);break;case 3:n.vertexAttrib3fv(K.location,wt);break;case 4:n.vertexAttrib4fv(K.location,wt);break;default:n.vertexAttrib1fv(K.location,wt)}}}}y()}function P(){O();for(let W in i){let X=i[W];for(let V in X){let $=X[V];for(let Z in $){let et=$[Z];for(let Y in et)h(et[Y].object),delete et[Y];delete $[Z]}}delete i[W]}}function A(W){if(i[W.id]===void 0)return;let X=i[W.id];for(let V in X){let $=X[V];for(let Z in $){let et=$[Z];for(let Y in et)h(et[Y].object),delete et[Y];delete $[Z]}}delete i[W.id]}function x(W){for(let X in i){let V=i[X];for(let $ in V){let Z=V[$];if(Z[W.id]===void 0)continue;let et=Z[W.id];for(let Y in et)h(et[Y].object),delete et[Y];delete Z[W.id]}}}function T(W){for(let X in i){let V=i[X],$=W.isInstancedMesh===!0?W.id:0,Z=V[$];if(Z!==void 0){for(let et in Z){let Y=Z[et];for(let at in Y)h(Y[at].object),delete Y[at];delete Z[et]}delete V[$],Object.keys(V).length===0&&delete i[X]}}}function O(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:_,disableUnusedAttributes:y}}function _x(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==si&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Tn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:S,maxSamples:P,samples:A}}function yx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new yn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,b=d.clipIntersection,_=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!_)r?h(null):c();else{let y=r?0:i,E=y*4,S=p.clippingState||null;l.value=S,S=h(g,u,E,f);for(let P=0;P!==E;++P)S[P]=e[P];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let b=d!==null?d.length:0,_=null;if(b!==0){if(_=l.value,g!==!0||_===null){let p=f+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<p)&&(_=new Float32Array(p));for(let E=0,S=f;E!==b;++E,S+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(_,S),_[S+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,_}}var Af=256,vx=3,Mx=20,$f=256,qf=16,bx=3,Sx=new z,wx=new Zt,Lr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(wx));let _=new Er(i,s,h);return _.position.copy(o),_.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Af,Ja(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===ls?this._setSize(t.image.length===0?Af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),i=Math.log2(t)-vx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ax());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-bx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ex());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Tx(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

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
	`)}function Ax(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qf}},`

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
	`)}function Rx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ga||f===Va)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new Qa(g.height);return b.fromEquirectangularTexture(n,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ga||f===Va,b=f===Ui||f===ls;if(g||b){let _=e.get(u),p=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Lr(n)),_=g?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let y=u.image;return g&&y&&y.height>0||b&&y&&l(y)?(i===null&&(i=new Lr(n)),_=g?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,f){return f===Ga?u.mapping=Ui:f===Va&&(u.mapping=ls),u}function l(u){let f=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Cx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fi("WebGLRenderer: "+i+" extension not supported."),s}}}function Px(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(t.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(g){let b=g.attributes;for(let _ in b)t.update(b[_],n.ARRAY_BUFFER)}function d(g){let b=g.index,_=g.attributes.position,p=0;if(_===void 0)return;let y=b!==null?b.count:_.count-1,E=_.count>=65535?vr:yr,S=new E(Math.ceil(y/3)*6,1),P=S.array;if(b!==null){let x=b.array;p=b.version;for(let T=0,O=0;T<y;T+=3){let L=x[T+0],W=x[T+1],X=x[T+2];P[O++]=L,P[O++]=W,P[O++]=W,P[O++]=X,P[O++]=X,P[O++]=L}}else{p=_.version;for(let x=0,T=0;x<y;x+=3){let O=x+0,L=x+1,W=x+2;P[T++]=O,P[T++]=L,P[T++]=L,P[T++]=W,P[T++]=W,P[T++]=O}}S.version=p;let A=r.get(g);A&&t.remove(A),r.set(g,S)}function u(g){let b=r.get(g);if(b){let _=g.index;_!==null&&b.version<_.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ix(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let b=0;for(let _=0;_<f;_++)b+=u[_];e.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,t,e){let i=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),b===!0&&(E=3);let S=o.attributes.position.count*E,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*P*4*d),x=new pa(A,S,P,d);x.type=Tn,x.needsUpdate=!0;let T=E*4;for(let L=0;L<d;L++){let W=_[L],X=p[L],V=y[L],$=S*P*4*L;for(let Z=0;Z<W.count;Z++){let et=Z*T;f===!0&&(s.fromBufferAttribute(W,Z),A[$+et+0]=s.x,A[$+et+1]=s.y,A[$+et+2]=s.z,A[$+et+3]=0),g===!0&&(s.fromBufferAttribute(X,Z),A[$+et+4]=s.x,A[$+et+5]=s.y,A[$+et+6]=s.z,A[$+et+7]=0),b===!0&&(s.fromBufferAttribute(V,Z),A[$+et+8]=s.x,A[$+et+9]=s.y,A[$+et+10]=s.z,A[$+et+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ht(S,P)},i.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Nx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ux={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[za]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Fx(n,t,e,i,s,r){let a=new Fn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let d=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xe(h,d),f=new Fa(-1,1,1,-1,0,1),g=null,b=null,_=!1,p,y=null,E=[],S=!1,P=performance.now();this.setSize=function(A,x){a.setSize(A,x),o!==null&&o.setSize(A,x),l!==null&&l.setSize(A,x);for(let T=0;T<E.length;T++){let O=E[T];O.setSize&&O.setSize(A,x)}},this.setEffects=function(A){E=A,S=E.length>0&&E[0].isRenderPass===!0;let x=a.width,T=a.height;E.length>0&&o===null&&(o=new Fn(x,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(x,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&E.some(L=>L.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Di(x,T),r===!0&&(c.format=vi,c.type=Ns)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let L=0;L<E.length;L++){let W=E[L];W.setSize&&W.setSize(x,T),O&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(A,x){if(_||A.toneMapping===yi&&E.length===0)return!1;if(y=x,x!==null){let T=x.width,O=x.height;(a.width!==T||a.height!==O)&&this.setSize(T,O)}return S===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=yi,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=p,_=!0;let x=performance.now(),T=(x-P)/1e3;P=x;let O=a,L=o;for(let W=0;W<E.length;W++){let X=E[W];X.enabled!==!1&&(X.render(A,L,O,T),X.needsSwap!==!1&&(O=L,L=L===o?l:o))}if(g!==A.outputColorSpace||b!==A.toneMapping){g=A.outputColorSpace,b=A.toneMapping,d.defines={},me.getTransfer(g)===Ee&&(d.defines.SRGB_TRANSFER="");let W=Ux[b];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=O.texture,A.setRenderTarget(y),A.render(u,f),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Yf=new Mn,Zf=new Di(1,1),Jf=new ya(1),Kf=new pa,jf=new ol,Qf=new xa,Ef=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),If=new Float32Array(4);function Ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vc(n,t){let e=Rf[t];e===void 0&&(e=new Int32Array(t),Rf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function Gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;If.set(i),n.uniformMatrix2fv(this.addr,!1,If),je(e,i)}}function Vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Pf.set(i),n.uniformMatrix3fv(this.addr,!1,Pf),je(e,i)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Cf.set(i),n.uniformMatrix4fv(this.addr,!1,Cf),je(e,i)}}function Wx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function Yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function Mc(n){return n.version===0&&(n.compareFunction=Xh,n.needsUpdate=!0),n}function jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Mc(Zf):r=Yf,e.setTexture2D(t||r,s)}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jf,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Mc(Jf):r=Qf,e.setTextureCube(t||r,s)}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kf,s)}function ny(n){switch(n){case 5126:return Ox;case 35664:return Bx;case 35665:return kx;case 35666:return zx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return $x;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(n,t){n.uniform1fv(this.addr,t)}function sy(n,t){let e=Ur(t,this.size,2);n.uniform2fv(this.addr,e)}function ry(n,t){let e=Ur(t,this.size,3);n.uniform3fv(this.addr,e)}function ay(n,t){let e=Ur(t,this.size,4);n.uniform4fv(this.addr,e)}function oy(n,t){let e=Ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ly(n,t){let e=Ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cy(n,t){let e=Ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hy(n,t){n.uniform1iv(this.addr,t)}function uy(n,t){n.uniform2iv(this.addr,t)}function dy(n,t){n.uniform3iv(this.addr,t)}function fy(n,t){n.uniform4iv(this.addr,t)}function py(n,t){n.uniform1uiv(this.addr,t)}function my(n,t){n.uniform2uiv(this.addr,t)}function gy(n,t){n.uniform3uiv(this.addr,t)}function _y(n,t){n.uniform4uiv(this.addr,t)}function xy(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Mc(Zf):a=Yf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yy(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jf,r[a])}function vy(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Mc(Jf):a=Qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function My(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kf,r[a])}function by(n){switch(n){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}var su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}},ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Df(n,t){n.seq.push(t),n.map[t.id]=t}function Sy(n,t,e){let i=n.name,s=i.length;for(eu.lastIndex=0;;){let r=eu.exec(i),a=eu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Df(e,c===void 0?new su(o,n,t):new ru(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new au(o),Df(e,d)),e=d}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Sy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Lf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wy=37297,Ty=0;function Ay(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Nf=new ee;function Ey(n){me._getMatrix(Nf,me.workingColorSpace,n);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case da:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ay(n.getShaderSource(t),o)}else return r}function Ry(n,t){let e=Ey(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cy={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[za]:"ACESFilmic",[Lh]:"AgX",[Nh]:"Neutral",[Dh]:"Custom"};function Py(n,t){let e=Cy[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new z;function Iy(){me.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Ly(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ny(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ja(n){return n!==""}function Ff(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Of(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(n){return n.replace(Uy,Fy)}function Fy(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ou(e)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(n){return n.replace(Oy,By)}function By(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ky={[Ps]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function zy(n){return ky[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gy={[ls]:"ENVMAP_MODE_REFRACTION"};function Vy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hy={[Pl]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function Wy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hy[n.combine]||"ENVMAP_BLENDING_NONE"}function Xy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vy(e),d=Wy(e),u=Dy(e),f=Ly(r),g=s.createProgram(),b,_,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ja).join(`
`),b.length>0&&(b+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ja).join(`
`),_.length>0&&(_+=`
`)):(b=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),_=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?fe.tonemapping_pars_fragment:"",e.toneMapping!==yi?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),a=ou(a),a=Ff(a,e),a=Of(a,e),o=ou(o),o=Ff(o,e),o=Of(o,e),a=Bf(a),o=Bf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,_=["#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=p+b+a,E=p+_+o,S=Lf(s,s.VERTEX_SHADER,y),P=Lf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(L){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(P)||"",$=W.trim(),Z=X.trim(),et=V.trim(),Y=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,P);else{let K=Uf(s,S,"vertex"),ot=Uf(s,P,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+K+`
`+ot)}else $!==""?Yt("WebGLProgram: Program Info Log:",$):(Z===""||et==="")&&(at=!1);at&&(L.diagnostics={runnable:Y,programLog:$,vertexShader:{log:Z,prefix:b},fragmentShader:{log:et,prefix:_}})}s.deleteShader(S),s.deleteShader(P),x=new Dr(s,g),T=Ny(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,wy)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ty++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=P,this}var $y=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new cu(t),e.set(t,i)),i}},cu=class{constructor(t){this.id=$y++,this.code=t,this.usedTimes=0}};function qy(n){return n===cs||n===qa||n===Ya}function Yy(n,t,e,i,s,r){let a=new _r,o=new lu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,O,L,W,X){let V=L.fog,$=W.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,et=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||Z,et),at=u[x.type],K=i.precision;x.precision!==null&&(K=i.getMaxPrecision(x.precision),K!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wt=ot!==void 0?ot.length:0,It=0;$.morphAttributes.position!==void 0&&(It=1),$.morphAttributes.normal!==void 0&&(It=2),$.morphAttributes.color!==void 0&&(It=3);let jt,tt,Rt,Nt;if(at){let Ct=bi[at];jt=Ct.vertexShader,tt=Ct.fragmentShader}else{jt=x.vertexShader,tt=x.fragmentShader;let Ct=o.getVertexShaderStage(x),ie=o.getFragmentShaderStage(x);o.update(x,Ct,ie),Rt=Ct.id,Nt=ie.id}let Bt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),zt=W.isInstancedMesh===!0,Pe=W.isBatchedMesh===!0,Gt=!!x.map,re=!!x.matcap,he=!!Y,st=he&&Y.isPMREMTexture===!0,mt=!!x.aoMap,_t=!!x.lightMap,Lt=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,Qt=!!x.displacementMap,kt=!!x.emissiveMap,Vt=!!x.metalnessMap,Xt=!!x.roughnessMap,te=x.anisotropy>0,G=x.clearcoat>0,Ne=x.diffuseRoughness>0,ae=x.dispersion>0,Te=x.retroreflectivity>0,vt=x.iridescence>0,Ue=x.sheen>0,Wt=x.transmission>0,Kt=te&&!!x.anisotropyMap,C=G&&!!x.clearcoatMap,M=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,dt=Ne&&!!x.diffuseRoughnessMap,rt=vt&&!!x.iridescenceMap,Mt=vt&&!!x.iridescenceThicknessMap,At=Ue&&!!x.sheenColorMap,nt=Ue&&!!x.sheenRoughnessMap,it=!!x.specularMap,yt=!!x.specularColorMap,Ut=!!x.specularIntensityMap,U=Wt&&!!x.transmissionMap,J=Wt&&!!x.thicknessMap,ut=!!x.gradientMap,gt=!!x.alphaMap,St=x.alphaTest>0,Tt=!!x.alphaHash,Ht=!!x.extensions,ft=yi;x.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let ne=st?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ot={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:jt,fragmentShader:tt,defines:x.defines,customVertexShaderID:Rt,customFragmentShaderID:Nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Pe,batchingColor:Pe&&W._colorsTexture!==null,instancing:zt,instancingColor:zt&&W.instanceColor!==null,instancingMorph:zt&&W.morphTexture!==null,outputColorSpace:Bt===null?n.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:re,envMap:he,envMapMode:he&&Y.mapping,envMapPMREM:st,envMapMaxLod:st?ne.length-1:null,envMapSize:st?ne[0].width:null,aoMap:mt,lightMap:_t,bumpMap:Lt,normalMap:bt,displacementMap:Qt,emissiveMap:kt,normalMapObjectSpace:bt&&x.normalMapType===tf,normalMapTangentSpace:bt&&x.normalMapType===Za,packedNormalMap:bt&&x.normalMapType===Za&&qy(x.normalMap.format),metalnessMap:Vt,roughnessMap:Xt,anisotropy:te,anisotropyMap:Kt,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Ne,diffuseRoughnessMap:dt,dispersion:ae,retroreflection:Te,iridescence:vt,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:Ue,sheenColorMap:At,sheenRoughnessMap:nt,specularMap:it,specularColorMap:yt,specularIntensityMap:Ut,transmission:Wt,transmissionMap:U,thicknessMap:J,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Pr&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:St,alphaHash:Tt,combine:x.combine,mapUv:Gt&&f(x.map.channel),aoMapUv:mt&&f(x.aoMap.channel),lightMapUv:_t&&f(x.lightMap.channel),bumpMapUv:Lt&&f(x.bumpMap.channel),normalMapUv:bt&&f(x.normalMap.channel),displacementMapUv:Qt&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:Vt&&f(x.metalnessMap.channel),roughnessMapUv:Xt&&f(x.roughnessMap.channel),anisotropyMapUv:Kt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(x.sheenRoughnessMap.channel),specularMapUv:it&&f(x.specularMap.channel),specularColorMapUv:yt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ut&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:gt&&f(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(bt||te),vertexNormals:!!$.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!$.attributes.uv&&(Gt||gt),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||$.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:It,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wn,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function b(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)T.push(O),T.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(_(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function _(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let T=u[x.type],O;if(T){let L=bi[T];O=vf.clone(L.uniforms)}else O=x.uniforms;return O}function E(x,T){let O=h.get(T);return O!==void 0?++O.usedTimes:(O=new Xy(n,T,x,s),c.push(O),h.set(T,O)),O}function S(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:A}}function Zy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Jy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,b,_,p){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:_,group:p},n[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=_,y.group=p),t++,y}function l(u,f,g,b,_,p,y){y.reversedDepth===!0&&(_=-_);let E=o(u,f,g,b,_,p);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,f,g,b,_,p){let y=o(u,f,g,b,_,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||Jy),i.length>1&&i.sort(f||zf),s.length>1&&s.sort(f||zf)}function d(){for(let u=t,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ky(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Gf,n.set(i,[a])):s>=r.length?(a=new Gf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Zt};break;case"SpotLight":e={position:new z,direction:new z,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Qy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var tv=0;function ev(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nv(n){let t=new jy,e=Qy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ve,a=new ve;function o(c){let h=0,d=0,u=0,f=0,g=0,b=0,_=0,p=0,y=0,E=0,S=0,P=0,A=0,x=0,T=0,O=0;c.sort(ev);for(let W=0,X=c.length;W<X;W++){let V=c[W],$=V.color,Z=V.intensity,et=V.distance,Y=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===cs?Y=V.shadow.map.texture:Y=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=$.r*Z,d+=$.g*Z,u+=$.b*Z;else if(V.isSunLight){let at=t.get(V);if(at.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let K=V.shadow,ot=e.get(V);ot.shadowIntensity=K.intensity,ot.shadowBias=K.bias,ot.shadowNormalBias=K.normalBias,ot.shadowRadius=K.radius,ot.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=ot,i.sunShadowMap[g]=Y;let wt=K.getViewportCount();for(let It=0;It<wt;It++)i.sunShadowMatrix[b+It]=K.getMatrix(It),i.sunShadowCascade[b+It]=K._cascadeData[It];b+=wt,g++}i.sun[f]=at,f++}else if(V.isDirectionalLight){let at=t.get(V);if(at.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let K=V.shadow,ot=e.get(V);ot.shadowIntensity=K.intensity,ot.shadowBias=K.bias,ot.shadowNormalBias=K.normalBias,ot.shadowRadius=K.radius,ot.shadowMapSize=K.mapSize,i.directionalShadow[_]=ot,i.directionalShadowMap[_]=Y,i.directionalShadowMatrix[_]=V.shadow.matrix,P++}i.directional[_]=at,_++}else if(V.isSpotLight){let at=t.get(V);at.position.setFromMatrixPosition(V.matrixWorld),at.color.copy($).multiplyScalar(Z),at.distance=et,at.coneCos=Math.cos(V.angle),at.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),at.decay=V.decay,i.spot[y]=at;let K=V.shadow;if(V.map&&(i.spotLightMap[T]=V.map,T++,K.updateMatrices(V),V.castShadow&&O++),i.spotLightMatrix[y]=K.matrix,V.castShadow){let ot=e.get(V);ot.shadowIntensity=K.intensity,ot.shadowBias=K.bias,ot.shadowNormalBias=K.normalBias,ot.shadowRadius=K.radius,ot.shadowMapSize=K.mapSize,i.spotShadow[y]=ot,i.spotShadowMap[y]=Y,x++}y++}else if(V.isRectAreaLight){let at=t.get(V);at.color.copy($).multiplyScalar(Z),at.halfWidth.set(V.width*.5,0,0),at.halfHeight.set(0,V.height*.5,0),i.rectArea[E]=at,E++}else if(V.isPointLight){let at=t.get(V);if(at.color.copy(V.color).multiplyScalar(V.intensity),at.distance=V.distance,at.decay=V.decay,V.castShadow){let K=V.shadow,ot=e.get(V);ot.shadowIntensity=K.intensity,ot.shadowBias=K.bias,ot.shadowNormalBias=K.normalBias,ot.shadowRadius=K.radius,ot.shadowMapSize=K.mapSize,ot.shadowCameraNear=K.camera.near,ot.shadowCameraFar=K.camera.far,i.pointShadow[p]=ot,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=V.shadow.matrix,A++}i.point[p]=at,p++}else if(V.isHemisphereLight){let at=t.get(V);at.skyColor.copy(V.color).multiplyScalar(Z),at.groundColor.copy(V.groundColor).multiplyScalar(Z),i.hemi[S]=at,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==_||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==E||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==P||L.numPointShadows!==A||L.numSpotShadows!==x||L.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=_,i.spot.length=y,i.rectArea.length=E,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,L.sunLength=f,L.directionalLength=_,L.pointLength=p,L.spotLength=y,L.rectAreaLength=E,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=P,L.numPointShadows=A,L.numSpotShadows=x,L.numSpotMaps=T,i.version=tv++)}function l(c,h){let d=0,u=0,f=0,g=0,b=0,_=0,p=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let S=c[y];if(S.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),u++}else if(S.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let P=i.rectArea[b];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let P=i.point[f];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let P=i.hemi[_];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function Vf(n){let t=new nv(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vf(n),t.set(s,[o])):r>=a.length?(o=new Vf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var sv=`void main() {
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
}`,av=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ov=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Hf=new ve,Ka=new z,nu=new z;function lv(n,t,e){let i=new ts,s=new ht,r=new ht,a=new De,o=new _l,l=new xl,c={},h=e.maxTextureSize,d={[os]:on,[on]:os,[wn]:wn},u=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new xe(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let p=this.type;this.render=function(A,x,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===Id&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let O=n.getRenderTarget(),L=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Is),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let V=p!==this.type;V&&x.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(Z=>Z.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,Z=A.length;$<Z;$++){let et=A[$],Y=et.shadow;if(Y===void 0){Yt("WebGLShadowMap:",et,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let at=Y.getFrameExtents();s.multiply(at),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,Y.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=K,Y.map===null||V===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Cr){if(et.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Fn(s.x,s.y,{format:cs,type:ii,minFilter:vn,magFilter:vn,generateMipmaps:!1}),Y.map.texture.name=et.name+".shadowMap",Y.map.depthTexture=new Di(s.x,s.y,Tn),Y.map.depthTexture.name=et.name+".shadowMapDepth",Y.map.depthTexture.format=mi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ve,Y.map.depthTexture.magFilter=Ve}else et.isPointLight?(Y.map=new Qa(s.x),Y.map.depthTexture=new ya(s.x,ni)):(Y.map=new Fn(s.x,s.y),Y.map.depthTexture=new Di(s.x,s.y,ni)),Y.map.depthTexture.name=et.name+".shadowMap",Y.map.depthTexture.format=mi,this.type===Ps?(Y.map.depthTexture.compareFunction=K?Wh:Hh,Y.map.depthTexture.minFilter=vn,Y.map.depthTexture.magFilter=vn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ve,Y.map.depthTexture.magFilter=Ve);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ot=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();et.isPointLight!==!0&&Y.updateMatrices(et,T);let wt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let It=0;It<ot;It++){let jt=Y.getCamera(It);if(et.isPointLight){let tt=Y.camera,Rt=Y.matrix,Nt=et.distance||tt.far;Nt!==tt.far&&(tt.far=Nt,tt.updateProjectionMatrix()),Ka.setFromMatrixPosition(et.matrixWorld),tt.position.copy(Ka),nu.copy(tt.position),nu.add(av[It]),tt.up.copy(ov[It]),tt.lookAt(nu),tt.updateMatrixWorld(),Rt.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Hf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Hf,tt.coordinateSystem,tt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,It),n.clear();else{It===0&&(n.setRenderTarget(Y.map),n.clear());let tt=Y.getViewport(It);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),X.viewport(a)}i=Y.getFrustum(It),S(x,T,jt,et,wt,this.type)}Y.isPointLightShadow!==!0&&this.type===Cr&&y(Y,T),Y.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(O,L,W)};function y(A,x){let T=t.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Fn(s.x,s.y,{format:cs,type:ii}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,T,u,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,T,f,b,null)}function E(A,x,T,O){let L=null,W=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)L=W;else if(L=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=L.uuid,V=x.uuid,$=c[X];$===void 0&&($={},c[X]=$);let Z=$[V];Z===void 0&&(Z=L.clone(),$[V]=Z,x.addEventListener("dispose",P)),L=Z}if(L.visible=x.visible,L.wireframe=x.wireframe,O===Cr?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let X=n.properties.get(L);X.light=T}return L}function S(A,x,T,O,L,W){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&W===Cr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let $=t.update(A),Z=A.material;if(Array.isArray(Z)){let et=$.groups;for(let Y=0,at=et.length;Y<at;Y++){let K=et[Y],ot=Z[K.materialIndex];if(ot&&ot.visible){let wt=E(A,ot,O,W);A.onBeforeShadow(n,A,x,T,$,wt,K),n.renderBufferDirect(T,null,$,wt,A,K),A.onAfterShadow(n,A,x,T,$,wt,K)}}}else if(Z.visible){let et=E(A,Z,O,W);A.onBeforeShadow(n,A,x,T,$,et,null),n.renderBufferDirect(T,null,$,et,A,null),A.onAfterShadow(n,A,x,T,$,et,null)}}let V=A.children;for(let $=0,Z=V.length;$<Z;$++)S(V[$],x,T,O,L,W)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let O=c[T],L=A.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function cv(n,t){function e(){let U=!1,J=new De,ut=null,gt=new De(0,0,0,0);return{setMask:function(St){ut!==St&&!U&&(n.colorMask(St,St,St,St),ut=St)},setLocked:function(St){U=St},setClear:function(St,Tt,Ht,ft,ne){ne===!0&&(St*=ft,Tt*=ft,Ht*=ft),J.set(St,Tt,Ht,ft),gt.equals(J)===!1&&(n.clearColor(St,Tt,Ht,ft),gt.copy(J))},reset:function(){U=!1,ut=null,gt.set(-1,0,0,0)}}}function i(){let U=!1,J=!1,ut=null,gt=null,St=null;return{setReversed:function(Tt){if(J!==Tt){let Ht=t.get("EXT_clip_control");Tt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),J=Tt;let ft=St;St=null,this.setClear(ft)}},getReversed:function(){return J},setTest:function(Tt){Tt?pt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Tt){ut!==Tt&&!U&&(n.depthMask(Tt),ut=Tt)},setFunc:function(Tt){if(J&&(Tt=df[Tt]),gt!==Tt){switch(Tt){case Jo:n.depthFunc(n.NEVER);break;case Ko:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case Qo:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,J&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){U=!1,ut=null,gt=null,St=null,J=!1}}}function s(){let U=!1,J=null,ut=null,gt=null,St=null,Tt=null,Ht=null,ft=null,ne=null;return{setTest:function(Ot){U||(Ot?pt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ot){J!==Ot&&!U&&(n.stencilMask(Ot),J=Ot)},setFunc:function(Ot,Ct,ie){(ut!==Ot||gt!==Ct||St!==ie)&&(n.stencilFunc(Ot,Ct,ie),ut=Ot,gt=Ct,St=ie)},setOp:function(Ot,Ct,ie){(Tt!==Ot||Ht!==Ct||ft!==ie)&&(n.stencilOp(Ot,Ct,ie),Tt=Ot,Ht=Ct,ft=ie)},setLocked:function(Ot){U=Ot},setClear:function(Ot){ne!==Ot&&(n.clearStencil(Ot),ne=Ot)},reset:function(){U=!1,J=null,ut=null,gt=null,St=null,Tt=null,Ht=null,ft=null,ne=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],b=null,_=!1,p=null,y=null,E=null,S=null,P=null,A=null,x=null,T=new Zt(0,0,0),O=0,L=!1,W=null,X=null,V=null,$=null,Z=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,at=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=at>=1):K.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=at>=2);let ot=null,wt={},It=n.getParameter(n.SCISSOR_BOX),jt=n.getParameter(n.VIEWPORT),tt=new De().fromArray(It),Rt=new De().fromArray(jt);function Nt(U,J,ut,gt){let St=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(U,Tt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<ut;Ht++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(J+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Tt}let Bt={};Bt[n.TEXTURE_2D]=Nt(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=Nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=Nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=Nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(n.DEPTH_TEST),a.setFunc(dr),bt(!1),Qt(Sh),pt(n.CULL_FACE),_t(Is);function pt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Pe(U,J){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[U]===J?!1:(n.bindFramebuffer(U,J),u[U]=J,!0)}function Gt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function re(U,J){let ut=g,gt=!1;if(U){ut=f.get(J),ut===void 0&&(ut=[],f.set(J,ut));let St=U.textures;if(ut.length!==St.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,Ht=St.length;Tt<Ht;Tt++)ut[Tt]=n.COLOR_ATTACHMENT0+Tt;ut.length=St.length,gt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ut)}function he(U){return b!==U?(n.useProgram(U),b=U,!0):!1}let st={[Ds]:n.FUNC_ADD,[Ld]:n.FUNC_SUBTRACT,[Nd]:n.FUNC_REVERSE_SUBTRACT};st[Ud]=n.MIN,st[Fd]=n.MAX;let mt={[Od]:n.ZERO,[Bd]:n.ONE,[kd]:n.SRC_COLOR,[Eh]:n.SRC_ALPHA,[Xd]:n.SRC_ALPHA_SATURATE,[Hd]:n.DST_COLOR,[Gd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[Rh]:n.ONE_MINUS_SRC_ALPHA,[Wd]:n.ONE_MINUS_DST_COLOR,[Vd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[Zd]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(U,J,ut,gt,St,Tt,Ht,ft,ne,Ot){if(U===Is){_===!0&&(zt(n.BLEND),_=!1);return}if(_===!1&&(pt(n.BLEND),_=!0),U!==Dd){if(U!==p||Ot!==L){if((y!==Ds||P!==Ds)&&(n.blendEquation(n.FUNC_ADD),y=Ds,P=Ds),Ot)switch(U){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wh:n.blendFunc(n.ONE,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",U);break}else switch(U){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Th:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",U);break}E=null,S=null,A=null,x=null,T.set(0,0,0),O=0,p=U,L=Ot}return}St=St||J,Tt=Tt||ut,Ht=Ht||gt,(J!==y||St!==P)&&(n.blendEquationSeparate(st[J],st[St]),y=J,P=St),(ut!==E||gt!==S||Tt!==A||Ht!==x)&&(n.blendFuncSeparate(mt[ut],mt[gt],mt[Tt],mt[Ht]),E=ut,S=gt,A=Tt,x=Ht),(ft.equals(T)===!1||ne!==O)&&(n.blendColor(ft.r,ft.g,ft.b,ne),T.copy(ft),O=ne),p=U,L=!1}function Lt(U,J){U.side===wn?zt(n.CULL_FACE):pt(n.CULL_FACE);let ut=U.side===on;J&&(ut=!ut),bt(ut),U.blending===Pr&&U.transparent===!1?_t(Is):_t(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let gt=U.stencilWrite;o.setTest(gt),gt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(U){W!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),W=U)}function Qt(U){U!==Cd?(pt(n.CULL_FACE),U!==X&&(U===Sh?n.cullFace(n.BACK):U===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),X=U}function kt(U){U!==V&&(Y&&n.lineWidth(U),V=U)}function Vt(U,J,ut){U?(pt(n.POLYGON_OFFSET_FILL),($!==J||Z!==ut)&&($=J,Z=ut,a.getReversed()&&(J=-J,ut=-ut),n.polygonOffset(J,ut))):zt(n.POLYGON_OFFSET_FILL)}function Xt(U){U?pt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function te(U){U===void 0&&(U=n.TEXTURE0+et-1),ot!==U&&(n.activeTexture(U),ot=U)}function G(U,J,ut){ut===void 0&&(ot===null?ut=n.TEXTURE0+et-1:ut=ot);let gt=wt[ut];gt===void 0&&(gt={type:void 0,texture:void 0},wt[ut]=gt),(gt.type!==U||gt.texture!==J)&&(ot!==ut&&(n.activeTexture(ut),ot=ut),n.bindTexture(U,J||Bt[U]),gt.type=U,gt.texture=J)}function Ne(){let U=wt[ot];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ae(){try{n.compressedTexImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function vt(){try{n.texSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function C(){try{n.texStorage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function M(){try{n.texStorage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function q(){try{n.texImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function dt(){try{n.texImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function rt(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function Mt(U,J){d[U]!==J&&(n.pixelStorei(U,J),d[U]=J)}function At(U){tt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function nt(U){Rt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Rt.copy(U))}function it(U,J){let ut=c.get(J);ut===void 0&&(ut=new WeakMap,c.set(J,ut));let gt=ut.get(U);gt===void 0&&(gt=n.getUniformBlockIndex(J,U.name),n.uniformBlockBinding(J,gt,gt),ut.set(U,gt))}function yt(U,J,ut){let St=c.get(J).get(U);l[St]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,ut),l[St]=ut)}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ot=null,wt={},u={},l={},f=new WeakMap,g=[],b=null,_=!1,p=null,y=null,E=null,S=null,P=null,A=null,x=null,T=new Zt(0,0,0),O=0,L=!1,W=null,X=null,V=null,$=null,Z=null,tt.set(0,0,n.canvas.width,n.canvas.height),Rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:zt,bindFramebuffer:Pe,getBoundFramebuffer:Gt,drawBuffers:re,useProgram:he,setBlending:_t,setMaterial:Lt,setFlipSided:bt,setCullFace:Qt,setLineWidth:kt,setPolygonOffset:Vt,setScissorTest:Xt,activeTexture:te,bindTexture:G,unbindTexture:Ne,compressedTexImage2D:ae,compressedTexImage3D:Te,texImage2D:q,texImage3D:dt,pixelStorei:Mt,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:M,texSubImage2D:vt,texSubImage3D:Ue,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Kt,scissor:At,viewport:nt,reset:Ut}}function hv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,b=new FinalizationRegistry(C=>g.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return _?new OffscreenCanvas(C,M):fa("canvas")}function y(C,M,q){let dt=1,rt=Kt(C);if((rt.width>q||rt.height>q)&&(dt=q/Math.max(rt.width,rt.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Mt=Math.floor(dt*rt.width),At=Math.floor(dt*rt.height);u===void 0&&(u=p(Mt,At));let nt=M?p(Mt,At):u;return nt.width=Mt,nt.height=At,nt.getContext("2d").drawImage(C,0,0,Mt,At),Yt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Mt+"x"+At+")."),nt}else return"data"in C&&Yt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function E(C){return C.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){n.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,M,q,dt,rt,Mt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let At;dt&&(At=t.get("EXT_texture_norm16"),At||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=M;if(M===n.RED&&(q===n.FLOAT&&(nt=n.R32F),q===n.HALF_FLOAT&&(nt=n.R16F),q===n.UNSIGNED_BYTE&&(nt=n.R8),q===n.UNSIGNED_SHORT&&At&&(nt=At.R16_EXT),q===n.SHORT&&At&&(nt=At.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.R8UI),q===n.UNSIGNED_SHORT&&(nt=n.R16UI),q===n.UNSIGNED_INT&&(nt=n.R32UI),q===n.BYTE&&(nt=n.R8I),q===n.SHORT&&(nt=n.R16I),q===n.INT&&(nt=n.R32I)),M===n.RG&&(q===n.FLOAT&&(nt=n.RG32F),q===n.HALF_FLOAT&&(nt=n.RG16F),q===n.UNSIGNED_BYTE&&(nt=n.RG8),q===n.UNSIGNED_SHORT&&At&&(nt=At.RG16_EXT),q===n.SHORT&&At&&(nt=At.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),q===n.UNSIGNED_INT&&(nt=n.RG32UI),q===n.BYTE&&(nt=n.RG8I),q===n.SHORT&&(nt=n.RG16I),q===n.INT&&(nt=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),q===n.UNSIGNED_INT&&(nt=n.RGB32UI),q===n.BYTE&&(nt=n.RGB8I),q===n.SHORT&&(nt=n.RGB16I),q===n.INT&&(nt=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),q===n.UNSIGNED_INT&&(nt=n.RGBA32UI),q===n.BYTE&&(nt=n.RGBA8I),q===n.SHORT&&(nt=n.RGBA16I),q===n.INT&&(nt=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&At&&(nt=At.RGB16_EXT),q===n.SHORT&&At&&(nt=At.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),M===n.RGBA){let it=Mt?da:me.getTransfer(rt);q===n.FLOAT&&(nt=n.RGBA32F),q===n.HALF_FLOAT&&(nt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(nt=it===Ee?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&At&&(nt=At.RGBA16_EXT),q===n.SHORT&&At&&(nt=At.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(C,M){let q;return C?M===null||M===ni||M===Ns?q=n.DEPTH24_STENCIL8:M===Tn?q=n.DEPTH32F_STENCIL8:M===Ir&&(q=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ni||M===Ns?q=n.DEPTH_COMPONENT24:M===Tn?q=n.DEPTH_COMPONENT32F:M===Ir&&(q=n.DEPTH_COMPONENT16),q}function T(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function O(C){let M=new WeakRef(C);i.get(C).__ref=M,g.add(M),b.register(C,M,M)}function L(C){let M=i.get(C).__ref;M!==void 0&&(g.delete(M),b.unregister(M))}function W(C){V(C.target)}function X(C){$(C.target)}function V(C){C.removeEventListener("dispose",W),L(C),et(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function $(C){C.removeEventListener("dispose",X),L(C),at(C)}function Z(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?$(M):V(M))}g.clear(),d.clear()}function et(C){let M=i.get(C);if(M.__webglInit===void 0)return;let q=C.source,dt=f.get(q);if(dt){let rt=dt[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&Y(C),Object.keys(dt).length===0&&f.delete(q)}i.remove(C)}function Y(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let q=C.source,dt=f.get(q);delete dt[M.__cacheKey],a.memory.textures--}function at(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&V(q),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(M.__webglFramebuffer[rt]))for(let Mt=0;Mt<M.__webglFramebuffer[rt].length;Mt++)n.deleteFramebuffer(M.__webglFramebuffer[rt][Mt]);else n.deleteFramebuffer(M.__webglFramebuffer[rt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[rt])}else{if(Array.isArray(M.__webglFramebuffer))for(let rt=0;rt<M.__webglFramebuffer.length;rt++)n.deleteFramebuffer(M.__webglFramebuffer[rt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let rt=0;rt<M.__webglColorRenderbuffer.length;rt++)M.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[rt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let dt=C.textures;for(let rt=0,Mt=dt.length;rt<Mt;rt++){let At=i.get(dt[rt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(dt[rt])}i.remove(C)}let K=0;function ot(){K=0}function wt(){return K}function It(C){K=C}function jt(){let C=K;return C>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function tt(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Rt(C,M){let q=i.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let dt=C.image;if(dt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(q,C,M);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function Nt(C,M){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){_t(q,C,M);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function Bt(C,M){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){_t(q,C,M);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function pt(C,M){let q=i.get(C);if(C.version>0&&q.__version!==C.version){Lt(q,C,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let zt={[ji]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},Pe={[Ve]:n.NEAREST,[Il]:n.NEAREST_MIPMAP_NEAREST,[Fh]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[jd]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},Gt={[nf]:n.NEVER,[Xh]:n.ALWAYS,[sf]:n.LESS,[Hh]:n.LEQUAL,[rf]:n.EQUAL,[Wh]:n.GEQUAL,[af]:n.GREATER,[of]:n.NOTEQUAL};function re(C,M){let q=M.magFilter,dt=M.minFilter;if(M.type===Tn&&M.format!==mi&&M.format!==vi&&t.has("OES_texture_float_linear")===!1&&((q!==Ve||dt!==Ve&&dt!==Il)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ve,dt=dt!==Ve&&dt!==vn&&M.mipmaps.length>0?Il:Ve),n.texParameteri(C,n.TEXTURE_WRAP_S,zt[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,zt[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,zt[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Pe[q]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Pe[dt]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ve||M.minFilter!==Fh&&M.minFilter!==Ls||M.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function he(C,M){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",W),O(M));let dt=M.source,rt=f.get(dt);rt===void 0&&(rt={},f.set(dt,rt));let Mt=tt(M);if(Mt!==C.__cacheKey){rt[Mt]===void 0&&(rt[Mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),rt[Mt].usedTimes++;let At=rt[C.__cacheKey];At!==void 0&&(rt[C.__cacheKey].usedTimes--,At.usedTimes===0&&Y(M)),C.__cacheKey=Mt,C.__webglTexture=rt[Mt].texture}return q}function st(C,M,q){return Math.floor(Math.floor(C/q)/M)}function mt(C,M,q,dt){let Mt=C.updateRanges;if(Mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,dt,M.data);else{Mt.sort((Ut,U)=>Ut.start-U.start);let At=0;for(let Ut=1;Ut<Mt.length;Ut++){let U=Mt[At],J=Mt[Ut],ut=U.start+U.count,gt=st(J.start,M.width,4),St=st(U.start,M.width,4);J.start<=ut+1&&gt===St&&st(J.start+J.count-1,M.width,4)===gt?U.count=Math.max(U.count,J.start+J.count-U.start):(++At,Mt[At]=J)}Mt.length=At+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ut=0,U=Mt.length;Ut<U;Ut++){let J=Mt[Ut],ut=Math.floor(J.start/4),gt=Math.ceil(J.count/4),St=ut%M.width,Tt=Math.floor(ut/M.width),Ht=gt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,St,Tt,Ht,ft,q,dt,M.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function _t(C,M,q){let dt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(dt=n.TEXTURE_3D);let rt=he(C,M),Mt=M.source;e.bindTexture(dt,C.__webglTexture,n.TEXTURE0+q);let At=i.get(Mt);if(Mt.version!==At.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ft=me.getPrimaries(me.workingColorSpace),ne=M.colorSpace===Fi?null:me.getPrimaries(M.colorSpace),Ot=M.colorSpace===Fi||ft===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let it=y(M.image,!1,s.maxTextureSize);it=Wt(M,it);let yt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type),U=A(M.internalFormat,yt,Ut,M.normalized,M.colorSpace,M.isVideoTexture);re(dt,M);let J,ut=M.mipmaps,gt=M.isVideoTexture!==!0,St=At.__version===void 0||rt===!0,Tt=Mt.dataReady,Ht=T(M,it);if(M.isDepthTexture)U=x(M.format===vi,M.type),St&&(gt?e.texStorage2D(n.TEXTURE_2D,1,U,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,U,it.width,it.height,0,yt,Ut,null));else if(M.isDataTexture)if(ut.length>0){gt&&St&&e.texStorage2D(n.TEXTURE_2D,Ht,U,ut[0].width,ut[0].height);for(let ft=0,ne=ut.length;ft<ne;ft++)J=ut[ft],gt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,J.width,J.height,yt,Ut,J.data):e.texImage2D(n.TEXTURE_2D,ft,U,J.width,J.height,0,yt,Ut,J.data);M.generateMipmaps=!1}else gt?(St&&e.texStorage2D(n.TEXTURE_2D,Ht,U,it.width,it.height),Tt&&mt(M,it,yt,Ut)):e.texImage2D(n.TEXTURE_2D,0,U,it.width,it.height,0,yt,Ut,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){gt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,U,ut[0].width,ut[0].height,it.depth);for(let ft=0,ne=ut.length;ft<ne;ft++)if(J=ut[ft],M.format!==si)if(yt!==null)if(gt){if(Tt)if(M.layerUpdates.size>0){let Ot=tu(J.width,J.height,M.format,M.type);for(let Ct of M.layerUpdates){let ie=J.data.subarray(Ct*Ot/J.data.BYTES_PER_ELEMENT,(Ct+1)*Ot/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ct,J.width,J.height,1,yt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,J.width,J.height,it.depth,yt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,U,J.width,J.height,it.depth,0,J.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,J.width,J.height,it.depth,yt,Ut,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,U,J.width,J.height,it.depth,0,yt,Ut,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{gt&&St&&e.texStorage2D(n.TEXTURE_2D,Ht,U,ut[0].width,ut[0].height);for(let ft=0,ne=ut.length;ft<ne;ft++)J=ut[ft],M.format!==si?yt!==null?gt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,J.width,J.height,yt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,U,J.width,J.height,0,J.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,J.width,J.height,yt,Ut,J.data):e.texImage2D(n.TEXTURE_2D,ft,U,J.width,J.height,0,yt,Ut,J.data)}else if(M.isDataArrayTexture)if(gt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,U,it.width,it.height,it.depth),Tt)if(M.layerUpdates.size>0){let ft=tu(it.width,it.height,M.format,M.type);for(let ne of M.layerUpdates){let Ot=it.data.subarray(ne*ft/it.data.BYTES_PER_ELEMENT,(ne+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,it.width,it.height,1,yt,Ut,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Ut,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,it.width,it.height,it.depth,0,yt,Ut,it.data);else if(M.isData3DTexture)gt?(St&&e.texStorage3D(n.TEXTURE_3D,Ht,U,it.width,it.height,it.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Ut,it.data)):e.texImage3D(n.TEXTURE_3D,0,U,it.width,it.height,it.depth,0,yt,Ut,it.data);else if(M.isFramebufferTexture){if(St)if(gt)e.texStorage2D(n.TEXTURE_2D,Ht,U,it.width,it.height);else{let ft=it.width,ne=it.height;for(let Ot=0;Ot<Ht;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,U,ft,ne,0,yt,Ut,null),ft>>=1,ne>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ft){ft.appendChild(it),d.add(M),ft.onpaint=ie=>{let ze=ie.changedElements;for(let rn of d)ze.includes(rn.image)&&(rn.needsUpdate=!0)},ft.requestPaint();return}let ne;try{ne=ft.getElementImageDefaultSize(it)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ft.requestPaint();return}let Ot=Math.ceil(ne.width),Ct=Math.ceil(ne.height);if(Ot===0||Ct===0)return;(St||C.__width!==Ot||C.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:Ot,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(gt&&St){let ft=Kt(ut[0]);e.texStorage2D(n.TEXTURE_2D,Ht,U,ft.width,ft.height)}for(let ft=0,ne=ut.length;ft<ne;ft++)J=ut[ft],gt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,yt,Ut,J):e.texImage2D(n.TEXTURE_2D,ft,U,yt,Ut,J);M.generateMipmaps=!1}else if(gt){if(St){let ft=Kt(it);e.texStorage2D(n.TEXTURE_2D,Ht,U,ft.width,ft.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ut,it)}else e.texImage2D(n.TEXTURE_2D,0,U,yt,Ut,it);E(M)&&M.mipmapsAutoUpdate===!0&&S(dt),At.__version=Mt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Lt(C,M,q){if(M.image.length!==6)return;let dt=he(C,M),rt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);let Mt=i.get(rt);if(rt.version!==Mt.__version||dt===!0){e.activeTexture(n.TEXTURE0+q);let At=me.getPrimaries(me.workingColorSpace),nt=M.colorSpace===Fi?null:me.getPrimaries(M.colorSpace),it=M.colorSpace===Fi||At===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ut=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Ct=0;Ct<6;Ct++)!yt&&!Ut?U[Ct]=y(M.image[Ct],!0,s.maxCubemapSize):U[Ct]=Ut?M.image[Ct].image:M.image[Ct],U[Ct]=Wt(M,U[Ct]);let J=U[0],ut=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),St=A(M.internalFormat,ut,gt,M.normalized,M.colorSpace),Tt=M.isVideoTexture!==!0,Ht=Mt.__version===void 0||dt===!0,ft=rt.dataReady,ne=T(M,J);re(n.TEXTURE_CUBE_MAP,M);let Ot;if(M.isDepthTexture){if(St=x(M.format===vi,M.type),Ht)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,J.width,J.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,J.width,J.height,0,ut,gt,null)}else if(yt){Tt&&Ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,St,J.width,J.height);for(let Ct=0;Ct<6;Ct++){Ot=U[Ct].mipmaps;for(let ie=0;ie<Ot.length;ie++){let ze=Ot[ie];M.format!==si?ut!==null?Tt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie,0,0,ze.width,ze.height,ut,ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie,St,ze.width,ze.height,0,ze.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie,0,0,ze.width,ze.height,ut,gt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie,St,ze.width,ze.height,0,ut,gt,ze.data)}}}else{if(Ot=M.mipmaps,Tt&&Ht){Ot.length>0&&ne++;let Ct=Kt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,St,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ut){Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,U[Ct].width,U[Ct].height,ut,gt,U[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,U[Ct].width,U[Ct].height,0,ut,gt,U[Ct].data);for(let ie=0;ie<Ot.length;ie++){let rn=Ot[ie].image[Ct].image;Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie+1,0,0,rn.width,rn.height,ut,gt,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie+1,St,rn.width,rn.height,0,ut,gt,rn.data)}}else{Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ut,gt,U[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,ut,gt,U[Ct]);for(let ie=0;ie<Ot.length;ie++){let ze=Ot[ie];Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie+1,0,0,ut,gt,ze.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ie+1,St,ut,gt,ze.image[Ct])}}}E(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Mt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function bt(C,M,q,dt,rt,Mt){let At=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),it=A(q.internalFormat,At,nt,q.normalized,q.colorSpace),yt=i.get(M),Ut=i.get(q);if(Ut.__renderTarget=M,!yt.__hasExternalTextures){let U=Math.max(1,M.width>>Mt),J=Math.max(1,M.height>>Mt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Mt,it,U,J,M.depth,0,At,nt,null):e.texImage2D(rt,Mt,it,U,J,0,At,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,rt,Ut.__webglTexture,0,Te(M)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,rt,Ut.__webglTexture,Mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(C,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let dt=M.depthTexture,rt=dt&&dt.isDepthTexture?dt.type:null,Mt=x(M.stencilBuffer,rt),At=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(M),Mt,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(M),Mt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,C)}else{let dt=M.textures;for(let rt=0;rt<dt.length;rt++){let Mt=dt[rt],At=r.convert(Mt.format,Mt.colorSpace),nt=r.convert(Mt.type),it=A(Mt.internalFormat,At,nt,Mt.normalized,Mt.colorSpace);vt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(M),it,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(M),it,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,it,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(C,M,q){let dt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(M.depthTexture);rt.__renderTarget=M;let Mt=dt?M.depthTexture.image[0]:M.depthTexture.image;(!rt.__webglTexture||Mt.width!==M.width||Mt.height!==M.height)&&(Mt.width=M.width,Mt.height=M.height,M.depthTexture.needsUpdate=!0),dt?pt(M.depthTexture,0):Rt(M.depthTexture,0);let At=rt.__webglTexture,nt=Te(M),it=dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,yt=M.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===mi)vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,At,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,At,0);else if(M.depthTexture.format===vi)vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,At,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(C){let M=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),dt){let rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,dt.removeEventListener("dispose",rt)};dt.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=dt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let dt=0;dt<6;dt++)kt(M.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?kt(M.__webglFramebuffer[0],C,0):kt(M.__webglFramebuffer,C,0);else if(q){M.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[dt]),M.__webglDepthbuffer[dt]===void 0)M.__webglDepthbuffer[dt]=n.createRenderbuffer(),Qt(M.__webglDepthbuffer[dt],C,!1);else{let rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Qt(M.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(C,M,q){let dt=i.get(C);M!==void 0&&bt(dt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Vt(C)}function te(C){let M=C.texture,q=i.get(C),dt=i.get(M);C.addEventListener("dispose",X),O(C);let rt=C.textures,Mt=C.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=M.version,a.memory.textures++),Mt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let it=0;it<M.mipmaps.length;it++)q.__webglFramebuffer[nt][it]=n.createFramebuffer()}else q.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<M.mipmaps.length;nt++)q.__webglFramebuffer[nt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(At)for(let nt=0,it=rt.length;nt<it;nt++){let yt=i.get(rt[nt]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let it=rt[nt];q.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let yt=r.convert(it.format,it.colorSpace),Ut=r.convert(it.type),U=A(it.internalFormat,yt,Ut,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),J=Te(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,U,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),re(n.TEXTURE_CUBE_MAP,M);for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)bt(q.__webglFramebuffer[nt][it],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else bt(q.__webglFramebuffer[nt],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);E(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(At){for(let nt=0,it=rt.length;nt<it;nt++){let yt=rt[nt],Ut=i.get(yt),U=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Ut.__webglTexture),re(U,yt),bt(q.__webglFramebuffer,C,yt,n.COLOR_ATTACHMENT0+nt,U,0),E(yt)&&S(U)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),re(nt,M),M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)bt(q.__webglFramebuffer[it],C,M,n.COLOR_ATTACHMENT0,nt,it);else bt(q.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,nt,0);E(M)?S(nt):M.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Vt(C)}function G(C){let M=C.textures;for(let q=0,dt=M.length;q<dt;q++){let rt=M[q];if(E(rt)&&rt.mipmapsAutoUpdate===!0){let Mt=P(C),At=i.get(rt).__webglTexture;e.bindTexture(Mt,At),S(Mt),e.unbindTexture()}}}let Ne=[];function ae(C){if(C.samples>0){if(vt(C)===!1){let M=C.textures,q=C.width,dt=C.height,rt=n.COLOR_BUFFER_BIT,Mt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(C),nt=M.length>1;if(nt)for(let yt=0;yt<M.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let yt=0;yt<M.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let Ut=i.get(M[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,q,dt,0,0,q,dt,rt,n.NEAREST),l===!0&&(Ne.length=0,Ne.push(n.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ne.push(Mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let yt=0;yt<M.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let Ut=i.get(M[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Wt(C,M){let q=C.colorSpace,dt=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==ua&&q!==Fi&&(me.getTransfer(q)===Ee?(dt!==si||rt!==Pn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",q)),M}function Kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=jt,this.resetTextureUnits=ot,this.getTextureUnits=wt,this.setTextureUnits=It,this.setTexture2D=Rt,this.setTexture2DArray=Nt,this.setTexture3D=Bt,this.setTextureCube=pt,this.rebindTextures=Xt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=vt,this.dispose=Z}function uv(n,t){function e(i,s=Fi){let r,a=me.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===Gh)return n.ALPHA;if(i===Vh)return n.RGB;if(i===si)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===Ul)return n.RED;if(i===Fl)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===Ol)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===Ha||i===Wa||i===Xa||i===$a)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===zl||i===Gl||i===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Wl||i===Xl||i===$l||i===ql||i===qa||i===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Wl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$l)return r.COMPRESSED_R11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return r.COMPRESSED_RG11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===hc||i===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===fc||i===Ya||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dv=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xn({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends Qn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,b=typeof XRWebGLBinding<"u",_=new hu,p={},y=e.getContextAttributes(),E=null,S=null,P=[],A=[],x=new ht,T=null,O=null,L=new mn;L.viewport=new De;let W=new mn;W.viewport=new De;let X=[L,W],V=new Cl,$=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Rt=P[tt];return Rt===void 0&&(Rt=new xr,P[tt]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let Rt=P[tt];return Rt===void 0&&(Rt=new xr,P[tt]=Rt),Rt.getGripSpace()},this.getHand=function(tt){let Rt=P[tt];return Rt===void 0&&(Rt=new xr,P[tt]=Rt),Rt.getHandSpace()};function et(tt){let Rt=A.indexOf(tt.inputSource);if(Rt===-1)return;let Nt=P[Rt];Nt!==void 0&&(Nt.update(tt.inputSource,tt.frame,c||a),Nt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",at);for(let tt=0;tt<P.length;tt++){let Rt=A[tt];Rt!==null&&(A[tt]=null,P[tt].disconnect(Rt))}$=null,Z=null,_.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,S=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),O!==null){let tt=O.camera;tt.fov=O.fov,tt.zoom=O.zoom,tt.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,Bt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=y.stencil?vi:mi,Bt=y.stencil?Ns:ni);let zt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Fn(u.textureWidth,u.textureHeight,{format:si,type:Pn,depthTexture:new Di(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Fn(f.framebufferWidth,f.framebufferHeight,{format:si,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function at(tt){for(let Rt=0;Rt<tt.removed.length;Rt++){let Nt=tt.removed[Rt],Bt=A.indexOf(Nt);Bt>=0&&(A[Bt]=null,P[Bt].disconnect(Nt))}for(let Rt=0;Rt<tt.added.length;Rt++){let Nt=tt.added[Rt],Bt=A.indexOf(Nt);if(Bt===-1){for(let zt=0;zt<P.length;zt++)if(zt>=A.length){A.push(Nt),Bt=zt;break}else if(A[zt]===null){A[zt]=Nt,Bt=zt;break}if(Bt===-1)break}let pt=P[Bt];pt&&pt.connect(Nt)}}function K(tt,Rt){Rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Rt=tt.near,Nt=tt.far;_.texture!==null&&(_.depthNear>0&&(Rt=_.depthNear),_.depthFar>0&&(Nt=_.depthFar)),V.near=W.near=L.near=Rt,V.far=W.far=L.far=Nt,($!==V.near||Z!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),$=V.near,Z=V.far),V.layers.mask=tt.layers.mask|6,L.layers.mask=V.layers.mask&-5,W.layers.mask=V.layers.mask&-3;let Bt=tt.parent,pt=V.cameras;K(V,Bt);for(let zt=0;zt<pt.length;zt++)K(pt[zt],Bt);V.projectionMatrix.copy(L.projectionMatrix),V.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&tt.isPerspectiveCamera&&(O={camera:tt,fov:tt.fov,zoom:tt.zoom}),ot(tt,V,Bt)};function ot(tt,Rt,Nt){Nt===null?tt.matrix.copy(Rt.matrixWorld):(tt.matrix.copy(Nt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Rt.projectionMatrix),tt.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=mr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(V)},this.getCameraTexture=function(tt){return p[tt]};let wt=null;function It(tt,Rt){if(h=Rt.getViewerPose(c||a),g=Rt,h!==null){let Nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Bt=!1;Nt.length!==V.cameras.length&&(V.cameras.length=0,Bt=!0);for(let Gt=0;Gt<Nt.length;Gt++){let re=Nt[Gt],he=null;if(f!==null)he=f.getViewport(re);else{let mt=d.getViewSubImage(u,re);he=mt.viewport,Gt===0&&(t.setRenderTargetTextures(S,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(S))}let st=X[Gt];st===void 0&&(st=new mn,st.layers.enable(Gt),st.viewport=new De,X[Gt]=st),st.matrix.fromArray(re.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(re.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(he.x,he.y,he.width,he.height),Gt===0&&(V.matrix.copy(st.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Bt===!0&&V.cameras.push(st)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let Gt=d.getDepthInformation(Nt[0]);Gt&&Gt.isValid&&Gt.texture&&_.init(Gt,s.renderState)}if(pt&&pt.includes("camera-access")&&b){t.state.unbindTexture(),d=i.getBinding();for(let Gt=0;Gt<Nt.length;Gt++){let re=Nt[Gt].camera;if(re){let he=p[re];he||(he=new va,p[re]=he);let st=d.getCameraImage(re);he.sourceTexture=st}}}}for(let Nt=0;Nt<P.length;Nt++){let Bt=A[Nt],pt=P[Nt];Bt!==null&&pt!==void 0&&pt.update(Bt,Rt,c||a)}wt&&wt(tt,Rt),Rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Rt}),g=null}let jt=new Wf;jt.setAnimationLoop(It),this.setAnimationLoop=function(tt){wt=tt},this.dispose=function(){}}},pv=new ve,tp=new ee;tp.set(-1,0,0,0,1,0,0,0,1);function mv(n,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,Kh(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,y,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(_,p):p.isMeshLambertMaterial?(r(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(_,p),d(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(_,p),u(_,p),p.isMeshPhysicalMaterial&&f(_,p,S)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),b(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,y,E):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===on&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===on&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let y=t.get(p),E=y.envMap,S=y.envMapRotation;E&&(_.envMap.value=E,_.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(tp),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,y,E){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*y,_.scale.value=E*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function u(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,y){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function b(_,p){let y=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gv(n,t,e,i){let s={},r={};function a(y,E){let S=E.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,E){let S=s[y.id];S===void 0&&(g(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",_));let P=E.program;i.updateUBOMapping(y,P);let A=t.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let E=n.createBuffer(),S=y.__size,P=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,P),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],S=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,x=S.length;A<x;A++){let T=S[A];if(Array.isArray(T))for(let O=0,L=T.length;O<L;O++)h(T[O],A,O,P);else h(T,A,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,E,S,P){if(u(y,E,S,P)===!0){let A=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let O=0;O<x.length;O++){let L=x[O],W=b(L,!0);d(L,y.__data,T),T+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,y.__data)}}function d(y,E,S){typeof y=="number"||typeof y=="boolean"?E[S]=y:y.isMatrix3?(E[S]=y.elements[0],E[S+1]=y.elements[1],E[S+2]=y.elements[2],E[S+3]=0,E[S+4]=y.elements[3],E[S+5]=y.elements[4],E[S+6]=y.elements[5],E[S+7]=0,E[S+8]=y.elements[6],E[S+9]=y.elements[7],E[S+10]=y.elements[8],E[S+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-S),S):y.toArray(E,S)}function u(y,E,S,P){let A=y.value,x=E+"_"+S;if(Array.isArray(A)){P[x]===void 0&&(P[x]=[]);let T=P[x],O=!1;for(let L=0;L<A.length;L++)f(A[L],T,L)===!0&&(O=!0);return O}return f(A,P,x)}function f(y,E,S){if(E[S]===void 0)return typeof y=="number"||typeof y=="boolean"?E[S]=y:ArrayBuffer.isView(y)?E[S]=y.slice():E[S]=y.clone(),!0;{let P=E[S];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return E[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function g(y){let E=y.uniforms,S=0,P=16;for(let x=0,T=E.length;x<T;x++){let O=Array.isArray(E[x])?E[x]:[E[x]];for(let L=0,W=O.length;L<W;L++){let X=O[L],V=Array.isArray(X.value)?X.value:[X.value],$=Array.isArray(E[x])||Array.isArray(X.value),Z=S;for(let Y=0,at=V.length;Y<at;Y++){let K=V[Y],ot=b(K,$),wt=S%P,It=wt%ot.boundary,jt=wt+It;S+=It,jt!==0&&P-jt<ot.storage&&(S+=P-jt),Y===0&&(Z=S),S+=ot.storage}let et=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new et((S-Z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Z}}let A=S%P;return A>0&&(S+=P-A),y.__size=S,y.__cache={},this}function b(y,E){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(y){let E=y.target;E.removeEventListener("dispose",_),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function xv(){return Mi===null&&(Mi=new ga(_v,16,16,cs,ii),Mi.name="DFG_LUT",Mi.minFilter=vn,Mi.magFilter=vn,Mi.wrapS=di,Mi.wrapT=di,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var yc=class{constructor(t={}){let{canvas:e=cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let b=f,_=new Set([Bl,Ol,Fl]),p=new Set([Pn,ni,Ir,Ns,Ll,Nl]),y=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,x=[],T=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,W=!1,X=null,V=null,$=null,Z=null;this._outputColorSpace=xn;let et=0,Y=0,at=null,K=-1,ot=null,wt=new De,It=new De,jt=null,tt=new Zt(0),Rt=0,Nt=e.width,Bt=e.height,pt=1,zt=null,Pe=null,Gt=new De(0,0,Nt,Bt),re=new De(0,0,Nt,Bt),he=!1,st=new ts,mt=new ll,_t=!1,Lt=!1,bt=new ve,Qt=new z,kt=new De,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function te(){return at===null?pt:1}let G=i;function Ne(m,v){return e.getContext(m,v)}let ae,Te,vt,Ue,Wt,Kt,C,M,q,dt,rt,Mt,At,nt,it,yt,Ut,U,J,ut,gt,St,Tt;try{let m={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),G===null){let v="webgl2";if(G=Ne(v,m),G===null)throw Ne(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(m){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),qt("WebGLRenderer: "+m.message),m}function Ht(){ae=new Cx(G),ae.init(),gt=new uv(G,ae),Te=new xx(G,ae,t,gt),vt=new cv(G,ae),Te.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),V=G.createFramebuffer(),$=G.createFramebuffer(),Z=G.createFramebuffer(),Ue=new Dx(G),Wt=new Zy,Kt=new hv(G,ae,vt,Wt,Te,gt,Ue),C=new Rx(L),M=new Ig(G),St=new gx(G,M),q=new Px(G,M,Ue,St),dt=new Nx(G,q,M,St,Ue),U=new Lx(G,Te,Kt),it=new yx(Wt),rt=new Yy(L,C,ae,Te,St,it),Mt=new mv(L,Wt),At=new Ky,nt=new iv(ae),Ut=new mx(L,C,vt,dt,g,l),yt=new lv(L,dt,Te),Tt=new gv(G,Ue,Te,vt),J=new _x(G,ae,Ue),ut=new Ix(G,ae,Ue),Ue.programs=rt.programs,L.capabilities=Te,L.extensions=ae,L.properties=Wt,L.renderLists=At,L.shadowMap=yt,L.state=vt,L.info=Ue}b!==Pn&&(O=new Fx(b,e.width,e.height,o,s,r));let ft=new uu(L,G);this.xr=ft,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let m=ae.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=ae.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(m){m===void 0||m===pt||(pt=m,this.setSize(Nt,Bt,!1))},this.getSize=function(m){return m.set(Nt,Bt)},this.setSize=function(m,v,R=!0){if(ft.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=m,Bt=v,e.width=Math.floor(m*pt),e.height=Math.floor(v*pt),R===!0&&(e.style.width=m+"px",e.style.height=v+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,m,v)},this.getDrawingBufferSize=function(m){return m.set(Nt*pt,Bt*pt).floor()},this.setDrawingBufferSize=function(m,v,R){Nt=m,Bt=v,pt=R,e.width=Math.floor(m*R),e.height=Math.floor(v*R),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,m,v)},this.setEffects=function(m){if(b===Pn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let v=0;v<m.length;v++)if(m[v].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(wt)},this.getViewport=function(m){return m.copy(Gt)},this.setViewport=function(m,v,R,I){m.isVector4?Gt.set(m.x,m.y,m.z,m.w):Gt.set(m,v,R,I),vt.viewport(wt.copy(Gt).multiplyScalar(te()).round())},this.getScissor=function(m){return m.copy(re)},this.setScissor=function(m,v,R,I){m.isVector4?re.set(m.x,m.y,m.z,m.w):re.set(m,v,R,I),vt.scissor(It.copy(re).multiplyScalar(te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(m){vt.setScissorTest(he=m)},this.setOpaqueSort=function(m){zt=m},this.setTransparentSort=function(m){Pe=m},this.getClearColor=function(m){return m.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(m=!0,v=!0,R=!0){let I=0;if(m){let F=!1;if(at!==null){let j=at.texture.format;F=_.has(j)}if(F){let j=at.texture.type,ct=p.has(j),Q=Ut.getClearColor(),H=Ut.getClearAlpha(),lt=Q.r,xt=Q.g,$t=Q.b;ct?(y[0]=lt,y[1]=xt,y[2]=$t,y[3]=H,G.clearBufferuiv(G.COLOR,0,y)):(E[0]=lt,E[1]=xt,E[2]=$t,E[3]=H,G.clearBufferiv(G.COLOR,0,E))}else I|=G.COLOR_BUFFER_BIT}v&&(I|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(I|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&G.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),X=m},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),O!==null&&O.dispose(),Ut.dispose(),At.dispose(),nt.dispose(),Kt.dispose(),Wt.dispose(),C.dispose(),dt.dispose(),q.dispose(),St.dispose(),Tt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",qr),ft.removeEventListener("sessionend",ds),hn.stop()};function ne(m){m.preventDefault(),qh("WebGLRenderer: Context Lost."),W=!0}function Ot(){qh("WebGLRenderer: Context Restored."),W=!1;let m=Ue.autoReset,v=yt.enabled,R=yt.autoUpdate,I=yt.needsUpdate,F=yt.type;Ht(),Ue.autoReset=m,yt.enabled=v,yt.autoUpdate=R,yt.needsUpdate=I,yt.type=F}function Ct(m){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function ie(m){let v=m.target;v.removeEventListener("dispose",ie),ze(v)}function ze(m){rn(m),Wt.remove(m)}function rn(m){let v=Wt.get(m).programs;v!==void 0&&(v.forEach(function(R){rt.releaseProgram(R)}),(m.isShaderMaterial||m.isNodeMaterial)&&rt.releaseShaderCache(m))}this.renderBufferDirect=function(m,v,R,I,F,j){v===null&&(v=Vt);let ct=F.isMesh&&F.matrixWorld.determinantAffine()<0,Q=w(m,v,R,I,F);vt.setMaterial(I,ct);let H=R.index,lt=1;if(I.wireframe===!0){if(H=q.getWireframeAttribute(R),H===void 0)return;lt=2}let xt=R.drawRange,$t=R.attributes.position,Dt=xt.start*lt,ue=(xt.start+xt.count)*lt;j!==null&&(Dt=Math.max(Dt,j.start*lt),ue=Math.min(ue,(j.start+j.count)*lt)),H!==null?(Dt=Math.max(Dt,0),ue=Math.min(ue,H.count)):$t!=null&&(Dt=Math.max(Dt,0),ue=Math.min(ue,$t.count));let Ie=ue-Dt;if(Ie<0||Ie===1/0)return;St.setup(F,I,Q,R,H);let Me,Ae=J;if(H!==null&&(Me=M.get(H),Ae=ut,Ae.setIndex(Me)),F.isMesh)I.wireframe===!0?(vt.setLineWidth(I.wireframeLinewidth*te()),Ae.setMode(G.LINES)):Ae.setMode(G.TRIANGLES);else if(F.isLine){let en=I.linewidth;en===void 0&&(en=1),vt.setLineWidth(en*te()),F.isLineSegments?Ae.setMode(G.LINES):F.isLineLoop?Ae.setMode(G.LINE_LOOP):Ae.setMode(G.LINE_STRIP)}else F.isPoints?Ae.setMode(G.POINTS):F.isSprite&&Ae.setMode(G.TRIANGLES);if(F.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ae.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let en=F._multiDrawStarts,Ft=F._multiDrawCounts,nn=F._multiDrawCount,be=H?M.get(H).bytesPerElement:1,ps=Wt.get(I).currentProgram.getUniforms();for(let un=0;un<nn;un++)ps.setValue(G,"_gl_DrawID",un),Ae.render(en[un]/be,Ft[un])}else if(F.isInstancedMesh)Ae.renderInstances(Dt,Ie,F.count);else if(R.isInstancedBufferGeometry){let en=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Ft=Math.min(R.instanceCount,en);Ae.renderInstances(Dt,Ie,Ft)}else Ae.render(Dt,Ie)};function $r(m,v,R,I){X!==null&&m.isNodeMaterial&&X.setObject(I,m),_t===!0&&it.setState(m,R,!1),m.transparent===!0&&m.side===wn&&m.forceSinglePass===!1?(m.side=on,m.needsUpdate=!0,Wi(m,v,I),m.side=os,m.needsUpdate=!0,Wi(m,v,I),m.side=wn):Wi(m,v,I)}this.compile=function(m,v,R=null){R===null&&(R=m),X!==null&&X.renderStart(m,v,R),A=nt.get(R),A.init(v),T.push(A),R.traverseVisible(function(F){F.isLight&&F.layers.test(v.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),m!==R&&m.traverseVisible(function(F){F.isLight&&F.layers.test(v.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),A.setupLights(),X!==null&&X.updateLights(A.state.lightsArray),Lt=this.localClippingEnabled,_t=it.init(this.clippingPlanes,Lt),_t===!0&&it.setGlobalState(this.clippingPlanes,v),X!==null&&yt.render(A.state.shadowsArray,R,v);let I=new Set;return m.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let j=F.material;if(j)if(Array.isArray(j))for(let ct=0;ct<j.length;ct++){let Q=j[ct];$r(Q,R,v,F),I.add(Q)}else $r(j,R,v,F),I.add(j)}),A=T.pop(),X!==null&&X.renderEnd(),I},this.compileAsync=function(m,v,R=null){let I=this.compile(m,v,R);return new Promise(F=>{function j(){if(I.forEach(function(ct){let H=Wt.get(ct).currentProgram;(H===void 0||H.isReady())&&I.delete(ct)}),I.size===0){F(m);return}setTimeout(j,10)}ae.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Vi=null;function Si(m){Vi&&Vi(m)}function qr(){hn.stop()}function ds(){hn.start()}let hn=new Wf;hn.setAnimationLoop(Si),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(m){Vi=m,ft.setAnimationLoop(m),m===null?hn.stop():hn.start()},ft.addEventListener("sessionstart",qr),ft.addEventListener("sessionend",ds),this.render=function(m,v){if(v!==void 0&&v.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;X!==null&&X.renderStart(m,v);let R=ft.enabled===!0&&ft.isPresenting===!0,I=O!==null&&(at===null||R)&&O.begin(L,at);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(v),v=ft.getCamera()),m.isScene===!0&&m.onBeforeRender(L,m,v,at),A=nt.get(m,T.length),A.init(v),A.state.textureUnits=Kt.getTextureUnits(),T.push(A),bt.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?mt.setFromArrayCamera(v):st.setFromProjectionMatrix(bt,Hn,v.reversedDepth),Lt=this.localClippingEnabled,_t=it.init(this.clippingPlanes,Lt),P=At.get(m,x.length),P.init(),x.push(P),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let ct=L.xr.getDepthSensingMesh();ct!==null&&Yr(ct,v,-1/0,L.sortObjects)}Yr(m,v,0,L.sortObjects),P.finish(),X!==null&&X.updateLights(A.state.lightsArray),L.sortObjects===!0&&P.sort(zt,Pe),Xt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Xt&&Ut.addToRenderList(P,m),this.info.autoReset===!0&&this.info.reset(),_t===!0&&it.beginShadows();let F=A.state.shadowsArray;if(yt.render(F,m,v),_t===!0&&it.endShadows(),(I&&O.hasRenderPass())===!1){let ct=P.opaque,Q=P.transmissive;if(A.setupLights(),v.isArrayCamera){let H=v.cameras;if(Q.length>0)for(let lt=0,xt=H.length;lt<xt;lt++){let $t=H[lt];fs(ct,Q,m,$t)}Xt&&Ut.render(m);for(let lt=0,xt=H.length;lt<xt;lt++){let $t=H[lt];Hs(P,m,$t,$t.viewport)}}else Q.length>0&&fs(ct,Q,m,v),Xt&&Ut.render(m),Hs(P,m,v)}at!==null&&Y===0&&(Kt.updateMultisampleRenderTarget(at),Kt.updateRenderTargetMipmap(at)),I&&O.end(L),m.isScene===!0&&m.onAfterRender(L,m,v),St.resetDefaultState(),K=-1,ot=null,T.pop(),T.length>0?(A=T[T.length-1],Kt.setTextureUnits(A.state.textureUnits),_t===!0&&it.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,X!==null&&X.renderEnd()};function Yr(m,v,R,I){if(m.visible===!1)return;if(m.layers.test(v.layers)){if(m.isGroup)R=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(v);else if(m.isLight)A.pushLight(m),m.castShadow&&A.pushShadow(m);else if(m.isSprite){let ct=v.isArrayCamera?mt:st;if(!m.frustumCulled||m.intersectsFrustum(ct)){I&&kt.setFromMatrixPosition(m.matrixWorld).applyMatrix4(bt);let Q=dt.update(m),H=m.material;H.visible&&P.push(m,Q,H,R,kt.z,null,v)}}else if(m.isMesh||m.isLine||m.isPoints){let ct=v.isArrayCamera?mt:st;if(!m.frustumCulled||m.intersectsFrustum(ct)){let Q=dt.update(m),H=m.material;if(I&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),kt.copy(m.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),kt.copy(Q.boundingSphere.center)),kt.applyMatrix4(m.matrixWorld).applyMatrix4(bt)),Array.isArray(H)){let lt=Q.groups;for(let xt=0,$t=lt.length;xt<$t;xt++){let Dt=lt[xt],ue=H[Dt.materialIndex];ue&&ue.visible&&P.push(m,Q,ue,R,kt.z,Dt,v)}}else H.visible&&P.push(m,Q,H,R,kt.z,null,v)}}}let j=m.children;for(let ct=0,Q=j.length;ct<Q;ct++)Yr(j[ct],v,R,I)}function Hs(m,v,R,I){let{opaque:F,transmissive:j,transparent:ct}=m;A.setupLightsView(R),_t===!0&&it.setGlobalState(L.clippingPlanes,R),I&&vt.viewport(wt.copy(I)),F.length>0&&$n(F,v,R),j.length>0&&$n(j,v,R),ct.length>0&&$n(ct,v,R),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function fs(m,v,R,I){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[I.id]===void 0){let Dt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[I.id]=new Fn(1,1,{generateMipmaps:!0,type:Dt?ii:Pn,minFilter:Ls,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let j=A.state.transmissionRenderTarget[I.id],ct=I.viewport||wt;j.setSize(ct.z*L.transmissionResolutionScale,ct.w*L.transmissionResolutionScale);let Q=L.getRenderTarget(),H=L.getActiveCubeFace(),lt=L.getActiveMipmapLevel();L.setRenderTarget(j),L.getClearColor(tt),Rt=L.getClearAlpha(),Rt<1&&L.setClearColor(16777215,.5),L.clear(),Xt&&Ut.render(R);let xt=L.toneMapping;L.toneMapping=yi;let $t=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),A.setupLightsView(I),_t===!0&&it.setGlobalState(L.clippingPlanes,I),$n(m,R,I),Kt.updateMultisampleRenderTarget(j),Kt.updateRenderTargetMipmap(j),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ue=0,Ie=v.length;ue<Ie;ue++){let Me=v[ue],{object:Ae,geometry:en,material:Ft,group:nn}=Me;if(Ft.side===wn&&Ae.layers.test(I.layers)){let be=Ft.side;Ft.side=on,Ft.needsUpdate=!0,Zr(Ae,R,I,en,Ft,nn),Ft.side=be,Ft.needsUpdate=!0,Dt=!0}}Dt===!0&&(Kt.updateMultisampleRenderTarget(j),Kt.updateRenderTargetMipmap(j))}L.setRenderTarget(Q,H,lt),L.setClearColor(tt,Rt),$t!==void 0&&(I.viewport=$t),L.toneMapping=xt}function $n(m,v,R){let I=v.isScene===!0?v.overrideMaterial:null;for(let F=0,j=m.length;F<j;F++){let ct=m[F],{object:Q,geometry:H,group:lt}=ct,xt=ct.material;xt.allowOverride===!0&&I!==null&&(xt=I),Q.layers.test(R.layers)&&Zr(Q,v,R,H,xt,lt)}}function Zr(m,v,R,I,F,j){X!==null&&F.isNodeMaterial&&X.setObject(m,F),m.onBeforeRender(L,v,R,I,F,j),m.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),F.onBeforeRender(L,v,R,I,m,j),F.transparent===!0&&F.side===wn&&F.forceSinglePass===!1?(F.side=on,F.needsUpdate=!0,L.renderBufferDirect(R,v,I,F,m,j),F.side=os,F.needsUpdate=!0,L.renderBufferDirect(R,v,I,F,m,j),F.side=wn):L.renderBufferDirect(R,v,I,F,m,j),m.onAfterRender(L,v,R,I,F,j)}function Hi(m){let v=0;for(let R of m)R.texture!==null&&v++;return v}function Wi(m,v,R){v.isScene!==!0&&(v=Vt);let I=Wt.get(m),F=A.state.lights,j=A.state.shadowsArray,ct=F.state.version,Q=rt.getParameters(m,F.state,j,v,R,A.state.lightProbeGridArray),H=rt.getProgramCacheKey(Q),lt=I.programs;I.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?v.environment:null,I.fog=v.fog;let xt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;I.envMap=C.get(m.envMap||I.environment,xt),I.envMapRotation=I.environment!==null&&m.envMap===null?v.environmentRotation:m.envMapRotation,lt===void 0&&(m.addEventListener("dispose",ie),lt=new Map,I.programs=lt,I.programVariants=new Map);let $t=lt.get(H);if($t!==void 0){if(I.currentProgram===$t&&I.lightsStateVersion===ct)return ho(m,Q),$t}else Q.uniforms=rt.getUniforms(m),X!==null&&m.isNodeMaterial&&X.build(m,R,Q),m.onBeforeCompile(Q,L),$t=rt.acquireProgram(Q,H),lt.set(H,$t),I.uniforms=Q.uniforms;let Dt=I.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Dt.clippingPlanes=it.uniform),ho(m,Q),I.needsLights=B(m),I.lightsStateVersion=ct,I.needsLights&&(Dt.ambientLightColor.value=F.state.ambient,Dt.sunLights.value=F.state.sun,Dt.sunLightShadows.value=F.state.sunShadow,Dt.directionalLights.value=F.state.directional,Dt.directionalLightShadows.value=F.state.directionalShadow,Dt.spotLights.value=F.state.spot,Dt.spotLightShadows.value=F.state.spotShadow,Dt.rectAreaLights.value=F.state.rectArea,Dt.ltc_1.value=F.state.rectAreaLTC1,Dt.ltc_2.value=F.state.rectAreaLTC2,Dt.pointLights.value=F.state.point,Dt.pointLightShadows.value=F.state.pointShadow,Dt.hemisphereLights.value=F.state.hemi,Dt.sunShadowMatrix.value=F.state.sunShadowMatrix,Dt.sunShadowCascade.value=F.state.sunShadowCascade,Dt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Dt.spotLightMatrix.value=F.state.spotLightMatrix,Dt.spotLightMap.value=F.state.spotLightMap,Dt.pointShadowMatrix.value=F.state.pointShadowMatrix),I.numLightProbeGrids=Hi(A.state.lightProbeGridArray),I.currentProgram=$t,I.uniformsList=null,$t}function co(m,v,R,I,F){let j=Wt.get(m),ct=j.currentProgram.id+","+I+","+F,Q=j.programVariants.get(ct);return Q===void 0?(Q=Wi(m,v,R),j.programVariants.set(ct,Q)):(j.currentProgram=Q,j.uniformsList=null,j.outputColorSpace=I,j.toneMapping=F),Q}function Ws(m){if(m.uniformsList===null){let v=m.currentProgram.getUniforms();m.uniformsList=Dr.seqWithValue(v.seq,m.uniforms)}return m.uniformsList}function ho(m,v){let R=Wt.get(m);R.outputColorSpace=v.outputColorSpace,R.batching=v.batching,R.batchingColor=v.batchingColor,R.instancing=v.instancing,R.instancingColor=v.instancingColor,R.instancingMorph=v.instancingMorph,R.skinning=v.skinning,R.morphTargets=v.morphTargets,R.morphNormals=v.morphNormals,R.morphColors=v.morphColors,R.morphTargetsCount=v.morphTargetsCount,R.numClippingPlanes=v.numClippingPlanes,R.numIntersection=v.numClipIntersection,R.vertexAlphas=v.vertexAlphas,R.vertexTangents=v.vertexTangents,R.toneMapping=v.toneMapping}function w(m,v,R,I,F){v.isScene!==!0&&(v=Vt),Kt.resetTextureUnits();let j=v.fog,ct=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?v.environment:null,Q=at===null?L.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:me.workingColorSpace,H=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,lt=C.get(I.envMap||ct,H),xt=I.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,$t=!!R.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Dt=!!R.morphAttributes.position,ue=!!R.morphAttributes.normal,Ie=!!R.morphAttributes.color,Me=yi;I.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Me=L.toneMapping);let Ae=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,en=Ae!==void 0?Ae.length:0,Ft=Wt.get(I),nn=A.state.lights;if(_t===!0&&(Lt===!0||m!==ot)){let Fe=m===ot&&I.id===K;it.setState(I,m,Fe)}let be=!1,ps=!1;I.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==nn.state.version||F.isBatchedMesh&&Ft.batching===!1||!F.isBatchedMesh&&Ft.batching===!0||F.isBatchedMesh&&Ft.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Ft.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Ft.instancing===!1||!F.isInstancedMesh&&Ft.instancing===!0||F.isSkinnedMesh&&Ft.skinning===!1||!F.isSkinnedMesh&&Ft.skinning===!0||F.isInstancedMesh&&Ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ft.instancingMorph===!1&&F.morphTexture!==null||Ft.envMap!==lt||I.fog===!0&&Ft.fog!==j||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==it.numPlanes||Ft.numIntersection!==it.numIntersection)||Ft.vertexAlphas!==xt||Ft.vertexTangents!==$t||Ft.morphTargets!==Dt||Ft.morphNormals!==ue||Ft.morphColors!==Ie||Ft.morphTargetsCount!==en||Ft.numLightProbeGrids!==Hi(A.state.lightProbeGridArray)?be=!0:(Ft.outputColorSpace!==Q||Ft.toneMapping!==Me)&&(ps=!0):(be=!0,Ft.__version=I.version);let un=Ft.currentProgram;(be===!0||ps===!0)&&(un=ps===!0?co(I,v,F,Q,Me):Wi(I,v,F),X&&I.isNodeMaterial&&X.onUpdateProgram(I,un,Ft));let uo=!1,Xi=!1,ms=!1,_e=un.getUniforms(),sn=Ft.uniforms;if(vt.useProgram(un.program)&&(uo=!0,Xi=!0,ms=!0),I.id!==K&&(K=I.id,Xi=!0),uo||ot!==m){vt.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),_e.setValue(G,"projectionMatrix",m.projectionMatrix),_e.setValue(G,"viewMatrix",m.matrixWorldInverse);let Ye=_e.map.cameraPosition;Ye!==void 0&&Ye.setValue(G,Qt.setFromMatrixPosition(m.matrixWorld)),Te.logarithmicDepthBuffer&&_e.setValue(G,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&_e.setValue(G,"isOrthographic",m.isOrthographicCamera===!0),ot!==m&&(ot=m,Xi=!0,ms=!0)}if(Ft.needsLights&&(nn.state.sunShadowMap.length>0&&_e.setValue(G,"sunShadowMap",nn.state.sunShadowMap,Kt),nn.state.directionalShadowMap.length>0&&_e.setValue(G,"directionalShadowMap",nn.state.directionalShadowMap,Kt),nn.state.spotShadowMap.length>0&&_e.setValue(G,"spotShadowMap",nn.state.spotShadowMap,Kt),nn.state.pointShadowMap.length>0&&_e.setValue(G,"pointShadowMap",nn.state.pointShadowMap,Kt)),F.isSkinnedMesh){_e.setOptional(G,F,"bindMatrix"),_e.setOptional(G,F,"bindMatrixInverse");let Fe=F.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(G,"boneTexture",Fe.boneTexture,Kt))}F.isBatchedMesh&&(_e.setOptional(G,F,"batchingTexture"),_e.setValue(G,"batchingTexture",F._matricesTexture,Kt),_e.setOptional(G,F,"batchingIdTexture"),_e.setValue(G,"batchingIdTexture",F._indirectTexture,Kt),_e.setOptional(G,F,"batchingColorTexture"),F._colorsTexture!==null&&_e.setValue(G,"batchingColorTexture",F._colorsTexture,Kt));let qn=R.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&U.update(F,R,un),(Xi||Ft.receiveShadow!==F.receiveShadow)&&(Ft.receiveShadow=F.receiveShadow,_e.setValue(G,"receiveShadow",F.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&v.environment!==null&&(sn.envMapIntensity.value=v.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=xv()),Xi){if(_e.setValue(G,"toneMappingExposure",L.toneMappingExposure),Ft.needsLights&&N(sn,ms),j&&I.fog===!0&&Mt.refreshFogUniforms(sn,j),Mt.refreshMaterialUniforms(sn,I,pt,Bt,A.state.transmissionRenderTarget[m.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Fe=S,Ye=0;for(let oi of A.state.lightProbeGridArray)oi.texture!==null&&(Fe.textures[Ye]=oi.texture,Fe.min[Ye]=oi.boundingBox.min,Fe.max[Ye]=oi.boundingBox.max,Fe.resolution[Ye]=oi.resolution,Fe.intensity[Ye]=oi.intensity,Ye++);for(let oi in Fe)Fe[oi].length=Ye;sn.probesSH.value=Fe.textures,sn.probesMin.value=Fe.min,sn.probesMax.value=Fe.max,sn.probesResolution.value=Fe.resolution,sn.probesIntensity.value=Fe.intensity}Dr.upload(G,Ws(Ft),sn,Kt)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Dr.upload(G,Ws(Ft),sn,Kt),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&_e.setValue(G,"center",F.center),_e.setValue(G,"modelViewMatrix",F.modelViewMatrix),_e.setValue(G,"normalMatrix",F.normalMatrix),_e.setValue(G,"modelMatrix",F.matrixWorld),I.uniformsGroups!==void 0){let Fe=I.uniformsGroups;for(let Ye=0,oi=Fe.length;Ye<oi;Ye++){let Iu=Fe[Ye];Tt.update(Iu,un),Tt.bind(Iu,un)}}return un}function N(m,v){m.ambientLightColor.needsUpdate=v,m.sunLights.needsUpdate=v,m.sunLightShadows.needsUpdate=v,m.directionalLights.needsUpdate=v,m.directionalLightShadows.needsUpdate=v,m.pointLights.needsUpdate=v,m.pointLightShadows.needsUpdate=v,m.spotLights.needsUpdate=v,m.spotLightShadows.needsUpdate=v,m.rectAreaLights.needsUpdate=v,m.hemisphereLights.needsUpdate=v}function B(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(m,v,R){let I=Wt.get(m);I.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),Wt.get(m.texture).__webglTexture=v,Wt.get(m.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:R,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,v){let R=Wt.get(m);R.__webglFramebuffer=v,R.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(m,v=0,R=0){at=m,et=v,Y=R;let I=null,F=!1,j=!1;if(m){let Q=Wt.get(m);if(Q.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(G.FRAMEBUFFER,Q.__webglFramebuffer),wt.copy(m.viewport),It.copy(m.scissor),jt=m.scissorTest,vt.viewport(wt),vt.scissor(It),vt.setScissorTest(jt),K=-1;return}else if(Q.__webglFramebuffer===void 0)Kt.setupRenderTarget(m);else if(Q.__hasExternalTextures)Kt.rebindTextures(m,Wt.get(m.texture).__webglTexture,Wt.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let xt=m.depthTexture;if(Q.__boundDepthTexture!==xt){if(xt!==null&&Wt.has(xt)&&(m.width!==xt.image.width||m.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(m)}}let H=m.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(j=!0);let lt=Wt.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(lt[v])?I=lt[v][R]:I=lt[v],F=!0):m.samples>0&&Kt.useMultisampledRTT(m)===!1?I=Wt.get(m).__webglMultisampledFramebuffer:Array.isArray(lt)?I=lt[R]:I=lt,wt.copy(m.viewport),It.copy(m.scissor),jt=m.scissorTest}else wt.copy(Gt).multiplyScalar(pt).round(),It.copy(re).multiplyScalar(pt).round(),jt=he;if(R!==0&&(I=V),vt.bindFramebuffer(G.FRAMEBUFFER,I)&&vt.drawBuffers(m,I),vt.viewport(wt),vt.scissor(It),vt.setScissorTest(jt),F){let Q=Wt.get(m.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+v,Q.__webglTexture,R)}else if(j){let Q=v;for(let H=0;H<m.textures.length;H++){let lt=Wt.get(m.textures[H]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+H,lt.__webglTexture,R,Q)}}else if(m!==null&&R!==0){let Q=Wt.get(m.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Q.__webglTexture,R)}K=-1};function k(m){let v=Wt.get(m);return(v.__readFormat!==m.format||v.__readType!==m.type)&&(v.__readFormat=m.format,v.__readType=m.type,v.__formatReadable=Te.textureFormatReadable(m.format),v.__typeReadable=Te.textureTypeReadable(m.type)),v}this.readRenderTargetPixels=function(m,v,R,I,F,j,ct,Q=0){if(!(m&&m.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=Wt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&ct!==void 0&&(H=H[ct]),Array.isArray(H)&&(H=H[0]),H){let lt=vt.getBoundFramebuffer(G.READ_FRAMEBUFFER);vt.bindFramebuffer(G.READ_FRAMEBUFFER,H);try{let xt=m.textures[Q],$t=xt.format,Dt=xt.type;m.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Q);let ue=k(xt);if(ue.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=m.width-I&&R>=0&&R<=m.height-F&&G.readPixels(v,R,I,F,gt.convert($t),gt.convert(Dt),j)}finally{vt.bindFramebuffer(G.READ_FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(m,v,R,I,F,j,ct,Q=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=Wt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&ct!==void 0&&(H=H[ct]),Array.isArray(H)&&(H=H[0]),H)if(v>=0&&v<=m.width-I&&R>=0&&R<=m.height-F){let lt=vt.getBoundFramebuffer(G.READ_FRAMEBUFFER);vt.bindFramebuffer(G.READ_FRAMEBUFFER,H);let xt=m.textures[Q],$t=xt.format,Dt=xt.type;m.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Q);let ue=k(xt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ie),G.bufferData(G.PIXEL_PACK_BUFFER,j.byteLength,G.STREAM_READ),G.readPixels(v,R,I,F,gt.convert($t),gt.convert(Dt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(G.READ_FRAMEBUFFER,lt);let Me=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await uf(G,Me,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ie),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,j),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ie),G.deleteSync(Me),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,v=null,R=0){let I=Math.pow(2,-R),F=Math.floor(m.image.width*I),j=Math.floor(m.image.height*I),ct=v!==null?v.x:0,Q=v!==null?v.y:0;Kt.setTexture2D(m,0),vt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,R,0,0,ct,Q,F,j),vt.unbindTexture()},this.copyTextureToTexture=function(m,v,R=null,I=null,F=0,j=0){let ct,Q,H,lt,xt,$t,Dt,ue,Ie,Me=m.isCompressedTexture?m.mipmaps[j]:m.image;if(R!==null)ct=R.max.x-R.min.x,Q=R.max.y-R.min.y,H=R.isBox3?R.max.z-R.min.z:1,lt=R.min.x,xt=R.min.y,$t=R.isBox3?R.min.z:0;else{let _e=Math.pow(2,-F);ct=Math.floor(m.width*_e),Q=Math.floor(m.height*_e),m.isDataArrayTexture?H=Me.depth:m.isData3DTexture?H=Math.floor(Me.depth*_e):H=1,lt=0,xt=0,$t=0}I!==null?(Dt=I.x,ue=I.y,Ie=I.z):(Dt=0,ue=0,Ie=0);let Ae=gt.convert(v.format),en=gt.convert(v.type),Ft;v.isData3DTexture?(Kt.setTexture3D(v,0),Ft=G.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(Kt.setTexture2DArray(v,0),Ft=G.TEXTURE_2D_ARRAY):(Kt.setTexture2D(v,0),Ft=G.TEXTURE_2D),vt.activeTexture(G.TEXTURE0),vt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,v.flipY),vt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),vt.pixelStorei(G.UNPACK_ALIGNMENT,v.unpackAlignment);let nn=vt.getParameter(G.UNPACK_ROW_LENGTH),be=vt.getParameter(G.UNPACK_IMAGE_HEIGHT),ps=vt.getParameter(G.UNPACK_SKIP_PIXELS),un=vt.getParameter(G.UNPACK_SKIP_ROWS),uo=vt.getParameter(G.UNPACK_SKIP_IMAGES);vt.pixelStorei(G.UNPACK_ROW_LENGTH,Me.width),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me.height),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,lt),vt.pixelStorei(G.UNPACK_SKIP_ROWS,xt),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,$t);let Xi=m.isDataArrayTexture||m.isData3DTexture,ms=v.isDataArrayTexture||v.isData3DTexture;if(m.isDepthTexture){let _e=Wt.get(m),sn=Wt.get(v),qn=Wt.get(_e.__renderTarget),Fe=Wt.get(sn.__renderTarget);vt.bindFramebuffer(G.READ_FRAMEBUFFER,qn.__webglFramebuffer),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ye=0;Ye<H;Ye++)Xi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(m).__webglTexture,F,$t+Ye),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(v).__webglTexture,j,Ie+Ye)),G.blitFramebuffer(lt,xt,lt+ct,xt+Q,Dt,ue,Dt+ct,ue+Q,G.DEPTH_BUFFER_BIT,G.NEAREST);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(F!==0||m.isRenderTargetTexture||Wt.has(m)){let _e=Wt.get(m),sn=Wt.get(v);vt.bindFramebuffer(G.READ_FRAMEBUFFER,$),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Z);for(let qn=0;qn<H;qn++)Xi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.__webglTexture,F,$t+qn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_e.__webglTexture,F),ms?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,sn.__webglTexture,j,Ie+qn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,sn.__webglTexture,j),F!==0?G.blitFramebuffer(lt,xt,lt+ct,xt+Q,Dt,ue,Dt+ct,ue+Q,G.COLOR_BUFFER_BIT,G.NEAREST):ms?G.copyTexSubImage3D(Ft,j,Dt,ue,Ie+qn,lt,xt,ct,Q):G.copyTexSubImage2D(Ft,j,Dt,ue,lt,xt,ct,Q);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ms?m.isDataTexture||m.isData3DTexture?G.texSubImage3D(Ft,j,Dt,ue,Ie,ct,Q,H,Ae,en,Me.data):v.isCompressedArrayTexture?G.compressedTexSubImage3D(Ft,j,Dt,ue,Ie,Me.width,Me.height,H,Ae,Me.data):G.texSubImage3D(Ft,j,Dt,ue,Ie,ct,Q,H,Ae,en,Me):m.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,j,Dt,ue,ct,Q,Ae,en,Me.data):m.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,j,Dt,ue,Me.width,Me.height,Ae,Me.data):G.texSubImage2D(G.TEXTURE_2D,j,Dt,ue,ct,Q,Ae,en,Me);vt.pixelStorei(G.UNPACK_ROW_LENGTH,nn),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,ps),vt.pixelStorei(G.UNPACK_SKIP_ROWS,un),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,uo),j===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&G.generateMipmap(Ft),vt.unbindTexture()},this.initRenderTarget=function(m){Wt.get(m).__webglFramebuffer===void 0&&Kt.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Kt.setTextureCube(m,0):m.isData3DTexture?Kt.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Kt.setTexture2DArray(m,0):Kt.setTexture2D(m,0),vt.unbindTexture()},this.resetState=function(){et=0,Y=0,at=null,vt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var np={type:"change"},fu={type:"start"},sp={type:"end"},bc=new Qi,ip=new yn,yv=Math.cos(70*Oi.DEG2RAD),Qe=new z,In=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},du=1e-6,Sc=class extends ka{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new an,this._lastTargetPosition=new z,this._quat=new an().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new z,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new z,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mv.bind(this),this._onPointerDown=vv.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Cv.bind(this),this._onMouseWheel=Tv.bind(this),this._onKeyDown=Av.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Rv.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=wv.bind(this),this._interceptControlDown=Pv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=we.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(np),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=In:i>Math.PI&&(i-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bc.origin.copy(this.object.position),bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bc.direction))<yv?this.object.lookAt(this.target):(ip.setFromNormalAndCoplanarPoint(this.object.up,this.target),bc.intersectPlane(ip,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>du||this._lastTargetPosition.distanceToSquared(this.target)>du?(this.dispatchEvent(np),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qe.copy(s).sub(this.target);let r=Qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function vv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function bv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sp),this.state=we.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=we.DOLLY;break;case rs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}break;case rs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(fu)}function wv(n){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Tv(n){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(n.preventDefault(),this.dispatchEvent(fu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(sp))}function Av(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ev(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case as.ROTATE:if(this.enableRotate===!1){this.state=we.NONE;break}this._handleTouchStartRotate(n),this.state=we.TOUCH_ROTATE;break;case as.PAN:if(this.enablePan===!1){this.state=we.NONE;break}this._handleTouchStartPan(n),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case as.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=we.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(fu)}function Rv(n){switch(this._trackPointer(n),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=we.NONE}}function Cv(n){this.enabled!==!1&&n.preventDefault()}function Pv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var wc=class extends ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Cn;t.deleteAttribute("uv");let e=new Sn({side:on}),i=new Sn,s=new Cs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new xe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ts(t,i,6),o=new Je;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new xe(t,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new xe(t,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new xe(t,Fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new xe(t,Fr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new xe(t,Fr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new xe(t,Fr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fr(n){return new Ia({color:0,emissive:16777215,emissiveIntensity:n})}function ap(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=rp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][u]);let g=rp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function rp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Tn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){let b=h.getComponent(u,g);o.setComponent(u+d,g,b)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Dv=new Float64Array(1),l1=new Int32Array(Dv.buffer);var _n=[{emb:"\u05DE\u05D2\u05D3\u05DC",c:12071466,css:"#c8443a",d:10889760,d2:15773770},{emb:"\u05D0\u05DC\u05D5\u05DF",c:3112262,css:"#3f9a5a",d:2916424,d2:14278794},{emb:"\u05E0\u05E5",c:2842536,css:"#4a86d4",d:2777773,d2:12574962},{emb:"\u05E1\u05D5\u05E1",c:8011676,css:"#a066c4",d:7158418,d2:15185886}];function pu(n,t=256,e=1){let i=document.createElement("canvas");i.width=i.height=t,n(i.getContext("2d"),t);let s=new As(i);return s.wrapS=s.wrapT=ji,s.repeat.set(e,e),s.colorSpace=xn,s.anisotropy=4,s}var mu=(n,t,e,i)=>{let s=n.getImageData(0,0,t,t);for(let r=0;r<s.data.length;r+=4){let a=(Math.random()-.5)*e+i;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}n.putImageData(s,0,0)},cp=n=>pu((t,e)=>{t.fillStyle="#d8d0c8",t.fillRect(0,0,e,e);for(let i=0;i<90;i++){let s=Math.random()*e;t.strokeStyle=`rgba(60,35,20,${Math.random()*.3})`,t.lineWidth=.5+Math.random()*2,t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(e*.3,s+Math.random()*14-7,e*.6,s+Math.random()*14-7,e,s),t.stroke()}mu(t,e,16,0)},256,n),op=pu((n,t)=>{n.fillStyle="#cfcfcf",n.fillRect(0,0,t,t);for(let e=0;e<8;e++)for(let i=-1;i<5;i++){let s=t/4,r=t/8,a=190+Math.random()*55|0;n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(i*s+e%2*s/2+1.5,e*r+1.5,s-3,r-3)}mu(n,t,34,0)}),Or=pu((n,t)=>{n.fillStyle="#e4e4e4",n.fillRect(0,0,t,t),mu(n,t,44,0)}),Bi=n=>new Sn({vertexColors:!0,...n}),Ac={wood:Bi({map:cp(1),roughness:.72}),stone:Bi({map:op,bumpMap:op,bumpScale:.6,roughness:.92}),rock:Bi({map:Or,bumpMap:Or,bumpScale:1.2,roughness:.95,flatShading:!0}),metal:Bi({map:Or,metalness:.85,roughness:.34}),gold:Bi({metalness:1,roughness:.24}),cloth:Bi({map:Or,roughness:1,side:wn}),paint:Bi({roughness:.5}),leaf:Bi({map:Or,roughness:.95,flatShading:!0}),scale:Bi({bumpMap:Or,bumpScale:1.5,roughness:.42,metalness:.12}),glow:new Ii({vertexColors:!0})},Ec=new Sn({map:cp(3),color:5913126,roughness:.55}),Tc=new Zt,Lv=new ve,Nv=new an,Uv=new Wn,Fv=new z,lp=new z,ge=class{constructor(){this.p={}}add(t,e,i,s=0,r=0,a=0,o=[0,0,0],l=1){let c=e.index?e.toNonIndexed():e.clone();for(let u of Object.keys(c.attributes))["position","normal","uv"].includes(u)||c.deleteAttribute(u);let h=c.attributes.position.count,d=new Float32Array(h*3);Tc.set(i);for(let u=0;u<h;u++){let f=1+(Math.random()-.5)*.02;d[u*3]=Tc.r*f,d[u*3+1]=Tc.g*f,d[u*3+2]=Tc.b*f}return c.setAttribute("color",new Xe(d,3)),c.attributes.uv||c.setAttribute("uv",new Xe(new Float32Array(h*2),2)),c.applyMatrix4(Lv.compose(Fv.set(s,r,a),Nv.setFromEuler(Uv.set(...o)),Array.isArray(l)?lp.set(...l):lp.set(l,l,l))),(this.p[t]??=[]).push(c),this}geo(){return Object.fromEntries(Object.entries(this.p).map(([t,e])=>[t,ap(e)]))}build(){return Br(this.geo())}};function Br(n,t=!0){let e=new Ze;for(let i in n){let s=new xe(n[i],Ac[i]);s.castShadow=t&&i!=="glow",s.receiveShadow=i!=="glow",e.add(s)}return e}var le=(n,t,e)=>new Cn(n,t,e),pe=(n,t,e,i=10)=>new bn(n,t,e,i),tn=(n,t,e=10)=>new es(n,t,e),ye=(n,t=12,e=9)=>new ti(n,t,e),kn=(n,t=0)=>new Rs(n,t),gu=(n,t,e)=>{let i=new Ni;i.moveTo(-n/2,0),i.lineTo(0,t),i.lineTo(n/2,0),i.closePath();let s=new Tr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s};function ri(n,t,e=26,i=10){let s=new Sr(n.map(h=>new z(...h))),r=s.computeFrenetFrames(e),a=[],o=[],l=[];for(let h=0;h<=e;h++){let d=h/e,u=s.getPoint(d),f=d*(t.length-1),g=Math.min(t.length-2,Math.floor(f)),b=Oi.lerp(t[g],t[g+1],Oi.smoothstep(f-g,0,1));for(let _=0;_<=i;_++){let p=_/i*Math.PI*2,y=Math.cos(p)*b,E=Math.sin(p)*b;if(a.push(u.x+y*r.normals[h].x+E*r.binormals[h].x,u.y+y*r.normals[h].y+E*r.binormals[h].y,u.z+y*r.normals[h].z+E*r.binormals[h].z),l.push(_/i*2,d*6),h<e&&_<i){let S=h*(i+1)+_;o.push(S,S+1,S+i+1,S+1,S+i+2,S+i+1)}}}let c=new ke;return c.setAttribute("position",new de(a,3)),c.setAttribute("uv",new de(l,2)),c.setIndex(o),c.computeVertexNormals(),c}var Ov={},ln=(n,t)=>Br(Ov[n]??=t().geo()),Bv=[0,11565637,12170924,8885414],kv=[0,"wood","stone","stone"],zv=[0,9062954,5073528,3096408],hp=(n,t)=>ln(n+t,()=>{let e=new ge,i=Bv[t],s=kv[t],r=zv[t],a=t===3?"gold":"wood",o=t===3?15909194:7029795,l=16767370;if(e.add("stone",pe(1.02,1.1,.14,16),11117715,0,.07),n==="warehouse"){let c=.62+t*.12;e.add(s,le(1.25,c,.95),i,0,.14+c/2).add("wood",gu(1.5,.5,1.15),r,0,.14+c,0,[0,Math.PI/2,0]).add("wood",le(.42,.5,.05),5912608,0,.4,.49).add(a,le(.5,.06,.07),o,0,.67,.5);for(let h=0;h<t;h++)e.add("wood",le(.24,.24,.24),12618318,.62+h%2*.22,.26+(h>1?.24:0),.52-h%2*.2,[0,h,0]);t>1&&e.add("stone",pe(.2,.22,c+.5),i,-.62,.14+(c+.5)/2,-.3).add("wood",tn(.28,.34),r,-.62,c+.8,-.3)}else if(n==="mine")e.add("rock",kn(.78,1),8221800,-.05,.42,-.25,[.3,.5,0],[1,.85+t*.12,.8]).add("rock",kn(.45,1),9142901,.55,.3,-.2).add("wood",le(.1,.62,.1),7029795,-.25,.42,.42).add("wood",le(.1,.62,.1),7029795,.25,.42,.42).add("wood",le(.72,.1,.14),8147504,0,.76,.42).add("paint",le(.42,.56,.06),1380623,0,.4,.38),e.add("metal",le(.05,.03,.7),8028812,-.1,.16,.72).add("metal",le(.05,.03,.7),8028812,.1,.16,.72).add("metal",le(.3,.2,.34),5858159,0,.3,.72).add("rock",kn(.13),t===3?15909194:t===2?11122630:10129280,0,.43,.72),t>1&&e.add("stone",pe(.17,.2,.9),12170924,-.68,.55,.1).add("wood",tn(.26,.3),r,-.68,1.13,.1),t>2&&e.add("gold",kn(.12),15909194,.5,.68,.1).add("gold",kn(.09),15909194,.28,.95,-.1).add("glow",ye(.06),l,0,.66,.52);else if(n==="market"){for(let c=0;c<1+t;c++){let h=(c-t/2)*.85,d=Math.sin(h)*.62,u=Math.cos(h)*.55-.25;e.add("wood",le(.5,.24,.34),10119740,d,.27,u,[0,h,0]);for(let f of[-.22,.22])e.add("wood",pe(.02,.02,.6,5),7029795,d+Math.cos(h)*f,.44,u-Math.sin(h)*f);for(let f=0;f<4;f++)e.add("cloth",le(.14,.03,.46),f%2?15985364:[12729134,3112330,14194222,8011676][c],d+Math.cos(h)*(f-1.5)*.14,.75,u-Math.sin(h)*(f-1.5)*.14,[.25,h,0]);for(let f=0;f<4;f++)e.add("paint",ye(.055,7,5),[12597547,15051067,7317583,14250030][(f+c)%4],d+Math.cos(h)*(f-1.5)*.11,.43,u-Math.sin(h)*(f-1.5)*.11)}e.add(s,pe(.24,.28,.3+t*.3,8),i,0,.29+t*.15,-.55).add(a,ye(.12),o,0,.52+t*.3,-.55)}else if(n==="academy"){let c=.7+t*.22;e.add(s,pe(.55,.6,c,8),i,0,.14+c/2).add(s,pe(.38,.42,.4,8),i,0,c+.32).add(t===3?"gold":"wood",new ti(.42,14,8,0,6.3,0,1.6),t===3?15909194:r,0,c+.5).add(a,pe(.02,.02,.3,5),o,0,c+1.05);for(let h=0;h<5;h++){let d=h*1.256;e.add("glow",le(.1,.2,.03),l,Math.sin(d)*.565,.5,Math.cos(d)*.565,[0,d,0])}e.add("paint",le(.34,.05,.24),16183260,.55,.2,.55,[0,.6,0]).add("paint",le(.3,.05,.2),10238770,.55,.25,.55,[0,.9,0])}else if(n==="treasury"){let c=.5+t*.14;e.add(s,pe(.68,.74,c,6),i,0,.14+c/2).add(t===1?"wood":"metal",tn(.82,.5,6),t===1?r:5202552,0,.39+c).add(t===1?"metal":"gold",pe(.22,.22,.08,14),t===1?9082016:15909194,0,.44,.62,[Math.PI/2,0,0]);for(let h=0;h<4+t*5;h++)e.add("gold",pe(.075,.075,.03,10),15909194,.6+Math.random()*.3,.16+h*.012,.35+Math.random()*.35,[Math.random()*.4,0,Math.random()*.4]);t>2&&e.add("gold",kn(.14),16765534,0,.75+c,0)}else{let c=.8+t*.3;e.add(s,le(.95,c,.85),i,0,.14+c/2);for(let[h,d]of[[-.52,-.46],[.52,-.46],[-.52,.46],[.52,.46]].slice(0,t===1?2:4))e.add(s,pe(.21,.25,c+.35,9),i,h,.14+(c+.35)/2,d).add("wood",tn(.3,.5,9),r,h,c+.72,d).add(a,ye(.045),o,h,c+.99,d);for(let h=0;h<4;h++)e.add(s,le(.16,.14,.86),i,-.36+h*.24,c+.2);e.add("wood",le(.32,.46,.05),4927004,0,.37,.44).add("glow",le(.09,.2,.02),l,-.25,c*.75,.44).add("glow",le(.09,.2,.02),l,.25,c*.75,.44),t>2&&e.add(s,pe(.24,.28,.9,9),i,0,c+.55).add("gold",tn(.34,.6,9),15909194,0,c+1.28)}return e}),up=()=>ln("plot",()=>{let n=new ge;n.add("stone",pe(.98,1.04,.08,16),10260338,0,.04);for(let[t,e]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])n.add("wood",pe(.03,.04,.34,5),9068344,t,.2,e);for(let t of[0,1,2,3])n.add("cloth",le(1.2,.015,.015),15260864,Math.sin(t*Math.PI/2)*.6,.3,Math.cos(t*Math.PI/2)*.6,[0,t*Math.PI/2,0]);return n}),ki=n=>ln("r"+n,()=>{let t=new ge;if(n==="wood")t.add("wood",pe(.1,.1,.5,9),10512952,0,.1,.1,[0,0,1.57]).add("wood",pe(.1,.1,.5,9),9658415,0,.1,-.1,[0,0,1.57]).add("wood",pe(.1,.1,.5,9),11368e3,0,.27,0,[0,0,1.57]);else if(n==="stone")t.add("rock",kn(.2,0),10988978,-.06,.15,0,[.3,.2,0]).add("rock",kn(.13,0),9410204,.16,.1,.08);else if(n==="iron"){let e=le(.42,.12,.17);t.add("metal",e,8230836,0,.07,.1).add("metal",e,8230836,0,.07,-.1).add("metal",e,9217730,0,.2,0)}else t.add("paint",ye(.2,12,8),13865023,0,.13,0,[0,0,0],[1.25,.7,.8]).add("paint",le(.03,.02,.22),15781776,-.09,.27,0,[0,.5,0]).add("paint",le(.03,.02,.22),15781776,.06,.27,0,[0,.5,0]);return t}),_u=()=>ln("coin",()=>new ge().add("gold",pe(.14,.14,.035,18),16106577).add("gold",new ei(.12,.015,5,18),16768646,0,.02,0,[1.57,0,0]));function to(n,t){let e=n+t,i=ln("b"+e,()=>{let a=new ge,o=n==="soldier";return a.add(o?"metal":"cloth",pe(.085,.135,.3,9),o?10135220:t,0,.33).add("cloth",pe(.137,.15,.08,9),t,0,.2).add("paint",ye(.095,12,9),15317389,0,.57),o?a.add("metal",new ti(.108,12,7,0,6.3,0,1.55),12108751,0,.59).add("cloth",tn(.035,.15,6),t,0,.74).add("wood",pe(.012,.012,.8,5),8016432,.17,.4,.05).add("metal",tn(.035,.13,6),14015974,.17,.86,.05).add("paint",pe(.12,.12,.03,14),t,-.16,.34,.06,[1.57,0,.5]).add("gold",ye(.03,7,5),15909194,-.17,.34,.085):a.add("cloth",tn(.13,.1,10),n==="worker"?14268518:8079914,0,.67).add("paint",ye(.04,6,5),15317389,.13,.34,.05).add("paint",ye(.04,6,5),15317389,-.13,.34,.05),a}),s=new Ze;s.add(i);let r=[-1,1].map(a=>{let o=ln("leg",()=>new ge().add("cloth",pe(.04,.045,.2,6),4863784,0,-.1));return o.position.set(a*.06,.2,0),s.add(o),o});return s.userData.walk=(a,o)=>{let l=o?Math.sin(a*15)*.75:0;r[0].rotation.x=l,r[1].rotation.x=-l,i.position.y=o?Math.abs(Math.sin(a*15))*.045:0,i.rotation.x=o?.13:0},s}function xu(n,t){let{d:e,d2:i}=_n[t],s=new Ze,r="d"+n+t;if(!n)return s.add(ln(r,()=>{let g=new ge().add("scale",ye(.42,18,14),i,0,.5,0,[0,0,0],[1,1.32,1]);for(let b=0;b<12;b++){let _=b*2.4,p=-.7+b*.125,y=Math.sqrt(1-p*p);g.add("scale",ye(.085,7,5),e,Math.cos(_)*y*.39,.5+p*.52,Math.sin(_)*y*.39)}return g})),s.userData.anim=g=>{let b=Math.max(0,Math.sin(g*.9)-.8)*5;s.rotation.z=Math.sin(g*22)*.07*b},s;let a=n>1,o=n===3,l=new Zt(e).multiplyScalar(.6).getHex(),c=o?16106577:15392708,h=o?"gold":"paint",d=ln(r+"b",()=>{let g=new ge;g.add("scale",ri(a?[[0,.95,.95],[0,.75,.35],[0,.7,-.3],[0,.5,-1],[.25,.22,-1.7],[.75,.12,-2.1]]:[[0,.75,.45],[0,.5,.15],[0,.45,-.25],[.1,.25,-.7],[.35,.12,-1]],a?[.2,.34,.4,.24,.11,.02]:[.2,.34,.33,.14,.02]),e),g.add("scale",ye(1,14,10),i,0,a?.62:.42,a?.12:0,[a?.1:.3,0,0],a?[.3,.33,.55]:[.27,.3,.3]);for(let _ of[-1,1])for(let p of a?[.4,-.4]:[.18,-.22]){let y=a?.62:.36;g.add("scale",ri([[_*.2,y,p],[_*.36,y*.55,p+.1],[_*.32,.05,p-.02]],a?[.18,.12,.07]:[.13,.1,.07],10,8),e).add("scale",ye(.1,8,6),l,_*.32,.05,p+.06,[0,0,0],[1,.55,1.5])}let b=a?12:5;for(let _=0;_<b;_++){let p=_/b;g.add(h,tn(.055*(1.4-p),.2*(1.5-p)*(o?1.4:1),5),c,0,a?1.1-p*.8-Math.max(0,.15-p):.82-p*.55,a?.55-p*1.75:.1-p*.75,[-.5,0,0])}return g}),u=new Ze;u.add(ln(r+"h",()=>{let g=new ge,b=a?1:1.12;a&&g.add("scale",ri([[0,-.55,-.18],[0,-.2,.06],[0,.05,.06]],[.2,.16,.15],10,9),e),g.add("scale",ye(.23*b,14,10),e,0,.08,.1,[0,0,0],[.95,.85,1.1]).add("scale",ye(.16,12,8),e,0,.02,.36,[.1,0,0],[.85,.55,1.35]).add("scale",ye(.14,10,7),i,0,-.05,.3,[0,0,0],[.8,.35,1.3]);for(let _ of[-1,1])g.add("paint",ye(a?.06:.085,9,7),16774084,_*.15,.15,.22).add("paint",ye(a?.032:.05,7,6),1709072,_*.175,.155,.265).add(h,ri([[_*.1,.22,0],[_*.17,.4,-.12],[_*.15,.55,-.32]].map(p=>a?p:[p[0],.22+(p[1]-.22)*.5,p[2]*.5]),o?[.075,.05,.008]:[.055,.035,.008],8,6),c).add("paint",ye(.022,5,4),2758418,_*.055,.07,.545);return o&&g.add("gold",tn(.05,.3,5),c,0,.36,.02,[-.35,0,0]),g})),u.position.set(0,a?1.42:.92,a?1.1:.5),s.add(d,u);let f=[-1,1].map(g=>{let b=new Ze;return b.add(ln(r+"w"+g,()=>{let _=new ge,p=a?o?2:1.6:.6,y=new Ni;y.moveTo(0,.1),y.quadraticCurveTo(p*.4,p*.32,p,p*.16),y.quadraticCurveTo(p*.82,-p*.06,p*.78,-p*.36),y.quadraticCurveTo(p*.6,-p*.16,p*.48,-p*.42),y.quadraticCurveTo(p*.3,-p*.18,p*.16,-p*.36),y.lineTo(0,-.12);let E=new Pa(y,10);E.rotateX(-Math.PI/2),g<0&&E.scale(-1,1,1),E.computeVertexNormals(),_.add("cloth",E,i);for(let[S,P]of[[p,-p*.16],[p*.78,p*.36],[p*.48,p*.42]])_.add("scale",ri([[0,0,0],[g*S*.5,.06,P*.3-p*.12],[g*S,0,P]],[.05,.035,.012],9,6),e);return _})),b.position.set(g*.16,a?.98:.66,a?.15:0),s.add(b),b});return s.userData.anim=(g,b)=>{let _=b?Math.sin(g*9)*.75:Math.sin(g*1.6)*.06;f.forEach((p,y)=>{let E=y?1:-1;p.rotation.z=E*(b?.15+_:.95+_),p.rotation.y=E*(b?0:-.35)}),u.rotation.y=b?0:Math.sin(g*.7)*.4,u.rotation.x=Math.sin(g*1.6)*.05,d.scale.y=1+Math.sin(g*1.6)*.012},s.scale.setScalar([0,.85,.85,1.12][n]),s.userData.mouth=u,s}var dp=n=>{let t=_n[n].c,e=new ge,i=5.1,s=22;for(let r=0;r<s;r++){let a=r/s*Math.PI*2;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.2)continue;let l=Math.sin(a)*i,c=Math.cos(a)*i;e.add("stone",le(1.5,.62,.26),11906459,l,.28,c,[0,a,0]);for(let h of[-.5,0,.5])e.add("stone",le(.26,.16,.28),12893353,l+Math.cos(a)*h,.66,c-Math.sin(a)*h,[0,a,0]);r%4===2&&e.add("stone",pe(.36,.42,1.15,10),11182737,l,.5,c).add("cloth",tn(.5,.55,10),t,l,1.35,c).add("gold",ye(.05,7,5),15909194,l,1.65,c)}for(let r of[-1,1])e.add("stone",pe(.38,.44,1.45,10),11182737,r*.95,.7,i).add("cloth",tn(.52,.62,10),t,r*.95,1.72,i).add("gold",ye(.055,7,5),15909194,r*.95,2.06,i);return e.add("wood",le(1.3,.14,.3),7029795,0,1.15,i),e.build()},fp=()=>ln("nest",()=>{let n=new ge().add("rock",pe(1.15,1.5,.8,9),8747884,0,.3);for(let t=0;t<26;t++){let e=t/26*6.28;n.add("wood",pe(.035,.05,.8,5),t%3?9069112:11042378,Math.sin(e)*.88,.74+t%3*.08,Math.cos(e)*.88,[1.5,e+1.57+(t%5-2)*.14,0])}return n}),yu=n=>{let t=new ge;t.add("cloth",tn(.62,.8,6),n,-.75,.4,-.2).add("cloth",tn(.2,.28,6),15786688,-.75,.8,-.2);for(let e=0;e<7;e++)t.add("rock",kn(.08),8222315,Math.sin(e*.9)*.28,.04,Math.cos(e*.9)*.28);for(let e=0;e<3;e++)t.add("wood",pe(.04,.05,.42,6),5912608,0,.1,0,[1.35,e*2.1,0]);return t.build()},pp=()=>ln("inf",()=>new ge().add("cloth",gu(.95,.7,1.1),16052196,0,0).add("cloth",le(.09,.34,.02),12729134,0,.3,.57).add("cloth",le(.28,.09,.02),12729134,0,.33,.572)),mp=n=>ln("horse"+n,()=>{let t=new ge().add("scale",ye(.2,10,8),n,0,.42,0,[0,0,0],[.8,.85,1.5]).add("scale",ri([[0,.5,.2],[0,.72,.34],[0,.78,.4]],[.11,.08,.08],8,8),n).add("scale",ye(.085,8,6),n,0,.76,.48,[.6,0,0],[.8,.8,1.6]).add("cloth",le(.03,.24,.16),2891028,0,.72,.27,[.6,0,0]).add("cloth",ri([[0,.5,-.28],[0,.4,-.38],[0,.2,-.38]],[.03,.05,.01],6,6),2891028);for(let[e,i]of[[-.09,.18],[.09,.18],[-.09,-.2],[.09,-.2]])t.add("scale",pe(.035,.03,.34,6),n,e,.17,i);return t}),gp=n=>{let t=new Ze;t.add(new ge().add("wood",pe(.035,.05,1.9,6),7029795,0,.95).add("gold",ye(.07,8,6),15909194,0,1.94).build());let e=new ge().add("cloth",new xi(.75,.45,8,2),n,.4,1.65).build();t.add(e);let i=e.children[0].geometry.attributes.position,s=i.array.slice();return t.userData.anim=r=>{for(let a=0;a<i.count;a++)i.setZ(a,s[a*3+2]+Math.sin(r*5-s[a*3]*7)*.09*s[a*3]);i.needsUpdate=!0},t},eo=n=>{let t=new ge;if(n==="pine")t.add("wood",pe(.06,.09,.4,6),7031342,0,.2).add("leaf",tn(.42,.7,7),3107644,0,.62).add("leaf",tn(.33,.6,7),3701317,0,.98).add("leaf",tn(.21,.5,7),4622930,0,1.32);else if(n==="palm"){t.add("wood",ri([[0,0,0],[.08,.6,0],[.24,1.15,0]],[.08,.055,.05],9,6),10122312);for(let e=0;e<7;e++){let i=e*.9;t.add("leaf",ri([[.24,1.15,0],[.24+Math.cos(i)*.35,1.28,Math.sin(i)*.35],[.24+Math.cos(i)*.65,1,Math.sin(i)*.65]],[.03,.07,.005],6,4),5216840)}}else t.add("wood",pe(.07,.1,.5,6),8017204,0,.25).add("leaf",kn(.42,1),5937727,0,.82).add("leaf",kn(.28,1),7122508,.26,.66,.1).add("leaf",kn(.26,1),5213496,-.24,.7,-.1);return t.geo()},Rc=(n,t)=>ln("house"+n+t,()=>new ge().add("stone",le(.7,.45,.55),n,0,.22).add("wood",gu(.72,.36,.82),t,0,.45,0,[0,Math.PI/2,0]).add("wood",le(.14,.26,.02),5912608,0,.14,.285).add("glow",le(.1,.1,.02),16767370,.2,.28,.285).add("stone",le(.1,.3,.1),10129280,.2,.72,-.12)),vu=()=>{let n=new Ze;n.add(new ge().add("stone",pe(.34,.55,1.5,9),15327954,0,.75).add("wood",tn(.45,.5,9),10238770,0,1.74).add("wood",le(.2,.36,.03),5912608,0,.2,.53).build());let t=new ge;for(let i=0;i<4;i++){let s=i*Math.PI/2;t.add("wood",le(.05,1.15,.04),8016432,Math.sin(s)*.58,Math.cos(s)*.58,0,[0,0,-s]).add("cloth",le(.26,.85,.02),16051416,Math.sin(s)*.68+Math.cos(s)*.15,Math.cos(s)*.68-Math.sin(s)*.15,0,[0,0,-s])}let e=t.build();return e.position.set(0,1.45,.52),n.add(e),n.userData.blades=e,n},_p=()=>ln("sheep",()=>{let n=new ge().add("leaf",kn(.2,1),16184040,0,.26,0,[0,0,0],[.9,.85,1.25]).add("paint",ye(.09,8,6),3813418,0,.32,.27,[.3,0,0],[.8,.9,1.2]);for(let[t,e]of[[-.08,.12],[.08,.12],[-.08,-.12],[.08,-.12]])n.add("paint",pe(.022,.022,.14,5),3813418,t,.07,e);return n}),xp=()=>ln("camel",()=>{let t=new ge().add("scale",ye(.22,10,8),13212251,0,.58,0,[0,0,0],[.8,.8,1.5]).add("scale",ye(.13,8,6),13212251,0,.78,0,[0,0,0],[.8,1.1,1]).add("scale",ri([[0,.58,.28],[0,.55,.45],[0,.85,.52],[0,.92,.56]],[.1,.07,.06,.07],10,7),13212251).add("scale",ye(.075,8,6),13212251,0,.92,.63,[.2,0,0],[.8,.8,1.5]).add("cloth",le(.36,.05,.3),12071466,0,.72,0);for(let[e,i]of[[-.1,.2],[.1,.2],[-.1,-.22],[.1,-.22]])t.add("scale",pe(.035,.03,.48,6),13212251,e,.24,i);return t}),yp=n=>{let t=new Ni;t.moveTo(-.38,0),t.quadraticCurveTo(-.34,.9,0,1.25),t.quadraticCurveTo(.34,.9,.38,0),t.lineTo(.3,-.9),t.lineTo(-.3,-.9),t.closePath();let e=new Tr(t,{depth:.35,bevelEnabled:!1});e.rotateX(Math.PI/2);let i=new xi(.95,.85,6,4),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.22*(1-(s.getX(r)/.48)**2));return i.computeVertexNormals(),new ge().add("wood",e,8015404,0,.38,0).add("wood",le(.55,.22,.4),9396278,0,.45,-.65).add("wood",pe(.03,.045,1.7,6),7029795,0,1.15,.1).add("cloth",i,15985364,0,1.3,.12).add("cloth",le(.95,.14,.02),n,0,1.3,.36).add("cloth",tn(.09,.28,4),n,.12,2.02,.1,[0,0,-1.57]).build()},vp=()=>ln("whale",()=>new ge().add("scale",ri([[0,.05,1],[0,.15,.5],[0,.12,-.2],[0,.1,-.9],[0,.35,-1.4]],[.12,.48,.5,.2,.05],20,12),4023424).add("scale",ye(.4,12,8),14674412,0,-.08,.35,[0,0,0],[.9,.7,1.8]).add("scale",ye(.3,8,6),4023424,.2,.38,-1.5,[0,.5,.3],[1,.15,.5]).add("scale",ye(.3,8,6),4023424,-.2,.38,-1.5,[0,-.5,-.3],[1,.15,.5]).add("paint",ye(.04,6,5),1380623,.42,.2,.6).add("paint",ye(.04,6,5),1380623,-.42,.2,.6)),Mp=()=>{let n=new ge,t=12;for(let e=0;e<t;e++){let i=new ti(1,3,14,e/t*6.2832,6.2832/t);n.add("cloth",i,e%2?15315260:12071466,0,2.2,0,[0,0,0],[1,1.15,1])}for(let[e,i]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])n.add("wood",pe(.012,.012,.9,4),3811868,e*1.5,.8,i*1.5,[i*.6,0,-e*.6]);return n.add("wood",le(.46,.34,.46),11040834,0,.3).build()};var cn,no,Mu,zi=!0;try{zi=localStorage.getItem("dk-sound")!=="0"}catch{}function Sp(){zi=!zi;try{localStorage.setItem("dk-sound",zi?"1":"0")}catch{}return zi}function kr(){if(!cn){cn=new(window.AudioContext||window.webkitAudioContext),no=cn.createGain(),no.gain.value=.32,no.connect(cn.destination),Mu=cn.createBuffer(1,cn.sampleRate,cn.sampleRate);let n=Mu.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}cn.state==="suspended"&&cn.resume()}function Be(n,t,{t:e=0,to:i=n,type:s="sine",v:r=.5}={}){let a=cn.createOscillator(),o=cn.createGain(),l=cn.currentTime+e;a.type=s,a.frequency.setValueAtTime(n,l),a.frequency.exponentialRampToValueAtTime(Math.max(20,i),l+t),o.gain.setValueAtTime(1e-4,l),o.gain.exponentialRampToValueAtTime(r,l+.012),o.gain.exponentialRampToValueAtTime(1e-4,l+t),a.connect(o).connect(no),a.start(l),a.stop(l+t+.05)}function hs(n,t,{t:e=0,v:i=.5,to:s=t,q:r=1,type:a="bandpass"}={}){let o=cn.createBufferSource(),l=cn.createBiquadFilter(),c=cn.createGain(),h=cn.currentTime+e;o.buffer=Mu,o.loop=!0,l.type=a,l.Q.value=r,l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(s,h+n),c.gain.setValueAtTime(i,h),c.gain.exponentialRampToValueAtTime(1e-4,h+n),o.connect(l).connect(c).connect(no),o.start(h,Math.random()),o.stop(h+n)}var bp={coin:()=>{[1320,1760,2100].forEach((n,t)=>Be(n,.22,{t:t*.07,v:.22,type:"triangle"}))},pick:()=>Be(420,.1,{to:640,v:.22,type:"triangle"}),paper:()=>hs(.16,3800,{v:.18}),thud:()=>{Be(120,.25,{to:45,v:.8}),hs(.2,500,{v:.35})},roar:()=>{Be(150,.9,{to:62,type:"sawtooth",v:.3}),hs(.9,650,{to:200,v:.55,q:.8})},egg:()=>{Be(900,.07,{v:.2}),Be(1200,.07,{t:.1,v:.2})},fire:()=>hs(1,900,{to:300,v:.7,q:.5}),horn:()=>{Be(196,.5,{type:"sawtooth",v:.13}),Be(294,.5,{t:.12,type:"sawtooth",v:.12})},drum:()=>[0,.14,.28].forEach(n=>Be(110,.14,{t:n,to:60,v:.5})),clash:()=>[0,.13,.27,.42,.6].forEach((n,t)=>{hs(.09,5200,{t:n,v:.3,q:6}),Be(1900+t*210,.12,{t:n,v:.1,type:"square"})}),cheer:()=>[523,659,784].forEach((n,t)=>Be(n,.3,{t:t*.08,v:.22,type:"triangle"})),fail:()=>{Be(320,.28,{to:200,type:"triangle",v:.3}),Be(210,.4,{t:.2,to:130,type:"triangle",v:.3})},win:()=>[523,659,784,1047,784,1047].forEach((n,t)=>Be(n,.4,{t:t*.15,v:.28,type:"triangle"})),baa:()=>Be(430,.45,{to:360,type:"sawtooth",v:.1}),camel:()=>Be(140,.5,{to:105,type:"sawtooth",v:.2}),horse:()=>{Be(900,.5,{to:420,type:"sawtooth",v:.08}),hs(.4,1500,{v:.12})},whale:()=>Be(150,1.3,{to:330,v:.4}),boom:()=>{Be(90,.9,{to:28,v:1}),hs(.9,380,{v:.7,to:90})},whoosh:()=>hs(.7,500,{to:1900,v:.35}),hey:()=>{Be(520,.1,{v:.2,type:"triangle"}),Be(780,.16,{t:.1,v:.2,type:"triangle"})},drop:()=>Be(700,.12,{to:260,v:.2}),turn:()=>{Be(587,.16,{v:.25,type:"triangle"}),Be(880,.3,{t:.13,v:.25,type:"triangle"})},tap:()=>Be(500,.045,{v:.1,type:"triangle"})};function ce(n){zi&&cn&&bp[n]&&bp[n]()}var se=(n,t,e)=>new z(n,t,e),{lerp:zn,smoothstep:qe,clamp:m1}=Oi,Jt=(n,t)=>n+Math.random()*(t-n),Tp=14.2,zr=-.25,Dn=[0,Math.PI,Math.PI/2,-Math.PI/2],Os=n=>se(Math.sin(Dn[n])*Tp,1.15,Math.cos(Dn[n])*Tp),Vr=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},bu=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=qe(n-e,0,1),r=qe(t-i,0,1);return zn(zn(Vr(e,i),Vr(e+1,i),s),zn(Vr(e,i+1),Vr(e+1,i+1),s),r)},Bs=(n,t)=>bu(n,t)*.55+bu(n*2.1,t*2.1)*.3+bu(n*4.3,t*4.3)*.15,Vv=[[13.4,13.4,6.4,5.2],[-13.6,13,3.4,5.4],[13,-13.6,3.6,5],[-13.4,-13.4,7.4,5.4]];function Gr(n,t){let e=Math.hypot(n,t),i=23.5+(Bs(n*.22+9,t*.22)-.5)*5,s=zn(-1.5,.75,qe(i-e,-1.2,2.2))+(Bs(n*.3,t*.3)-.5)*.8*qe(i-e,0,4);for(let[a,o,l,c]of Vv){let h=Math.hypot(n-a,t-o)/c;h<1&&(s+=l*(1-h)**1.7*(.65+Bs(n*.55,t*.55)*.75))}let r=Math.abs(n+t*-.12-6.9-Math.sin(t*.3)*1);t<-3&&r<1.7&&(s=zn(-.75,s,qe(r,.45,1.7)));for(let a=0;a<4;a++){let o=Os(a),l=Math.hypot(n-o.x,t-o.z);s=zn(1.15,s,qe(l,6.6,8.6));let c=Dn[a],h=n*Math.sin(c)+t*Math.cos(c),d=Math.abs(n*Math.cos(c)-t*Math.sin(c));h>0&&h<9&&(s=zn(.95,s,qe(d,.7,1.7)))}return zn(.95,s,qe(e,4.1,5.6))-qe(e,25.5,28.5)*.9}function Ap(n){let t=matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<820,e=matchMedia("(prefers-reduced-motion: reduce)").matches,i=new yc({canvas:n,antialias:!0,powerPreference:"high-performance"}),s=Math.min(devicePixelRatio,t?1.6:2);i.setPixelRatio(s),i.shadowMap.enabled=!0,i.shadowMap.type=Ps,i.toneMapping=za,i.toneMappingExposure=1.05;let r=new ws,a=new mn(38,1,.5,260),o=new Sc(a,n),l=new Lr(i);r.environment=l.fromScene(new wc,.05).texture,r.environmentIntensity=.38,r.background=new Zt(10274520),o.enableDamping=!0,o.dampingFactor=.07,o.minDistance=9,o.maxDistance=92,o.maxPolarAngle=1.38,o.minPolarAngle=.15,o.enablePan=!1;let c=new Oa(16773336,3),h=new La(13625077,7035454,.9);c.castShadow=!0,c.shadow.mapSize.setScalar(t?1536:3072),Object.assign(c.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:4,far:150}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,r.add(c,c.target,h);{let w=t?190:260,N=58,B=new xi(N,N,w,w);B.rotateX(-Math.PI/2);let k=B.attributes.position,m=new Float32Array(k.count*3),v=new Zt,R=new Zt;for(let Q=0;Q<k.count;Q++){let H=k.getX(Q),lt=k.getZ(Q),xt=Gr(H,lt);k.setY(Q,xt)}B.computeVertexNormals();let I=B.attributes.normal;for(let Q=0;Q<k.count;Q++){let H=k.getX(Q),lt=k.getZ(Q),xt=k.getY(Q),$t=I.getY(Q),Dt=Bs(H*1.1,lt*1.1),ue=Math.hypot(H,lt);v.set(8233546).lerp(R.set(6261308),Dt),xt<.25&&v.lerp(R.set(14863253),qe(.25-xt,0,.25)),xt<-.35&&v.lerp(R.set(1922400),qe(-.35-xt,0,1)),xt>2&&v.lerp(R.set(9076849),qe(xt,2,3.2)),v.lerp(R.set(8747625),qe(.86-$t,0,.16)),xt>4.4&&$t>.5&&v.lerp(R.set(16251644),qe(xt,4.3,5.2));for(let Ie=0;Ie<4;Ie++){let Me=Dn[Ie],Ae=H*Math.sin(Me)+lt*Math.cos(Me),en=Math.abs(H*Math.cos(Me)-lt*Math.sin(Me));Ae>2&&Ae<9.8&&v.lerp(R.set(12756598),.85*(1-qe(en+Dt*.4,.55,1)));let Ft=Os(Ie),nn=Math.hypot(H-Ft.x,lt-Ft.z);nn<5.2&&v.lerp(R.set(12033908),.75*(1-qe(nn+Dt,4.5,5.5)))}ue<4.6&&v.lerp(R.set(13221026),1-qe(ue,4,4.6)),v.toArray(m,Q*3)}B.setAttribute("color",new Xe(m,3));let F=B.attributes.uv;for(let Q=0;Q<F.count;Q++)F.setXY(Q,F.getX(Q)*14,F.getY(Q)*14);let j=Ac.leaf.clone();j.flatShading=!1,j.bumpMap=j.map,j.bumpScale=1.4;let ct=new xe(B,j);ct.receiveShadow=ct.castShadow=!0,r.add(ct)}let d=document.createElement("canvas");d.width=d.height=256;{let w=d.getContext("2d"),N=w.createImageData(256,256),B=6.28318/256,k=(m,v)=>Math.sin(m*B*3+Math.sin(v*B*2)*2)+Math.sin(v*B*5+Math.sin(m*B*4)*1.5)*.7+Math.sin((m+v)*B*7)*.4+Math.sin((m*9-v*6)*B)*.3;for(let m=0;m<256;m++)for(let v=0;v<256;v++){let R=(m*256+v)*4,I=k(v,m);N.data[R]=128+(I-k(v+1,m))*420,N.data[R+1]=128+(I-k(v,m+1))*420,N.data[R+2]=255,N.data[R+3]=255}w.putImageData(N,0,0)}let u=new As(d);u.wrapS=u.wrapT=ji,u.repeat.set(5,5),u.anisotropy=8;let f=new xe(new Li(43,72),new Sn({color:2064268,roughness:.16,metalness:.08,normalMap:u,normalScale:new ht(.2,.2),transparent:!0,opacity:.87}));f.rotation.x=-Math.PI/2,f.position.y=zr,f.receiveShadow=!0,r.add(f);let g=new xe(new Li(43,48),new Sn({color:1922400,roughness:1}));g.rotation.x=-Math.PI/2,g.position.y=-1.7,r.add(g);let b=new xe(new Ca([[42.6,-3.2],[42.6,.1],[43,.55],[44.4,.62],[45,.2],[45.3,-3.2]].map(w=>new ht(...w)),96),new Sn({map:Ec.map.clone(),color:9067062,roughness:.45,side:wn}));b.material.map.repeat.set(24,1),b.castShadow=b.receiveShadow=!0,r.add(b);let _=new xe(new ei(43.7,.09,6,120),new Sn({color:14857036,metalness:1,roughness:.28}));_.rotation.x=Math.PI/2,_.position.y=.62,r.add(_);let p=new xe(new Li(150,48),Ec);p.rotation.x=-Math.PI/2,p.position.y=-3.2,p.receiveShadow=!0,r.add(p);let y=[],E=[],S=(w,N,B,k=Gr(N,B),m=0,v=1)=>(w.position.set(N,k,B),w.rotation.y=m,w.scale.multiplyScalar(v),r.add(w),w),P=(w,N,B)=>(w.userData.toy=N,E[N]=B,w.traverse(k=>{k.userData.root=w}),w);{let w={pine:[],oak:[],palm:[]};for(let B=0;B<5200&&w.pine.length+w.oak.length<(t?260:420);B++){let k=Jt(0,6.283),m=Math.sqrt(Jt(.05,1))*24,v=Math.sin(k)*m,R=Math.cos(k)*m,I=Gr(v,R);I<.45||I>3.6||m<6.2||[0,1,2,3].some(F=>{let j=Os(F),ct=Dn[F],Q=v*Math.sin(ct)+R*Math.cos(ct),H=Math.abs(v*Math.cos(ct)-R*Math.sin(ct));return Math.hypot(v-j.x,R-j.z)<7.6||Q>0&&Q<9&&H<1.6})||Bs(v*.35+40,R*.35)<.44||Math.abs(Gr(v+.3,R)-I)>.45||w[I>1.7||R<0?"pine":"oak"].push([v,I,R])}for(let B=0;B<26;B++){let k=Jt(0,6.28),m=Jt(21.5,24),v=Math.sin(k)*m,R=Math.cos(k)*m,I=Gr(v,R);I>.05&&I<.6&&w.palm.push([v,I,R])}let N=new Je;for(let B in w){let k=eo(B);for(let m in k){let v=new Ts(k[m],Ac[m],w[B].length);v.castShadow=v.receiveShadow=!0,w[B].forEach(([R,I,F],j)=>{N.position.set(R,I-.04,F),N.rotation.y=Vr(R,F)*6,N.scale.setScalar(.75+Vr(F,R)*.65),N.updateMatrix(),v.setMatrixAt(j,N.matrix)}),r.add(v)}}}let A=new ge;A.add("stone",new bn(3.6,3.75,.16,40),12892318,0,1).add("gold",new ei(3.45,.035,5,60),14857036,0,1.09,0,[1.57,0,0]).add("stone",new bn(.7,.85,.3,20),11182218,0,1.2);for(let w=0;w<5;w++){let N=w/5*6.283;A.add("stone",new bn(.55,.64,.42,14),13813680,Math.sin(N)*2.3,1.25,Math.cos(N)*2.3).add("gold",new ei(.53,.025,5,26),14857036,Math.sin(N)*2.3,1.46,Math.cos(N)*2.3,[1.57,0,0])}r.add(A.build());let x=new ge().add("cloth",new ti(.62,16,12),10115636,0,1.78,0,[0,0,0],[1,.88,1]).add("cloth",new bn(.34,.2,.36,12,1,!0),11102271,0,2.42).add("gold",new ei(.21,.035,6,18),14857036,0,2.26,0,[1.57,0,0]).build();r.add(x),x.traverse(w=>{w.userData.pick={tab:"market"}});let T=w=>se(Math.sin(w/5*6.283)*2.3,1.48,Math.cos(w/5*6.283)*2.3),O=[],L=(w,N,B,k,m)=>{let v=new ti(B,30,14),R=v.attributes.position;for(let F=0;F<R.count;F++){let j=R.getX(F),ct=R.getZ(F),Q=.85+Bs(j*.8+w,ct*.8+N)*.35;R.setXYZ(F,j*Q,Math.max(-1,R.getY(F)/B)*k*(R.getY(F)>0?1:2),ct*Q)}v.computeVertexNormals();let I=new ge().add("leaf",v,m,0,0,0).build();return I.position.set(w,zr-.05,N),r.add(I),I},W=[],X=(w,N,B,k,m)=>{let v=to("villager",m);r.add(v),W.push({o:v,cx:w,cz:N,r:B,y:k,a:Jt(0,6),w:0,tx:w,tz:N,wave:0}),P(v,"v"+W.length,()=>{let R=W.find(I=>I.o===v);R.wave=1.6,ce("hey")})},V=(w,N)=>[Math.sin(w)*N,Math.cos(w)*N],$=Math.PI/4,Z=[];{let[w,N]=V($,34);L(w,N,4.6,1.1,8825685);let B=S(vu(),w-.6,N-.8,.72,-2.3,1.15),k=1;y.push((m,v)=>{k=zn(k,1,v*.4),B.userData.blades.rotation.z+=v*.7*k}),P(B,"mill",()=>{k=14,ce("whoosh")}),S(Rc(15326400,10701362),w+1.7,N-1,.62,-2.2);for(let m=0;m<6;m++){let v=S(_p(),w+Math.sin(m*1.3)*2,N+Math.cos(m*1.3)*1.6+.6,.72,m),R=0,I=.72-Math.abs(Math.sin(m))*.12;y.push((F,j)=>{R=Math.max(0,R-j),v.position.y=I+Math.abs(Math.sin(R*9))*R*.9,v.rotation.y+=Math.sin(F*.3+m*2)*j*.3}),P(v,"sheep"+m,()=>{R=1.4,ce("baa")})}X(w,N,2.6,.7,5209504),X(w,N,2.4,.7,12087354)}{let[w,N]=V(-$,34);L(w,N,4.4,.6,14730892);for(let v=0;v<3;v++)S(Rc([14279910,15785156,15255992][v],[4158597,12084015,8208950][v]),w-1.6+v*1.5,N-1+v%2*.6,.3,-.8-v*.3);let B=new ge;for(let v=0;v<7;v++)B.add("wood",new Cn(.6,.06,.34),10121029,0,.12,v*.38).add("wood",new bn(.04,.04,.9,5),7029795,v%2?.3:-.3,-.2,v*.38);let k=S(B.build(),w+2.2,N-2.6,zr+.25,2.4),m=new ge().add("stone",new bn(.24,.36,1.9,12),15920608,0,.95).add("stone",new bn(.29,.33,.35,12),12071466,0,1).add("glow",new bn(.17,.17,.3,10),16769952,0,2.05).add("cloth",new es(.3,.3,12),12071466,0,2.34).build();P(S(m,w-2.2,N+1.6,.25),"light",()=>{ce("horn"),pt(se(w-2.2,2.6,N+1.6),16769952,26,3)}),X(w,N,2.5,.3,4158597),X(w,N,2.5,.3,13672512),X(w,N,2.2,.3,10238802)}{let[w,N]=V(3*$,34);L(w,N,4.5,.75,15256974);let B=eo("palm");for(let m=0;m<6;m++)S(Br(B),w+Math.sin(m*1.05)*1.3+.8,N+Math.cos(m*1.05)*1.3,.45,m);let k=new xe(new Li(.9,24),f.material);k.rotation.x=-Math.PI/2,k.position.set(w+.8,.52,N),r.add(k);for(let m=0;m<4;m++){let v=xp();r.add(v);let R=0,I=m*.42;y.push((F,j)=>{R=Math.max(0,R-j);let ct=F*.12+I;v.position.set(w+Math.sin(ct)*3.1,.3+Math.abs(Math.sin(R*8))*R*.6,N+Math.cos(ct)*2.9),v.rotation.y=ct+1.57,v.rotation.z=Math.sin(F*3+m)*.03}),P(v,"camel"+m,()=>{R=1.2,ce("camel")})}S(yu(12084015),w-1.4,N+.4,.5,1),X(w,N,2,.5,15260864),X(w,N,2,.5,7158418)}{let[w,N]=V(-3*$,34);L(w,N,4.8,.8,6258499);let B=new es(2.3,3,18,6,!0),k=B.attributes.position;for(let R=0;R<k.count;R++)if(k.getY(R)>.95){let F=Math.hypot(k.getX(R),k.getZ(R))||1;k.setXYZ(R,k.getX(R)/F*.72||.5,.95,k.getZ(R)/F*.72)}else k.setX(R,k.getX(R)*(1+Bs(k.getX(R),k.getZ(R))*.15));B.computeVertexNormals();let m=new ge().add("rock",B,6968904,0,1.4).add("glow",new Li(.66,16),16742954,0,2.3,0,[-1.57,0,0]).build();P(S(m,w,N,.2),"volcano",()=>{ce("boom");for(let R=0;R<5;R++)setTimeout(()=>pt(se(w,2.8,N),[16738847,16757053,16727327][R%3],34,6.5),R*170);he=.5}),y.push(R=>{Math.random()<.05&&zt(se(w,2.7,N),9274752,1.1)});let v=eo("palm");for(let R=0;R<7;R++){let I=R*.9;S(Br(v),w+Math.sin(I)*3.5,N+Math.cos(I)*3.4,.1,R)}X(w,N,3,.22,14250030),X(w,N,3,.22,3112262)}for(let w=0;w<4;w++){let N=yp([12071466,2842536,14194222,3112262][w]);r.add(N);let B=0,k=w*1.6,m=28.6+w%2*11,v=k;y.push((R,I)=>{B=Math.max(0,B-I),v+=I*(.035+B*.12)*(w%2?1:-1),N.position.set(Math.sin(v)*m,zr+Math.sin(R*1.3+w)*.05,Math.cos(v)*m),N.rotation.set(Math.sin(R*1.1+w)*.04,v+(w%2?1.57:-1.57),Math.sin(R*.9+w)*.05)}),P(N,"ship"+w,()=>{B=3,ce("horn")})}{let w=vp();r.add(w);let N=0;y.push((B,k)=>{N=Math.max(0,N-k);let m=-B*.05;w.position.set(Math.sin(m)*37.5,zr-.28+Math.sin(B*.5)*.16+Math.sin(Math.min(1,N/1.6)*3.14)*1.1,Math.cos(m)*37.5),w.rotation.set(Math.cos(B*.5)*.06-(N>0?Math.cos(N/1.6*3.14)*.5:0),m-1.57,0)}),P(w,"whale",()=>{N=1.6,ce("whale");let B=w.position.clone();B.y+=.8;for(let k=0;k<6;k++)setTimeout(()=>pt(B,14086647,16,4.2,.55),k*90)})}{let w=Mp();r.add(w);let N=0;y.push((B,k)=>{N=Math.max(0,N-k);let m=B*.045+1;w.position.set(Math.sin(m)*27,9.5+Math.sin(B*.4)*.7+N,Math.cos(m)*27),w.rotation.y+=k*(.1+N*4),w.rotation.z=Math.sin(B*.7)*.04}),P(w,"balloon",()=>{N=2,ce("cheer");let B=w.position.clone();for(let k of[15909194,13124666,4884180,4168282])pt(B,k,26,5,1.6)})}let et=[];{let w=new ke;w.setAttribute("position",new de([0,0,.1,.42,.06,-.05,0,0,-.1,0,0,.1,0,0,-.1,-.42,.06,-.05],3)),w.computeVertexNormals();let N=new Ii({color:16185072,side:wn});for(let B=0;B<12;B++){let k=new xe(w,N);r.add(k),et.push(k)}}let Y=[];{let w=new Sn({color:16777215,roughness:1,emissive:5595238});for(let N=0;N<5;N++){let B=new Ze;for(let k=0;k<5;k++){let m=new xe(new Rs(1,2),w);m.position.set((k-2)*.95,Math.sin(k*2)*.25,Math.cos(k*3)*.5),m.scale.set(1.1-Math.abs(k-2)*.25,.62-Math.abs(k-2)*.1,.85),B.add(m)}B.scale.setScalar(.8),r.add(B),Y.push(B)}}let at=t?700:1500,K=new ke,ot=new Float32Array(at*3).fill(-99),wt=new Float32Array(at*3),It=new Float32Array(at),jt=Array.from({length:at},()=>({l:0})),tt=0;K.setAttribute("position",new Xe(ot,3)),K.setAttribute("color",new Xe(wt,3)),K.setAttribute("size",new Xe(It,1));let Rt=new _a(K,new Xn({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*k/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c,smoothstep(.5,.2,d));
#include <colorspace_fragment>
}`}));Rt.frustumCulled=!1,r.add(Rt);let Nt=new Zt;function Bt(w,N,B,k,m,v=9){let R=jt[tt],I=tt;tt=(tt+1)%at,Object.assign(R,{l:m,m,v:N,g:v,s:k}),ot[I*3]=w.x,ot[I*3+1]=w.y,ot[I*3+2]=w.z,Nt.set(B).toArray(wt,I*3)}function pt(w,N,B=20,k=4,m=1){for(let v=0;v<B;v++){let R=Jt(0,6.28),I=Jt(.2,1);Bt(w,se(Math.cos(R)*k*.45*I,Jt(.5,1)*k,Math.sin(R)*k*.45*I),N,Jt(.1,.24),m*Jt(.6,1.2))}}function zt(w,N,B=.7){Bt(w,se(Jt(-.2,.2),Jt(.5,1),Jt(-.2,.2)),N,B,Jt(1,2),-.1)}let Pe=(w,N=14)=>{for(let B=0;B<N;B++){let k=B/N*6.28;Bt(w,se(Math.cos(k)*1.7,Jt(.2,.9),Math.sin(k)*1.7),13350026,Jt(.35,.7),Jt(.5,.9),1)}},Gt=new Set,re=1,he=0,st=(w,N)=>new Promise(B=>Gt.add({t:0,d:w,f:N,r:B})),mt=w=>st(w,()=>{}),_t=w=>w*w*(3-2*w),Lt=(w,N,B,k,m=2)=>st(k,v=>{let R=_t(v);w.position.lerpVectors(N,B,R),w.position.y+=Math.sin(v*Math.PI)*m});async function bt(w,N,B=4.2){for(let k=1;k<N.length;k++){let m=N[k-1],v=N[k],R=m.distanceTo(v);if(R<.05)continue;let I=Math.atan2(v.x-m.x,v.z-m.z);await st(R/B,F=>{w.position.lerpVectors(m,v,F),w.position.y=Math.max(Gr(w.position.x,w.position.z),zn(m.y,v.y,F)>1.5?0:-9),w.rotation.y+=Math.atan2(Math.sin(I-w.rotation.y),Math.cos(I-w.rotation.y))*.25,w.userData.moving=te})}}let Qt={citadel:[0,-.9],warehouse:[2.85,1.3],mine:[-2.9,-1.5],market:[2.9,-1.6],academy:[-0,-3.55],treasury:[-2.85,1.35]},kt={warehouse:[2.6,1],mine:[-2.6,-1],market:[2.4,-2.2],academy:[0,-.9]},Vt=[],Xt=null,te=0;function G(w,N,B){let k=new Ze,m=Dn[w]+Math.PI,v=Os(w),R={i:w,g:k,b:{},plots:{},stock:[],men:{guard:[],out:[],hurt:[]},workers:[],dr:null,stage:-1,away:!1};k.position.copy(v),k.rotation.y=m,r.add(k);let I=B==="family"?kt:Qt;R.at=(Q,H,lt=0)=>k.localToWorld(se(Q,lt,H)),k.updateMatrixWorld(),k.add(dp(w));let F=gp(_n[w].c);F.position.set(-1.5,0,3.9),F.scale.setScalar(1.25),k.add(F),R.flag=F;for(let Q of Yn({mode:B})){let H=up();H.position.set(I[Q][0],0,I[Q][1]),H.traverse(lt=>{lt.userData.pick={tab:"build",id:Q,k:w}}),k.add(H),R.plots[Q]=H}let j=fp();if(j.position.set(-7.4,-.15,2.6),k.add(j),R.nest=se(-7.4,.72,2.6),B==="full"){let Q=yu(_n[w].c);Q.position.set(3.4,0,6.1),k.add(Q),R.fire=R.at(3.4,6.1,.15);for(let lt of[0,1]){let xt=mp([8015404,14273976,4862756,10251071][(w+lt)%4]);xt.position.set(4.5+lt*.7,0,5.4+lt*.5),xt.rotation.y=2+lt*.5,P(xt,"horse"+w+lt,()=>{ce("horse"),pt(xt.getWorldPosition(se()),13350026,10,2)}),k.add(xt)}let H=pp();H.position.set(1.5,0,3.2),H.rotation.y=-.5,k.add(H)}let ct=new ge;for(let Q=0;Q<3;Q++)ct.add("wood",new Cn(.62,.07,.62),9068600,5.95,.05,.2+Q*.78-.78,[0,0,0]);ct.add("wood",new Cn(.06,.3,2.7),12071466,6.42,.15,.2),k.add(ct.build());for(let Q=0;Q<2;Q++){let H=to("worker",_n[w].c);H.userData.home=R.at(Q?1:-1,1.6),H.position.copy(H.userData.home),r.add(H),R.workers.push(H)}return R}let Ne={guard:(w,N)=>{let B=.5+w*.42;return N.at(Math.sin(B*(w%2?1:-1))*5.75,Math.cos(B)*5.75)},out:(w,N)=>N.at(2.4+w%5*.42,6.9+Math.floor(w/5)*.45),hurt:(w,N)=>N.at(1+w*.4,4.05)};function ae(w,N,B){let k=w.men[N];for(;k.length>B;)r.remove(k.pop());for(;k.length<B;){let m=to("soldier",_n[w.i].c);m.position.copy(Ne[N](k.length,w)),N==="hurt"?(m.rotation.x=-1.45,m.position.y+=.12):m.rotation.y=Dn[w.i]+Math.PI,r.add(m),k.push(m)}}function Te(w,N,B,k){let m=w.b[N];if(m?.l===B)return;if(m&&w.g.remove(m.m),!B){delete w.b[N],w.plots[N].visible=!0;return}let v=hp(N,B),R=w.plots[N].position;if(v.position.copy(R),v.rotation.y=R.x*-.12,v.scale.setScalar(N==="citadel"?1.45:1.2),v.traverse(I=>{I.userData.pick={tab:"build",id:N,k:w.i}}),w.g.add(v),w.b[N]={l:B,m:v},w.plots[N].visible=!1,k){let I=v.scale.x,F=w.g.localToWorld(R.clone());st(.5,j=>{let ct=j*j;v.position.y=(1-ct)*5,v.scale.setScalar(I)}).then(()=>{Pe(F,20),he=.25,ce("thud"),st(.25,j=>{let ct=Math.sin(j*3.14)*.16;v.scale.set(I*(1+ct),I*(1-ct),I*(1+ct))})})}}function vt(w,N,B){if(w.stage===N)return;w.dr&&r.remove(w.dr),w.stage=N;let k=w.dr=xu(N,w.i);if(k.position.copy(w.g.localToWorld(w.nest.clone())),k.rotation.y=Dn[w.i]+Math.PI+.7,r.add(k),P(k,"dragon"+w.i,()=>{ce(N?"roar":"egg"),N&&Ue(w,14)}),B){let m=k.scale.x;pt(k.position.clone().add(se(0,1,0)),_n[w.i].d2,50,6,1.4),pt(k.position.clone().add(se(0,1,0)),15909194,30,5,1.2),ce("roar"),st(.7,v=>k.scale.setScalar(m*(.3+.7*(1+Math.sin(v*9)*.2*(1-v))*_t(v))))}}function Ue(w,N,B){let k=w.dr.userData.mouth;if(!k)return;let m=k.getWorldPosition(se()),v=B?B.clone().sub(m).normalize():se(0,.1,1).applyQuaternion(w.dr.getWorldQuaternion(new an));m.addScaledVector(v,.7);for(let R=0;R<N;R++)setTimeout(()=>{for(let I=0;I<3;I++)Bt(m,v.clone().multiplyScalar(Jt(6,10)).add(se(Jt(-1,1),Jt(-.6,1),Jt(-1,1))),[16734751,16753966,16769162][I],Jt(.25,.65),Jt(.35,.7),-1)},R*22)}function Wt(w,N){let B=JSON.stringify([Gn(N),N.gold]);if(w.sk===B)return;w.sk=B,w.stock.forEach(R=>w.g.remove(R)),w.stock=[];let{wh:k,yard:m}=Gn(N),v=0;for(let R of N.keep)for(let I=0;I<k[R];I++){let F=ki(R);F.position.set(2.2+v%4*.5,.02+Math.floor(v/4)*0,2.55+Math.floor(v/4)*.5),F.rotation.y=v,w.g.add(F),w.stock.push(F),v++}v=0;for(let R of N.keep)for(let I=0;I<m[R]&&v<3;I++){let F=ki(R);F.position.set(5.95,.1,.2+v*.78-.78),w.g.add(F),w.stock.push(F),v++}for(let R=0;R<N.gold;R++){let I=_u();I.position.set(-1.15+R%2*.3,.05+Math.floor(R/2)*.045,2.2),I.rotation.y=R,w.g.add(I),w.stock.push(I)}}function Kt(w){O.forEach(N=>r.remove(N)),O=w.map((N,B)=>{let k=ki(N);return k.position.copy(T(B)),k.scale.setScalar(1.7),k.traverse(m=>{m.userData.pick={tab:"market",i:B}}),r.add(k),k})}let C=[];function M(w){let N=new Ze,B=Os(w);N.position.copy(B),N.rotation.y=Dn[w]+Math.PI;let k=[[15326400,10701362],[14279910,4158597],[15785156,8208950],[14999752,6126140]];[[-2.6,.6,.7],[-1.1,-2.4,.2],[1.9,-2.2,-.5],[2.9,.9,-.9],[.2,2.7,3]].forEach(([v,R,I],F)=>{let j=Rc(...k[(F+w)%4]);j.position.set(v,0,R),j.rotation.y=I,j.scale.setScalar(1.5),N.add(j)});let m=vu();m.position.set(.2,0,-.2),m.scale.setScalar(1.25),N.add(m);for(let[v,R,I,F]of[["oak",-4.4,-1.6,1.2],["oak",4.3,-1.9,1],["oak",-3.9,3,1.1],["pine",3.8,3.4,1],["oak",-.4,-4.5,1.2]]){let j=Br(eo(v));j.position.set(R,0,I),j.scale.setScalar(F),N.add(j)}return r.add(N),{g:N,w:m}}function q(){C.forEach(w=>r.remove(w.g)),C=[],Vt.forEach(w=>{r.remove(w.g,w.dr,...w.workers,...w.men.guard,...w.men.out,...w.men.hurt)}),Vt=[],Xt=null}function dt(w){if(!Xt||Xt.n!==w.players.length||Xt.mode!==w.mode){q(),Xt={n:w.players.length,mode:w.mode},Vt=w.players.map((N,B)=>G(B,w.players.length,w.mode));for(let N=Vt.length;N<4;N++)C.push(M(N))}w.players.forEach((N,B)=>{let k=Vt[B];for(let m of Yn(w))Te(k,m,N.b[m]);if(vt(k,N.dragon),Wt(k,N),ae(k,"guard",N.guards),ae(k,"out",N.out),ae(k,"hurt",N.hurt),N.dOut!==k.away){k.away=N.dOut;let m=k.away?k.at(-3,8.2,.1):k.g.localToWorld(k.nest.clone());k.dr.position.copy(m)}}),w.market.join()!==Xt.mk&&(Xt.mk=w.market.join(),Kt(w.market)),Xt.turn=w.over?w.winner:w.turn}let rt=(w,N)=>{let B=Math.PI,k=Dn[w],m=Dn[N],v=se(Math.sin(k)*5,1,Math.cos(k)*5),R=se(Math.sin(m)*5,1,Math.cos(m)*5),I=v.clone().add(R);return I.lengthSq()<1?I.set(Math.cos(k)*4.4,1,-Math.sin(k)*4.4):I.normalize().multiplyScalar(4.6),[v,I,R]},Mt=(w,N)=>{ce("coin");for(let B=0;B<N;B++){let k=_u();r.add(k);let m=w.at(-1+Jt(-.4,.4),2.2+Jt(-.4,.4),5+B*.5),v=Jt(-9,9);st(.95,R=>{let I=R<.55?1-(R/.55)**2:Math.sin((R-.55)/.45*Math.PI)*.16;k.position.set(m.x,1.2+I*(m.y-1.2),m.z),k.rotation.set(v*(1-R),v*R,0)}).then(()=>r.remove(k))}},At=async(w,N,B)=>{let k=w.workers,m=rt(w.i,w.i===0?1:0)[0];await Promise.all(N.slice(0,2).map(async(v,R)=>{let I=k[R],F=ki(v),j=B||T(R),ct=I.userData.home;F.scale.setScalar(1.3),r.add(F);let Q=m.clone().add(se(Jt(-.4,.4),0,Jt(-.4,.4)));I.position.copy(Q),await Lt(F,j.clone(),Q.clone().add(se(0,1.1,0)),.3,1),I.add(F),F.position.set(0,.8,0),ce("pick"),await bt(I,[Q,w.at(R?.3:-.3,5.3),ct],11),I.remove(F)}))};async function nt(w,N){let B=Vt[w.p],k=se(0,0,0);if(!(!B&&!["harvest","fair","wild","bag2"].includes(w.k))){if(w.k==="turn")if(Xt.turn=w.p,w.got.length){let m="mine",v=B.b[m]?B.g.localToWorld(B.b[m].m.position.clone()):B.at(0,0);await Promise.all(w.got.map(async(R,I)=>{let F=ki(R);F.scale.setScalar(1.4),r.add(F),await Lt(F,v,B.at(2.4+I*.5,2.6),.45,2.4),r.remove(F)})),ce("pick")}else await mt(.15);else if(w.k==="take")w.blind&&pt(se(0,2.6,0),14857036,12,3),await At(B,w.res,w.blind?se(0,2.4,0):null);else if(w.k==="build")Te(B,w.id,w.l,!0),await mt(.85),w.l===3&&pt(B.g.localToWorld(B.plots[w.id].position.clone()).add(se(0,2,0)),15909194,40,5,1.3);else if(w.k==="buy")ce("paper"),await mt(.35);else if(w.k==="complete"){Mt(B,Math.min(6,w.gold));let m=B.at(0,3,2);for(let v of[_n[B.i].c,15909194,16777215])pt(m,v,w.vp?26:9,w.vp?6:4,1.3);w.vp&&ce("cheer"),await mt(w.vp?1.1:.8)}else if(w.k==="feed")vt(B,w.l,!0),await mt(1.1);else if(w.k==="recruit"){let m=Array.from({length:w.n},()=>{let R=to("soldier",_n[B.i].c);return r.add(R),R}),v=B.men.guard.length;ce("drum"),await Promise.all(m.map((R,I)=>bt(R,[B.at(0,.6-I*.4),B.at(0,5.6),Ne.guard(v+I,B)],7))),B.men.guard.push(...m)}else if(w.k==="out"||w.k==="back"||w.k==="starve"){let m=w.k==="out"?"guard":"out",v=m==="out"?"guard":"out",R=B.men[m].splice(-w.n),I=B.men[v].length;ce("drum"),await Promise.all(R.map((F,j)=>bt(F,[F.position.clone(),Ne[v](I+j,B)],6))),B.men[v].push(...R)}else if(w.k==="attack")await it(w,B,Vt[w.to]);else if(w.k==="dout")ce("roar"),await yt(B,B.at(-3,8.2,.1),.9),B.away=!0;else if(w.k==="dattack")await Ut(w,B,Vt[w.to]);else if(w.k==="heal")pt(B.at(1.4,3.6,.6),9429130,14,2.5),ce("pick"),await mt(.3);else if(w.k==="gold")Mt(B,1),await mt(.5);else if(w.k==="bank"||w.k==="food"||w.k==="cook"){let m=ki(w.get||"food");m.scale.setScalar(1.5),r.add(m),ce("pick"),await Lt(m,se(0,2,0),B.at(2.4,2.6),.5,3),r.remove(m)}else if(w.k==="deal"){let m=Vt[w.to],v=(R,I,F)=>Object.entries(R).filter(j=>j[1]).map(async([j])=>{let ct=ki(j);ct.scale.setScalar(1.8),r.add(ct),await Lt(ct,I.at(0,3,1),F.at(0,3,1),1,7),r.remove(ct)});ce("coin"),await Promise.all([...v(w.give,B,m),...v(w.get,m,B)])}else if(w.k==="spill")pt(B.at(5.9,.2,.5),13350026,14,3),await mt(.25);else if(w.k==="wild")await U(w);else if(w.k==="harvest")ce("cheer"),Vt.forEach(m=>pt(m.at(0,0,3),15775294,40,5,1.5)),await mt(.9);else if(w.k==="fair"){ce("cheer");for(let m of[13124666,4884180,15909194])pt(se(0,2.5,0),m,30,6,1.4);await mt(.8)}else if(w.k==="bag2")pt(se(0,2.6,0),8230836,40,5,1.3),ce("thud"),await mt(.6);else if(w.k==="over"){Xt.turn=w.p,ce("win");for(let m=0;m<9;m++)setTimeout(()=>{for(let v of[15909194,_n[w.p].c,16777215])pt(B.at(Jt(-4,4),Jt(-4,4),Jt(4,7)),v,30,6,1.8)},m*260);yt(B,B.g.localToWorld(B.nest.clone()),2.6,11),await mt(1.6)}}}async function it(w,N,B){let k=N.men.out.splice(-w.A),[m,v,R]=rt(N.i,B.i),I=B.at(0,6.4);ce("horn"),Ht(B.at(0,5),.8),await Promise.all(k.map((j,ct)=>{let Q=se(Jt(-.6,.6),0,Jt(-.6,.6)),H=[N.at(1.2,7.4),m,v,R,I].map(lt=>lt.clone().add(Q));return bt(j,[j.position.clone(),...H],8.5+ct*.2)})),ce("clash");for(let j=0;j<7;j++)pt(I.clone().add(se(Jt(-1,1),.7,Jt(-1,1))),j%2?16770984:14015974,9,3.5,.5),k.forEach(ct=>{ct.rotation.y+=Jt(-.7,.7),ct.position.x+=Jt(-.12,.12)}),await mt(.13);w.ok?(ce("cheer"),pt(I.clone().add(se(0,1.6,0)),_n[N.i].c,40,6,1.3),pt(I.clone().add(se(0,1.6,0)),15909194,24,6,1.3),k.forEach((j,ct)=>{if(w.loot[ct]){let Q=ki(w.loot[ct]);Q.position.set(0,.85,0),Q.scale.setScalar(1.2),j.add(Q)}})):(ce("fail"),Pe(I,24)),await mt(.35);let F=N.men.guard.length;await Promise.all(k.map((j,ct)=>bt(j,[j.position.clone(),R,v,m,Ne.guard(F+ct,N)],13))),k.forEach(j=>r.remove(j))}let yt=async(w,N,B,k=5)=>{let m=w.dr,v=m.position.clone(),R=Math.atan2(N.x-v.x,N.z-v.z);m.userData.fly=!0,await st(B,I=>{m.position.lerpVectors(v,N,_t(I)),m.position.y+=Math.sin(I*Math.PI)*k,Math.hypot(N.x-v.x,N.z-v.z)>.5?m.rotation.y+=Math.atan2(Math.sin(R-m.rotation.y),Math.cos(R-m.rotation.y))*.2:m.rotation.y+=.05}),m.userData.fly=!1};async function Ut(w,N,B){let k=B.at(0,5.5,5),m=B.at(2.6,1.4,.6);if(ce("roar"),Ht(B.at(0,2),.9),await yt(N,k,1.6,7),N.dr.userData.fly=!0,N.dr.rotation.y=Math.atan2(m.x-k.x,m.z-k.z),Ue(N,34,m),ce("fire"),await mt(.5),w.ok){he=.4;for(let v=0;v<12;v++)pt(m.clone().add(se(Jt(-1,1),0,Jt(-1,1))),[16734751,16753966][v%2],8,4,.8),zt(m.clone().add(se(Jt(-1,1),.8,Jt(-1,1))),4866880,1.1),await mt(.05)}else ce("fail"),pt(m.clone().add(se(0,2,0)),10473727,50,6),await mt(.4);await yt(N,N.g.localToWorld(N.nest.clone()),1.5,7),N.away=!1}async function U(w){let N=xu(3,1);N.scale.multiplyScalar(1.25),N.traverse(m=>{m.isMesh&&(m.material=m.material.clone(),m.material.color.set(5591114))}),r.add(N),ce("roar"),Ht(se(0,0,0),0);let B=new Set(w.hit.map(m=>m[0])),k=0;await st(4.4,m=>{let v=m*6.9-.3,R=se(Math.sin(v)*13,6+Math.sin(m*9)*.8+(m<.1?(1-m*10)*14:0)+(m>.9?(m-.9)*140:0),Math.cos(v)*13);N.rotation.y=v+1.57,N.position.copy(R),N.userData.anim(te,!0),Vt.forEach(I=>{if(B.has(I.i)&&Math.hypot(I.g.position.x-R.x,I.g.position.z-R.z)<3.5&&te>k){k=te+.09;let F=I.at(5.9,.2,.4);Bt(R.clone(),F.clone().sub(R).multiplyScalar(1.6),16742954,.8,.6,0),pt(F,16753966,6,3,.6)}})}),r.remove(N)}let J=null,ut=0,gt=-99,St=!0,Tt=()=>{let w=a.aspect,N=w<.8?66:w<1.3?54:47;return{t:se(0,0,0),p:se(Math.sin(Dn[ut]+.22)*N*.78,N*.66,Math.cos(Dn[ut]+.22)*N*.78)}};o.addEventListener("start",()=>{J=null,gt=te,St=!1});function Ht(w,N=.6){if(te-gt<7)return;let B=Tt();J={t:B.t.lerp(w,N*.7),p:B.p.multiplyScalar(1-N*.3).add(w.clone().multiplyScalar(N*.35))}}function ft(w){if(St=!1,gt=te,w<0||!Vt[w]){J=Tt();return}let N=Os(w),B=a.aspect<.8?40:22,k=Dn[w]+(a.aspect<.8?.25:.5);J={t:N.clone(),p:N.clone().add(se(Math.sin(k+Math.PI)*B*.72,B*.78,Math.cos(k+Math.PI)*B*.72))}}let ne=0,Ot=0;function Ct(){let w=innerWidth,N=innerHeight;i.setSize(w,N,!1),a.aspect=w/N,a.setViewOffset(w,N,Ot/2,ne/2,w,N),a.updateProjectionMatrix(),Rt.material.uniforms.k.value=N*s*1.45}addEventListener("resize",()=>{Ct(),(St||te-gt>7)&&(J=Tt())}),Ct();{let w=Tt();a.position.copy(w.p).multiplyScalar(1.12)}let ie=new Ba,ze=new ht,rn=null,$r=()=>{},Vi=()=>{};n.addEventListener("pointerdown",w=>{rn=[w.clientX,w.clientY,performance.now()]}),n.addEventListener("pointerup",w=>{if(!rn||Math.hypot(w.clientX-rn[0],w.clientY-rn[1])>9||performance.now()-rn[2]>500)return;ze.set(w.clientX/innerWidth*2-1,1-w.clientY/innerHeight*2),ie.setFromCamera(ze,a);for(let B of ie.intersectObjects(r.children,!0)){if(B.object===Rt)continue;let k=B.object.userData.root;if(k?.userData.toy){ds(k.userData.toy),Vi(k.userData.toy);return}if(B.object.userData.pick){$r(B.object.userData.pick);return}if(B.object!==f){let m=qr(w.clientX,w.clientY);m&&(ds(m),Vi(m));return}}let N=qr(w.clientX,w.clientY);N?(ds(N),Vi(N)):(ie.ray.intersectPlane(new yn(se(0,1,0),-zr),Si),Si.length()<42&&(pt(Si,13496053,12,2.4,.5),ce("drop")))});let Si=se(0,0,0);function qr(w,N){let B=null,k=26;return r.traverse(m=>{if(!m.userData.toy)return;m.getWorldPosition(Si).project(a);let v=Math.hypot((Si.x+1)/2*innerWidth-w,(1-Si.y)/2*innerHeight-N);Si.z<1&&v<k&&(k=v,B=m.userData.toy)}),B}let ds=w=>{Object.hasOwn(E,w)&&E[w]()},hn=new xe(new ei(6.9,.09,6,72),new Ii({color:16767352,transparent:!0}));hn.rotation.x=Math.PI/2,hn.visible=!1,r.add(hn);let Yr=[0,1].map(()=>{let w=new Cs(16747066,0,9,1.6);return r.add(w),w}),Hs=300,fs=new Zt,$n=new Zt,Zr=performance.now(),Hi=0,Wi=0,co=Hs*.22,Ws=se(0,0,0);function ho(w){let N=Math.min(.5,(w-Zr)/1e3);Zr=w;let B=Math.min(.1,N);te+=B;let k=te;for(let H of Gt)H.t=Math.min(1,H.t+N*re/H.d),H.f(H.t),H.t>=1&&(Gt.delete(H),H.r());let m=(co+k)/Hs%1,v=Math.sin(m*6.283),R=m*6.283,I=qe(v,-.12,.3),F=1-qe(Math.abs(v),.05,.45),j=Math.cos(R)*46,ct=Math.max(.34,Math.abs(v))*58;c.position.set(v>0?j:-j,ct,24),c.intensity=zn(.75,3.1,I)*qe(Math.abs(v),0,.1)+.12,c.color.copy(fs.set(10336511).lerp($n.set(16773596),I).lerp($n.set(16754016),F*.65*I)),h.intensity=zn(.42,.95,I),h.color.copy(fs.set(6191288).lerp($n.set(13625077),I)),r.environmentIntensity=zn(.16,.4,I),r.background.copy(fs.set(1450047).lerp($n.set(10472412),I).lerp($n.set(15309420),F*.5)),Ec.color.copy(fs.set(2759704).lerp($n.set(7030060),I));for(let H of C)H.w.userData.blades.rotation.z+=B*.8;u.offset.set(k*.008,k*.011);for(let H of y)H(k,B);for(let H of W){H.wave=Math.max(0,H.wave-B);let lt=H.tx-H.o.position.x,xt=H.tz-H.o.position.z,$t=Math.hypot(lt,xt);if(H.init||(H.init=1,H.o.position.set(H.cx+Math.sin(H.a)*H.r*.7,H.y,H.cz+Math.cos(H.a)*H.r*.7)),H.wave>0)H.o.position.y=H.y+Math.abs(Math.sin(H.wave*10))*.28,H.o.rotation.y+=B*7,H.o.userData.walk(k,!1);else if($t<.12){if(H.w-=B,H.o.userData.walk(k,!1),H.w<0){H.a=Jt(0,6.28);let Dt=H.r*Jt(.4,1);H.tx=H.cx+Math.sin(H.a)*Dt,H.tz=H.cz+Math.cos(H.a)*Dt,H.w=Jt(.5,4)}}else H.o.position.x+=lt/$t*B*.7,H.o.position.z+=xt/$t*B*.7,H.o.position.y=H.y,H.o.rotation.y=Math.atan2(lt,xt),H.o.userData.walk(k*.6,!0)}et.forEach((H,lt)=>{let xt=lt<6?0:1,$t=k*(.13+xt*.03)+xt*3,Dt=lt%6-2.5;H.position.set(Math.sin($t+Math.abs(Dt)*-.03)*(19+xt*11+Dt*.9),8.5+xt*2+Math.sin(k+lt)*.3,Math.cos($t+Math.abs(Dt)*-.03)*(19+xt*11+Dt*.9)),H.rotation.y=$t+1.57,H.scale.set(.55,Math.sin(k*9+lt)*.9,.55)}),Y.forEach((H,lt)=>{let xt=k*.012+lt*1.26;H.position.set(Math.sin(xt)*(33+lt%2*4),7.5+lt%3*1.4,Math.cos(xt)*(33+lt%2*4)),H.rotation.y=xt}),Vt.forEach((H,lt)=>{H.flag.userData.anim(k+lt),H.dr?.userData.anim(k+lt*1.7,H.dr.userData.fly);for(let xt of H.workers)xt.userData.walk(k,te-(xt.userData.moving??-9)<.06);for(let xt of["guard","out"])for(let $t of H.men[xt])$t.userData.walk(k+$t.id,te-($t.userData.moving??-9)<.06);H.fire&&H.men.out.length&&Math.random()<.35&&Bt(H.fire,se(Jt(-.2,.2),Jt(1,1.8),Jt(-.2,.2)),Math.random()<.5?16742954:16760906,Jt(.15,.32),.5,-1)});let Q=Vt.filter(H=>H.fire&&H.men.out.length);Yr.forEach((H,lt)=>{let xt=Q[lt];H.intensity=xt?9+Math.sin(k*17+lt)*2.5:0,xt&&(H.position.copy(xt.fire).y+=.7)}),O.forEach((H,lt)=>{H.rotation.y=k*.5+lt,H.position.y=1.5+Math.sin(k*1.6+lt)*.05}),Xt&&Vt[Xt.turn]?(hn.visible=!0,hn.position.copy(Vt[Xt.turn].g.position).y+=.12,hn.material.opacity=.55+Math.sin(k*3)*.3,hn.material.color.set(_n[Xt.turn].css)):hn.visible=!1;for(let H=0;H<at;H++){let lt=jt[H];if(lt.l<=0){It[H]&&(It[H]=0);continue}lt.l-=B,lt.v.y-=lt.g*B,ot[H*3]+=lt.v.x*B,ot[H*3+1]+=lt.v.y*B,ot[H*3+2]+=lt.v.z*B,It[H]=lt.s*Math.min(1,lt.l/lt.m*2)}if(K.attributes.position.needsUpdate=K.attributes.size.needsUpdate=K.attributes.color.needsUpdate=!0,J){let H=e?1:1-Math.exp(-B*2.6);a.position.lerp(J.p,H),o.target.lerp(J.t,H),a.position.distanceTo(J.p)<.15&&(J=null)}else if(St&&!e){let H=.035*B,lt=a.position.x,xt=a.position.z;a.position.x=lt*Math.cos(H)+xt*Math.sin(H),a.position.z=xt*Math.cos(H)-lt*Math.sin(H)}o.update(),he=e?0:Math.max(0,he-B),Ws.set(Jt(-1,1),Jt(-1,1),0).multiplyScalar(he*.35),a.position.add(Ws),i.render(r,a),a.position.sub(Ws),N<.25&&++Wi>40&&(Hi=Hi*.96+N*.04,Hi>.034&&s>.8&&(s=Math.max(.8,s*.8),i.setPixelRatio(s),Ct(),s<1.1&&c.shadow.mapSize.x>1024&&(c.shadow.mapSize.setScalar(1024),c.shadow.map?.dispose(),c.shadow.map=null),Wi=-40,Hi=.02))}return i.setAnimationLoop(ho),{sync:dt,play:nt,focus:ft,poke:ds,reset:q,follow:Ht,kpos:Os,set speed(w){re=w},set seat(w){ut=w,J=Tt(),St=!1,gt=-99},overview(){J=Tt(),gt=-99},idle(){St=!0,J=Tt()},set onPick(w){$r=w},set onToy(w){Vi=w},inset(w,N){w===Ot&&N===ne||(Ot=w,ne=N,Ct())},set day(w){co=Hs*w-te},info:()=>({...i.info.render,pr:s,slow:Hi}),cam:a,ctl:o}}var Ep="https://enhqzgjqqyubgfysnjib.supabase.co",Hv="sb_publishable_w3aqbIxj_ECmMOUhANPebw_thGqD9o1";async function Cc(n){let t;try{t=await fetch(Ep+"/functions/v1/dragons",{method:"POST",body:JSON.stringify(n),signal:AbortSignal.timeout(15e3)})}catch{throw new Error("\u05D0\u05D9\u05DF \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E9\u05E8\u05EA. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8 \u05D5\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1")}let e=await t.json().catch(()=>({error:"\u05EA\u05E7\u05DC\u05D4 \u05D1\u05E9\u05E8\u05EA"}));if(!t.ok)throw new Error(e.error||"\u05EA\u05E7\u05DC\u05D4 \u05D1\u05E9\u05E8\u05EA");return e}function Rp(n,t,e){let i="realtime:dk-"+n,s,r=0,a,o=!1,l=0,c=(d,u,f=i)=>{s?.readyState===1&&s.send(JSON.stringify({topic:f,event:d,payload:u,ref:String(++r),join_ref:"1"}))},h=()=>{o||(s=new WebSocket(`${Ep.replace("https","wss")}/realtime/v1/websocket?apikey=${Hv}&vsn=1.0.0`),s.onopen=()=>{l=0,c("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},private:!1}}),clearInterval(a),a=setInterval(()=>c("heartbeat",{},"phoenix"),25e3),e()},s.onmessage=d=>{let u=JSON.parse(d.data);u.event==="broadcast"&&t(u.payload.event,u.payload.payload||{})},s.onclose=()=>{clearInterval(a),o||setTimeout(h,Math.min(15e3,800*2**l++))})};return h(),{send:(d,u)=>c("broadcast",{type:"broadcast",event:d,payload:u}),close:()=>{o=!0,clearInterval(a),s?.close()}}}var ai=n=>document.querySelector(n),Vs=ai("#ui"),Le=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),We={wood:"\u05E2\u05E5",stone:"\u05D0\u05D1\u05DF",iron:"\u05D1\u05E8\u05D6\u05DC",food:"\u05DE\u05D6\u05D5\u05DF"},Xr={warehouse:"\u05DE\u05D7\u05E1\u05DF",mine:"\u05DE\u05DB\u05E8\u05D4",market:"\u05E9\u05D5\u05E7",academy:"\u05D0\u05E7\u05D3\u05DE\u05D9\u05D4",treasury:"\u05D1\u05D9\u05EA \u05D0\u05D5\u05E6\u05E8",citadel:"\u05DE\u05E6\u05D5\u05D3\u05D4"},Au=["\u05D1\u05D9\u05E6\u05D4","\u05D3\u05E8\u05E7\u05D5\u05DF \u05E6\u05E2\u05D9\u05E8","\u05D3\u05E8\u05E7\u05D5\u05DF \u05D1\u05D5\u05D2\u05E8","\u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05D2\u05D3\u05D9"],Wv={army:"3 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD",dragon:"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E6\u05E2\u05D9\u05E8",building:"\u05DE\u05D1\u05E0\u05D4 \u05D1\u05E8\u05DE\u05D4 2"},Eu={easy:"\u05E7\u05DC",mid:"\u05D1\u05D9\u05E0\u05D5\u05E0\u05D9",hard:"\u05E7\u05E9\u05D4"},ro=[,["\u05D2\u05E9\u05E8 \u05E2\u05E5 \u05E2\u05DC \u05D4\u05E0\u05D7\u05DC","\u05D8\u05D7\u05E0\u05EA \u05E7\u05DE\u05D7","\u05D1\u05D0\u05E8 \u05DC\u05DB\u05E4\u05E8","\u05D2\u05D3\u05E8 \u05DC\u05E2\u05D3\u05E8","\u05E1\u05DB\u05DB\u05EA \u05D3\u05D9\u05D9\u05D2\u05D9\u05DD","\u05E8\u05E4\u05EA \u05D7\u05DC\u05D1","\u05E9\u05D1\u05D9\u05DC \u05DC\u05D9\u05E2\u05E8","\u05EA\u05E0\u05D5\u05E8 \u05DC\u05D7\u05DD"],["\u05D3\u05E8\u05DA \u05D0\u05D1\u05DF \u05DC\u05E2\u05D9\u05E8","\u05E0\u05DE\u05DC \u05D3\u05D9\u05D9\u05D2\u05D9\u05DD","\u05DE\u05D2\u05D3\u05DC \u05E9\u05E2\u05D5\u05DF","\u05D0\u05DB\u05E1\u05E0\u05D9\u05D4 \u05DC\u05E1\u05D5\u05D7\u05E8\u05D9\u05DD","\u05D1\u05D9\u05EA \u05DE\u05E8\u05D7\u05E5","\u05D2\u05E9\u05E8 \u05D0\u05D1\u05DF","\u05D7\u05D5\u05DE\u05EA \u05D4\u05DB\u05E4\u05E8","\u05DE\u05E7\u05D3\u05E9 \u05D4\u05DB\u05E4\u05E8"],["\u05E9\u05E2\u05E8 \u05D4\u05DE\u05DE\u05DC\u05DB\u05D4","\u05DE\u05D1\u05E6\u05E8 \u05D4\u05D4\u05E8\u05D9\u05DD","\u05DE\u05DB\u05E8\u05D4 \u05D4\u05DB\u05E1\u05E3","\u05D7\u05D2\u05D9\u05D2\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD","\u05E1\u05D5\u05DC\u05DC\u05EA \u05D4\u05D7\u05D5\u05E3","\u05D4\u05D9\u05DB\u05DC \u05D4\u05D0\u05D1\u05D9\u05E8\u05D9\u05DD","\u05DE\u05D2\u05D3\u05DC \u05D4\u05E7\u05D5\u05E1\u05DD","\u05D0\u05D5\u05DC\u05DD \u05D4\u05DB\u05EA\u05E8"]],Cp=(n,t)=>({warehouse:`\u05E9\u05D5\u05DE\u05E8 ${Et.wh[t]} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05DE\u05E4\u05E0\u05D9 \u05D2\u05E0\u05D1\u05D9\u05DD`,mine:["","\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3 \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8","2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8","2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8, \u05D2\u05DD \u05D1\u05E8\u05D6\u05DC"][t],market:`${[0,3,2,1][t]} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D4\u05D5\u05E4\u05DB\u05D9\u05DD \u05DC\u05DE\u05D6\u05D5\u05DF`,academy:["","\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4","\u05DE\u05D1\u05E0\u05D9\u05DD \u05D6\u05D5\u05DC\u05D9\u05DD \u05D1\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3","\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D9\u05DE\u05D4"][t],treasury:`\u05E2\u05D5\u05D3 ${t} \u05D6\u05D4\u05D1 \u05E2\u05DC \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4`,citadel:`${Et.citadelVp[t]} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA`})[n],Xv={wood:'<g fill="#b87a42" stroke="#6b3f1c" stroke-width="1.4"><rect x="3" y="14" width="20" height="7" rx="3.5"/><rect x="9" y="6" width="20" height="7" rx="3.5"/></g><g fill="#e9c592" stroke="#6b3f1c"><circle cx="6.5" cy="17.5" r="2.4"/><circle cx="12.5" cy="9.5" r="2.4"/></g>',stone:'<path d="M4 21l4-10 8-4 7 4 5 10z" fill="#a9b1b7" stroke="#59646b" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 11l6 3 9-3M14 14l1 7" fill="none" stroke="#59646b" stroke-width="1.2"/>',iron:'<g stroke="#38506b" stroke-width="1.4" stroke-linejoin="round"><path d="M3 21l3-7h9l3 7z" fill="#7f9fc2"/><path d="M15 21l3-7h8l3 7z" fill="#6d8db1"/><path d="M9 13l3-7h9l3 7z" fill="#a5c1de"/></g>',food:'<path d="M3 17c0-7 6-10 13-10s13 3 13 10c0 3-2 4-4 4H7c-2 0-4-1-4-4z" fill="#e2a440" stroke="#85540f" stroke-width="1.4"/><path d="M11 9l-2 6M17 8l-1 7M23 10l0 6" stroke="#fbe3a8" stroke-width="2" stroke-linecap="round"/>',gold:'<circle cx="16" cy="14" r="10" fill="#e6b450" stroke="#85590f" stroke-width="1.6"/><circle cx="16" cy="14" r="6.4" fill="none" stroke="#85590f" stroke-width="1.3"/>'},ao=n=>`<svg viewBox="0 0 32 28" role="img" aria-label="${We[n]||"\u05D6\u05D4\u05D1"}">${Xv[n]}</svg>`,$v={market:'<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',build:'<path d="M4 20V9l3-2 3 2v3h4V9l3-2 3 2v11zM10 20v-4h4v4"/>',quest:'<path d="M6 3h11a3 3 0 013 3v1h-4M6 3a3 3 0 00-2 3v12a3 3 0 003 3h8a3 3 0 003-3v-1M8 8h5M8 12h6M8 16h4"/>',dragon:'<path d="M4 19c4 0 5-4 5-7 0-4 3-7 8-7l3 4-4 2c3 3 1 9-5 9M9 12L4 6l1 7"/>',army:'<path d="M5 4l10 10M15 14l3-1M14 15l-1 3M19 4L9 14M9 14l-3-1M10 15l1 3M15 15l4 4M9 15l-4 4"/>',trade:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',on:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.500a8 8 0 010 11"/>',off:'<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>',help:'<path d="M9 9a3 3 0 116 0c0 2-3 2.500-3 5M12 17.500v.5"/><circle cx="12" cy="12" r="9.500"/>',map:'<path d="M3 11l9-7 9 7M6 9v10h12V9"/>',exit:'<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>',fast:'<path d="M4 5l8 7-8 7zM12 5l8 7-8 7z"/>'},io=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$v[n]}</svg>`,Up=n=>`<svg class="shield" viewBox="0 0 24 28" aria-hidden="true"><path d="M2 2h20v12c0 7-5 10-10 13C7 24 2 21 2 14z" fill="${_n[n].css}" stroke="#fff8" stroke-width="1.5"/><path d="${["M8 20V9h2v2h1V9h2v2h1V9h2v11z","M12 20v-5M12 6a4 4 0 014 5 3 3 0 01-4 4 3 3 0 01-4-4 4 4 0 014-5z","M5 10c4 0 6 3 7 5 1-2 3-5 7-5-2 5-4 8-7 9-3-1-5-4-7-9z","M8 20c0-4 1-5 2-6l-3-1c1-4 4-6 7-6l1-2 1 3c2 3 2 8 1 12z"][n]}" fill="#fff" stroke="#fff" stroke-width="1.4"/></svg>`,Su=location.hash==="#test2"?"b-":"",Ln={get:n=>{try{return JSON.parse(localStorage.getItem(Su+n))}catch{return null}},set:(n,t)=>{try{t==null?localStorage.removeItem(Su+n):localStorage.setItem(Su+n,JSON.stringify(t))}catch{}}},Gi=(n,t)=>`<span class="cost">${Se.filter(e=>t[e]).map(e=>`<span class="${n&&n.res[e]<t[e]?"miss":""}" ${n&&n.res[e]<t[e]?`title="\u05D7\u05E1\u05E8 ${t[e]-n.res[e]}"`:""}>${ao(e)}${t[e]}</span>`).join("")}</span>`,Pp,us=n=>{let t=ai("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Pp),Pp=setTimeout(()=>t.classList.remove("on"),2600)},qv=()=>{let n=()=>{};return{sync:n,play:()=>new Promise(t=>setTimeout(t,500)),focus:n,poke:n,reset:n,overview:n,idle:n,inset:n}},Ce;try{Ce=Ap(ai("#c"))}catch(n){console.warn(n),Ce=qv(),document.body.classList.add("flat")}var D={scr:"home",name:Ln.get("dk-name")||"",mode:"full",level:"mid",n:3,st:null,shown:null,me:0,seen:0,busy:!1,wait:!1,tab:null,sel:[],blind:0,qty:{recruit:1,out:1},tgt:-1,log:[],room:null,ch:null,tip:null,help:!1,fast:!1,give:{},get:{},tr:{give:"wood",get:"stone"}},Dc=()=>!!D.room,lo=()=>D.shown.players[D.me],Wr=()=>D.shown&&!D.shown.over&&D.shown.turn===D.me&&!D.busy&&!D.wait,ks=n=>n===D.me?"\u05D0\u05EA\u05D4":D.shown.players[n].name,Ip=n=>n===1?"\u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3":`${n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD`,Gs=n=>{let t={};return n.forEach(e=>t[e]=(t[e]||0)+1),Object.entries(t).map(([e,i])=>i>1?`${i} ${We[e]}`:We[e]).join(" \u05D5")},Dp=n=>Gs(Se.flatMap(t=>Array(n[t]||0).fill(t)));function Lp(n){let t=n.p===D.me,e=n.p!=null?Le(ks(n.p)):"",i=(s,r)=>`${e}: ${t?s:r||s}`;switch(n.k){case"turn":return`${t?"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA":"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC "+e}${n.got.length?`, \u05E0\u05DB\u05E0\u05E1\u05D5 ${Gs(n.got)}`:""}`;case"take":return i(`\u05DC\u05E7\u05D9\u05D7\u05EA ${Gs(n.res)}${n.blind?" \u05DE\u05D4\u05E9\u05E7":""}`);case"build":return i(n.l===1?`\u05E0\u05D1\u05E0\u05D4 ${Xr[n.id]}`:`${Xr[n.id]} \u05E2\u05DC\u05D4 \u05DC\u05E8\u05DE\u05D4 ${n.l}`);case"buy":return i(`\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D7\u05D3\u05E9\u05D4, ${ro[n.m.tier][n.m.n]}`);case"complete":return i(`\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4 "${ro[n.m.tier][n.m.n]}"${n.vp?`, ${n.vp} \u05E0\u05E7\u05F3`:""}`);case"feed":return i(`\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D2\u05D3\u05DC! \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D4\u05D5\u05D0 ${Au[n.l]}`);case"recruit":return i(n.n===1?"\u05D2\u05D5\u05D9\u05E1 \u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3":`\u05D2\u05D5\u05D9\u05E1\u05D5 ${n.n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD`);case"out":return i(n.n===1?"\u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3 \u05D9\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4":`${n.n} \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05E6\u05D0\u05D5 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4`);case"back":return i("\u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D7\u05D6\u05E8\u05D5 \u05D4\u05D1\u05D9\u05EA\u05D4");case"starve":return i("\u05D0\u05D9\u05DF \u05DE\u05D6\u05D5\u05DF, \u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D7\u05D6\u05E8\u05D5 \u05D4\u05D1\u05D9\u05EA\u05D4");case"attack":return n.ok?`${e} \u05E0\u05D9\u05E6\u05D7 \u05D0\u05EA ${Le(ks(n.to))} (${n.A} \u05DE\u05D5\u05DC ${n.D})${n.flag?", \u05D3\u05D2\u05DC!":""}${n.loot.length?` \u05E9\u05DC\u05DC: ${Gs(n.loot)}`:""}`:`${Le(ks(n.to))} \u05D4\u05D3\u05E3 \u05D0\u05EA ${e} (${n.A} \u05DE\u05D5\u05DC ${n.D})`;case"dout":return i("\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D9\u05E6\u05D0 \u05DC\u05E9\u05D7\u05E8 \u05DC\u05D8\u05E8\u05E3");case"dattack":return n.ok?`\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E9\u05DC ${e} \u05EA\u05E7\u05E3 \u05D0\u05EA ${Le(ks(n.to))}${n.burn.length?` \u05D5\u05E9\u05E8\u05E3 ${Gs(n.burn)}`:""}`:`${Le(ks(n.to))} \u05D4\u05D3\u05E3 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05E9\u05DC ${e}`;case"heal":return i("\u05D7\u05D9\u05D9\u05DC \u05D4\u05D7\u05DC\u05D9\u05DD");case"bank":return i(`3 ${We[n.give]} \u05D4\u05D5\u05D7\u05DC\u05E4\u05D5 \u05D1${We[n.get]}`);case"gold":return i(`2 ${We[n.give]} \u05D4\u05E4\u05DB\u05D5 \u05DC\u05D6\u05D4\u05D1`);case"food":return i(`\u05E0\u05E7\u05E0\u05D5 ${n.n} \u05DE\u05D6\u05D5\u05DF`);case"cook":return i(`${We[n.give]} \u05D4\u05E4\u05DA \u05DC\u05BE${n.n} \u05DE\u05D6\u05D5\u05DF`);case"offer":return i(`\u05DE\u05E6\u05D9\u05E2 ${Dp(n.give)} \u05EA\u05DE\u05D5\u05E8\u05EA ${Dp(n.get)}`);case"deal":return`${e} \u05D5${Le(ks(n.to))} \u05E1\u05D2\u05E8\u05D5 \u05E2\u05E1\u05E7\u05D4`;case"spill":return i(`\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD, ${Gs(n.res)} \u05D7\u05D6\u05E8\u05D5 \u05DC\u05E9\u05E7`);case"harvest":return"\u05D9\u05D5\u05DD \u05E7\u05E6\u05D9\u05E8: \u05DB\u05D5\u05DC\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05DE\u05D6\u05D5\u05DF";case"fair":return"\u05D9\u05E8\u05D9\u05D3: \u05DB\u05DC \u05D4\u05E9\u05D5\u05E7 \u05DE\u05EA\u05D7\u05DC\u05E3";case"bag2":return"\u05D4\u05E9\u05E7 \u05D4\u05E9\u05E0\u05D9 \u05E0\u05E4\u05EA\u05D7: \u05D9\u05D5\u05EA\u05E8 \u05D1\u05E8\u05D6\u05DC, \u05D5\u05D2\u05DD \u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0";case"wild":return n.coop?n.hit.length?"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! \u05DC\u05D0 \u05D4\u05D9\u05D4 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05D6\u05D5\u05DF, \u05D5\u05D4\u05D5\u05D0 \u05DC\u05E7\u05D7 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD":"\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! \u05D4\u05D0\u05DB\u05DC\u05EA\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D9\u05D7\u05D3 \u05D5\u05D4\u05D5\u05D0 \u05E2\u05E3 \u05DE\u05E9\u05DD":`\u05D3\u05E8\u05E7\u05D5\u05DF \u05E4\u05E8\u05D0! ${n.hit.length?"\u05E0\u05E4\u05D2\u05E2\u05D5: "+n.hit.map(s=>Le(ks(s[0]))).join(", "):"\u05DB\u05D5\u05DC\u05DD \u05DE\u05D5\u05D2\u05E0\u05D9\u05DD"}`;case"over":return`${e} ${t?"\u05E0\u05D9\u05E6\u05D7\u05EA!":"\u05E0\u05D9\u05E6\u05D7 \u05D1\u05DE\u05E9\u05D7\u05E7"}`;default:return""}}var so=null,Ru=!1;function Pu(n){so=n,Ru||Yv()}async function Yv(){for(Ru=!0,D.busy=!0;so;){let n=so;so=null,n.seq<D.seen&&(D.seen=0,Ce.reset(),D.log=[]);let t=n.evs.filter(s=>s.s>D.seen),e=!D.shown||D.scr!=="game"||document.hidden||t.length&&t[0].s>D.seen+1;if(D.scr!=="game"&&(D.scr="game",Ce.seat=D.me),D.shown||(D.shown=n,Ce.sync(n)),e)t.forEach(s=>{let r=Lp(s);r&&D.log.unshift(r)});else{Ce.speed=(D.fast?3:1.25)*(t.length>24?1.6:1),t.some(r=>r.p!=null&&r.p!==D.me&&r.k!=="turn")&&Ce.overview(),An();for(let r of t){let a=Lp(r);if(a){D.log.unshift(a);let o=ai(".say");o&&(o.innerHTML=a)}await Promise.race([Ce.play(r,n).catch(console.error),new Promise(o=>setTimeout(o,9e3))])}}D.log.length=Math.min(D.log.length,60),D.seen=n.seq;let i=D.shown.turn;D.shown=n,Ce.sync(n),!n.over&&n.turn===D.me&&(i!==D.me||e)&&(ce("turn"),D.sel=[],D.blind=0)}Ru=!1,D.busy=!1,An()}async function He(n,t){if(kr(),!D.wait){if(D.tip=null,!Dc()){let e=ci(D.st,D.me,n);if(e){us(e);return}Oc(D.st),D.sel=[],D.blind=0,Ln.set("dk-local",D.st),n.t==="prefs"?(D.shown=structuredClone(Kr(D.st)),Ce.sync(D.shown),An()):Pu(structuredClone(Kr(D.st)));return}D.wait=!0,t||An();try{let e=await Cc({a:"move",code:D.room.code,token:D.room.token,m:n});D.wait=!1,D.sel=[],D.blind=0,Lc(e),n.t==="prefs"&&(D.shown=e.state,Ce.sync(e.state),An())}catch(e){D.wait=!1,us(e.message),oo(),An()}}}function Lc(n){!D.room||n.v<D.room.v||(D.room.v=n.v,D.room.idle=Date.now()-(n.idle||0),!n.same&&(D.room.seats=n.seats,D.room.mode=n.mode,D.me=Math.max(0,n.me),D.room.in=n.me>=0,n.state?Pu(n.state):(D.scr="lobby",An())))}var wu=!1;async function oo(){if(!(!D.room||wu)){wu=!0;try{if(Lc(await Cc({a:"get",code:D.room.code,token:D.room.token,v:D.room.v})),D.scr==="game"){let n=ai("#nudge");n&&(n.hidden=!Fp())}}catch(n){n.message==="\u05D4\u05D7\u05D3\u05E8 \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0"&&(us(n.message),Op())}wu=!1}}var Fp=()=>Dc()&&D.shown&&!D.shown.over&&D.shown.turn!==D.me&&Date.now()-D.room.idle>62e3;setInterval(()=>{D.room&&!document.hidden&&oo()},9e3);document.addEventListener("visibilitychange",()=>{document.hidden||oo()});function Np(n,t){D.room={code:n.code,token:t,v:0,seats:n.seats,mode:n.mode,idle:Date.now(),in:n.me>=0},Ln.set("dk-room-"+n.code,t),Ln.set("dk-last",n.code),history.replaceState(null,"","?room="+n.code+location.hash),D.shown=null,D.seen=0,D.log=[],D.ch?.close(),D.ch=Rp(n.code,(e,i)=>{e==="v"?i.v<=D.room?.v||oo():e==="toy"&&Ce.poke(String(i.id))},oo),Lc(n)}var Cu=async(n,t)=>{kr(),t&&(t.disabled=!0);try{return await Cc(n)}catch(e){return us(e.message),t&&(t.disabled=!1),null}};function Op(){D.ch?.close(),D.ch=null,D.room=null,D.st=D.shown=null,D.seen=0,D.tab=null,D.scr="home",so=null,history.replaceState(null,"",location.pathname),Ce.reset(),Ce.idle(),zp(),An()}var Hr=async(n,t={})=>{let e=await Cu({a:n,code:D.room.code,token:D.room.token,...t});e&&Lc(e)};Ce.onToy=n=>{kr(),D.ch&&D.ch.send("toy",{id:n})};Ce.onPick=n=>{D.scr==="game"&&(n.k!=null&&n.k!==D.me?(Ce.focus(n.k),D.peek=n.k,D.tab="peek"):(D.tab=n.tab,n.tab==="market"&&n.i!=null&&Wr()&&Bp(n.i)),An())};var Bp=n=>{D.sel=D.sel.includes(n)?D.sel.filter(t=>t!==n):[...D.sel,n].slice(-2),D.sel.length+D.blind>2&&(D.blind=2-D.sel.length)},Pc=(n,t,e)=>`<div class="seg" role="group">${Object.entries(t).map(([i,s])=>`<button data-set="${n}" data-v="${i}" aria-pressed="${String(e)===i}">${s}</button>`).join("")}</div>`;function Zv(){let n=new URLSearchParams(location.search).get("room"),t=Ln.get("dk-last"),e=Ln.get("dk-local");return`<main class="home"><h1>\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD</h1>${document.body.classList.contains("flat")?"<p>\u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05EA\u05E6\u05D5\u05D2\u05D4 \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3\u05D9\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D4\u05DC\u05D5\u05D7\u05D5\u05EA \u05D1\u05DC\u05D1\u05D3.</p>":""}<p>${n?"\u05D4\u05D5\u05D6\u05DE\u05E0\u05EA \u05DC\u05E9\u05D7\u05E7. \u05DB\u05EA\u05D5\u05D1 \u05D0\u05EA \u05D4\u05E9\u05DD \u05E9\u05DC\u05DA \u05D5\u05D4\u05D9\u05DB\u05E0\u05E1.":"\u05D1\u05D5\u05E0\u05D9\u05DD \u05DE\u05DE\u05DC\u05DB\u05D4, \u05DE\u05D2\u05D3\u05DC\u05D9\u05DD \u05D3\u05E8\u05E7\u05D5\u05DF, \u05D5\u05DE\u05E0\u05E1\u05D9\u05DD \u05DC\u05D4\u05E7\u05D3\u05D9\u05DD \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD."}</p>
  <label class="field">\u05D4\u05E9\u05DD \u05E9\u05DC\u05DA<input id="name" maxlength="14" autocomplete="nickname" value="${Le(D.name)}"></label>
  ${n?`<button class="btn go" data-do="join" data-code="${Le(n)}">\u05D4\u05D9\u05DB\u05E0\u05E1 \u05DC\u05D7\u05D3\u05E8 ${Le(n)}</button><button class="btn ghost" data-do="noinv">\u05DC\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9</button>`:D.scr==="solo"?`<div class="field">\u05DB\u05DE\u05D4 \u05D9\u05E8\u05D9\u05D1\u05D9\u05DD${Pc("n",{1:"\u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9\u05D9\u05DD",3:"\u05E9\u05DC\u05D5\u05E9\u05D4"},D.n)}</div><div class="field">\u05E8\u05DE\u05EA \u05D4\u05D9\u05E8\u05D9\u05D1\u05D9\u05DD${Pc("level",Eu,D.level)}</div><div class="field">\u05E1\u05D5\u05D2 \u05D4\u05DE\u05E9\u05D7\u05E7${Pc("mode",{full:"\u05DE\u05DC\u05D0",family:"\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9"},D.mode)}</div><p class="modeN">${Jv()}</p><button class="btn go" data-do="solo">\u05D4\u05EA\u05D7\u05DC \u05DC\u05E9\u05D7\u05E7</button><button class="btn ghost" data-do="home">\u05D7\u05D6\u05E8\u05D4</button>`:`<button class="btn go" data-do="create">\u05E4\u05EA\u05D7 \u05DE\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D7\u05D1\u05E8\u05D9\u05DD</button><div class="row"><button class="btn" data-do="gosolo">\u05E9\u05D7\u05E7 \u05DE\u05D5\u05DC \u05D4\u05DE\u05D7\u05E9\u05D1</button><button class="btn" data-do="askcode">\u05D4\u05E6\u05D8\u05E8\u05E3 \u05E2\u05DD \u05E7\u05D5\u05D3</button></div>${t&&Ln.get("dk-room-"+t)?`<button class="btn ghost" data-do="join" data-code="${Le(t)}">\u05D7\u05D6\u05D5\u05E8 \u05DC\u05D7\u05D3\u05E8 ${Le(t)}</button>`:""}${e&&!e.over?'<button class="btn ghost" data-do="resume">\u05D4\u05DE\u05E9\u05DA \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05E9\u05E9\u05DE\u05E8\u05EA</button>':""}`}</main>`}var Jv=()=>D.mode==="family"?"\u05D1\u05DC\u05D9 \u05E6\u05D1\u05D0 \u05D5\u05D1\u05DC\u05D9 \u05EA\u05E7\u05D9\u05E4\u05D5\u05EA, 4 \u05DE\u05D1\u05E0\u05D9\u05DD, \u05E2\u05D3 12 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DE\u05EA\u05D0\u05D9\u05DD \u05DE\u05D2\u05D9\u05DC 6.":"\u05DB\u05D5\u05DC\u05DC \u05E6\u05D1\u05D0, \u05EA\u05E7\u05D9\u05E4\u05D5\u05EA \u05D5\u05BE6 \u05DE\u05D1\u05E0\u05D9\u05DD, \u05E2\u05D3 15 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.";function Kv(){let n=D.room,t=D.me===0;return`<main class="home"><div class="field">\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D3\u05E8<div class="code">${Le(n.code)}</div></div><button class="btn go" data-do="share">\u05E9\u05DC\u05D7 \u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D7\u05D1\u05E8\u05D9\u05DD</button><div>${n.seats.map((e,i)=>`<div class="seat">${Up(i)}<b>${Le(e.name)}${i===D.me?" (\u05D0\u05EA\u05D4)":""}</b>${e.ai?`<span>\u05DE\u05D7\u05E9\u05D1, ${Eu[e.ai]}</span>`:""}${t&&i?`<button class="btn sm" data-do="kick" data-i="${i}" aria-label="\u05D4\u05E1\u05E8 \u05D0\u05EA ${Le(e.name)}">\u05D4\u05E1\u05E8</button>`:""}</div>`).join("")}</div>
  ${t?`${n.seats.length<4?`<div class="field">\u05D4\u05D5\u05E1\u05E3 \u05E9\u05D7\u05E7\u05DF \u05DE\u05D7\u05E9\u05D1<div class="row">${Object.entries(Eu).map(([e,i])=>`<button class="btn sm" data-do="ai" data-l="${e}">${i}</button>`).join("")}</div></div>`:""}<div class="field">\u05E1\u05D5\u05D2 \u05D4\u05DE\u05E9\u05D7\u05E7${Pc("rmode",{full:"\u05DE\u05DC\u05D0",family:"\u05DE\u05E9\u05E4\u05D7\u05EA\u05D9"},n.mode)}</div><button class="btn go" data-do="start" ${n.seats.length<2?"disabled":""}>${n.seats.length<2?"\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC\u05E9\u05D7\u05E7\u05DF \u05E0\u05D5\u05E1\u05E3":"\u05D4\u05EA\u05D7\u05DC \u05DC\u05E9\u05D7\u05E7"}</button>`:`<p>${n.in?`\u05DE\u05D7\u05DB\u05D9\u05DD \u05E9${Le(n.seats[0].name)} \u05D9\u05EA\u05D7\u05D9\u05DC \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7.`:"\u05D0\u05EA\u05D4 \u05E6\u05D5\u05E4\u05D4 \u05D1\u05D7\u05D3\u05E8 \u05D4\u05D6\u05D4."}</p>`}<button class="btn ghost" data-do="leave">\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D3\u05E8</button></main>`}function jv(){let n=D.shown,t=lo(),e=Wr()&&n.acts>0,i=l=>l?"":"disabled",s=(l,c)=>`<div class="hd"><h2>${l}</h2><button class="close" data-do="close" aria-label="\u05E1\u05D2\u05D5\u05E8">\xD7</button></div>${c?`<p class="note">${c}</p>`:""}`;if(D.tab==="market"){let l=D.sel.length+D.blind;return s("\u05E9\u05D5\u05E7","\u05D1\u05D7\u05E8 \u05E2\u05D3 2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DE\u05D4\u05E9\u05E7 \u05E9\u05D5\u05DC\u05E4\u05D9\u05DD \u05D1\u05D4\u05E4\u05EA\u05E2\u05D4.")+`<div class="mk">${n.market.map((c,h)=>`<button class="tok" data-do="pick" data-i="${h}" aria-pressed="${D.sel.includes(h)}" ${i(e)}>${ao(c)}${We[c]}</button>`).join("")}<button class="tok" data-do="blind" aria-pressed="${D.blind>0}" ${i(e)}><svg viewBox="0 0 32 28" aria-hidden="true"><path d="M11 4h10l-2 5c5 3 8 7 8 12 0 4-4 5-11 5S5 25 5 21C5 16 8 12 13 9z" fill="#a9683f" stroke="#5a3015" stroke-width="1.5"/></svg>\u05E9\u05E7${D.blind?" \xD7"+D.blind:""}</button></div><button class="btn go" data-do="take" ${i(e&&l)}>${l?`\u05E7\u05D7 ${l===1?"\u05DE\u05E9\u05D0\u05D1 \u05D0\u05D7\u05D3":"2 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}`:"\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}</button>`}if(D.tab==="build")return s("\u05D1\u05E0\u05D9\u05D9\u05D4",`\u05E8\u05DE\u05D4 3 \u05E9\u05D5\u05D5\u05D4 ${Et.l3vp} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05E9\u05DC\u05D5\u05E9\u05D4 \u05DE\u05D1\u05E0\u05D9\u05DD \u05D1\u05E8\u05DE\u05D4 3 \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E2\u05D5\u05D3 ${Et.l3set}.${En(t).buildings>=Et.trackCap?" <b>\u05D4\u05D2\u05E2\u05EA \u05DC\u05EA\u05E7\u05E8\u05D4: \u05DE\u05D1\u05E0\u05D9\u05DD \u05DC\u05D0 \u05D9\u05D5\u05E1\u05D9\u05E4\u05D5 \u05E2\u05D5\u05D3 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</b>":""}`)+`<div class="list">${Yn(n).map(l=>{let c=t.b[l],h=$i(t,l);return`<div class="it"><div class="t"><span>${Xr[l]}</span><span class="pips" role="img" aria-label="\u05E8\u05DE\u05D4 ${c} \u05DE\u05EA\u05D5\u05DA 3">${[1,2,3].map(d=>`<i class="${c>=d?"f":""}"></i>`).join("")}</span></div>${c?`<p class="note">\u05E2\u05DB\u05E9\u05D9\u05D5: ${Cp(l,c)}</p>`:""}${h?`<p class="note">${c?"\u05D0\u05D7\u05E8\u05D9 \u05E9\u05D3\u05E8\u05D5\u05D2":"\u05E0\u05D5\u05EA\u05DF"}: ${Cp(l,c+1)}</p><button class="btn" data-do="build" data-id="${l}" ${i(e&&dn(t,h))}>${c?"\u05E9\u05D3\u05E8\u05D2":"\u05D1\u05E0\u05D4"} ${Gi(t,h)}</button>`:'<p class="note"><b>\u05D4\u05D2\u05D9\u05E2 \u05DC\u05E9\u05D9\u05D0</b></p>'}</div>`}).join("")}</div>`;if(D.tab==="quest"){let l=(c,h,d)=>{let u=xs(t,c),f=Ys(t,c),g=t.hand.length>=qs(t);return`<div class="it t${c.tier}"><div class="t"><span>${ro[c.tier][c.n]}</span><span class="pts">${Et.mVp[c.tier]?`${Et.mVp[c.tier]} \u05E0\u05E7\u05F3`:""}</span></div><div>${Gi(d?t:null,u)}</div><p class="note">${Et.mGold[c.tier]?`\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${Et.mGold[c.tier]+t.b.treasury} \u05D6\u05D4\u05D1, \u05D5`:"\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD "}\u05D4\u05E0\u05D7\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4 \u05E2\u05DC ${We[c.sym]}.${c.req?` <b>\u05D3\u05D5\u05E8\u05E9 ${Wv[c.req]}${f?" (\u05D9\u05E9 \u05DC\u05DA)":""}.</b>`:""}</p>${d?`<button class="btn go" data-do="complete" data-i="${h}" ${i(e&&f&&dn(t,u))}>\u05D4\u05E9\u05DC\u05DD</button>`:`<button class="btn" data-do="buy" data-t="${c.tier}" data-i="${h}" ${i(e&&!g&&t.gold>=Et.price[c.tier])}>${g?"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05D1\u05D9\u05D3":`\u05E7\u05D7 \u05EA\u05DE\u05D5\u05E8\u05EA ${Et.price[c.tier]} \u05D6\u05D4\u05D1`}</button>`}</div>`};return s("\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA",`\u05D1\u05D9\u05D3 ${t.hand.length} \u05DE\u05EA\u05D5\u05DA ${qs(t)}. \u05E7\u05D5\u05E0\u05D9\u05DD \u05D1\u05D6\u05D4\u05D1, \u05D5\u05DE\u05E9\u05DC\u05D9\u05DE\u05D9\u05DD \u05E2\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD.${En(t).missions>=Et.trackCap?" <b>\u05D4\u05D2\u05E2\u05EA \u05DC\u05EA\u05E7\u05E8\u05D4: \u05DE\u05E9\u05D9\u05DE\u05D5\u05EA \u05DC\u05D0 \u05D9\u05D5\u05E1\u05D9\u05E4\u05D5 \u05E2\u05D5\u05D3 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</b>":""}`)+(t.hand.length?`<b>\u05D1\u05D9\u05D3 \u05E9\u05DC\u05DA</b><div class="list">${t.hand.map((c,h)=>l(c,h,!0)).join("")}</div>`:"")+[3,2,1].map(c=>`<b>${["","\u05E7\u05DC\u05D5\u05EA","\u05D1\u05D9\u05E0\u05D5\u05E0\u05D9\u05D5\u05EA","\u05E7\u05E9\u05D5\u05EA"][c]}</b><div class="list">${n.rows[c].map((h,d)=>l(h,d,!1)).join("")}</div>`).join("")}let r=n.players.map((l,c)=>c).filter(l=>l!==D.me&&n.shield!==l);r.includes(D.tgt)||(D.tgt=r[0]??-1);let a=`<select data-ch="tgt" aria-label="\u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3">${r.map(l=>`<option value="${l}" ${l===D.tgt?"selected":""}>${Le(n.players[l].name)}, \u05D4\u05D2\u05E0\u05D4 ${Rn(n.players[l])}, \u05DE\u05D5\u05DC \u05D3\u05E8\u05E7\u05D5\u05DF ${li(n.players[l])}</option>`).join("")||"<option>\u05DB\u05D5\u05DC\u05DD \u05DE\u05D5\u05D2\u05E0\u05D9\u05DD</option>"}</select>`,o=n.players[D.tgt];if(D.tab==="dragon"){let l=Zs(t);return s(Au[t.dragon],["\u05DE\u05D0\u05DB\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05D9\u05E6\u05D4 \u05D5\u05D4\u05D9\u05D0 \u05D1\u05D5\u05E7\u05E2\u05EA. \u05DB\u05DC \u05E9\u05DC\u05D1 \u05E9\u05D5\u05D5\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.","\u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D4\u05D1\u05D9\u05EA \u05DB\u05DE\u05D5 \u05D7\u05D9\u05D9\u05DC \u05D0\u05D7\u05D3.","\u05DE\u05D1\u05D9\u05D0 \u05DE\u05E9\u05D0\u05D1 \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8, \u05D5\u05D9\u05DB\u05D5\u05DC \u05DC\u05EA\u05E7\u05D5\u05E3.","\u05E9\u05D9\u05D0 \u05D4\u05DB\u05D5\u05D7. \u05E9\u05D5\u05E8\u05E3 3 \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05D1\u05EA\u05E7\u05D9\u05E4\u05D4."][t.dragon]+` \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D4\u05D5\u05D0 \u05E9\u05D5\u05D5\u05D4 ${Et.dragonVp[t.dragon]} \u05E0\u05E7\u05F3.`)+(l?`<button class="btn go" data-do="feed" ${i(e&&Js(t))}>\u05D4\u05D0\u05DB\u05DC ${Gi(t,l)}</button>${t.dragon===1?'<p class="note">\u05DC\u05E9\u05DC\u05D1 \u05D4\u05D1\u05D0 \u05E6\u05E8\u05D9\u05DA \u05D2\u05DD \u05DE\u05D1\u05E0\u05D4 \u05D0\u05D7\u05D3 \u05D1\u05E8\u05DE\u05D4 2.</p>':""}<p class="note">\u05D1\u05E9\u05DC\u05D1 \u05D4\u05D1\u05D0: ${Et.dragonVp[t.dragon+1]} \u05E0\u05E7\u05F3.</p>`:"")+(n.mode==="full"&&t.dragon>=2?t.dOut?`<div class="row">${a}</div><button class="btn war" data-do="dattack" ${i(e&&t.dReady&&o)}>${t.dReady?o?`\u05E9\u05DC\u05D7 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF (${t.dragon} \u05DE\u05D5\u05DC ${li(o)})`:"\u05D0\u05D9\u05DF \u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3":"\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D9\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0"}</button>`:`<button class="btn" data-do="dout" ${i(e&&t.res.food>=Et.dragonOut)}>\u05D4\u05D5\u05E6\u05D0 \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4, 3 \u05DE\u05D6\u05D5\u05DF</button><p class="note">\u05D4\u05D5\u05D0 \u05D9\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05E2\u05D3 \u05D0\u05D6 \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D4\u05D1\u05D9\u05EA.</p>`:"")}if(D.tab==="army"){let l=Math.min(t.pool,Math.floor(t.gold/Et.soldier)),c=D.qty;c.recruit=Math.max(1,Math.min(c.recruit,l||1)),c.out=Math.max(1,Math.min(c.out,t.guards||1));let h=(d,u)=>`<span class="stp"><button data-do="q" data-k="${d}" data-d="-1" aria-label="\u05E4\u05D7\u05D5\u05EA" ${i(c[d]>1)}>\u2212</button><b>${c[d]}</b><button data-do="q" data-k="${d}" data-d="1" aria-label="\u05D9\u05D5\u05EA\u05E8" ${i(c[d]<u)}>+</button></span>`;return s("\u05E6\u05D1\u05D0",`\u05EA\u05E7\u05D9\u05E4\u05D4 \u05DE\u05E6\u05DC\u05D9\u05D7\u05D4 \u05DB\u05E9\u05D9\u05E9 \u05DC\u05DA \u05D9\u05D5\u05EA\u05E8 \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05DE\u05D4\u05D4\u05D2\u05E0\u05D4. \u05D3\u05D2\u05DC \u05E9\u05D5\u05D5\u05D4 ${Et.flagVp} \u05E0\u05E7\u05F3, \u05E2\u05D3 ${Et.flagCap} \u05DE\u05DB\u05DC \u05D9\u05E8\u05D9\u05D1.${En(t).flags>=Et.trackCap?" <b>\u05D4\u05D2\u05E2\u05EA \u05DC\u05EA\u05E7\u05E8\u05D4: \u05D3\u05D2\u05DC\u05D9\u05DD \u05DC\u05D0 \u05D9\u05D5\u05E1\u05D9\u05E4\u05D5 \u05E2\u05D5\u05D3 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</b>":""}`)+`<div class="army"><div><b>${t.guards}</b>\u05E9\u05D5\u05DE\u05E8\u05D9\u05DD</div><div><b>${t.out}</b>\u05D1\u05D7\u05D5\u05E5</div><div><b>${t.hurt}</b>\u05E4\u05E6\u05D5\u05E2\u05D9\u05DD</div><div><b>${t.pool}</b>\u05D1\u05DE\u05D0\u05D2\u05E8</div></div><div class="row">${h("recruit",l)}<button class="btn" data-do="recruit" ${i(e&&l)}>\u05D2\u05D9\u05D9\u05E1, ${c.recruit*Et.soldier} \u05D6\u05D4\u05D1</button></div><div class="row">${h("out",t.guards)}<button class="btn" data-do="out" ${i(e&&t.guards)}>\u05D4\u05D5\u05E6\u05D0 \u05DE\u05D4\u05D7\u05D5\u05DE\u05D4</button>${t.out?`<button class="btn" data-do="back" ${i(e)}>\u05D4\u05D7\u05D6\u05E8</button>`:""}</div>${t.out?`<p class="note">\u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8: ${Jr(t.out)} \u05DE\u05D6\u05D5\u05DF \u05DC\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05D1\u05D7\u05D5\u05E5.</p><div class="row">${a}</div><button class="btn war" data-do="attack" ${i(e&&t.ready&&o)}>${t.ready?o?`\u05EA\u05E7\u05D5\u05E3 (${t.ready} \u05DE\u05D5\u05DC ${Rn(o)}${t.ready>Rn(o)?", \u05EA\u05E0\u05E6\u05D7":", \u05EA\u05E4\u05E1\u05D9\u05D3"})`:"\u05D0\u05D9\u05DF \u05D0\u05EA \u05DE\u05D9 \u05DC\u05EA\u05E7\u05D5\u05E3":"\u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0"}</button>`:'<p class="note">\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05D9\u05E6\u05D0\u05D5 \u05D4\u05D9\u05D5\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05EA\u05E7\u05D5\u05E3 \u05E8\u05E7 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05DB\u05D5\u05DC\u05DD \u05E8\u05D5\u05D0\u05D9\u05DD \u05D0\u05D5\u05EA\u05DD \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD.</p>'}${t.hurt?`<button class="btn" data-do="heal" ${i(Wr()&&t.res.food)}>\u05E8\u05E4\u05D0 \u05D7\u05D9\u05D9\u05DC, \u05DE\u05D6\u05D5\u05DF 1 (\u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D4)</button>`:""}`}if(D.tab==="trade"){let l=Wr()&&!n.traded,c=(u,f)=>`<select data-ch="${u}">${Se.map(g=>`<option value="${g}" ${g===f?"selected":""}>${We[g]}</option>`).join("")}</select>`,h=D.tr.give,d=(u,f)=>`<span class="cost">${ao(f)}</span><span class="stp"><button data-do="of" data-k="${u}" data-r="${f}" data-d="-1" aria-label="\u05E4\u05D7\u05D5\u05EA ${We[f]}" ${i(D[u][f])}>\u2212</button><b>${D[u][f]||0}</b><button data-do="of" data-k="${u}" data-r="${f}" data-d="1" aria-label="\u05D9\u05D5\u05EA\u05E8 ${We[f]}" ${i((D[u][f]||0)<(u==="give"?t.res[f]:6))}>+</button></span>`;return s("\u05E1\u05D7\u05E8",n.traded?"\u05DB\u05D1\u05E8 \u05E1\u05D7\u05E8\u05EA \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4.":"\u05E2\u05E1\u05E7\u05D4 \u05D0\u05D7\u05EA \u05D1\u05EA\u05D5\u05E8. \u05D4\u05D9\u05D0 \u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D4.")+`<div class="it"><b>\u05E2\u05DD \u05D4\u05D1\u05E0\u05E7</b><div class="row">\u05EA\u05DF ${c("trgive",h)} \u05E7\u05D1\u05DC ${c("trget",D.tr.get)}</div><button class="btn" data-do="bank" ${i(l&&t.res[h]>=3&&h!==D.tr.get)}>3 ${We[h]} \u05EA\u05DE\u05D5\u05E8\u05EA 1 ${We[D.tr.get]}</button><button class="btn" data-do="gold" ${i(l&&t.res[h]>=2&&t.gold<Et.goldCap)}>2 ${We[h]} \u05EA\u05DE\u05D5\u05E8\u05EA \u05D6\u05D4\u05D1</button>${qi(t)&&h!=="food"?`<button class="btn" data-do="cook" ${i(l&&t.res[h]>=qi(t))}>${qi(t)} ${We[h]} \u05EA\u05DE\u05D5\u05E8\u05EA \u05DE\u05D6\u05D5\u05DF, \u05E2\u05D3 3 \u05E4\u05E2\u05DE\u05D9\u05DD</button>`:""}<button class="btn" data-do="food" ${i(l&&t.gold)}>\u05D6\u05D4\u05D1 \u05EA\u05DE\u05D5\u05E8\u05EA ${fo(t)} \u05DE\u05D6\u05D5\u05DF</button></div><div class="it"><b>\u05E2\u05DD \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD</b><div class="row">\u05D0\u05E0\u05D9 \u05E0\u05D5\u05EA\u05DF</div><div class="row">${Se.map(u=>d("give",u)).join("")}</div><div class="row">\u05D0\u05E0\u05D9 \u05DE\u05E7\u05D1\u05DC</div><div class="row">${Se.map(u=>d("get",u)).join("")}</div><button class="btn go" data-do="offer" ${i(l&&Se.some(u=>D.give[u])&&Se.some(u=>D.get[u]))}>${n.offer?.p===D.me?"\u05D4\u05D4\u05E6\u05E2\u05D4 \u05E0\u05E9\u05DC\u05D7\u05D4":"\u05D4\u05E6\u05E2 \u05DC\u05DB\u05D5\u05DC\u05DD"}</button></div>`}if(D.tab==="peek"){let l=n.players[D.peek],c=En(l),{wh:h,yard:d}=Gn(l);return s(Le(l.name),`\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA ${c.missions}, \u05DE\u05D1\u05E0\u05D9\u05DD ${c.buildings}, \u05D3\u05E8\u05E7\u05D5\u05DF ${c.dragon}, \u05D3\u05D2\u05DC\u05D9\u05DD ${c.flags}.`)+`<div class="it"><b>${Au[l.dragon]}${l.dOut?", \u05D9\u05E6\u05D0 \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4":""}</b><p class="note">${n.mode==="full"?`${l.guards} \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD, ${l.out} \u05D1\u05D7\u05D5\u05E5. \u05D4\u05D2\u05E0\u05D4 ${Rn(l)}, \u05DE\u05D5\u05DC \u05D3\u05E8\u05E7\u05D5\u05DF ${li(l)}.${n.shield===D.peek?" <b>\u05DE\u05D5\u05D2\u05DF \u05DE\u05EA\u05E7\u05D9\u05E4\u05D4 \u05DB\u05E8\u05D2\u05E2.</b>":""}`:""}</p><div>\u05DE\u05D5\u05D2\u05DF \u05D1\u05DE\u05D7\u05E1\u05DF: ${Gi(null,h)}</div><div>\u05D1\u05D7\u05E6\u05E8: ${Gi(null,d)}</div><p class="note">${Yn(n).filter(u=>l.b[u]).map(u=>`${Xr[u]} ${l.b[u]}`).join(", ")}</p></div>`}if(D.tab==="mine"){let{wh:l,yard:c}=Gn(t),h=En(t);return s("\u05D4\u05DE\u05DE\u05DC\u05DB\u05D4 \u05E9\u05DC\u05DA",`\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA ${h.missions}, \u05DE\u05D1\u05E0\u05D9\u05DD ${h.buildings}, \u05D3\u05E8\u05E7\u05D5\u05DF ${h.dragon}, \u05D3\u05D2\u05DC\u05D9\u05DD ${h.flags}. \u05E2\u05D3 ${Et.trackCap} \u05E0\u05E7\u05F3 \u05DE\u05DB\u05DC \u05DE\u05E1\u05DC\u05D5\u05DC.`)+`<div class="it"><div>\u05DE\u05D5\u05D2\u05DF \u05D1\u05DE\u05D7\u05E1\u05DF: ${Gi(null,l)}</div><div>\u05D7\u05E9\u05D5\u05E3 \u05D1\u05D7\u05E6\u05E8: ${Gi(null,c)}</div><p class="note">\u05D9\u05E9 \u05DE\u05E7\u05D5\u05DD \u05DC\u05BE${$s(t)} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DE\u05D4 \u05E9\u05DC\u05D0 \u05E0\u05DB\u05E0\u05E1 \u05D7\u05D5\u05D6\u05E8 \u05DC\u05E9\u05E7 \u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8.</p><div class="row">\u05DC\u05E9\u05DE\u05D5\u05E8 \u05E7\u05D5\u05D3\u05DD \u05D1\u05DE\u05D7\u05E1\u05DF <select data-ch="keep">${Se.map(d=>`<option value="${d}" ${t.keep[0]===d?"selected":""}>${We[d]}</option>`).join("")}</select></div>${t.b.mine||t.dragon>=2?`<div class="row">\u05D4\u05DE\u05DB\u05E8\u05D4 \u05D5\u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DE\u05D1\u05D9\u05D0\u05D9\u05DD <select data-ch="want"><option value="">\u05DE\u05D4 \u05E9\u05D7\u05E1\u05E8 \u05DC\u05D9</option>${Se.map(d=>`<option value="${d}" ${t.want===d?"selected":""}>${We[d]}</option>`).join("")}</select></div>`:""}<p class="note">\u05D4\u05E0\u05D7\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA: ${Se.filter(d=>t.disc[d]).map(d=>`${t.disc[d]} ${We[d]}`).join(", ")||"\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF"}</p></div>`}return""}var Qv=n=>{if(!Wr()||D.shown.acts<1)return!1;let t=lo(),e=D.shown;return n==="build"?Yn(e).some(i=>{let s=$i(t,i);return s&&dn(t,s)}):n==="quest"?t.hand.some(i=>Ys(t,i)&&dn(t,xs(t,i))):n==="dragon"?Js(t)||t.dReady&&e.players.some((i,s)=>s!==D.me&&e.shield!==s&&t.dragon>li(i)):n==="army"?t.ready>0&&e.players.some((i,s)=>s!==D.me&&e.shield!==s&&t.ready>Rn(i)):!1},kp=()=>matchMedia("(min-width:900px),(orientation:landscape) and (max-height:520px)").matches;function tM(){!D.tab&&kp()&&(D.tab="mine");let n=D.shown,t=lo(),{yard:e}=Gn(t),i=Wr(),s=n.mode==="full",r=n.offer,a=r&&r.p!==D.me&&!D.busy&&D.dismiss!==n.seq?`<div class="offer"><b>${Le(n.players[r.p].name)} \u05DE\u05E6\u05D9\u05E2 \u05DC\u05DA \u05E2\u05E1\u05E7\u05D4</b><div>\u05EA\u05E7\u05D1\u05DC: ${Gi(null,r.give)}</div><div>\u05EA\u05D9\u05EA\u05DF: ${Gi(t,r.get)}</div><div class="row"><button class="btn go" data-do="accept" ${dn(t,r.get)?"":"disabled"}>${dn(t,r.get)?"\u05E7\u05D1\u05DC":"\u05D7\u05E1\u05E8\u05D9\u05DD \u05DC\u05DA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD"}</button><button class="btn" data-do="dismiss">\u05DC\u05D0 \u05E2\u05DB\u05E9\u05D9\u05D5</button></div></div>`:"";return`<header class="top"><div class="plq">${n.players.map((o,l)=>{let c=En(o).total;return`<button class="pl ${n.turn===l&&!n.over?"on":""}" style="--s:${_n[l].css}" data-do="peek" data-i="${l}" aria-label="${Le(o.name)}, ${c} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA">${Up(l)}<span class="n">${Le(l===D.me?o.name||"\u05D0\u05EA\u05D4":o.name)}</span><span class="v">${c}</span><span class="x"><span>${o.gold} \u05D6\u05D4\u05D1</span>${s?`<span>${n.shield===l?"\u05DE\u05D5\u05D2\u05DF":`\u05D4\u05D2\u05E0\u05D4 ${Rn(o)}`}</span>`:""}<span class="hide">${Se.reduce((h,d)=>h+o.res[d],0)} \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD</span></span><span class="bar"><i style="width:${Math.min(100,c/n.target*100)}%"></i></span></button>`}).join("")}</div>
  <div class="line"><div class="say">${D.log[0]||"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05EA\u05D7\u05D9\u05DC"}</div><button class="ic" data-do="fast" aria-pressed="${D.fast}" aria-label="${D.fast?"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05E8\u05D2\u05D9\u05DC\u05D4":"\u05D4\u05E8\u05E5 \u05DE\u05D4\u05E8"}" style="${D.fast?"color:var(--brass)":""}">${io("fast")}</button><button class="ic" data-do="map" aria-label="\u05D4\u05E6\u05D2 \u05D0\u05EA \u05DB\u05DC \u05D4\u05DC\u05D5\u05D7">${io("map")}</button><button class="ic" data-do="sound" aria-label="${zi?"\u05D4\u05E9\u05EA\u05E7":"\u05D4\u05E4\u05E2\u05DC \u05E6\u05DC\u05D9\u05DC"}">${io(zi?"on":"off")}</button><button class="ic" data-do="help" aria-label="\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD">${io("help")}</button></div></header>
  ${a}<section class="dock" aria-label="\u05D4\u05DC\u05D5\u05D7 \u05E9\u05DC\u05DA">${D.tab?`<div class="sheet" id="sheet">${jv()}</div>`:""}${D.tip?`<div class="tip"><span>${D.tip.text}</span><button class="btn sm" data-do="dotip">\u05E2\u05E9\u05D4 \u05D0\u05EA \u05D6\u05D4</button></div>`:""}
  <div class="rack"><button class="well r" data-do="mine" aria-label="\u05D4\u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05E9\u05DC\u05DA" style="color:inherit;gap:9px;justify-content:space-around">${Se.map(o=>`<span style="display:inline-flex;align-items:center;gap:2px">${ao(o)}${t.res[o]}</span>`).join("")}</button><div class="well">${ao("gold")}${t.gold}</div></div>
  <div class="rack" style="align-items:center"><div class="acts" role="img" aria-label="\u05E0\u05E9\u05D0\u05E8\u05D5 ${i?n.acts:0} \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA">${Array.from({length:Et.actions},(o,l)=>`<span class="dot ${i&&l<n.acts?"f":""}"></span>`).join("")}</div><span style="flex:1;min-width:0;font-size:14px">${i?n.acts?`\u05E0\u05E9\u05D0\u05E8\u05D5 \u05DC\u05DA ${n.acts===1?"\u05E4\u05E2\u05D5\u05DC\u05D4 \u05D0\u05D7\u05EA":n.acts+" \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA"}`:"\u05E0\u05D2\u05DE\u05E8\u05D5 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05E2\u05D5\u05D3 \u05DC\u05E1\u05D7\u05D5\u05E8.":D.wait?"\u05E9\u05D5\u05DC\u05D7\u2026":n.over?"\u05D4\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D2\u05DE\u05E8":D.busy?"\u05E8\u05D5\u05D0\u05D9\u05DD \u05DE\u05D4 \u05E7\u05E8\u05D4\u2026":`\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC${Le(n.players[n.turn].name)}. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05E7 \u05D1\u05E2\u05D5\u05DC\u05DD \u05DE\u05E1\u05D1\u05D9\u05D1.`}</span>${Dc()?`<button class="btn sm" id="nudge" data-do="nudge" ${Fp()?"":"hidden"}>\u05D4\u05DE\u05D7\u05E9\u05D1 \u05D9\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5</button>`:""}${i&&n.acts?'<button class="btn sm" data-do="tip">\u05E8\u05E2\u05D9\u05D5\u05DF</button>':""}<button class="btn sm ${i&&!n.acts?"go":""}" data-do="end" ${i?"":"disabled"}>\u05E1\u05D9\u05D9\u05DD \u05EA\u05D5\u05E8</button></div>
  <nav class="tabs">${[["market","\u05E9\u05D5\u05E7"],["build","\u05D1\u05E0\u05D9\u05D9\u05D4"],["quest","\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA"],["dragon","\u05D3\u05E8\u05E7\u05D5\u05DF"],...s?[["army","\u05E6\u05D1\u05D0"]]:[],["trade","\u05E1\u05D7\u05E8"]].map(([o,l])=>`<button class="tab" data-do="tab" data-k="${o}" aria-pressed="${D.tab===o}">${io(o)}${l}${Qv(o)?'<i class="can"></i>':""}</button>`).join("")}</nav></section>${n.over&&!D.busy?eM():""}`}var eM=()=>{let n=D.shown,t=n.players.map((e,i)=>({i,p:e,b:En(e)})).sort((e,i)=>(i.i===n.winner)-(e.i===n.winner)||i.b.total-e.b.total);return D.look?"":`<div class="over"><div class="card"><h2>${n.winner===D.me?"\u05E0\u05D9\u05E6\u05D7\u05EA!":`${Le(n.players[n.winner].name)} \u05E0\u05D9\u05E6\u05D7`}</h2><table><tr><th>\u05E9\u05D7\u05E7\u05DF</th><th>\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA</th><th>\u05DE\u05D1\u05E0\u05D9\u05DD</th><th>\u05D3\u05E8\u05E7\u05D5\u05DF</th>${n.mode==="full"?"<th>\u05D3\u05D2\u05DC\u05D9\u05DD</th>":""}<th>\u05E1\u05D4\u05F4\u05DB</th></tr>${t.map(e=>`<tr><td>${Le(e.p.name)}</td><td>${e.b.missions}</td><td>${e.b.buildings}</td><td>${e.b.dragon}</td>${n.mode==="full"?`<td>${e.b.flags}</td>`:""}<td><b>${e.b.total}</b></td></tr>`).join("")}</table><div class="row"><button class="btn go" data-do="again">\u05DE\u05E9\u05D7\u05E7 \u05E0\u05D5\u05E1\u05E3</button><button class="btn" data-do="look">\u05D4\u05E1\u05EA\u05DB\u05DC \u05E2\u05DC \u05D4\u05DC\u05D5\u05D7</button><button class="btn" data-do="leave">\u05DC\u05DE\u05E1\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9</button></div></div></div>`},nM=()=>`<div class="over"><div class="card"><h2>\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD</h2><ul><li>\u05DE\u05D9 \u05E9\u05DE\u05D2\u05D9\u05E2 \u05E8\u05D0\u05E9\u05D5\u05DF \u05DC\u05BE${D.shown?.target||Et.target[D.mode]} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DE\u05E0\u05E6\u05D7, \u05D1\u05E1\u05D5\u05E3 \u05D4\u05E1\u05D1\u05D1.</li><li><b>\u05DB\u05DC \u05DE\u05E1\u05DC\u05D5\u05DC \u05E0\u05D5\u05EA\u05DF \u05E2\u05D3 ${Et.trackCap} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA,</b> \u05DC\u05DB\u05DF \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05DC\u05D1: \u05DE\u05E9\u05D9\u05DE\u05D5\u05EA, \u05DE\u05D1\u05E0\u05D9\u05DD, \u05D3\u05E8\u05E7\u05D5\u05DF${(D.shown?.mode||D.mode)==="full"?" \u05D5\u05D3\u05D2\u05DC\u05D9\u05DD":""}.</li><li>\u05D1\u05DB\u05DC \u05EA\u05D5\u05E8 \u05D9\u05E9 2 \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA: \u05DC\u05E7\u05D7\u05EA \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD, \u05DC\u05D1\u05E0\u05D5\u05EA, \u05DE\u05E9\u05D9\u05DE\u05D4, \u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05D5 \u05E6\u05D1\u05D0. \u05D7\u05D5\u05E5 \u05DE\u05D6\u05D4 \u05DE\u05D5\u05EA\u05E8 \u05DC\u05E1\u05D7\u05D5\u05E8 \u05E4\u05E2\u05DD \u05D0\u05D7\u05EA.</li><li><b>\u05DE\u05E9\u05D9\u05DE\u05D5\u05EA:</b> \u05E7\u05D5\u05E0\u05D9\u05DD \u05D1\u05D6\u05D4\u05D1 \u05D5\u05DE\u05E9\u05DC\u05D9\u05DE\u05D9\u05DD \u05E2\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD. \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4 \u05E0\u05D5\u05EA\u05E0\u05EA \u05D2\u05DD \u05D4\u05E0\u05D7\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4.</li><li><b>\u05DE\u05D1\u05E0\u05D9\u05DD:</b> \u05E8\u05DE\u05D4 1 \u05D1\u05E2\u05E5, \u05E8\u05DE\u05D4 2 \u05D1\u05D0\u05D1\u05DF, \u05E8\u05DE\u05D4 3 \u05D1\u05D1\u05E8\u05D6\u05DC. \u05D1\u05E8\u05DE\u05D4 3 \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.</li><li><b>\u05D3\u05E8\u05E7\u05D5\u05DF:</b> \u05DE\u05D0\u05DB\u05D9\u05DC\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D5\u05D4\u05D5\u05D0 \u05D2\u05D3\u05DC. \u05DB\u05DC \u05E9\u05DC\u05D1 \u05E9\u05D5\u05D5\u05D4 \u05D9\u05D5\u05EA\u05E8.</li>${(D.shown?.mode||D.mode)==="full"?"<li><b>\u05E6\u05D1\u05D0:</b> \u05DE\u05D5\u05E6\u05D9\u05D0\u05D9\u05DD \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D0\u05D7\u05D3 \u05D5\u05EA\u05D5\u05E7\u05E4\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0. \u05EA\u05E7\u05D9\u05E4\u05D4 \u05DE\u05D5\u05E6\u05DC\u05D7\u05EA \u05E0\u05D5\u05EA\u05E0\u05EA \u05D3\u05D2\u05DC, \u05D6\u05D4\u05D1 \u05D5\u05E9\u05DC\u05DC \u05DE\u05D4\u05D7\u05E6\u05E8.</li><li>\u05DE\u05D9 \u05E9\u05D4\u05D5\u05EA\u05E7\u05E3 \u05DE\u05D5\u05D2\u05DF \u05E2\u05D3 \u05E9\u05E9\u05D7\u05E7\u05DF \u05D0\u05D7\u05E8 \u05DE\u05D5\u05EA\u05E7\u05E3.</li><li>\u05D4\u05DE\u05D7\u05E1\u05DF \u05DE\u05D5\u05D2\u05DF \u05DE\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD, \u05D0\u05D1\u05DC \u05DC\u05D0 \u05DE\u05D3\u05E8\u05E7\u05D5\u05DF.</li>":""}<li><b>\u05D4\u05E2\u05D5\u05DC\u05DD \u05DE\u05E1\u05D1\u05D9\u05D1 \u05D7\u05D9.</b> \u05D2\u05E2 \u05D1\u05DC\u05D5\u05D5\u05D9\u05D9\u05EA\u05DF, \u05D1\u05DB\u05D1\u05E9\u05D9\u05DD, \u05D1\u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9, \u05D1\u05E1\u05E4\u05D9\u05E0\u05D5\u05EA \u05D0\u05D5 \u05D1\u05DB\u05D3\u05D5\u05E8 \u05D4\u05E4\u05D5\u05E8\u05D7.</li></ul><div class="row"><button class="btn go" data-do="help">\u05D4\u05D1\u05E0\u05EA\u05D9</button>${D.scr==="game"?'<button class="btn" data-do="leave">\u05E6\u05D0 \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7</button>':""}</div></div></div>`;function An(){let n=ai("#sheet"),t=n?.scrollTop,e=n?.dataset.k,i=document.activeElement?.closest?.("[data-do]"),s=i&&JSON.stringify(i.dataset);Vs.innerHTML=(D.scr==="game"&&D.shown?tM():D.scr==="lobby"?Kv():Zv())+(D.help?nM():"");let r=ai("#sheet");r&&(r.dataset.k=D.tab,e===D.tab&&(r.scrollTop=t)),s&&[...Vs.querySelectorAll("[data-do]")].find(l=>JSON.stringify(l.dataset)===s)?.focus({preventScroll:!0});let a=ai(".dock"),o=kp();a?Ce.inset(o?-a.offsetWidth:0,o?-40:Math.min(a.offsetHeight,innerHeight*.45)-60):Ce.inset(innerWidth>=820&&innerHeight>=560?380:0,innerWidth>=820&&innerHeight>=560?0:innerHeight*.34)}var iM=n=>{let t=lo(),e=D.shown;switch(n.t){case"take":return`\u05E7\u05D7 ${Gs(n.i.map(i=>e.market[i]))} \u05DE\u05D4\u05E9\u05D5\u05E7`;case"build":return t.b[n.id]?`\u05E9\u05D3\u05E8\u05D2 \u05D0\u05EA \u05D4${Xr[n.id]}`:`\u05D1\u05E0\u05D4 ${Xr[n.id]}`;case"buy":return`\u05E7\u05D7 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D9\u05DE\u05D4 "${ro[n.tier][e.rows[n.tier][n.i].n]}"`;case"complete":return`\u05D4\u05E9\u05DC\u05DD \u05D0\u05EA "${ro[t.hand[n.i].tier][t.hand[n.i].n]}"`;case"feed":return"\u05D4\u05D0\u05DB\u05DC \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF";case"recruit":return`\u05D2\u05D9\u05D9\u05E1 ${Ip(n.n)}`;case"out":return`\u05D4\u05D5\u05E6\u05D0 ${Ip(n.n)}, \u05D5\u05EA\u05E7\u05D5\u05E3 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0`;case"back":return"\u05D4\u05D7\u05D6\u05E8 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D4\u05D1\u05D9\u05EA\u05D4";case"attack":return`\u05EA\u05E7\u05D5\u05E3 \u05D0\u05EA ${Le(e.players[n.to].name)}`;case"dout":return"\u05D4\u05D5\u05E6\u05D0 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05DC\u05EA\u05E7\u05D9\u05E4\u05D4";case"dattack":return`\u05E9\u05DC\u05D7 \u05D0\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05DF \u05D0\u05DC ${Le(e.players[n.to].name)}`;case"heal":return"\u05E8\u05E4\u05D0 \u05D7\u05D9\u05D9\u05DC";case"bank":return`\u05D4\u05D7\u05DC\u05E3 3 ${We[n.give]} \u05D1${We[n.get]}`;case"gold":return`\u05D4\u05D7\u05DC\u05E3 2 ${We[n.give]} \u05D1\u05D6\u05D4\u05D1`;case"cook":return`\u05D4\u05E4\u05D5\u05DA ${We[n.give]} \u05DC\u05DE\u05D6\u05D5\u05DF`;case"food":return"\u05E7\u05E0\u05D4 \u05DE\u05D6\u05D5\u05DF \u05D1\u05D6\u05D4\u05D1";default:return"\u05E1\u05D9\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D5\u05E8"}},zs=()=>(D.name=(ai("#name")?.value||D.name).trim(),Ln.set("dk-name",D.name),D.name||"\u05E9\u05D7\u05E7\u05DF"),Ic={home:()=>{zs(),D.scr="home"},gosolo:()=>{zs(),D.scr="solo"},noinv:()=>{history.replaceState(null,"",location.pathname)},solo:()=>{let n=["\u05D0\u05D5\u05E8\u05D9","\u05D1\u05EA-\u05D0\u05DC","\u05D2\u05D9\u05DC"],t=["missions","army","buildings","dragon"].sort(()=>Math.random()-.5);D.me=0,D.st=mo({players:[{name:zs()},...n.slice(0,+D.n).map((e,i)=>({name:e,ai:D.level,bias:t[i]}))],mode:D.mode,seed:Math.random()*2**31|0}),Tu(),Ln.get("dk-seen")||(Ln.set("dk-seen",1),D.help=!0)},resume:()=>{D.st=Ln.get("dk-local"),D.me=0,Oc(D.st),Tu()},create:async n=>{let t=await Cu({a:"create",name:zs(),mode:D.mode},n);t&&(Ce.reset(),Np(t,t.token))},join:async n=>{let t=n.dataset.code.toUpperCase(),e=Ln.get("dk-room-"+t),i=await Cu({a:e?"get":"join",code:t,token:e,name:zs()},n);if(i){if(Ce.reset(),e&&i.me<0)return Ln.set("dk-room-"+t,null),Ic.join(n);Np(i,i.token||e)}},askcode:()=>{zs();let n=Vs.querySelector("main");return n.innerHTML='<h1>\u05D4\u05E6\u05D8\u05E8\u05E3 \u05DC\u05D7\u05D3\u05E8</h1><label class="field">\u05E7\u05D5\u05D3 \u05D1\u05DF 5 \u05EA\u05D5\u05D5\u05D9\u05DD<input id="code" maxlength="5" autocapitalize="characters" autocomplete="off" dir="ltr"></label><button class="btn go" data-do="joincode">\u05D4\u05D9\u05DB\u05E0\u05E1</button><button class="btn ghost" data-do="home">\u05D7\u05D6\u05E8\u05D4</button>',ai("#code").focus(),!1},joincode:n=>{let t=ai("#code").value.trim();return t.length!==5?(us("\u05D4\u05E7\u05D5\u05D3 \u05D4\u05D5\u05D0 5 \u05EA\u05D5\u05D5\u05D9\u05DD"),!1):(n.dataset.code=t,Ic.join(n))},share:async()=>{let n=`${location.origin}${location.pathname}?room=${D.room.code}`;try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:"\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D1\u05D5\u05D0 \u05DC\u05E9\u05D7\u05E7 \u05D0\u05D9\u05EA\u05D9 \u05D1\u05DE\u05DE\u05DC\u05DB\u05EA \u05D4\u05D3\u05E8\u05E7\u05D5\u05E0\u05D9\u05DD",url:n}):(await navigator.clipboard.writeText(n),us("\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7"))}catch(t){t.name!=="AbortError"&&us(n)}return!1},ai:n=>Hr("ai",{level:n.dataset.l}),kick:n=>Hr("kick",{i:+n.dataset.i}),start:()=>Hr("start"),nudge:()=>Hr("nudge"),leave:()=>(D.help=!1,Op(),!1),again:()=>{if(D.look=!1,Dc())return Hr("again");D.st=mo({players:D.st.players.map(n=>({name:n.name,ai:n.ai,bias:n.bias})),mode:D.st.mode,seed:Math.random()*2**31|0}),Tu()},look:()=>{D.look=!0,D.tab=null},tab:n=>{D.tab=D.tab===n.dataset.k?null:n.dataset.k,D.tab==="build"||D.tab==="dragon"||D.tab==="army"?Ce.focus(D.me):D.tab==="market"&&Ce.overview()},close:()=>{D.tab=null},mine:()=>{D.tab=D.tab==="mine"?null:"mine"},peek:n=>{let t=+n.dataset.i;Ce.focus(t),t===D.me?D.tab="mine":(D.peek=t,D.tab="peek")},map:()=>{Ce.overview(),D.tab=null},sound:()=>{Sp(),kr()},help:()=>{D.help=!D.help},fast:()=>{D.fast=!D.fast,Ce.speed=D.fast?3:1.25},pick:n=>Bp(+n.dataset.i),blind:()=>{D.blind=D.sel.length+D.blind<2?D.blind+1:D.blind?0:(D.sel.pop(),1)},take:()=>He({t:"take",i:D.sel,blind:D.blind}),build:n=>He({t:"build",id:n.dataset.id}),buy:n=>He({t:"buy",tier:+n.dataset.t,i:+n.dataset.i}),complete:n=>He({t:"complete",i:+n.dataset.i}),feed:()=>He({t:"feed"}),dout:()=>He({t:"dout"}),back:()=>He({t:"back"}),heal:()=>He({t:"heal"}),attack:()=>He({t:"attack",to:D.tgt}),dattack:()=>He({t:"dattack",to:D.tgt}),recruit:()=>He({t:"recruit",n:D.qty.recruit}),out:()=>He({t:"out",n:D.qty.out}),q:n=>{D.qty[n.dataset.k]+=+n.dataset.d},end:()=>(D.tab=innerWidth<900?null:D.tab,He({t:"end"})),bank:()=>He({t:"bank",...D.tr}),gold:()=>He({t:"gold",give:D.tr.give}),cook:()=>He({t:"cook",give:D.tr.give}),food:()=>He({t:"food"}),of:n=>{let t=D[n.dataset.k],e=n.dataset.r;t[e]=Math.max(0,(t[e]||0)+ +n.dataset.d)},offer:async()=>{let n={t:"offer",give:{...D.give},get:{...D.get}};D.give={},D.get={},await He(n),(D.shown.offer||D.st?.offer)&&us("\u05D4\u05D4\u05E6\u05E2\u05D4 \u05E0\u05E9\u05DC\u05D7\u05D4. \u05D0\u05E3 \u05D0\u05D7\u05D3 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E7\u05D9\u05D1\u05DC")},accept:()=>He({t:"accept"}),dismiss:()=>{D.dismiss=D.shown.seq},tip:()=>{let n=_o({...D.shown,bag:[],decks:{1:[],2:[],3:[]},evs:[]},D.me,"hard");D.tip={m:n,text:iM(n)}},dotip:()=>{let n=D.tip.m;return D.tip=null,He(n)}};function Tu(){Ln.set("dk-local",D.st),D.shown=null,D.seen=0,D.log=[],D.tab=null,D.look=!1,Ce.reset(),Pu(structuredClone(Kr(D.st)))}Vs.addEventListener("click",async n=>{let t=n.target.closest("[data-set]");if(kr(),t)return ce("tap"),t.dataset.set==="rmode"?Hr("mode",{mode:t.dataset.v}):(zs(),D[t.dataset.set]=t.dataset.v,An());let e=n.target.closest("[data-do]");!e||e.disabled||(ce("tap"),await Ic[e.dataset.do](e)!==!1&&An())});Vs.addEventListener("change",n=>{let t=n.target.dataset.ch,e=n.target.value;if(t){if(t==="tgt")D.tgt=+e;else if(t==="trgive")D.tr.give=e;else if(t==="trget")D.tr.get=e;else{if(t==="keep")return He({t:"prefs",keep:[e,...lo().keep.filter(i=>i!==e)]},!0);if(t==="want")return He({t:"prefs",want:e||null},!0)}An()}});Vs.addEventListener("keydown",n=>{n.key==="Enter"&&n.target.tagName==="INPUT"&&Vs.querySelector(".btn.go")?.click()});function zp(){let n=mo({players:["missions","buildings","army","dragon"].map(t=>({name:t,ai:"mid",bias:t})),seed:77});for(let t=0;t<400&&n.round<13&&!n.over;t++)ci(n,n.turn,_o(n,n.turn,"mid",()=>.5))&&ci(n,n.turn,{t:"end"});Ce.sync(Kr(n))}zp();An();document.fonts?.ready.then(An);location.hash.startsWith("#test")&&Object.assign(window,{X:D,W:Ce,DO:Ic,act:He,moves:Fc,render:An});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
