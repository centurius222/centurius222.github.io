import{d as o0,bt as P,bu as e0}from"./Di6bRFCV.js";const R={anton:{label:"Anton",family:"Anton",scale:1},timecircuits:{label:"Time Circuits",family:"Time Circuits",scale:.85,upper:!0},bungee:{label:"Bungee",family:"Bungee",scale:.68},bangers:{label:"Bangers",family:"Bangers",scale:1},luckiestguy:{label:"Luckiest Guy",family:"Luckiest Guy",scale:.8},blackopsone:{label:"Black Ops One",family:"Black Ops One",scale:.62},titanone:{label:"Titan One",family:"Titan One",scale:.7},orbitron:{label:"Orbitron Black",family:"Orbitron",scale:.6},creepster:{label:"Creepster",family:"Creepster",scale:1},rye:{label:"Rye",family:"Rye",scale:.68},pressstart2p:{label:"Press Start 2P",family:"Press Start 2P",scale:.6},racingsansone:{label:"Racing Sans One",family:"Racing Sans One",scale:.7},pacifico:{label:"Pacifico",family:"Pacifico",scale:.7},wallpoet:{label:"Wallpoet",family:"Wallpoet",scale:.45}},_={light:{label:"Light",floor:"rgb(112, 114, 118)",dx:.3,dy:.8,blur:.6,shade:.6,lip:.7,lipA:.7,darkA:.2},medium:{label:"Medium",floor:"rgb(84, 86, 90)",dx:.5,dy:1.3,blur:.9,shade:.85,lip:1,lipA:.95,darkA:.35},deep:{label:"Deep",floor:"rgb(96, 98, 102)",dx:.8,dy:1.9,blur:1,shade:1,lip:1.3,lipA:1,darkA:.5}},t0=[50,55,60,65,70,75,80,85,90,95,100,105,110],z={dots:{label:"Dots",family:"DeLongezzi Dots"},...R},a0=[50,55,60,65,70,75,80,85,90,95,100,105,110,115,120];function E0(o){const t=z[o?.panelNumFont]||z.dots,e=o?.panelNumColour||"";return{name:t.family,family:`"${t.family}", system-ui, sans-serif`,size:(a0.includes(o?.panelNumSize)?o.panelNumSize:100)/100,colour:/^#[0-9a-f]{6}$/i.test(e)?e:null}}const O0=["Scale","TANK","STOP AT","TEMP"];function R0(o){const t=R[o?.panelFont]||R.anton;return{name:t.family,family:`"${t.family}", system-ui, sans-serif`,scale:t.scale,upper:!!t.upper,emboss:_[o?.panelEmboss]||_.deep,size:(t0.includes(o?.panelSize)?o.panelSize:100)/100}}const s0={"":"Plain",rainbow:"Rainbow",fizzy:"Fizzy",pulse:"Neon pulse",liquid:"Liquid",dots:"Dots",sonar:"Sonar",electric:"Electric",comet:"Comet",fire:"Fire",band:"Brew band"},L0=o=>o?.ringEffect&&s0[o.ringEffect]?o.ringEffect:"",N0={w:1586,h:992},Y={standby:{x:360.5,y:116,r:69.2,ring:[360.5,118,82.5],words:[["STANDBY",119,28,0,2]]},manual:{x:583.1,y:115.3,r:69.9,ring:[583.1,117.3,83],words:[["MANUAL",104,29,0,2]]},profiles:{x:802.8,y:115.3,r:69.4,ring:[802.8,117.3,82.3],words:[["PROFILES",122,29,0,2]]},steam:{x:1018.2,y:115.3,r:69.3,ring:[1018.2,117.3,82.2],words:[["STEAM",91,29,0,2]]},water:{x:1231.4,y:115.5,r:67.5,ring:[1231.4,117.5,81.1],words:[["WATER",93,28,0,2]]},flush:{x:1444,y:118.6,r:67.5,ring:[1444,120.6,81.1],words:[["FLUSH",82,29,0,2]]},brew:{x:791,y:400.7,r:154,words:[["BREW",109,38,0,-17],["BUTTON",145,39,0,30.5]]},stopDown:{x:587.4,y:634,r:42.2,ring:[586.8,637.1,54.1]},stopUp:{x:990,y:634.7,r:42.4,ring:[988.3,637.1,53.9]},tempDown:{x:588.4,y:804.9,r:43,ring:[587.8,807.6,54.5]},tempUp:{x:990.1,y:805.9,r:42.7,ring:[987.9,808.3,54.3]},tare:{x:1320,y:338,r:59,show:[1328,0,1586,992],words:[["TARE",75,32,25,-2,90]]},off:{x:792,y:673,r:73,ring:[790,676.5,86.2],show:[0,693,1586,749],words:[["OFF",48,31,0,42]]},settings:{x:1582,y:502,r:93,show:[1400,0,1586,992],words:[["SETTINGS",140,27,-19,-5,-90]]}},D=[["TANK",49.8,365.1,70,29],["Scale",112,265.7,84,29],["STOP AT",447.6,643.3,146,39],["TEMP",477.7,808.4,100,38]],H={flow:{group:"main",glass:[252,266,515,395],win:[273,301,463,379],center:[374.7,343.1],pitch:7.06},temp:{group:"main",glass:[253,457,515,591],win:[275,494,471,574],center:[379.2,536.7],pitch:7.01},weight:{group:"main",glass:[1069,263,1327,396],win:[1092,300,1308,380],center:[1192.3,340.4],pitch:7.11},pressure:{group:"main",glass:[1069,457,1334,589],win:[1107,492,1283,568],center:[1190,532.8],pitch:6.99},stopAt:{group:"main",glass:[674,577,908,693],win:[697,585,882,680],center:[780.5,632.5],pitch:8.98},tempSet:{group:"main",glass:[674,752,908,868],win:[698,756,882,855],center:[781.3,806.2],pitch:9.25},bar:{group:"bar",glass:[1301,886,1466,968],win:[1309.6,895.6,1429.1,958.2],center:[1370,927.3],pitch:5.68}},_0={buttons:Y,labels:D,displays:H,chart:{glass:[1070,624,1521,851]},logo:{area:[2.6,12.4,298.4,100]},tank:{housing:[29,400,72,806],segX:[41.05,59.95],segTop:412.2,pitch:12.44,segH:8.71,count:31},bt:{x:29,y:265,r:26,rune:34.2},slider:{slot:[153.1,914.5,1278.7,936.5],knobArea:[1256.8,840.1,1483.6,996.3],grip:[1340.9,879.1,1456.8,971.9],track:[124,886,1330,973],home:1397,min:201.9,max:1195.8,maxBar:12}},z0="#ff0062",n0={top:{keys:["pTopX","pTopY"],name:"Top buttons",parts:["buttons.standby","buttons.manual","buttons.profiles","buttons.steam","buttons.water","buttons.flush"]},logo:{keys:["pLogoX","pLogoY"],name:"Logo",parts:["logo"]},scale:{keys:["pScaleX","pScaleY"],name:"Scale (dot and word)",parts:["bt","labels.Scale"]},tank:{keys:["pTankX","pTankY"],name:"Water tank",parts:["tank","labels.TANK"]},left:{keys:["pLeftX","pLeftY"],name:"Flow and temp",parts:["displays.flow","displays.temp"]},brew:{keys:["pBrewX","pBrewY"],name:"Brew button",parts:["buttons.brew"]},right:{keys:["pRightX","pRightY"],name:"Weight and pressure",parts:["displays.weight","buttons.tare","displays.pressure"]},stopAt:{keys:["pStopX","pStopY"],name:"Stop at row",parts:["buttons.stopDown","displays.stopAt","buttons.stopUp","buttons.off","labels.STOP AT"]},temp:{keys:["pTempX","pTempY"],name:"Temp row",parts:["buttons.tempDown","displays.tempSet","buttons.tempUp","labels.TEMP"]},chart:{keys:["pChartX","pChartY"],name:"Chart",parts:["chart"]},settings:{keys:["pSettingsX","pSettingsY"],name:"Settings",parts:["buttons.settings"]},slider:{keys:["pSliderX","pSliderY"],name:"Slider",parts:["slider","displays.bar"]}},l0=["show","glass","win","area","housing","slot","knobArea","grip","track"],r0=([o,t,e,s],a,n)=>[o+a,t+n,e+a,s+n];function W(o,t,e){const s={...o};"x"in o&&(s.x=o.x+t,s.y=o.y+e),o.ring&&(s.ring=[o.ring[0]+t,o.ring[1]+e,o.ring[2]]);for(const a of l0)o[a]&&(s[a]=r0(o[a],t,e));o.center&&(s.center=[o.center[0]+t,o.center[1]+e]),o.segX&&(s.segX=o.segX.map(a=>a+t)),"segTop"in o&&(s.segTop=o.segTop+e);for(const a of["home","min","max"])a in o&&(s[a]=o[a]+t);return s}const i0=[...Object.keys(Y).map(o=>`buttons.${o}`),...Object.keys(H).map(o=>`displays.${o}`),...D.map(([o])=>`labels.${o}`),"logo","tank","bt","chart","slider"],f0=o=>[`pt.${o}.x`,`pt.${o}.y`];function $(o,t,e,s){const[a,n]=t.split(".");if(a==="labels"){const l=o.labels.find(r=>r[0]===n);l&&(l[1]+=e,l[2]+=s)}else n?o[a][n]=W(o[a][n],e,s):o[a]=W(o[a],e,s)}function W0(o,t={}){const e={...o,buttons:{...o.buttons},displays:{...o.displays},labels:o.labels.map(a=>[...a])},s=([a,n])=>[Number(t[a])||0,Number(t[n])||0];for(const{keys:a,parts:n}of Object.values(n0)){const[l,r]=s(a);if(l||r)for(const i of n)$(e,i,l,r)}for(const a of i0){const[n,l]=s(f0(a));(n||l)&&$(e,a,n,l)}return e}const F=o0({}),X=new Set;function $0(o){X.has(o)||(X.add(o),(document.fonts?.load(`400 100px "${o}"`)??Promise.resolve()).catch(()=>{}).then(()=>{F.value={...F.value,[o]:!0}}))}const F0=([o,t,e,s])=>({left:o,top:t,width:e-o,height:s-t});function c0(o,[t,e,s,a],n){o.width=Math.max(1,Math.round((s-t)*n)),o.height=Math.max(1,Math.round((a-e)*n));const l=o.getContext("2d");return l.setTransform(n,0,0,n,-t*n,-e*n),l}function X0(o,t,e,s,a,n){const l=Math.max(0,Math.min(n,s/2,a/2));o.moveTo(t+l,e),o.arcTo(t+s,e,t+s,e+a,l),o.arcTo(t+s,e+a,t,e+a,l),o.arcTo(t,e+a,t,e,l),o.arcTo(t,e,t+s,e,l),o.closePath()}const G=2e4;function A(o,t,e,s,a){o.save(),o.shadowColor=s,o.shadowBlur=2*e*t,o.shadowOffsetX=G*t,o.translate(-G,0),o.fillStyle="#000",o.strokeStyle="#000",a(o),o.restore()}function G0(o,t=100){const{a:e,core:s,tabCore:a}=e0(o,t);return{a:e,neon:o,hot:a,warm:s,shine:P(o,.9*e),glow:P(o,.95*e),ring:P(o,.55*e),haze:P(o,.48*e),haze2:P(o,.4*e)}}function U(o,t,e,s,a,n,l){const r=(i,f)=>{i.lineWidth=f,i.beginPath(),i.arc(s,a,n,0,2*Math.PI),i.stroke()};A(o,t,16,e.ring,i=>r(i,16)),o.shadowColor=e.glow,o.shadowBlur=14*t,o.strokeStyle=e.neon,r(o,l),o.shadowBlur=4*t,o.strokeStyle=e.hot,r(o,l*.45)}const j=[0,30,60,120,180,220,270,310,360];function p0(o,t,e,s,a,n,l){if(!o.createConicGradient)return U(o,t,e,s,a,n,l);const r=f=>{const c=o.createConicGradient(0,s,a);return j.forEach((p,h)=>c.addColorStop(h/(j.length-1),`hsla(${p}, 100%, 55%, ${f})`)),c},i=f=>{o.lineWidth=f,o.beginPath(),o.arc(s,a,n,0,2*Math.PI),o.stroke()};for(const[f,c]of[[26,.08],[18,.14],[12,.24]])o.strokeStyle=r(c*e.a),i(f);o.strokeStyle=r(1),i(l),o.shadowColor="rgba(255, 255, 255, 0.6)",o.shadowBlur=4*t,o.strokeStyle=e.hot,i(l*.45)}function h0(o,t,e,s,a,n,l){let r=l*9301+49297;const i=()=>(r=(r*9301+49297)%233280)/233280;o.shadowColor=e.glow,o.shadowBlur=6*t;for(let f=0;f<30;f++){const c=i()*2*Math.PI,p=n-3+i()*12,h=1.2+i()*3;o.fillStyle=i()<.4?e.hot:e.neon,o.beginPath(),o.arc(s+p*Math.cos(c),a+p*Math.sin(c),h,0,2*Math.PI),o.fill()}}function d0(o,t,e,s,a,n){const l=(r,i)=>{r.lineWidth=i,r.beginPath(),r.arc(s,a,n,0,2*Math.PI),r.stroke()};A(o,t,14,e.glow,r=>l(r,14)),A(o,t,6,e.glow,r=>l(r,6))}function g0(o,t,e,s,a,n,l){const[r,i,f,c,p]=l===1?[5,3.5,5,e.neon,0]:[7,2.8,2.6,e.hot,1.3];o.lineWidth=f,o.shadowColor=e.glow,o.shadowBlur=10*t,o.strokeStyle=c,o.beginPath();for(let h=0;h<=180;h++){const v=h/180*2*Math.PI,b=n+i*Math.sin(r*v+p);h?o.lineTo(s+b*Math.cos(v),a+b*Math.sin(v)):o.moveTo(s+b*Math.cos(v),a+b*Math.sin(v))}o.closePath(),o.stroke()}function L(o,t,e,s,a,n){A(o,t,16,e.ring,l=>{l.lineWidth=16,l.beginPath(),l.arc(s,a,n,0,2*Math.PI),l.stroke()})}const K=24,x=(o,t,e,s)=>{const a=s/K*2*Math.PI-Math.PI/2;return[o+e*Math.cos(a),t+e*Math.sin(a)]};function v0(o,t,e,s,a,n){o.shadowColor=e.glow,o.shadowBlur=8*t;for(let l=0;l<K;l++){const[r,i]=x(s,a,n,l);o.fillStyle=e.neon,o.beginPath(),o.arc(r,i,3.2,0,2*Math.PI),o.fill(),o.fillStyle=e.warm,o.beginPath(),o.arc(r,i,1.5,0,2*Math.PI),o.fill()}}function m0(o,t,e,s,a,n){o.shadowColor=e.glow,o.shadowBlur=12*t,[1,.6,.35,.15].forEach((l,r)=>{const[i,f]=x(s,a,n,-r);o.globalAlpha=l,o.fillStyle=e.hot,o.beginPath(),o.arc(i,f,4.2,0,2*Math.PI),o.fill()}),o.globalAlpha=1}const N=o=>{let t=o*7919+104729;return()=>(t=(t*9301+49297)%233280)/233280};function u0(o,t,e,s,a,n){o.shadowColor=e.glow,o.shadowBlur=8*t,o.strokeStyle=e.neon,o.lineWidth=2.5,o.beginPath(),o.arc(s,a,n,0,2*Math.PI),o.stroke()}function y0(o,t,e,s,a,n,l){const r=N(l);o.beginPath();for(let i=0;i<=90;i++){const f=i/90*2*Math.PI,c=r()<.12?9:3.5,p=n+(i%90?(r()-.5)*2*c:0);i?o.lineTo(s+p*Math.cos(f),a+p*Math.sin(f)):o.moveTo(s+p*Math.cos(f),a+p*Math.sin(f))}o.lineJoin="bevel",o.shadowColor=e.glow,o.shadowBlur=12*t,o.strokeStyle=e.neon,o.lineWidth=3,o.stroke(),o.shadowBlur=3*t,o.strokeStyle=e.hot,o.lineWidth=1.2,o.stroke()}function b0(o,t,e,s,a,n){L(o,t,{...e,ring:P(e.neon,.25*e.a)},s,a,n),o.strokeStyle=P(e.neon,.35),o.lineWidth=2,o.beginPath(),o.arc(s,a,n,0,2*Math.PI),o.stroke()}function k0(o,t,e,s,a,n){const l=-Math.PI/2,r=40;o.lineCap="round",o.shadowColor=e.glow,o.shadowBlur=10*t;for(let i=0;i<r;i++){const f=i/r;o.globalAlpha=f*f,o.strokeStyle=f>.85?e.hot:e.neon,o.lineWidth=2+4*f;const c=l-2*Math.PI/3+f*2*Math.PI/3;o.beginPath(),o.arc(s,a,n,c,c+2*Math.PI/3/r+.01),o.stroke()}o.globalAlpha=1,o.fillStyle=e.hot,o.shadowBlur=14*t,o.beginPath(),o.arc(s+n*Math.cos(l),a+n*Math.sin(l),4.5,0,2*Math.PI),o.fill()}const E=(o,t)=>`rgba(${o.join(", ")}, ${t})`,Z=.83;function S0(o,t,e,s,a,n){const l=N(3),r=14;A(o,t,9,e.ring,i=>{i.lineWidth=10,i.lineCap="round";for(let f=0;f<r;f++){const c=f/r*2*Math.PI;i.globalAlpha=.45+.55*l(),i.beginPath(),i.arc(s,a,Z*n+3,c,c+2*Math.PI/r+.05),i.stroke()}i.globalAlpha=1})}function w0(o,t,e,s,a,n,l){const r=N(l+10),i=V(e.neon),f=M(i,255,.85*e.a),c=M(i,0,.45);o.globalCompositeOperation="lighter";const p=20;o.shadowColor=E(i,.35),o.shadowBlur=5*t;for(let h=0;h<p;h++){const v=(h+r())/p*2*Math.PI,b=16+r()*21,d=4.5+r()*4,u=(r()-.5)*.9,y=(m,g,k,w,C,I)=>{o.save(),o.translate(s,a),o.rotate(v);const S=Z*n,T=o.createLinearGradient(S,0,S+m,0);T.addColorStop(0,E(k,.75*I)),T.addColorStop(.3,E(w,.65*I)),T.addColorStop(.7,E(C,.35*I)),T.addColorStop(1,E(C,0)),o.fillStyle=T,o.beginPath(),o.moveTo(S,-g/2),o.bezierCurveTo(S+m*.35,-g*.75,S+m*.7,u*m*.2-g*.2,S+m,u*m*.4),o.bezierCurveTo(S+m*.7,u*m*.2+g*.2,S+m*.35,g*.75,S,g/2),o.closePath(),o.fill(),o.restore()};y(b,d,f,i,c,.6),y(b*.5,d*.5,M(i,255,.95*e.a),f,i,.55)}o.globalCompositeOperation="source-over"}const O=(o,t)=>{const e=parseInt(o.slice(1),16);return`rgb(${[16,8,0].map(s=>Math.round((e>>s&255)*(1-t)+255*t)).join(", ")})`},q=(o,t,e,s,a)=>{o.beginPath(),o.arc(t,e,a,0,2*Math.PI),o.arc(t,e,s,0,2*Math.PI,!0)},J=o=>{const t=o+Math.max(1,.02*o),e=t+.17*o;return{inner:t,outer:e,lip:e+.1*o}},P0="#626783",M=([o,t,e],s,a)=>[o,t,e].map(n=>Math.round(n*(1-a)+s*a)),V=o=>{const t=parseInt(o.slice(1),16);return[t>>16&255,t>>8&255,t&255]};function j0(o,t,e,s=!0,a=50,n=""){const[l,r,i]=e,{inner:f,outer:c,lip:p}=J(i),h=o.createLinearGradient(0,r-p,0,r+p);h.addColorStop(0,"rgba(20, 16, 22, 0.4)"),h.addColorStop(.35,"rgba(20, 16, 22, 0)"),h.addColorStop(.7,"rgba(255, 255, 255, 0)"),h.addColorStop(1,s?"rgba(255, 255, 255, 0.7)":"rgba(255, 255, 255, 0)"),o.fillStyle=h,q(o,l,r,c,p),o.fill(),o.fillStyle="rgba(20, 20, 28, 0.7)",q(o,l,r,i,f),o.fill();const v=(Math.max(0,Math.min(100,a))-50)/50,b=V(/^#[0-9a-f]{6}$/i.test(n)?n:P0),d=v<0?M(b,0,-v*.8):M(b,255,v*.7),u=g=>`rgb(${g.join(", ")})`,y=o.createRadialGradient(l,r,f,l,r,c);y.addColorStop(0,u(M(d,255,.04))),y.addColorStop(.6,u(d)),y.addColorStop(.85,u(M(d,0,.2))),y.addColorStop(1,u(M(d,0,.37))),o.fillStyle=y,q(o,l,r,f,c),o.fill(),o.save(),o.globalCompositeOperation="source-atop";const m=o.createLinearGradient(0,r-c,0,r+c);m.addColorStop(0,"rgba(10, 8, 14, 0.4)"),m.addColorStop(.4,"rgba(10, 8, 14, 0)"),m.addColorStop(1,"rgba(255, 255, 255, 0.06)"),o.fillStyle=m,q(o,l,r,f,c),o.fill(),o.restore()}function M0(o,t,e,s){const[a,n,l]=s,r=e.a,{inner:i,outer:f}=J(l);A(o,t,4,P(e.neon,.4*r),h=>{h.lineWidth=f-i,h.beginPath(),h.arc(a,n,(i+f)/2,0,2*Math.PI),h.stroke()});const c=o.createRadialGradient(a,n,i,a,n,f);c.addColorStop(0,e.neon),c.addColorStop(.14,O(e.neon,.6*r)),c.addColorStop(.32,O(e.neon,.92*r)),c.addColorStop(.7,O(e.neon,.92*r)),c.addColorStop(.86,O(e.neon,.6*r)),c.addColorStop(1,e.neon),o.fillStyle=c,q(o,a,n,i,f),o.fill(),o.save(),o.globalCompositeOperation="source-atop";const p=o.createLinearGradient(0,n-f,0,n+f);p.addColorStop(0,"rgba(0, 20, 60, 0.18)"),p.addColorStop(.4,"rgba(0, 20, 60, 0)"),o.fillStyle=p,q(o,a,n,i,f),o.fill(),o.restore()}function Y0(o,t,e){const[s,a,n]=e,l=o.createRadialGradient(s,a,.8*n,s,a,n);l.addColorStop(0,P(t.neon,0)),l.addColorStop(1,P(t.neon,.16*t.a)),o.fillStyle=l,o.beginPath(),o.arc(s,a,n,0,2*Math.PI),o.fill()}const D0={fizzy:2,pulse:1,liquid:2,dots:1,sonar:3,electric:3,comet:1,fire:4};function H0(o,t,e,s,a,n,l,r,i){if(o==="band")return M0(t,e,s,i);({rainbow:p0,liquid:L,dots:v0,electric:L,comet:b0,fire:S0}[o]||U)(t,e,s,a,n,l,r)}function U0(o,t,e,s,a,n,l,r){o==="fizzy"?h0(t,e,s,a,n,l,r+1):o==="pulse"?d0(t,e,s,a,n,l):o==="liquid"?g0(t,e,s,a,n,l,r+1):o==="dots"?m0(t,e,s,a,n,l):o==="sonar"?u0(t,e,s,a,n,l):o==="electric"?y0(t,e,s,a,n,l,r+1):o==="comet"?k0(t,e,s,a,n,l):o==="fire"&&w0(t,e,s,a,n,l,r)}function K0(o,t,e,s,a){o.lineWidth=a,o.strokeStyle="rgba(25, 22, 28, 0.62)",o.beginPath(),o.arc(t,e,s,0,2*Math.PI),o.stroke(),o.lineWidth=1.1,o.strokeStyle="rgba(255, 255, 255, 0.5)",o.beginPath(),o.arc(t,e,s+a/2,.9*Math.PI,2.05*Math.PI,!0),o.stroke()}const x0=(o,t=1)=>(o.words||[]).map(([e,s,a,n,l,r=0])=>{const i=o.show||r?Math.min(1,t):t;return[e,o.x+n,o.y+(o.words.length>1?l*i:l),s*i,a*i,r]});function Z0(o,t){let e=null;for(const[,s,a,n,l,r]of o){const i=r*Math.PI/180,f=Math.abs(n/2*Math.cos(i))+Math.abs(l/2*Math.sin(i))+t,c=Math.abs(n/2*Math.sin(i))+Math.abs(l/2*Math.cos(i))+t,p=[s-f,a-c,s+f,a+c];e=e?[Math.min(e[0],p[0]),Math.min(e[1],p[1]),Math.max(e[2],p[2]),Math.max(e[3],p[3])]:p}return e}function C0(o,t,e,s,a,n,l,r,i){if(!t)return;const{family:f,scale:c}=i,p=i.upper?t.toUpperCase():t;o.save(),o.font=`400 100px ${f}`;const h=o.measureText("H").actualBoundingBoxAscent||70,v=n*c;o.font=`400 ${100*v/h}px ${f}`,o.textAlign="start",o.textBaseline="alphabetic",o.fillStyle=r,o.translate(e,s),l&&o.rotate(l*Math.PI/180);const b=o.measureText(p),d=b.actualBoundingBoxLeft+b.actualBoundingBoxRight,u=[...p];if(d>=a||u.length<2)o.scale(Math.min(1,a/d),1),o.fillText(p,-d/2+b.actualBoundingBoxLeft,v/2);else{const y=(a-d)/(u.length-1),m=-a/2+b.actualBoundingBoxLeft;u.forEach((g,k)=>{const w=o.measureText(u.slice(0,k).join("")).width;o.fillText(g,m+w+k*y,v/2)})}o.restore()}function T0(o,t,e,s,a,n,l,r){const{family:i,scale:f}=r,c=r.upper?t.toUpperCase():t;o.font=`400 100px ${i}`;const p=o.measureText("H").actualBoundingBoxAscent||70,h=n*f;o.font=`400 ${100*h/p}px ${i}`;const v=g=>{const k=o.measureText(g);return[k.actualBoundingBoxLeft+k.actualBoundingBoxRight,k.actualBoundingBoxLeft]},b=f<1?a/.85:a,d=[...c];let u=c,[y,m]=v(u);for(let g=d.length-1;y>b&&g>0;g--)u=d.slice(0,g).join("").trimEnd(),[y,m]=v(u);o.save(),o.textAlign="start",o.textBaseline="alphabetic",o.fillStyle=l,o.translate(e,s),o.scale(Math.min(1,a/y),1),o.fillText(u,-y/2+m,h/2),o.restore()}const J0=(o,t,e)=>(s,a)=>{if(t){const[,n,l,r,i]=o[0];T0(s,t,n,l,r,i,a,e);return}for(const[n,l,r,i,f,c]of o)C0(s,n,l,r,i,f,c,a,e)};function V0(o,t,e,s,a,n){const l=c0(o,t,e),[r,i]=t,f=o.width,c=o.height,p=()=>{const w=document.createElement("canvas");w.width=f,w.height=c;const C=w.getContext("2d");return C.setTransform(1,0,0,1,0,0),[w,C]},[h,v]=p();v.setTransform(e,0,0,e,-r*e,-i*e),s(v,"#fff");const[b,d]=p();d.fillStyle=a||n.floor,d.fillRect(0,0,f,c),d.globalCompositeOperation="destination-in",d.drawImage(h,0,0);const[u,y]=p();y.fillStyle="#000",y.fillRect(0,0,f,c),y.globalCompositeOperation="destination-out",y.drawImage(h,0,0);const[m,g]=p();g.shadowColor="#000",g.shadowBlur=2*n.blur*e,g.shadowOffsetX=2*f+n.dx*e,g.shadowOffsetY=n.dy*e,g.drawImage(u,-2*f,0),d.globalCompositeOperation="source-atop",d.globalAlpha=n.shade,d.drawImage(m,0,0),d.globalAlpha=1;const k=(w,C,I,S)=>{const[T,B]=p();B.drawImage(h,w*e,C*e),B.globalCompositeOperation="destination-out",B.drawImage(h,0,0),B.globalCompositeOperation="source-in",B.fillStyle=I,B.fillRect(0,0,f,c),l.globalAlpha=S,l.drawImage(T,0,0),l.globalAlpha=1};l.setTransform(1,0,0,1,0,0),k(n.lip*.7,n.lip,"#fff",n.lipA),k(-.5,-.6,"#000",n.darkA),l.drawImage(b,0,0)}const B0=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_time;
`,q0=`float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 17.31)); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; } return s; }
`,A0=`
void main() { gl_FragColor = vec4(clamp(overlay(gl_FragCoord.xy / u_res.y, u_time), 0.0, 1.0), 1.0); }`,Q={matrix:{name:"Matrix rain",glsl:`vec3 overlay(vec2 p, float t) {
  float cols = 70.0, rows = 49.0;
  vec2 g = p * vec2(cols, rows);
  vec2 cell = floor(g); vec2 f = fract(g);
  float cr = hash(vec2(cell.x, 3.7));
  float head = fract(cr * 7.13 + t * (4.0 + 8.0 * cr) / (rows + 20.0)) * (rows + 20.0);
  float behind = head - (rows - cell.y);
  float glyph = step(0.45, hash(floor(f * vec2(3.0, 5.0)) + cell * 7.0 + floor(t * (3.0 + 5.0 * cr)) * 13.0)) * step(0.12, f.x) * step(f.x, 0.88) * step(0.08, f.y) * step(f.y, 0.92);
  float on = step(0.35, hash(vec2(cell.x, 9.1))) * step(0.0, behind);
  return (vec3(0.1, 1.0, 0.35) * exp(-behind * 0.18) * 0.8 + vec3(0.75, 1.0, 0.8) * (1.0 - smoothstep(0.0, 1.5, behind))) * glyph * on;
}`},snow:{name:"Snow",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float fk = float(k);
    float sc = 6.0 + 5.0 * fk;
    vec2 q = p * sc;
    q.y += t * (0.12 - 0.02 * fk) * sc;
    q.x += 0.35 * sin(t * 0.9 + q.y * 0.6 + fk * 2.0);
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id + fk * 13.0);
    float rad = 0.06 + 0.06 * rnd.y;
    float flake = (1.0 - smoothstep(rad * 0.4, rad, length(f - (rnd - 0.5) * 0.6))) * step(0.35, rnd.x);
    col += vec3(0.85, 0.9, 1.0) * flake * (0.75 - 0.15 * fk);
  }
  return col;
}`},embers:{name:"Embers",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float sc = 7.0 + 6.0 * fk;
    vec2 q = p * sc;
    q.y -= t * (0.10 + 0.04 * fk) * sc;
    q.x += 0.4 * sin(t * 1.3 + q.y * 0.9 + fk);
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id + fk * 7.7);
    float d = length(f - (rnd - 0.5) * 0.6);
    float flick = 0.6 + 0.4 * sin(t * (6.0 + 6.0 * rnd.y) + rnd.x * 20.0);
    float spark = (1.0 - smoothstep(0.0, 0.05, d)) + 0.35 * (1.0 - smoothstep(0.0, 0.16, d));
    col += mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.8, 0.4), rnd.y) * spark * step(0.45, rnd.x) * flick * (0.4 + 0.6 * (1.0 - smoothstep(0.0, 1.0, p.y + 0.3 * rnd.x))) * (1.4 - 0.3 * fk);
  }
  return col;
}`},bluesteam:{name:"Blue steam",glsl:`vec3 overlay(vec2 p, float t) {
  vec2 q = p * vec2(2.2, 1.6);
  float n = fbm(q + vec2(0.0, -t * 0.12) + 0.6 * vec2(fbm(q * 1.7 + t * 0.05), fbm(q * 1.7 - t * 0.04 + 3.1)));
  return vec3(0.4, 0.62, 1.0) * smoothstep(0.45, 0.8, n) * (0.45 + 0.55 * (1.0 - smoothstep(0.3, 1.0, p.y)));
}`},fireflies:{name:"Fireflies",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    vec2 q = p * (4.0 + 3.0 * fk) + fk * 7.3;
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id);
    vec2 c = 0.3 * vec2(sin(t * (0.3 + 0.4 * rnd.x) + rnd.y * 6.3), cos(t * (0.25 + 0.35 * rnd.y) + rnd.x * 6.3));
    float d = length(f - c);
    float blink = smoothstep(0.55, 0.95, sin(t * (0.6 + 0.8 * rnd.y) + rnd.x * 40.0));
    col += vec3(0.75, 1.0, 0.35) * ((1.0 - smoothstep(0.0, 0.025, d)) + 0.6 * exp(-d * 14.0)) * blink * step(0.4, rnd.x);
  }
  return col;
}`},bubbles:{name:"Soap bubbles",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    float sc = 3.0 + 2.5 * fk;
    vec2 q = p * sc;
    q.y -= t * (0.035 + 0.02 * fk) * sc;
    q.x += 0.25 * sin(t * 0.5 + q.y * 0.7 + fk * 1.7) - t * 0.02 * sc;
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id + fk * 5.1);
    float r = 0.16 + 0.16 * rnd.y;
    vec2 d = f - (rnd - 0.5) * (0.9 - 2.0 * r);
    float a = atan(d.y, d.x + 1e-5);
    float rr = r * (1.0 + 0.03 * sin(a * 2.0 + t * 2.0 + rnd.x * 6.0) + 0.02 * sin(a * 3.0 - t * 1.6));
    float x = length(d) / rr;
    float life = fract(t * (0.05 + 0.04 * rnd.y) + rnd.x * 3.0);
    float inside = 1.0 - smoothstep(0.98, 1.0, x);
    float rim = smoothstep(0.75, 0.99, x) * inside;
    float film = d.y / rr * 0.8 + noise(d / rr * 3.0 + vec2(t * 0.3, rnd.x * 9.0)) * 0.9;
    vec3 c = (0.5 + 0.5 * cos(6.2831 * (film + vec3(0.0, 0.33, 0.67)))) * (0.12 + 0.55 * rim);
    c += vec3(1.0) * ((1.0 - smoothstep(0.0, 0.18, length((d / rr - vec2(-0.38, 0.42)) * vec2(1.0, 1.6)))) * 0.9 + (1.0 - smoothstep(0.0, 0.1, length(d / rr - vec2(0.42, -0.45)))) * 0.35);
    col += c * inside * step(0.45, rnd.x) * smoothstep(0.0, 0.08, life) * step(life, 0.92);
  }
  return col;
}`},stars:{name:"Stars and shooting stars",glsl:`vec3 overlay(vec2 p, float t) {
  vec2 g = p * 40.0;
  vec2 id = floor(g); vec2 f = fract(g) - 0.5;
  vec2 rnd = hash2(id);
  float d = length(f - (rnd - 0.5) * 0.6);
  vec3 col = vec3(0.9, 0.93, 1.0) * ((1.0 - smoothstep(0.0, 0.06, d)) + 0.3 * (1.0 - smoothstep(0.0, 0.18, d))) * step(0.86, rnd.x) * (0.5 + 0.5 * sin(t * (1.0 + 3.0 * rnd.y) + rnd.x * 30.0)) * 0.8;
  for (int s = 0; s < 3; s++) {
    float fs = float(s);
    float cyc = t / (3.0 + 1.7 * fs) + fs * 0.37;
    float n = floor(cyc), u = fract(cyc) / 0.22;
    vec2 dir = normalize(vec2(-0.8 + 0.5 * hash(vec2(n, fs + 2.0)), -0.45));
    vec2 rel = p - (vec2(0.3 + 1.3 * hash(vec2(n, 1.3 + fs)), 0.6 + 0.35 * hash(vec2(n, 2.7 + fs))) + dir * u * 0.8);
    float along = dot(rel, -dir);
    float tail = step(0.0, along) * (1.0 - smoothstep(0.0, 0.25, along)) * (1.0 - smoothstep(0.0, 0.003, abs(rel.x * dir.y - rel.y * dir.x)));
    col += vec3(1.0) * (tail * (1.0 - along * 3.5) + exp(-length(rel) * 90.0)) * step(u, 1.0) * sin(3.14159 * min(u, 1.0)) * step(0.35, hash(vec2(n, fs * 7.1)));
  }
  return col;
}`},sparkles:{name:"Sparkle glints",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    vec2 g = p * (9.0 + 5.0 * fk) + fk * 3.7;
    vec2 id = floor(g); vec2 f = fract(g) - 0.5;
    float rnd = hash(id + fk * 11.0);
    float per = 2.5 + 3.0 * rnd;
    float ph = fract(t / per + rnd * 7.0);
    vec2 c = (hash2(id + floor(t / per + rnd * 7.0)) - 0.5) * 0.3;
    vec2 d = abs(f - c);
    float cross = (1.0 - smoothstep(0.0, 0.012, d.y)) * (1.0 - smoothstep(0.0, 0.3, d.x)) + (1.0 - smoothstep(0.0, 0.012, d.x)) * (1.0 - smoothstep(0.0, 0.3, d.y));
    col += vec3(1.0, 0.95, 0.8) * (cross * 0.6 + exp(-length(f - c) * 30.0)) * smoothstep(0.0, 0.05, ph) * (1.0 - smoothstep(0.05, 0.2, ph)) * step(0.5, rnd);
  }
  return col;
}`},lightning:{name:"Lightning",glsl:`float zig(float y, float k, float s) { float i = floor(y * k); return mix(hash(vec2(i, s)), hash(vec2(i + 1.0, s)), fract(y * k)) - 0.5; }
float boltX(float y, float x0, float n) { return x0 + 0.12 * zig(y, 7.0, n) + 0.04 * zig(y, 23.0, n + 4.0) + (1.0 - y) * 0.2 * (hash(vec2(n, 5.5)) - 0.5); }
vec3 overlay(vec2 p, float t) {
  float n = floor(t / 6.0), ph = fract(t / 6.0) * 6.0;
  float fl = step(ph, 0.7) * (exp(-ph * 6.0) + 0.7 * exp(-abs(ph - 0.25) * 20.0) + 0.4 * exp(-abs(ph - 0.45) * 25.0));
  float x0 = (0.2 + 0.6 * hash(vec2(n, 3.1))) * u_res.x / u_res.y;
  float yEnd = 0.05 + 0.3 * hash(vec2(n, 8.8));
  float dx = abs(p.x - boltX(p.y, x0, n));
  float main = step(yEnd, p.y) * ((1.0 - smoothstep(0.0, 0.0035, dx)) + 0.5 * exp(-dx * 70.0));
  float br = 0.0;
  for (int j = 0; j < 2; j++) {
    float fj = float(j);
    float y0 = yEnd + (0.3 + 0.4 * hash(vec2(n, 11.0 + fj))) * (1.0 - yEnd);
    float side = hash(vec2(n, 13.0 + fj)) < 0.5 ? -1.0 : 1.0;
    float len = 0.12 + 0.15 * hash(vec2(n, 17.0 + fj));
    float dy = y0 - p.y;
    float ddx = abs(p.x - (boltX(y0, x0, n) + side * dy * 0.8 + 0.03 * zig(p.y, 30.0, n + 20.0 + fj)));
    br += step(0.0, dy) * step(dy, len) * (1.0 - dy / len) * ((1.0 - smoothstep(0.0, 0.0025, ddx)) + 0.35 * exp(-ddx * 90.0));
  }
  return vec3(0.75, 0.82, 1.0) * fl * (0.22 + 1.3 * (main + br * 0.8)) + vec3(0.9, 0.95, 1.0) * fl * main * 0.4;
}`},fireworks:{name:"Fireworks",glsl:`float fwSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }
vec2 fwPos(vec2 c, vec2 v, float s) { return c + v * (1.0 - exp(-2.5 * s)) / 2.5 + vec2(0.0, -0.06) * s * s / (1.0 + s); }
vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int b = 0; b < 2; b++) {
    float fb = float(b);
    float cyc = t / 3.3 + fb * 0.5;
    float n = floor(cyc), tt = fract(cyc) * 3.3;
    vec2 c = vec2((0.15 + 0.7 * hash(vec2(n, fb * 3.7))) * u_res.x / u_res.y, 0.6 + 0.25 * hash(vec2(n * 1.7, fb)));
    vec3 tint = 0.55 + 0.45 * cos(6.2831 * (hash(vec2(n, fb + 9.0)) + vec3(0.0, 0.33, 0.67)));
    vec3 tint2 = 0.55 + 0.45 * cos(6.2831 * (hash(vec2(n, fb + 19.0)) + vec3(0.0, 0.33, 0.67)));
    float s = tt;
    if (length(p - c) > 0.5) continue;
    float life = 1.0 - smoothstep(1.6, 2.8, s);
    col += mix(tint, vec3(1.0), 0.5) * exp(-length(p - c) * 9.0) * exp(-s * 6.0) * 1.2;
    for (int k = 0; k < 40; k++) {
      float fk = float(k);
      vec2 rnd = hash2(vec2(fk, n * 7.0 + fb));
      float a0 = (fk + rnd.x * 0.8) / 40.0 * 6.2831;
      vec2 v = vec2(cos(a0), sin(a0)) * (0.55 + 0.25 * rnd.y);
      vec2 p1 = fwPos(c, v, s), p0 = fwPos(c, v, max(s - 0.35, 0.0));
      float d = fwSeg(p, p0, p1);
      float along = clamp(dot(p - p0, p1 - p0) / max(dot(p1 - p0, p1 - p0), 1e-5), 0.0, 1.0);
      vec3 sc = mix(vec3(1.0, 0.97, 0.9), mix(tint, tint2, step(0.5, rnd.y)), smoothstep(0.1, 0.6, s));
      sc = mix(sc, vec3(1.0, 0.45, 0.15), smoothstep(1.2, 2.4, s) * 0.6);
      float glit = mix(1.0, step(0.5, hash(vec2(fk + n * 3.0, floor(t * 25.0)))), smoothstep(1.3, 1.8, s));
      col += sc * ((1.0 - smoothstep(0.0, 0.0025, d)) * (0.25 + 0.75 * along) + 0.25 * (1.0 - smoothstep(0.0, 0.01, d)) * along) * life * glit;
    }
  }
  return col;
}`},hearts:{name:"Hearts",glsl:`float hrt(vec2 p) { p.x = abs(p.x); if (p.y + p.x > 1.0) return length(p - vec2(0.25, 0.75)) - 0.35355339; vec2 a = p - vec2(0.0, 1.0), b = p - 0.5 * max(p.x + p.y, 0.0); return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y); }
vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    float sc = 4.0 + 3.0 * fk;
    vec2 q = p * sc;
    q.y -= t * (0.06 + 0.03 * fk) * sc;
    q.x += 0.2 * sin(t * 0.9 + q.y * 1.1 + fk * 2.0);
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id + fk * 3.3);
    float s = 0.18 + 0.12 * rnd.y;
    float d = hrt((f - (rnd - 0.5) * 0.3) / s + vec2(0.0, 0.5)) * s;
    col += mix(vec3(1.0, 0.25, 0.45), vec3(1.0, 0.55, 0.7), rnd.y) * step(0.55, rnd.x) * ((1.0 - smoothstep(0.0, 0.012, abs(d))) * 0.9 + (1.0 - smoothstep(-0.05, 0.0, d)) * 0.25 + exp(-max(d, 0.0) * 25.0) * 0.25);
  }
  return col;
}`},confetti:{name:"Confetti",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float sc = 8.0 + 6.0 * fk;
    vec2 q = p * sc;
    q.y += t * (0.12 + 0.03 * fk) * sc;
    q.x += 0.3 * sin(t * 1.5 + q.y * 0.8 + fk);
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id + fk * 9.1);
    vec2 r = f - (rnd - 0.5) * 0.5;
    float ang = t * (2.0 + 4.0 * rnd.y) + rnd.x * 6.28;
    r = vec2(cos(ang) * r.x - sin(ang) * r.y, sin(ang) * r.x + cos(ang) * r.y);
    float flip = abs(sin(t * (3.0 + 3.0 * rnd.x) + rnd.y * 10.0));
    vec2 bx = abs(r) - vec2(0.12 * flip + 0.01, 0.05);
    col += (0.55 + 0.45 * cos(6.2831 * (rnd.x * 3.0 + vec3(0.0, 0.33, 0.67)))) * (1.0 - smoothstep(0.0, 0.02, max(bx.x, bx.y))) * step(0.45, rnd.x) * (0.9 - 0.15 * fk) * (0.5 + 0.5 * flip);
  }
  return col;
}`},lanterns:{name:"Sky lanterns",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float sc = 3.5 + 3.0 * fk;
    vec2 q = p * sc;
    q.y -= t * (0.03 + 0.012 * fk) * sc;
    q.x += 0.2 * sin(t * 0.4 + q.y * 0.6 + fk * 2.3);
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id + fk * 4.4);
    vec2 d = (f - (rnd - 0.5) * 0.4) / (0.17 + 0.06 * rnd.y);
    vec2 bx = vec2(abs(d.x) - (0.55 + 0.15 * clamp(d.y, -1.0, 1.0)), abs(d.y) - 0.9);
    float body = 1.0 - smoothstep(-0.05, 0.05, max(bx.x, bx.y));
    float on = step(0.5, rnd.x) * (0.85 + 0.15 * sin(t * 9.0 + rnd.x * 40.0) * sin(t * 5.3 + rnd.y * 17.0)) * (1.0 - 0.25 * fk);
    col += vec3(1.0, 0.55, 0.18) * (body * (0.55 + 0.45 * (1.0 - smoothstep(-0.9, 0.9, d.y))) * 1.1 + exp(-length(d * vec2(1.0, 0.8)) * 1.6) * 0.35) * on;
    col += vec3(1.0, 0.85, 0.5) * exp(-length(d - vec2(0.0, -0.75)) * 6.0) * on;
  }
  return col;
}`},blossom:{name:"Cherry blossom",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    float sc = 6.0 + 4.0 * fk;
    vec2 q = p * sc;
    q.y += t * (0.05 + 0.015 * fk) * sc;
    q.x += 0.4 * sin(t * 0.8 + q.y * 0.5 + fk) + t * 0.03 * sc;
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 rnd = hash2(id + fk * 2.9);
    vec2 d = f - (rnd - 0.5) * 0.4;
    float ang = t * (1.0 + 1.5 * rnd.y) + rnd.x * 6.28;
    d = vec2(cos(ang) * d.x - sin(ang) * d.y, sin(ang) * d.x + cos(ang) * d.y);
    float flip = 0.35 + 0.65 * abs(sin(t * (1.5 + rnd.x) + rnd.y * 9.0));
    vec2 e = vec2(d.x / flip, d.y) / vec2(0.09, 0.14);
    float m = (1.0 - smoothstep(0.85, 1.0, length(vec2(e.x * (1.0 + 0.35 * e.y), e.y)))) * (1.0 - (1.0 - smoothstep(0.0, 0.25, abs(e.x))) * smoothstep(0.55, 0.9, e.y));
    col += mix(vec3(1.0, 0.6, 0.75), vec3(1.0, 0.85, 0.9), 0.5 + 0.5 * clamp(e.y, -1.0, 1.0)) * m * step(0.88, rnd.x) * (0.75 - 0.12 * fk) * (0.6 + 0.4 * flip);
  }
  return col;
}`},sparks:{name:"Electric sparks",glsl:`vec3 overlay(vec2 p, float t) {
  vec2 g = p * 3.0;
  vec2 id = floor(g); vec2 f = fract(g);
  float rnd = hash(id);
  float per = 1.2 + 2.0 * rnd;
  float n = floor(t / per + rnd * 5.0), ph = fract(t / per + rnd * 5.0);
  float on = step(0.4, hash(id + n * 3.1)) * (1.0 - smoothstep(0.3, 0.55, ph)) * (0.6 + 0.4 * step(0.5, hash(vec2(floor(t * 12.0), rnd))));
  vec2 a = 0.2 + 0.6 * hash2(id + n), b = 0.2 + 0.6 * hash2(id + n + 7.7);
  float L = max(length(b - a), 1e-3);
  vec2 dir = (b - a) / L, rel = f - a;
  float s = clamp(dot(rel, dir) / L, 0.0, 1.0), fr = floor(t * 10.0);
  float off = (noise(vec2(s * 8.0, n + fr)) - 0.5) * 0.12 * sin(3.14159 * s) + (noise(vec2(s * 25.0, n + 3.0 + fr)) - 0.5) * 0.04;
  float dd = abs(dot(rel, vec2(-dir.y, dir.x)) - off) + max(dot(rel, dir) - L, 0.0) + max(-dot(rel, dir), 0.0);
  return vec3(0.6, 0.8, 1.0) * ((1.0 - smoothstep(0.0, 0.006, dd)) + 0.4 * exp(-dd * 50.0)) * on;
}`},party:{name:"Party lights",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  float aspect = u_res.x / u_res.y;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = vec2(aspect * (0.5 + 0.45 * sin(t * (0.31 + 0.07 * fi) + fi * 1.7)), 0.5 + 0.42 * sin(t * (0.23 + 0.05 * fi) + fi * 2.9));
    vec3 cc = 0.5 + 0.5 * cos(6.2831 * (fi / 6.0 + vec3(0.0, 0.33, 0.67)));
    float d = length(p - c);
    col += cc * ((1.0 - smoothstep(0.08, 0.14, d)) * 0.35 + exp(-d * 6.0) * 0.1);
  }
  return col;
}`},ghosts:{name:"Ghosts",glsl:`vec3 overlay(vec2 p, float t) {
  vec3 col = vec3(0.0);
  for (int g = 0; g < 2; g++) {
    float fg = float(g);
    float cyc = t / (9.0 + 3.0 * fg) + fg * 0.45;
    float n = floor(cyc), ph = fract(cyc);
    float vis = smoothstep(0.0, 0.25, ph) * (1.0 - smoothstep(0.6, 0.9, ph)) * step(0.3, hash(vec2(n, fg + 1.0)));
    vec2 c = vec2((0.15 + 0.7 * hash(vec2(n, fg * 2.3))) * u_res.x / u_res.y, 0.3 + 0.45 * hash(vec2(n * 1.3, fg + 4.0))) + vec2(0.06 * sin(ph * 6.2831), 0.04 * ph);
    float sz = 0.16 + 0.06 * hash(vec2(n, fg + 7.0));
    if (vis <= 0.0 || length(p - c) > sz * 1.8) continue;
    vec2 d = (p - c) / sz;
    d.x -= 0.15 * sin(d.y * 2.5 - t * 1.8) * clamp(0.3 - d.y, 0.0, 1.5);
    float head = 1.0 - smoothstep(0.25, 0.48, length(d - vec2(0.0, 0.35)));
    float w = 0.4 + 0.12 * clamp(-d.y, 0.0, 1.0);
    float body = exp(-(d.x * d.x) / (w * w)) * smoothstep(-1.15, -0.1, d.y) * step(d.y, 0.4);
    float smoke = fbm(d * 2.6 + vec2(0.0, t * 0.5) + 0.5 * vec2(fbm(d * 3.0 - t * 0.3), 0.0));
    float dens = max(head, body) * (0.55 + 0.75 * smoke) * smoothstep(-1.2, -0.5, d.y + 0.35 * (smoke - 0.5));
    float holes = (1.0 - smoothstep(0.06, 0.1, length(vec2(abs(d.x) - 0.15, d.y - 0.42)))) + (1.0 - smoothstep(0.07, 0.12, length((d - vec2(0.0, 0.18)) * vec2(1.3, 0.8)))) * 0.8;
    col += vec3(0.78, 0.85, 0.95) * smoothstep(0.25, 0.9, dens * (1.0 - 0.9 * clamp(holes, 0.0, 1.0))) * 0.55 * vis;
  }
  return col;
}`},balloons:{name:"Balloons",glsl:`vec3 overlay(vec2 p, float t) {
  vec2 q = p * 2.2;
  q.y -= t * 0.045 * 2.2;
  q.x += 0.12 * sin(t * 0.5 + q.y * 0.7);
  vec2 id = floor(q); vec2 f = fract(q) - 0.5;
  vec2 rnd = hash2(id + 3.7);
  if (rnd.x < 0.78) return vec3(0.0);
  float tilt = 0.15 * sin(t * 0.8 + rnd.y * 6.28);
  vec2 d = f - vec2((rnd.y - 0.5) * 0.3, 0.12);
  d = vec2(cos(tilt) * d.x - sin(tilt) * d.y, sin(tilt) * d.x + cos(tilt) * d.y) / 0.15;
  float b = length(vec2(d.x * (1.0 + 0.2 * clamp(-d.y, 0.0, 1.0)), d.y * 0.92)) - 1.0;
  float inside = 1.0 - smoothstep(-0.03, 0.03, b);
  vec3 cc = 0.5 + 0.5 * cos(6.2831 * (rnd.y * 3.0 + vec3(0.0, 0.33, 0.67)));
  float r = clamp(length(d), 0.0, 1.2);
  vec3 body = cc * (0.35 + 0.35 * (1.0 - r * r)) + cc * cc * 0.25;
  float spec = (1.0 - smoothstep(0.0, 0.22, length((d - vec2(-0.35, 0.45)) * vec2(1.0, 1.5)))) * 0.85 + (1.0 - smoothstep(0.0, 0.1, length(d - vec2(0.38, -0.3)))) * 0.3;
  float knot = 1.0 - smoothstep(0.0, 0.06, length((d - vec2(0.0, -1.1)) * vec2(1.0, 1.6)) - 0.1);
  float sy = -1.18 - d.y;
  float str = (1.0 - smoothstep(0.0, 0.035, abs(d.x - 0.12 * sin(d.y * 3.0 + t * 1.5) * clamp(sy * 0.6, 0.0, 1.0)))) * step(0.0, sy) * (1.0 - smoothstep(1.0, 1.6, sy));
  return (body + vec3(spec)) * inside + cc * (1.0 - smoothstep(0.0, 0.12, abs(b))) * 0.25 + cc * knot * 0.5 + vec3(0.75) * str * 0.3;
}`}},Q0=o=>typeof o=="string"&&Object.prototype.hasOwnProperty.call(Q,o),oo=o=>`${B0}${q0}${Q[o].glsl}${A0}`;export{H0 as A,P0 as B,Y0 as C,U0 as D,F0 as E,C0 as F,X0 as G,A as H,z0 as K,Q as O,O0 as P,s0 as R,N0 as S,R as a,_ as b,t0 as c,z as d,a0 as e,i0 as f,n0 as g,_0 as h,Q0 as i,R0 as j,F as k,E0 as l,$0 as m,W0 as n,oo as o,f0 as p,G0 as q,L0 as r,D0 as s,Z0 as t,V0 as u,J0 as v,x0 as w,c0 as x,j0 as y,K0 as z};
