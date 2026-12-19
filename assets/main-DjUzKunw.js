const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./webgl-DmsBBxC_.js","./expression-Bl_GL2tO.js","./basemap-Bshh0xSB.js","./basemap-BElIKJdB.css","./webgpu-BzWlB_8U.js"])))=>i.map(i=>d[i]);
var Tp=Object.defineProperty;var Lp=(i,e,t)=>e in i?Tp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var h=(i,e,t)=>Lp(i,typeof e!="symbol"?e+"":e,t);import{i as Ee,e as ke,c as Ap,a as le,t as Cp,l as Ht,f as Ss,b as ui,d as We,g as Jo,s as Mp}from"./basemap-Bshh0xSB.js";const fi=1440,S=228,ut=266,on=[470,578],En=[940,1004];function Ip(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const Re=Ip(20261215),N={back:"#141929",mid:"#192032",tower:"#1D2539",hill:"#131A2A",tree:"#17202F",edge:"#2C3550",steel:"#4A5677",light:"#FFB81C",light2:"#FFD98A",water:"#10243A",river:"#2E5F8F"},H=[],ft=[];function ni(i,e,t,n,s,{cw:r=7,ch:o=9,ww:a=3,wh:c=4}={}){for(let l=e+2;l+c<=n;l+=o)for(let u=i+3;u+a<=i+t-2;u+=r)Re()<s&&ft.push([u,l,a,c])}function di(i,e,t,{fill:n=N.mid,base:s=S,roof:r="flat",density:o=.28}={}){const a=s-t;r==="mansard"?H.push(`<path d="M${i} ${s}V${a+6}L${i+4} ${a}H${i+e-4}L${i+e} ${a+6}V${s}Z" fill="${n}"/>`):r==="gable"?H.push(`<path d="M${i} ${s}V${a+7}L${i+e/2} ${a-2}L${i+e} ${a+7}V${s}Z" fill="${n}"/>`):H.push(`<rect x="${i}" y="${a}" width="${e}" height="${t}" fill="${n}"/>`),ni(i,a+(r==="flat"?4:9),e,s-6,o)}function ct(i,e,t,n,s={}){let r=i;for(;r<e-6;){const o=Math.min(10+Math.floor(Re()*12),e-r);di(r,o,t+Math.floor(Re()*(n-t)),{roof:Re()<.55?"mansard":"flat",...s}),r+=o+1}}function Rp(){ct(0,150,22,44,{density:.2}),H.push(`<path d="M150 ${S}V${S-96}L178 ${S-108}V${S}Z" fill="${N.back}"/>`),ni(152,S-92,24,S-6,.22),H.push(`<rect x="182" y="${S-70}" width="22" height="70" fill="${N.back}"/>`),ni(182,S-66,22,S-6,.2),ct(204,228,30,50,{density:.22});const i=230,e=46;H.push(`<path d="M${i} ${S}V${S-170}H${i+e}V${S}Z" fill="${N.tower}"/>`),H.push(`<path d="M${i+15} ${S-168}V${S}M${i+31} ${S-168}V${S}" stroke="#151B2B" stroke-width="1.5"/>`),H.push(`<path d="M${i} ${S-170}H${i+e}" stroke="${N.edge}" stroke-width="1.5"/>`),ni(i,S-166,e,S-8,.36),ct(278,300,34,54,{density:.25});const t=302,n=40;H.push('<defs><linearGradient id="sk-cyl" x1="0" x2="1"><stop offset="0" stop-color="#161D2E"/><stop offset=".55" stop-color="#232B42"/><stop offset="1" stop-color="#151B2B"/></linearGradient></defs>'),H.push(`<rect x="${t}" y="${S-142}" width="${n}" height="142" fill="url(#sk-cyl)"/>`),H.push(`<path d="M${t+2} ${S-142}L${t+n/2} ${S-165}L${t+n-2} ${S-142}Z" fill="#2A2F45"/>`),H.push(`<path d="M${t+n/2} ${S-165}L${t+n-2} ${S-142}" stroke="#8A6A2A" stroke-width="1.2"/>`),ni(t+2,S-138,n-4,S-8,.4,{cw:6}),ft.push([t+n/2-1.5,S-152,3,4,1]),ct(344,366,36,56,{density:.25});const s=368,r=36;H.push(`<path d="M${s} ${S}V${S-150}L${s+r} ${S-172}V${S}Z" fill="${N.tower}"/>`),H.push(`<path d="M${s} ${S-150}L${s+r} ${S-172}" stroke="${N.edge}" stroke-width="1.5"/>`),H.push(`<path d="M${s+r/2} ${S-161}V${S-202}" stroke="${N.edge}" stroke-width="2"/>`),ni(s,S-146,r,S-8,.42),ft.push([s+r/2-1.5,S-204,3,3,1]),ct(406,on[0]-2,34,52,{density:.3})}function Bp(){let i=on[1]+3;di(i,52,46,{density:.3}),H.push(`<path d="M${i+2} ${S-46}A24 24 0 0 1 ${i+50} ${S-46}Z" fill="${N.mid}"/>`),H.push(`<path d="M${i+6} ${S-48}A20 20 0 0 1 ${i+46} ${S-48}" fill="none" stroke="#8A6A2A" stroke-width="1.5"/>`),i+=54,ct(i,i+50,30,46,{density:.3}),i+=52,di(i,48,44,{density:.25}),H.push(`<rect x="${i+14}" y="${S-58}" width="20" height="14" fill="${N.mid}"/><path d="M${i+12} ${S-58}Q${i+24} ${S-84} ${i+36} ${S-58}Z" fill="${N.mid}"/><path d="M${i+24} ${S-81}V${S-90}" stroke="${N.mid}" stroke-width="2"/>`),i+=50,ct(i,i+46,30,46,{density:.3}),i+=48,di(i,30,40,{roof:"gable",density:.1}),H.push(`<path d="M${i+2} ${S-34}V${S-58}L${i+7} ${S-88}L${i+12} ${S-58}V${S-34}Z" fill="${N.mid}"/><path d="M${i+18} ${S-34}V${S-54}L${i+23} ${S-80}L${i+28} ${S-54}V${S-34}Z" fill="${N.mid}"/>`),i+=32,ct(i,En[0]-2,28,48,{density:.3})}const hi=104,At=En[1]+2,ea=1168;function Gi(i){if(i<=At)return S;if(i<ea){const t=(i-At)/(ea-At);return S-(S-hi)*(.5-.5*Math.cos(Math.PI*Math.min(1,t*1.08)))}if(i<=1350)return hi;const e=(i-1350)/(fi-1350);return hi+30*e*e}function Op(){let i=`M${At} ${S}`;for(let f=At+2;f<=fi;f+=3)i+=`L${f} ${Gi(f).toFixed(1)}`;H.push(`<path d="${i}L${fi} ${ut}L${At} ${ut}Z" fill="${N.hill}"/>`);for(let f=At+30;f<ea+30;f+=6+Re()*5){const d=5+Re()*5;H.push(`<circle cx="${f.toFixed(1)}" cy="${(Gi(f)+d*.45).toFixed(1)}" r="${d.toFixed(1)}" fill="${N.tree}"/>`)}for(const[f,d]of[[1046,22],[1074,30],[1092,14],[1112,26],[1132,18]]){const g=Gi(f)+d;H.push(`<path d="M${f} ${g}V${g-12}L${f+5} ${g-17}L${f+10} ${g-12}V${g}Z" fill="${N.mid}"/>`),ft.push([f+3,g-9,3,4])}let e=En[1]+3;for(;e<1084;){if(e>=1020&&e<1032){H.push(`<path d="M${e} ${S}V${S-52}H${e+9}V${S-62}H${e+15}V${S-48}H${e+25}V${S-62}H${e+31}V${S-52}H${e+40}V${S}Z" fill="${N.mid}"/>`),H.push(`<circle cx="${e+20}" cy="${S-36}" r="5" fill="none" stroke="#8A6A2A" stroke-width="1.2"/>`),e+=41;continue}const f=8+Math.floor(Re()*6);di(e,f,32+Math.floor(Re()*16),{roof:"gable",density:.34}),e+=f+1}const t=1182,n=hi+1,s=f=>{const d=n-50,g=15;let p="";for(let m=0;m<4;m++)p+=`<rect x="${f+m*4}" y="${d-4}" width="2.6" height="4"/>`;return`<rect x="${f}" y="${d}" width="${g}" height="50"/><rect x="${f-1.5}" y="${d+6}" width="${g+3}" height="3"/>${p}`};H.push(`<g fill="${N.mid}">
    <rect x="${t}" y="${n-30}" width="86" height="30"/>
    <path d="M${t+12} ${n-30}L${t+20} ${n-36}H${t+66}L${t+74} ${n-30}Z"/>
    ${s(t-4)}${s(t+75)}
    <rect x="${t-30}" y="${n-20}" width="26" height="20"/>
    <rect x="${t-24}" y="${n-42}" width="11" height="22"/>
    <path d="M${t-25} ${n-42}Q${t-18.5} ${n-52} ${t-12} ${n-42}Z"/>
  </g>`),H.push(`<circle cx="${t-18.5}" cy="${n-55}" r="4" fill="${N.light}" opacity=".12"/><path d="M${t-18.5} ${n-58}V${n-52}" stroke="${N.light}" stroke-width="1.8" stroke-linecap="round"/>`);for(let f=0;f<6;f++)ft.push([t+14+f*10,n-22,3,9]);ft.push([t+2,n-38,3,5],[t+81,n-38,3,5]);const r=1318,o=hi+2,a=o-70,c=f=>3+11*((f-a)/(o-a))**1.4;let l=`M${r-c(o)} ${o}L${r-c(a)} ${a}M${r+c(o)} ${o}L${r+c(a)} ${a}`;const u=[o,o-16,o-30,o-42,o-52,o-61,a];for(let f=0;f<u.length-1;f++){const d=u[f],g=u[f+1];l+=`M${r-c(d)} ${d}L${r+c(g)} ${g}M${r+c(d)} ${d}L${r-c(g)} ${g}M${r-c(g)} ${g}H${r+c(g)}`}H.push(`<path d="M${r-c(o)} ${o}L${r-c(a)} ${a}H${r+c(a)}L${r+c(o)} ${o}Z" fill="${N.back}" opacity=".6"/>`),H.push(`<path d="${l}" stroke="${N.steel}" stroke-width="1.1" fill="none"/>`),H.push(`<rect x="${r-7}" y="${a-9}" width="14" height="9" fill="${N.mid}" stroke="${N.steel}" stroke-width="1"/>`),H.push(`<path d="M${r} ${a-9}V${a-30}" stroke="${N.steel}" stroke-width="1.6"/>`),ft.push([r-4,a-6,2.5,3],[r+1.5,a-6,2.5,3],[r-1,a-33,2,3,1]);for(let f=1362;f<fi-8;f+=12+Math.floor(Re()*8)){const d=9+Math.floor(Re()*5),g=Math.max(Gi(f),Gi(f+d))+3;di(f,d,12+Math.floor(Re()*10),{fill:N.mid,base:g,roof:"gable",density:.25})}for(let f=1140;f<1176;f+=7)H.push(`<circle cx="${f}" cy="${hi+1}" r="${5+f%3}" fill="${N.tree}"/>`)}function kp(){const i=[`<defs><linearGradient id="sk-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${N.water}"/><stop offset="1" stop-color="${N.water}" stop-opacity="0"/></linearGradient></defs>`];for(const[e,t,n]of[[...on,"Rhône"],[...En,"Saône"]]){const s=(e+t)/2,r=t-e;i.push(`<path d="M${e-3} ${S}C${e+4} ${S}, ${e+6} ${S+6}, ${e+12} ${S+8}C${e+r*.3} ${S+12}, ${e+r*.3} ${ut}, ${s} ${ut}C${t-r*.3} ${ut}, ${t-r*.3} ${S+12}, ${t-12} ${S+8}C${t-6} ${S+6}, ${t-4} ${S}, ${t+3} ${S}Z" fill="url(#sk-water)"/>`);const o=r>80?4:3,a=r/o;let c="";for(let l=0;l<o;l++)c+=`M${e+l*a} ${S-1}Q${e+(l+.5)*a} ${S-10} ${e+(l+1)*a} ${S-1}`;i.push(`<rect x="${e-2}" y="${S-13}" width="${r+4}" height="3" rx="1" fill="${N.mid}"/><path d="${c}" fill="none" stroke="${N.mid}" stroke-width="3"/>`);for(let l=1;l<o*2;l++)i.push(`<circle cx="${(e+l*a/2).toFixed(1)}" cy="${S-15}" r="1.2" fill="${N.light2}" opacity=".8"/>`);for(let l=1;l<o*2;l+=2){const u=e+l*a/2;i.push(`<path d="M${(u-4).toFixed(1)} ${S+5}h8M${(u-2).toFixed(1)} ${S+9}h4" stroke="${N.light}" stroke-opacity=".35" stroke-width="1"/>`)}i.push(`<path d="M${e+16} ${S+14}h${r*.25}M${s+4} ${S+18}h${r*.2}" stroke="${N.river}" stroke-opacity=".8" stroke-width="1"/>`),i.push(`<text x="${s}" y="${ut-8}" text-anchor="middle" fill="#7FB2EA" font-family="Fraunces Variable, Georgia, serif" font-style="italic" font-size="13">${n}</text>`)}return i.push(`<path d="M0 ${S}H${on[0]-3}M${on[1]+3} ${S}H${En[0]-3}" stroke="${N.edge}" stroke-width="1"/>`),i.join("")}Rp();Bp();Op();const Dp=ft.map(([i,e,t,n,s],r)=>{const o=s?N.light:r%5===0?N.light2:N.light,a=s?1:(.45+r*37%50/100).toFixed(2);return`<rect${!s&&r%23===0?` class="tw" style="animation-delay: -${r%7*.9}s"`:""} x="${+i.toFixed(1)}" y="${+e.toFixed(1)}" width="${t}" height="${n}" fill="${o}" opacity="${a}"/>`}).join(""),$p=`<svg viewBox="0 0 ${fi} ${ut}" role="img" aria-label="Silhouette de Lyon vue de la Croix-Rousse : les tours To-Lyon, Crayon et Incity, le Rhône, la Presqu’île et l’Opéra, la Saône, le Vieux Lyon, la basilique de Fourvière et la tour métallique">
<defs><linearGradient id="sky-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0D14" stop-opacity="0"/><stop offset="1" stop-color="#0B0D14" stop-opacity=".55"/></linearGradient></defs>
${H.join("")}
<g>${Dp}</g>
<rect x="0" y="${S-36}" width="${fi}" height="${ut-S+36}" fill="url(#sky-fade)" pointer-events="none"/>
${kp()}
</svg>`,Fp=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Np(i=document){const e=i.querySelectorAll("[data-reveal]"),t=s=>{s.classList.add("in"),Fp()||s.querySelectorAll("animateMotion").forEach(r=>{try{r.beginElement()}catch{}})};if(!("IntersectionObserver"in window)){e.forEach(t);return}const n=new IntersectionObserver(s=>{for(const r of s)r.isIntersecting&&(t(r.target),n.unobserve(r.target))},{threshold:.25});e.forEach(s=>n.observe(s))}const Up=`<g class="rider" transform="translate(-12 -27)">
  <path d="M2 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0M16 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0M12 19v-4l-3 -3l5 -4l2 3h3M13.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;let zp=0;function ji({icon:i="bike",merge:e=700,flip:t=!1,color:n="var(--gold)"}={}){const s=`cf${zp++}`,r=e,o=46,a=d=>t?-d:d,c=`M0 ${o-30} C ${r*.16} ${o-30+a(-18)}, ${r*.3} ${o-8+a(10)}, ${r*.47} ${o-18+a(4)} S ${r*.8} ${o-34+a(-6)}, ${r} ${o}`,l=`M0 ${o+30} C ${r*.2} ${o+30+a(16)}, ${r*.36} ${o+6+a(-8)}, ${r*.54} ${o+20+a(-4)} S ${r*.84} ${o+34+a(6)}, ${r} ${o}`,u=`M${r} ${o} C ${r+140} ${o}, ${r+200} ${o+a(16)}, ${r+330} ${o+a(14)} S 1200 ${o-a(12)}, 1320 ${o-a(4)}`,f=`${c.replace(/^M0/,"M0")} ${u.replace(/^M[\d.]+ [\d.]+/,"")}`;return`
<div class="confluence" data-reveal aria-hidden="true">
<svg viewBox="0 0 1320 96" style="color: ${n}">
  <defs><linearGradient id="${s}g" x1="0" x2="1"><stop offset="0" stop-color="#2E5F8F"/><stop offset=".85" stop-color="#2E5F8F"/><stop offset="1" stop-color="#2E5F8F" stop-opacity="0"/></linearGradient></defs>
  <path d="${c}" fill="none" stroke="#2E5F8F" stroke-width="3.5"/>
  <path d="${l}" fill="none" stroke="#2E5F8F" stroke-width="2"/>
  <path d="${u}" fill="none" stroke="url(#${s}g)" stroke-width="5"/>
  <path class="current" d="${c}" fill="none" stroke="#7FB2EA" stroke-width="1.4"/>
  <path class="current slow" d="${l}" fill="none" stroke="#7FB2EA" stroke-width="1.1"/>
  <path class="current" d="${u}" fill="none" stroke="#7FB2EA" stroke-width="1.6"/>
  <text x="14" y="${o-36}" class="cf-label">Rhône</text>
  <text x="14" y="${o+52}" class="cf-label">Saône</text>
  <g transform="translate(${r} ${o})">
    <circle r="19" fill="#0B0D14" stroke="currentColor" stroke-width="1.5"/>
    <g transform="translate(-11 -11)" class="cf-ico">${Ee(i,{size:22})}</g>
  </g>
  <g class="cf-bike" style="color: var(--gold)">${Up}<animateMotion dur="7s" begin="indefinite" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".35 0 .25 1" path="${f}"/></g>
</svg></div>`}const Gp=()=>`<div class="skyline">${$p}</div>`,jp=i=>`station.html#${i}`,wr=(i,e)=>i==null?ke(e):`<a class="st-link" href="${jp(i)}">${ke(e)}</a>`;function Pl(i,e){let t=ke(i);if(!(e!=null&&e.length))return t;const n=[...e].sort((r,o)=>o[1].length-r[1].length),s=[];for(const[r,o]of n){const a=ke(o);!a||!t.includes(a)||(t=t.split(a).join(`\0${s.length}\0`),s.push(wr(r,o)))}return t.replace(/\u0000(\d+)\u0000/g,(r,o)=>s[Number(o)])}function Ts(i,e){if(!i)throw new Error(e||"loader assertion failed.")}const fc=!!(typeof process!="object"||String(process)!=="[object process]"||process.browser),El=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version);El&&parseFloat(El[1]);const xt=globalThis,qt=globalThis.process||{},Vp=globalThis.navigator||{};function Sd(i){var n,s;if(typeof window<"u"&&((n=window.process)==null?void 0:n.type)==="renderer"||typeof process<"u"&&((s=process.versions)!=null&&s.electron))return!0;const t=typeof navigator<"u"&&navigator.userAgent;return!!(t&&t.indexOf("Electron")>=0)}function Li(){return!(typeof process=="object"&&String(process)==="[object process]"&&!(process!=null&&process.browser))||Sd()}function Wp(i){return Li()?Sd()?"Electron":(Vp.userAgent||"").indexOf("Edge")>-1?"Edge":globalThis.chrome?"Chrome":globalThis.safari?"Safari":globalThis.mozInnerScreenX?"Firefox":"Unknown":"Node"}const Td="4.1.2";function dc(i,e){if(!i)throw new Error("Assertion failed")}function Ld(i){if(!i)return 0;let e;switch(typeof i){case"number":e=i;break;case"object":e=i.logLevel||i.priority||0;break;default:return 0}return dc(Number.isFinite(e)&&e>=0),e}function Hp(i){const{logLevel:e,message:t}=i;i.logLevel=Ld(e);const n=i.args?Array.from(i.args):[];for(;n.length&&n.shift()!==t;);switch(typeof e){case"string":case"function":t!==void 0&&n.unshift(t),i.message=e;break;case"object":Object.assign(i,e);break}typeof i.message=="function"&&(i.message=i.message());const s=typeof i.message;return dc(s==="string"||s==="object"),Object.assign(i,{args:n},i.opts)}const ri=()=>{};class qp{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...t){return this._log("warn",0,e,t,{once:!0})}error(e,...t){return this._log("error",0,e,t)}log(e,t,...n){return this._log("log",e,t,n)}info(e,t,...n){return this._log("info",e,t,n)}once(e,t,...n){return this._log("once",e,t,n,{once:!0})}_log(e,t,n,s,r={}){const o=Hp({logLevel:t,message:n,args:this._buildArgs(t,n,s),opts:r});return this._createLogFunction(e,o,r)}_buildArgs(e,t,n){return[e,t,...n]}_createLogFunction(e,t,n){if(!this._shouldLog(t.logLevel))return ri;const s=this._getOnceTag(n.tag??t.tag??t.message);if((n.once||t.once)&&s!==void 0){if(this._onceCache.has(s))return ri;this._onceCache.add(s)}return this._emit(e,t)}_shouldLog(e){return this.getLevel()>=Ld(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}}function Yp(i){try{const e=window[i],t="__storage_test__";return e.setItem(t,t),e.removeItem(t),e}catch{return null}}class Xp{constructor(e,t,n="sessionStorage"){this.storage=Yp(n),this.id=e,this.config=t,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const t=JSON.stringify(this.config);this.storage.setItem(this.id,t)}}_loadConfiguration(){let e={};if(this.storage){const t=this.storage.getItem(this.id);e=t?JSON.parse(t):{}}return Object.assign(this.config,e),this}}function Zp(i){let e;return i<10?e=`${i.toFixed(2)}ms`:i<100?e=`${i.toFixed(1)}ms`:i<1e3?e=`${i.toFixed(0)}ms`:e=`${(i/1e3).toFixed(2)}s`,e}function Kp(i,e=8){const t=Math.max(e-i.length,0);return`${" ".repeat(t)}${i}`}var Ls;(function(i){i[i.BLACK=30]="BLACK",i[i.RED=31]="RED",i[i.GREEN=32]="GREEN",i[i.YELLOW=33]="YELLOW",i[i.BLUE=34]="BLUE",i[i.MAGENTA=35]="MAGENTA",i[i.CYAN=36]="CYAN",i[i.WHITE=37]="WHITE",i[i.BRIGHT_BLACK=90]="BRIGHT_BLACK",i[i.BRIGHT_RED=91]="BRIGHT_RED",i[i.BRIGHT_GREEN=92]="BRIGHT_GREEN",i[i.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",i[i.BRIGHT_BLUE=94]="BRIGHT_BLUE",i[i.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",i[i.BRIGHT_CYAN=96]="BRIGHT_CYAN",i[i.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(Ls||(Ls={}));const Qp=10;function Sl(i){return typeof i!="string"?i:(i=i.toUpperCase(),Ls[i]||Ls.WHITE)}function Jp(i,e,t){return!Li&&typeof i=="string"&&(e&&(i=`\x1B[${Sl(e)}m${i}\x1B[39m`),t&&(i=`\x1B[${Sl(t)+Qp}m${i}\x1B[49m`)),i}function em(i,e=["constructor"]){const t=Object.getPrototypeOf(i),n=Object.getOwnPropertyNames(t),s=i;for(const r of n){const o=s[r];typeof o=="function"&&(e.find(a=>r===a)||(s[r]=o.bind(i)))}}class Ad{getHighResolutionTimer(){var t,n,s;let e;if(Li()&&xt.performance)e=(n=(t=xt==null?void 0:xt.performance)==null?void 0:t.now)==null?void 0:n.call(t);else if("hrtime"in qt){const r=(s=qt==null?void 0:qt.hrtime)==null?void 0:s.call(qt);e=r[0]*1e3+r[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){var n;const e=xt==null?void 0:xt.performance,t=(n=e==null?void 0:e.memory)==null?void 0:n.usedJSHeapSize;return t==null?null:Math.trunc(t/1024/1024)}}const Tt=new Ad;globalThis.Probe=Ad;globalThis.probe=Tt;const Yt={debug:Li()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},jr={enabled:!0,level:0};class kn extends qp{constructor({id:e}={id:""}){super({level:0}),this.VERSION=Td,this._startTs=Tt.getHighResolutionTimer(),this._deltaTs=Tt.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new Xp(`__probe-${this.id}__`,{[this.id]:jr}),this.timeStamp(`${this.id} started`),em(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((Tt.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((Tt.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,t){this._updateConfiguration({[e]:t})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,t){if(!e)throw new Error(t||"Assertion failed")}warn(e,...t){return this._log("warn",0,e,t,{method:Yt.warn,once:!0})}error(e,...t){return this._log("error",0,e,t,{method:Yt.error})}deprecated(e,t){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${t}\` instead`)}removed(e,t){return this.error(`\`${e}\` has been removed. Use \`${t}\` instead`)}probe(e,t,...n){const s=Tt.getMemoryUsageMB();if(s!==null){const r=`${s}MB `;typeof t=="function"?t=()=>`${r}${t()}`:typeof t=="string"&&(t=`${r}${t}`)}return this._log("log",e,t,n,{method:Yt.log,time:!0,once:!0})}log(e,t,...n){return this._log("log",e,t,n,{method:Yt.debug})}info(e,t,...n){return this._log("info",e,t,n,{method:console.info})}once(e,t,...n){return this._log("once",e,t,n,{method:Yt.debug||Yt.info,once:!0})}table(e,t,n){return t?this._log("table",e,t,n&&[n]||[],{method:console.table||ri,tag:im(t)}):ri}time(e,t){return this._log("time",e,t,[],{method:console.time?console.time:console.info})}timeEnd(e,t){return this._log("time",e,t,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,t){return this._log("time",e,t,[],{method:console.timeStamp||ri})}group(e,t,n={collapsed:!1}){const s=(n.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,t,[],{method:s})}groupCollapsed(e,t,n={}){return this.group(e,t,Object.assign({},n,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||ri})}withGroup(e,t,n){this.group(e,t)();try{n()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,t){const n=t.method;dc(n),t.total=this.getTotal(),t.delta=this.getDelta(),this._deltaTs=Tt.getHighResolutionTimer();const s=tm(this.id,t.message,t);return n.bind(console,s,...t.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(jr),this._storage.config[this.id]}_updateConfiguration(e){const t=this._storage.config[this.id]||{...jr};this._storage.setConfiguration({[this.id]:{...t,...e}})}}kn.VERSION=Td;function tm(i,e,t){if(typeof e=="string"){const n=t.time?Kp(Zp(t.total)):"";e=t.time?`${i}: ${n}  ${e}`:`${i}: ${e}`,e=Jp(e,t.color,t.background)}return e}function im(i){for(const e in i)for(const t in i[e])return t||"untitled";return"empty"}const Vr="4.5.5",nm=Vr[0]>="0"&&Vr[0]<="9"?`v${Vr}`:"";function sm(){const i=new kn({id:"loaders.gl"});return globalThis.loaders||(globalThis.loaders={}),globalThis.loaders.log=i,globalThis.loaders.version=nm,globalThis.probe||(globalThis.probe={}),globalThis.probe.loaders=i,i}const rm=sm(),om=i=>typeof i=="boolean",Ze=i=>typeof i=="function",Gt=i=>i!==null&&typeof i=="object",Tl=i=>Gt(i)&&i.constructor==={}.constructor,Cd=i=>typeof SharedArrayBuffer<"u"&&i instanceof SharedArrayBuffer,hc=i=>Gt(i)&&typeof i.byteLength=="number"&&typeof i.slice=="function",am=i=>!!i&&Ze(i[Symbol.iterator]),cm=i=>!!i&&Ze(i[Symbol.asyncIterator]),jt=i=>typeof Response<"u"&&i instanceof Response||Gt(i)&&Ze(i.arrayBuffer)&&Ze(i.text)&&Ze(i.json),Vt=i=>typeof Blob<"u"&&i instanceof Blob,lm=i=>typeof ReadableStream<"u"&&i instanceof ReadableStream||Gt(i)&&Ze(i.tee)&&Ze(i.cancel)&&Ze(i.getReader),um=i=>Gt(i)&&Ze(i.read)&&Ze(i.pipe)&&om(i.readable),Md=i=>lm(i)||um(i);function fm(i,e){return Id(i||{},e)}function Id(i,e,t=0){if(t>3)return e;const n={...i};for(const[s,r]of Object.entries(e))r&&typeof r=="object"&&!Array.isArray(r)?n[s]=Id(n[s]||{},e[s],t+1):n[s]=e[s];return n}const dm="latest";function hm(){var i;return(i=globalThis._loadersgl_)!=null&&i.version||(globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version="4.5.5"),globalThis._loadersgl_.version}const gm=hm();function mt(i,e){if(!i)throw new Error(e||"loaders.gl assertion failed.")}const Mt=typeof process!="object"||String(process)!=="[object process]"||process.browser,pm=typeof window<"u"&&typeof window.orientation<"u",Ll=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version);Ll&&parseFloat(Ll[1]);class mm{constructor(e,t){h(this,"name");h(this,"workerThread");h(this,"isRunning",!0);h(this,"result");h(this,"_resolve",()=>{});h(this,"_reject",()=>{});this.name=e,this.workerThread=t,this.result=new Promise((n,s)=>{this._resolve=n,this._reject=s})}postMessage(e,t){this.workerThread.postMessage({source:"loaders.gl",type:e,payload:t})}done(e){mt(this.isRunning),this.isRunning=!1,this._resolve(e)}error(e){mt(this.isRunning),this.isRunning=!1,this._reject(e)}}class Wr{terminate(){}}const Hr=new Map;function bm(i){mt(i.source&&!i.url||!i.source&&i.url);let e=Hr.get(i.source||i.url);return e||(i.url&&(e=ym(i.url),Hr.set(i.url,e)),i.source&&(e=Rd(i.source),Hr.set(i.source,e))),mt(e),e}function ym(i){if(!i.startsWith("http"))return i;const e=_m(i);return Rd(e)}function Rd(i){const e=new Blob([i],{type:"application/javascript"});return URL.createObjectURL(e)}function _m(i){return`try {
  importScripts('${i}');
} catch (error) {
  console.error(error);
  throw error;
}`}function Bd(i,e=!0,t){const n=t||new Set;if(i){if(Al(i))n.add(i);else if(Al(i.buffer))n.add(i.buffer);else if(!ArrayBuffer.isView(i)){if(e&&typeof i=="object")for(const s in i)Bd(i[s],e,n)}}return t===void 0?Array.from(n):[]}function Al(i){return i?i instanceof ArrayBuffer||typeof MessagePort<"u"&&i instanceof MessagePort||typeof ImageBitmap<"u"&&i instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas:!1}const qr=()=>{};class ta{constructor(e){h(this,"name");h(this,"source");h(this,"url");h(this,"terminated",!1);h(this,"worker");h(this,"onMessage");h(this,"onError");h(this,"_loadableURL","");const{name:t,source:n,url:s}=e;mt(n||s),this.name=t,this.source=n,this.url=s,this.onMessage=qr,this.onError=r=>console.log(r),this.worker=Mt?this._createBrowserWorker():this._createNodeWorker()}static isSupported(){return typeof Worker<"u"&&Mt||typeof Wr<"u"&&!Mt}destroy(){this.onMessage=qr,this.onError=qr,this.worker.terminate(),this.terminated=!0}get isRunning(){return!!this.onMessage}postMessage(e,t){t=t||Bd(e),this.worker.postMessage(e,t)}_getErrorFromErrorEvent(e){let t="Failed to load ";return t+=`worker ${this.name} from ${this.url}. `,e.message&&(t+=`${e.message} in `),e.lineno&&(t+=`:${e.lineno}:${e.colno}`),new Error(t)}_createBrowserWorker(){this._loadableURL=bm({source:this.source,url:this.url});const e=new Worker(this._loadableURL,{name:this.name});return e.onmessage=t=>{t.data?this.onMessage(t.data):this.onError(new Error("No data received"))},e.onerror=t=>{this.onError(this._getErrorFromErrorEvent(t)),this.terminated=!0},e.onmessageerror=t=>console.error(t),e}_createNodeWorker(){let e;if(this.url){const n=this.url.includes(":/")||this.url.startsWith("/")?this.url:`./${this.url}`,s=this.url.endsWith(".ts")||this.url.endsWith(".mjs")?"module":"commonjs";e=new Wr(n,{eval:!1,type:s})}else if(this.source)e=new Wr(this.source,{eval:!0});else throw new Error("no worker");return e.on("message",t=>{this.onMessage(t)}),e.on("error",t=>{this.onError(t)}),e.on("exit",t=>{}),e}}class vm{constructor(e){h(this,"name","unnamed");h(this,"source");h(this,"url");h(this,"maxConcurrency",1);h(this,"maxMobileConcurrency",1);h(this,"onDebug",()=>{});h(this,"reuseWorkers",!0);h(this,"props",{});h(this,"jobQueue",[]);h(this,"idleQueue",[]);h(this,"count",0);h(this,"isDestroyed",!1);this.source=e.source,this.url=e.url,this.setProps(e)}static isSupported(){return ta.isSupported()}destroy(){this.idleQueue.forEach(e=>e.destroy()),this.isDestroyed=!0}setProps(e){this.props={...this.props,...e},e.name!==void 0&&(this.name=e.name),e.maxConcurrency!==void 0&&(this.maxConcurrency=e.maxConcurrency),e.maxMobileConcurrency!==void 0&&(this.maxMobileConcurrency=e.maxMobileConcurrency),e.reuseWorkers!==void 0&&(this.reuseWorkers=e.reuseWorkers),e.onDebug!==void 0&&(this.onDebug=e.onDebug)}async startJob(e,t=(s,r,o)=>s.done(o),n=(s,r)=>s.error(r)){const s=new Promise(r=>(this.jobQueue.push({name:e,onMessage:t,onError:n,onStart:r}),this));return this._startQueuedJob(),await s}async _startQueuedJob(){if(!this.jobQueue.length)return;const e=this._getAvailableWorker();if(!e)return;const t=this.jobQueue.shift();if(t){this.onDebug({message:"Starting job",name:t.name,workerThread:e,backlog:this.jobQueue.length});const n=new mm(t.name,e);e.onMessage=s=>t.onMessage(n,s.type,s.payload),e.onError=s=>t.onError(n,s),t.onStart(n);try{await n.result}catch(s){console.error(`Worker exception: ${s}`)}finally{this.returnWorkerToQueue(e)}}}returnWorkerToQueue(e){!Mt||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(e.destroy(),this.count--):this.idleQueue.push(e),this.isDestroyed||this._startQueuedJob()}_getAvailableWorker(){if(this.idleQueue.length>0)return this.idleQueue.shift()||null;if(this.count<this._getMaxConcurrency()){this.count++;const e=`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`;return new ta({name:e,source:this.source,url:this.url})}return null}_getMaxConcurrency(){return pm?this.maxMobileConcurrency:this.maxConcurrency}}const wm={maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}},at=class at{constructor(e){h(this,"props");h(this,"workerPools",new Map);this.props={...wm},this.setProps(e),this.workerPools=new Map}static isSupported(){return ta.isSupported()}static getWorkerFarm(e={}){return at._workerFarm=at._workerFarm||new at({}),at._workerFarm.setProps(e),at._workerFarm}destroy(){for(const e of this.workerPools.values())e.destroy();this.workerPools=new Map}setProps(e){this.props={...this.props,...e};for(const t of this.workerPools.values())t.setProps(this._getWorkerPoolProps())}getWorkerPool(e){const{name:t,source:n,url:s}=e;let r=this.workerPools.get(t);return r||(r=new vm({name:t,source:n,url:s}),r.setProps(this._getWorkerPoolProps()),this.workerPools.set(t,r)),r}_getWorkerPoolProps(){return{maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}};h(at,"_workerFarm");let As=at;function xm(i,e={}){var o;const t=e[i.id]||{},n=Mt?i.workerFile||`${i.id}-worker.js`:`${i.id}-worker-node.js`;let s=t.workerUrl;if(!s&&i.id==="compression"&&(s=e.workerUrl),(e._workerType||((o=e==null?void 0:e.core)==null?void 0:o._workerType))==="test"&&(Mt?s=`modules/${i.module}/dist/${n}`:s=`modules/${i.module}/src/workers/${i.id}-worker-node.ts`),!s){let a=i.version;a==="latest"&&(a=dm);const c=a?`@${a}`:"";s=`https://unpkg.com/@loaders.gl/${i.module}${c}/dist/${n}`}return mt(s),s}function Pm(i,e=gm){mt(i,"no worker provided");const t=i.version;return!(!e||!t)}function Em(i,e){var s,r;if(!As.isSupported())return!1;const t=(e==null?void 0:e._nodeWorkers)??((s=e==null?void 0:e.core)==null?void 0:s._nodeWorkers);if(!Mt&&!t)return!1;const n=(e==null?void 0:e.worker)??((r=e==null?void 0:e.core)==null?void 0:r.worker);return!!(i.worker&&n)}async function Sm(i,e,t,n,s){const r=i.id,o=xm(i,t),c=As.getWorkerFarm(t==null?void 0:t.core).getWorkerPool({name:r,url:o});t=JSON.parse(JSON.stringify(t||{})),t._workerLoaderId=i.id,n=JSON.parse(JSON.stringify(n||{}));const l=await c.startJob("process-on-worker",Tm.bind(null,s));return l.postMessage("process",{input:e,options:t,context:n}),await(await l.result).result}async function Tm(i,e,t,n){switch(t){case"done":e.done(n);break;case"error":e.error(new Error(n.error));break;case"process":const{id:s,input:r,options:o}=n;try{const a=await i(r,o);e.postMessage("done",{id:s,result:a})}catch(a){const c=a instanceof Error?a.message:"unknown error";e.postMessage("error",{id:s,error:c})}break;default:console.warn(`parse-with-worker unknown message ${t}`)}}function Lm(i,e,t){if(t=t||i.byteLength,i.byteLength<t||e.byteLength<t)return!1;const n=new Uint8Array(i),s=new Uint8Array(e);for(let r=0;r<n.length;++r)if(n[r]!==s[r])return!1;return!0}function Am(...i){return Cm(i)}function Cm(i){const e=i.map(r=>r instanceof ArrayBuffer?new Uint8Array(r):r),t=e.reduce((r,o)=>r+o.byteLength,0),n=new Uint8Array(t);let s=0;for(const r of e)n.set(r,s),s+=r.byteLength;return n.buffer}async function Mm(i){const e=[];for await(const t of i)e.push(Im(t));return Am(...e)}function Im(i){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i)){const{buffer:e,byteOffset:t,byteLength:n}=i;return Cl(e,t,n)}return Cl(i)}function Cl(i,e=0,t=i.byteLength-e){const n=new Uint8Array(i,e,t),s=new Uint8Array(n.length);return s.set(n),s.buffer}function Ml(){let i;if(typeof window<"u"&&window.performance)i=window.performance.now();else if(typeof process<"u"&&process.hrtime){const e=process.hrtime();i=e[0]*1e3+e[1]/1e6}else i=Date.now();return i}class Il{constructor(e,t){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=t,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=Ml(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(Ml()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}}class xr{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,t="count"){return this._getOrCreate({name:e,type:t})}get size(){return Object.keys(this.stats).length}reset(){for(const e of Object.values(this.stats))e.reset();return this}forEach(e){for(const t of Object.values(this.stats))e(t)}getTable(){const e={};return this.forEach(t=>{e[t.name]={time:t.time||0,count:t.count||0,average:t.getAverageTime()||0,hz:t.getHz()||0}}),e}_initializeStats(e=[]){e.forEach(t=>this._getOrCreate(t))}_getOrCreate(e){const{name:t,type:n}=e;let s=this.stats[t];return s||(e instanceof Il?s=e:s=new Il(t,n),this.stats[t]=s),s}}let Rm="";const Rl={};function Bm(i){for(const e in Rl)if(i.startsWith(e)){const t=Rl[e];i=i.replace(e,t)}return!i.startsWith("http://")&&!i.startsWith("https://")&&(i=`${Rm}${i}`),i}function Od(i){return i&&typeof i=="object"&&i.isBuffer}function gc(i){if(Od(i))return i;if(i instanceof ArrayBuffer)return i;if(Cd(i))return ia(i);if(ArrayBuffer.isView(i)){const e=i.buffer;return i.byteOffset===0&&i.byteLength===i.buffer.byteLength?e:e.slice(i.byteOffset,i.byteOffset+i.byteLength)}if(typeof i=="string"){const e=i;return new TextEncoder().encode(e).buffer}if(i&&typeof i=="object"&&i._toArrayBuffer)return i._toArrayBuffer();throw new Error("toArrayBuffer")}function kd(i){if(i instanceof ArrayBuffer)return i;if(Cd(i))return ia(i);const{buffer:e,byteOffset:t,byteLength:n}=i;return e instanceof ArrayBuffer&&t===0&&n===e.byteLength?e:ia(e,t,n)}function ia(i,e=0,t=i.byteLength-e){const n=new Uint8Array(i,e,t),s=new Uint8Array(n.length);return s.set(n),s.buffer}function Om(i){return ArrayBuffer.isView(i)?i:new Uint8Array(i)}function Dd(i){const e=i?i.lastIndexOf("/"):-1;return e>=0?i.substr(e+1):i}function $d(i){const e=i?i.lastIndexOf("/"):-1;return e>=0?i.substr(0,e):""}class km extends Error{constructor(t,n){super(t);h(this,"reason");h(this,"url");h(this,"response");this.reason=n.reason,this.url=n.url,this.response=n.response}}const Dm=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,$m=/^([-\w.]+\/[-\w.+]+)/;function Bl(i,e){return i.toLowerCase()===e.toLowerCase()}function Fm(i){const e=$m.exec(i);return e?e[1]:i}function Ol(i){const e=Dm.exec(i);return e?e[1]:""}const Fd=/\?.*/;function Nm(i){const e=i.match(Fd);return e&&e[0]}function Pr(i){return i.replace(Fd,"")}function Um(i){if(i.length<50)return i;const e=i.slice(i.length-15);return`${i.substr(0,32)}...${e}`}function Er(i){return jt(i)?i.url:Vt(i)?("name"in i?i.name:"")||"":typeof i=="string"?i:""}function Sr(i){if(jt(i)){const e=i.headers.get("content-type")||"",t=Pr(i.url);return Fm(e)||Ol(t)}return Vt(i)?i.type||"":typeof i=="string"?Ol(i):""}function zm(i){return jt(i)?i.headers["content-length"]||-1:Vt(i)?i.size:typeof i=="string"?i.length:i instanceof ArrayBuffer||ArrayBuffer.isView(i)?i.byteLength:-1}async function Nd(i){if(jt(i))return i;const e={},t=zm(i);t>=0&&(e["content-length"]=String(t));const n=Er(i),s=Sr(i);s&&(e["content-type"]=s);const r=await Vm(i);r&&(e["x-first-bytes"]=r),typeof i=="string"&&(i=new TextEncoder().encode(i));const o=new Response(i,{headers:e});return Object.defineProperty(o,"url",{value:n}),o}async function Gm(i){if(!i.ok)throw await jm(i)}async function jm(i){const e=Um(i.url);let t=`Failed to fetch resource (${i.status}) ${i.statusText}: ${e}`;t=t.length>100?`${t.slice(0,100)}...`:t;const n={reason:i.statusText,url:i.url,response:i};try{const s=i.headers.get("Content-Type");n.reason=!i.bodyUsed&&(s!=null&&s.includes("application/json"))?await i.json():await i.text()}catch{}return new km(t,n)}async function Vm(i){if(typeof i=="string")return`data:,${i.slice(0,5)}`;if(i instanceof Blob){const t=i.slice(0,5);return await new Promise(n=>{const s=new FileReader;s.onload=r=>{var o;return n((o=r==null?void 0:r.target)==null?void 0:o.result)},s.readAsDataURL(t)})}if(i instanceof ArrayBuffer){const t=i.slice(0,5);return`data:base64,${Wm(t)}`}return null}function Wm(i){let e="";const t=new Uint8Array(i);for(let n=0;n<t.byteLength;n++)e+=String.fromCharCode(t[n]);return btoa(e)}function Hm(i){return!qm(i)&&!Ym(i)}function qm(i){return i.startsWith("http:")||i.startsWith("https:")}function Ym(i){return i.startsWith("data:")}async function kl(i,e){var t,n;if(typeof i=="string"){const s=Bm(i);return Hm(s)&&(t=globalThis.loaders)!=null&&t.fetchNode?(n=globalThis.loaders)==null?void 0:n.fetchNode(s,e):await fetch(s,e)}return await Nd(i)}const Vn=new kn({id:"loaders.gl"});class Xm{log(){return()=>{}}info(){return()=>{}}warn(){return()=>{}}error(){return()=>{}}}class Zm{constructor(){h(this,"console");this.console=console}log(...e){return this.console.log.bind(this.console,...e)}info(...e){return this.console.info.bind(this.console,...e)}warn(...e){return this.console.warn.bind(this.console,...e)}error(...e){return this.console.error.bind(this.console,...e)}}const na={core:{baseUrl:void 0,fetch:null,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,log:new Zm,useLocalLibraries:!1,CDN:"https://unpkg.com/@loaders.gl",worker:!0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:fc,_nodeWorkers:!1,_workerType:"",limit:0,_limitMB:0,batchSize:"auto",batchDebounceMs:0,metadata:!1,transforms:[]}},Km={baseUri:"core.baseUrl",fetch:"core.fetch",mimeType:"core.mimeType",fallbackMimeType:"core.fallbackMimeType",ignoreRegisteredLoaders:"core.ignoreRegisteredLoaders",nothrow:"core.nothrow",log:"core.log",useLocalLibraries:"core.useLocalLibraries",CDN:"core.CDN",worker:"core.worker",maxConcurrency:"core.maxConcurrency",maxMobileConcurrency:"core.maxMobileConcurrency",reuseWorkers:"core.reuseWorkers",_nodeWorkers:"core.nodeWorkers",_workerType:"core._workerType",_worker:"core._workerType",limit:"core.limit",_limitMB:"core._limitMB",batchSize:"core.batchSize",batchDebounceMs:"core.batchDebounceMs",metadata:"core.metadata",transforms:"core.transforms",throws:"nothrow",dataType:"(no longer used)",uri:"core.baseUrl",method:"core.fetch.method",headers:"core.fetch.headers",body:"core.fetch.body",mode:"core.fetch.mode",credentials:"core.fetch.credentials",cache:"core.fetch.cache",redirect:"core.fetch.redirect",referrer:"core.fetch.referrer",referrerPolicy:"core.fetch.referrerPolicy",integrity:"core.fetch.integrity",keepalive:"core.fetch.keepalive",signal:"core.fetch.signal"},pc=["baseUrl","fetch","mimeType","fallbackMimeType","ignoreRegisteredLoaders","nothrow","log","useLocalLibraries","CDN","worker","maxConcurrency","maxMobileConcurrency","reuseWorkers","_nodeWorkers","_workerType","limit","_limitMB","batchSize","batchDebounceMs","metadata","transforms"];function Ud(){globalThis.loaders=globalThis.loaders||{};const{loaders:i}=globalThis;return i._state||(i._state={}),i._state}function zd(){const i=Ud();return i.globalOptions=i.globalOptions||{...na,core:{...na.core}},Dt(i.globalOptions)}function Qm(i,e,t,n){return t=t||[],t=Array.isArray(t)?t:[t],Jm(i,t),Dt(tb(e,i,n))}function Dt(i){const e=nb(i);Gd(e);for(const t of pc)e.core&&e.core[t]!==void 0&&delete e[t];return e.core&&e.core._workerType!==void 0&&delete e._worker,e}function Jm(i,e){Dl(i,null,na,Km,e);for(const t of e){const n=i&&i[t.id]||{},s=t.options&&t.options[t.id]||{},r=t.deprecatedOptions&&t.deprecatedOptions[t.id]||{};Dl(n,t.id,s,r,e)}}function Dl(i,e,t,n,s){const r=e||"Top level",o=e?`${e}.`:"";for(const a in i){const c=!e&&Gt(i[a]),l=a==="baseUri"&&!e,u=a==="workerUrl"&&e;if(!(a in t)&&!l&&!u){if(a in n)Vn.level>0&&Vn.warn(`${r} loader option '${o}${a}' no longer supported, use '${n[a]}'`)();else if(!c&&Vn.level>0){const f=eb(a,s);Vn.warn(`${r} loader option '${o}${a}' not recognized. ${f}`)()}}}}function eb(i,e){const t=i.toLowerCase();let n="";for(const s of e)for(const r in s.options){if(i===r)return`Did you mean '${s.id}.${r}'?`;const o=r.toLowerCase();(t.startsWith(o)||o.startsWith(t))&&(n=n||`Did you mean '${s.id}.${r}'?`)}return n}function tb(i,e,t){var o;const n=i.options||{},s={...n};n.core&&(s.core={...n.core}),Gd(s),((o=s.core)==null?void 0:o.log)===null&&(s.core={...s.core,log:new Xm}),$l(s,Dt(zd()));const r=Dt(e);return $l(s,r),ib(s,t),sb(s),s}function $l(i,e){for(const t in e)if(t in e){const n=e[t];Tl(n)&&Tl(i[t])?i[t]={...i[t],...e[t]}:i[t]=e[t]}}function ib(i,e){var n;if(!e)return;((n=i.core)==null?void 0:n.baseUrl)!==void 0||(i.core||(i.core={}),i.core.baseUrl=$d(Pr(e)))}function nb(i){const e={...i};return i.core&&(e.core={...i.core}),e}function Gd(i){i.baseUri!==void 0&&(i.core||(i.core={}),i.core.baseUrl===void 0&&(i.core.baseUrl=i.baseUri));for(const t of pc)if(i[t]!==void 0){const s=i.core=i.core||{};s[t]===void 0&&(s[t]=i[t])}const e=i._worker;e!==void 0&&(i.core||(i.core={}),i.core._workerType===void 0&&(i.core._workerType=e))}function sb(i){const e=i.core;if(e)for(const t of pc)e[t]!==void 0&&(i[t]=e[t])}function mc(i){return i?(Array.isArray(i)&&(i=i[0]),Array.isArray(i==null?void 0:i.extensions)):!1}function bc(i){Ts(i,"null loader"),Ts(mc(i),"invalid loader");let e;return Array.isArray(i)&&(e=i[1],i=i[0],i={...i,options:{...i.options,...e}}),(i!=null&&i.parseTextSync||i!=null&&i.parseText)&&(i.text=!0),i.text||(i.binary=!0),i}const jd=()=>{const i=Ud();return i.loaderRegistry=i.loaderRegistry||[],i.loaderRegistry};function rb(i){const e=jd();i=Array.isArray(i)?i:[i];for(const t of i){const n=bc(t);e.find(s=>n===s)||e.unshift(n)}}function ob(){return jd()}const ab=/\.([^.]+)$/;async function cb(i,e=[],t,n){if(!Vd(i))return null;const s=Dt(t||{});if(s.core||(s.core={}),i instanceof Response&&Fl(i)){const o=await i.clone().text(),a=Wn(o,e,{...s,core:{...s.core,nothrow:!0}},n);if(a)return a}let r=Wn(i,e,{...s,core:{...s.core,nothrow:!0}},n);if(r)return r;if(Vt(i)&&(i=await i.slice(0,10).arrayBuffer(),r=Wn(i,e,s,n)),!r&&i instanceof Response&&Fl(i)){const o=await i.clone().text();r=Wn(o,e,s,n)}if(!r&&!s.core.nothrow)throw new Error(Wd(i));return r}function Fl(i){const e=Sr(i);return!!(e&&(e.startsWith("text/")||e==="application/json"||e.endsWith("+json")))}function Wn(i,e=[],t,n){if(!Vd(i))return null;const s=Dt(t||{});if(s.core||(s.core={}),e&&!Array.isArray(e))return bc(e);let r=[];e&&(r=r.concat(e)),s.core.ignoreRegisteredLoaders||r.push(...ob()),ub(r);const o=lb(i,r,s,n);if(!o&&!s.core.nothrow)throw new Error(Wd(i));return o}function lb(i,e,t,n){var l,u,f,d,g;const s=Er(i),r=Sr(i),o=Pr(s)||(n==null?void 0:n.url);let a=null,c="";return(l=t==null?void 0:t.core)!=null&&l.mimeType&&(a=Yr(e,(u=t==null?void 0:t.core)==null?void 0:u.mimeType),c=`match forced by supplied MIME type ${(f=t==null?void 0:t.core)==null?void 0:f.mimeType}`),a=a||fb(e,o),c=c||(a?`matched url ${o}`:""),a=a||Yr(e,r),c=c||(a?`matched MIME type ${r}`:""),a=a||hb(e,i),c=c||(a?`matched initial data ${Hd(i)}`:""),(d=t==null?void 0:t.core)!=null&&d.fallbackMimeType&&(a=a||Yr(e,(g=t==null?void 0:t.core)==null?void 0:g.fallbackMimeType),c=c||(a?`matched fallback MIME type ${r}`:"")),c&&rm.log(1,`selectLoader selected ${a==null?void 0:a.name}: ${c}.`),a}function Vd(i){return!(i instanceof Response&&i.status===204)}function Wd(i){const e=Er(i),t=Sr(i);let n="No valid loader found (";n+=e?`${Dd(e)}, `:"no url provided, ",n+=`MIME type: ${t?`"${t}"`:"not provided"}, `;const s=i?Hd(i):"";return n+=s?` first bytes: "${s}"`:"first bytes: not available",n+=")",n}function ub(i){for(const e of i)bc(e)}function fb(i,e){const t=e&&ab.exec(e),n=t&&t[1];return n?db(i,n):null}function db(i,e){e=e.toLowerCase();for(const t of i)for(const n of t.extensions)if(n.toLowerCase()===e)return t;return null}function Yr(i,e){var t;for(const n of i)if((t=n.mimeTypes)!=null&&t.some(s=>Bl(e,s))||Bl(e,`application/x.${n.id}`))return n;return null}function hb(i,e){if(!e)return null;for(const t of i)if(typeof e=="string"){if(gb(e,t))return t}else if(ArrayBuffer.isView(e)){if(Nl(e.buffer,e.byteOffset,t))return t}else if(e instanceof ArrayBuffer&&Nl(e,0,t))return t;return null}function gb(i,e){return e.testText?e.testText(i):(Array.isArray(e.tests)?e.tests:[e.tests]).some(n=>i.startsWith(n))}function Nl(i,e,t){return(Array.isArray(t.tests)?t.tests:[t.tests]).some(s=>pb(i,e,t,s))}function pb(i,e,t,n){if(hc(n))return Lm(n,i,n.byteLength);switch(typeof n){case"function":return n(kd(i));case"string":const s=sa(i,e,n.length);return n===s;default:return!1}}function Hd(i,e=5){return typeof i=="string"?i.slice(0,e):ArrayBuffer.isView(i)?sa(i.buffer,i.byteOffset,e):i instanceof ArrayBuffer?sa(i,0,e):""}function sa(i,e,t){if(i.byteLength<e+t)return"";const n=new DataView(i);let s="";for(let r=0;r<t;r++)s+=String.fromCharCode(n.getUint8(e+r));return s}const mb=256*1024;function*bb(i,e){const t=(e==null?void 0:e.chunkSize)||mb;let n=0;const s=new TextEncoder;for(;n<i.length;){const r=Math.min(i.length-n,t),o=i.slice(n,n+r);n+=r,yield kd(s.encode(o))}}const yb=256*1024;function*_b(i,e={}){const{chunkSize:t=yb}=e;let n=0;for(;n<i.byteLength;){const s=Math.min(i.byteLength-n,t),r=new ArrayBuffer(s),o=new Uint8Array(i,n,s);new Uint8Array(r).set(o),n+=s,yield r}}const vb=1024*1024;async function*wb(i,e){const t=(e==null?void 0:e.chunkSize)||vb;let n=0;for(;n<i.size;){const s=n+t,r=await i.slice(n,s).arrayBuffer();n=s,yield r}}function Ul(i,e){return fc?xb(i,e):Pb(i)}async function*xb(i,e){const t=i.getReader();let n;try{for(;;){const s=n||t.read();e!=null&&e._streamReadAhead&&(n=t.read());const{done:r,value:o}=await s;if(r)return;yield gc(o)}}catch{t.releaseLock()}}async function*Pb(i,e){for await(const t of i)yield gc(t)}function Eb(i,e){if(typeof i=="string")return bb(i,e);if(i instanceof ArrayBuffer)return _b(i,e);if(Vt(i))return wb(i,e);if(Md(i))return Ul(i,e);if(jt(i)){const t=i.body;if(!t)throw new Error("Readable stream not available on Response");return Ul(t,e)}throw new Error("makeIterator")}const qd="Cannot convert supplied data type";function Sb(i,e,t){if(e.text&&typeof i=="string")return i;if(Od(i)&&(i=i.buffer),hc(i)){const n=Om(i);return e.text&&!e.binary?new TextDecoder("utf8").decode(n):gc(n)}throw new Error(qd)}async function Tb(i,e,t){if(typeof i=="string"||hc(i))return Sb(i,e);if(Vt(i)&&(i=await Nd(i)),jt(i))return await Gm(i),e.binary?await i.arrayBuffer():await i.text();if(Md(i)&&(i=Eb(i,t)),am(i)||cm(i))return Mm(i);throw new Error(qd)}function Yd(i,e){var r;const t=zd(),n=i||t,s=n.fetch??((r=n.core)==null?void 0:r.fetch);return typeof s=="function"?s:Gt(s)?o=>kl(o,s):e!=null&&e.fetch?e==null?void 0:e.fetch:kl}function Lb(i,e,t){if(t)return t;const n={fetch:Yd(e,i),...i};if(n.url){const s=Pr(n.url);n.baseUrl=s,n.queryString=Nm(n.url),n.filename=Dd(s),n.baseUrl=$d(s)}return Array.isArray(n.loaders)||(n.loaders=null),n}function Ab(i,e){if(i&&!Array.isArray(i))return i;let t;if(i&&(t=Array.isArray(i)?i:[i]),e&&e.loaders){const n=Array.isArray(e.loaders)?e.loaders:[e.loaders];t=t?[...t,...n]:n}return t&&t.length?t:void 0}async function Cs(i,e,t,n){e&&!Array.isArray(e)&&!mc(e)&&(n=void 0,t=e,e=void 0),i=await i,t=t||{};const s=Er(i),o=Ab(e,n),a=await cb(i,o,t);if(!a)return null;const c=Qm(t,a,o,s);return n=Lb({url:s,_parse:Cs,loaders:o},c,n||null),await Cb(a,i,c,n)}async function Cb(i,e,t,n){if(Pm(i),t=fm(i.options,t),jt(e)){const{ok:r,redirected:o,status:a,statusText:c,type:l,url:u}=e,f=Object.fromEntries(e.headers.entries());n.response={headers:f,ok:r,redirected:o,status:a,statusText:c,type:l,url:u}}e=await Tb(e,i,t);const s=i;if(s.parseTextSync&&typeof e=="string")return s.parseTextSync(e,t,n);if(Em(i,t))return await Sm(i,e,t,n,Cs);if(s.parseText&&typeof e=="string")return await s.parseText(e,t,n);if(s.parse)return await s.parse(e,t,n);throw mt(!s.parseSync),new Error(`${i.id} loader - no parser found and worker is disabled`)}function Mb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ib(i){return Array.isArray(i)?i.length===0||typeof i[0]=="number":!1}function Xd(i){return Mb(i)||Ib(i)}async function ra(i,e,t,n){var c;let s,r;!Array.isArray(e)&&!mc(e)?(s=[],r=e):(s=e,r=t);const o=Yd(r);let a=i;return typeof i=="string"&&(a=await o(i)),Vt(i)&&(a=await o(i)),typeof i=="string"&&((c=Dt(r||{}).core)!=null&&c.baseUrl||(r={...r,core:{...r==null?void 0:r.core,baseUrl:i}})),Array.isArray(s)?await Cs(a,s,r):await Cs(a,s,r)}const Rb="4.5.5";var Ed;const Bb=(Ed=globalThis.loaders)==null?void 0:Ed.parseImageNode,oa=typeof Image<"u",aa=typeof ImageBitmap<"u",Ob=!!Bb,ca=fc?!0:Ob;function kb(i){switch(i){case"auto":return aa||oa||ca;case"imagebitmap":return aa;case"image":return oa;case"data":return ca;default:throw new Error(`@loaders.gl/images: image ${i} not supported in this environment`)}}function Db(){if(aa)return"imagebitmap";if(oa)return"image";if(ca)return"data";throw new Error("Install '@loaders.gl/polyfills' to parse images under Node.js")}function $b(i){const e=Nb(i);if(!e)throw new Error("Not an image");return e}function Fb(i){switch($b(i)){case"data":return i;case"image":case"imagebitmap":const e=document.createElement("canvas"),t=e.getContext("2d");if(!t)throw new Error("getImageData");return e.width=i.width,e.height=i.height,t.drawImage(i,0,0),t.getImageData(0,0,i.width,i.height);default:throw new Error("getImageData")}}function Nb(i){return typeof ImageBitmap<"u"&&i instanceof ImageBitmap?"imagebitmap":typeof Image<"u"&&i instanceof Image?"image":i&&typeof i=="object"&&i.data&&i.width&&i.height?"data":null}const Ub=/^data:image\/svg\+xml/,zb=/\.svg((\?|#).*)?$/;function yc(i){return i&&(Ub.test(i)||zb.test(i))}function Gb(i,e){if(yc(e)){let n=new TextDecoder().decode(i);try{typeof unescape=="function"&&typeof encodeURIComponent=="function"&&(n=unescape(encodeURIComponent(n)))}catch(r){throw new Error(r.message)}return`data:image/svg+xml;base64,${btoa(n)}`}return Zd(i,e)}function Zd(i,e){if(yc(e))throw new Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(i)])}async function Kd(i,e,t){const n=Gb(i,t),s=self.URL||self.webkitURL,r=typeof n!="string"&&s.createObjectURL(n);try{return await jb(r||n,e)}finally{r&&s.revokeObjectURL(r)}}async function jb(i,e){const t=new Image;return t.src=i,e.image&&e.image.decode&&t.decode?(await t.decode(),t):await new Promise((n,s)=>{try{t.onload=()=>n(t),t.onerror=r=>{const o=r instanceof Error?r.message:"error";s(new Error(o))}}catch(r){s(r)}})}let zl=!0;async function Vb(i,e,t){let n;yc(t)?n=await Kd(i,e,t):n=Zd(i,t);const s=e&&e.imagebitmap;return await Wb(n,s)}async function Wb(i,e=null){if((Hb(e)||!zl)&&(e=null),e)try{return await createImageBitmap(i,e)}catch(t){console.warn(t),zl=!1}return await createImageBitmap(i)}function Hb(i){if(!i)return!0;for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e))return!1;return!0}function qb(i){return!Kb(i,"ftyp",4)||(i[8]&96)===0?null:Yb(i)}function Yb(i){switch(Xb(i,8,12).replace("\0"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}function Xb(i,e,t){return String.fromCharCode(...i.slice(e,t))}function Zb(i){return[...i].map(e=>e.charCodeAt(0))}function Kb(i,e,t=0){const n=Zb(e);for(let s=0;s<n.length;++s)if(n[s]!==i[s+t])return!1;return!0}const He=!1,an=!0;function Qd(i){const e=Dn(i);return Jb(e)||iy(e)||ey(e)||ty(e)||Qb(e)}function Qb(i){const e=new Uint8Array(i instanceof DataView?i.buffer:i),t=qb(e);return t?{mimeType:t.mimeType,width:0,height:0}:null}function Jb(i){const e=Dn(i);return e.byteLength>=24&&e.getUint32(0,He)===2303741511?{mimeType:"image/png",width:e.getUint32(16,He),height:e.getUint32(20,He)}:null}function ey(i){const e=Dn(i);return e.byteLength>=10&&e.getUint32(0,He)===1195984440?{mimeType:"image/gif",width:e.getUint16(6,an),height:e.getUint16(8,an)}:null}function ty(i){const e=Dn(i);return e.byteLength>=14&&e.getUint16(0,He)===16973&&e.getUint32(2,an)===e.byteLength?{mimeType:"image/bmp",width:e.getUint32(18,an),height:e.getUint32(22,an)}:null}function iy(i){const e=Dn(i);if(!(e.byteLength>=3&&e.getUint16(0,He)===65496&&e.getUint8(2)===255))return null;const{tableMarkers:n,sofMarkers:s}=ny();let r=2;for(;r+9<e.byteLength;){const o=e.getUint16(r,He);if(s.has(o))return{mimeType:"image/jpeg",height:e.getUint16(r+5,He),width:e.getUint16(r+7,He)};if(!n.has(o))return null;r+=2,r+=e.getUint16(r,He)}return null}function ny(){const i=new Set([65499,65476,65484,65501,65534]);for(let t=65504;t<65520;++t)i.add(t);return{tableMarkers:i,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}function Dn(i){if(i instanceof DataView)return i;if(ArrayBuffer.isView(i))return new DataView(i.buffer);if(i instanceof ArrayBuffer)return new DataView(i);throw new Error("toDataView")}async function sy(i,e){var s;const{mimeType:t}=Qd(i)||{},n=(s=globalThis.loaders)==null?void 0:s.parseImageNode;return Ts(n),await n(i,t)}async function ry(i,e,t){e=e||{};const s=(e.image||{}).type||"auto",{url:r}=t||{},o=oy(s);let a;switch(o){case"imagebitmap":a=await Vb(i,e,r);break;case"image":a=await Kd(i,e,r);break;case"data":a=await sy(i);break;default:Ts(!1)}return s==="data"&&(a=Fb(a)),a}function oy(i){switch(i){case"auto":case"data":return Db();default:return kb(i),i}}const ay=["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],cy=["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],ly={image:{type:"auto",decode:!0}},uy={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:Rb,mimeTypes:cy,extensions:ay,parse:ry,tests:[i=>!!Qd(new DataView(i))],options:ly},q=new kn({id:"deck"});let la={};function fy(i){la=i}function pe(i,e,t,n){q.level>0&&la[i]&&la[i].call(null,e,t,n)}function dy(i){const e=i[0],t=i[i.length-1];return e==="{"&&t==="}"||e==="["&&t==="]"}const hy={dataType:null,batchType:null,id:"JSON",name:"JSON",module:"",version:"",options:{},extensions:["json","geojson"],mimeTypes:["application/json","application/geo+json"],testText:dy,parseTextSync:JSON.parse};function gy(){const i="9.4.2",e=globalThis.deck&&globalThis.deck.VERSION;if(e&&e!==i)throw new Error(`deck.gl - multiple versions detected: ${e} vs ${i}`);return e||(q.log(1,`deck.gl ${i}`)(),globalThis.deck={...globalThis.deck,VERSION:i,version:i,log:q,_registerLoggers:fy},rb([hy,[uy,{imagebitmap:{premultiplyAlpha:"none"}}]])),i}const py=gy(),Ae="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",Ce="\\s*",Sn=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Ce}@group\\(\\s*(\\d+)\\s*\\)${Ce}${Ae}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Ce}@binding\\(\\s*(auto|\\d+)\\s*\\)${Ce}${Ae}`,"g")],ua=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Ce}@group\\(\\s*(\\d+)\\s*\\)${Ce}${Ae}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Ce}@binding\\(\\s*(auto|\\d+)\\s*\\)${Ce}${Ae}`,"g")],my=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${Ce}@group\\(\\s*(\\d+)\\s*\\)${Ce}${Ae}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Ce}@binding\\(\\s*(\\d+)\\s*\\)${Ce}${Ae}`,"g")],by=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Ae}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${Ae}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Ae}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Ae}`,"g")];function Tr(i){const e=i.split("");let t=0,n=0,s=!1,r=!1,o=!1;for(;t<i.length;){const a=i[t],c=i[t+1];if(r){o?o=!1:a==="\\"?o=!0:a==='"'&&(r=!1),t++;continue}if(s){a===`
`||a==="\r"?s=!1:e[t]=" ",t++;continue}if(n>0){if(a==="/"&&c==="*"){e[t]=" ",e[t+1]=" ",n++,t+=2;continue}if(a==="*"&&c==="/"){e[t]=" ",e[t+1]=" ",n--,t+=2;continue}a!==`
`&&a!=="\r"&&(e[t]=" "),t++;continue}if(a==='"'){r=!0,t++;continue}if(a==="/"&&c==="/"){e[t]=" ",e[t+1]=" ",s=!0,t+=2;continue}if(a==="/"&&c==="*"){e[t]=" ",e[t+1]=" ",n=1,t+=2;continue}t++}return e.join("")}function Ai(i,e){var s;const t=Tr(i),n=[];for(const r of e){r.lastIndex=0;let o;for(o=r.exec(t);o;){const a=r===e[0],c=o.index,l=o[0].length;n.push({match:i.slice(c,c+l),index:c,length:l,bindingToken:o[a?1:2],groupToken:o[a?2:1],accessDeclaration:(s=o[3])==null?void 0:s.trim(),name:o[4]}),o=r.exec(t)}}return n.sort((r,o)=>r.index-o.index)}function Jd(i,e,t){const n=Ai(i,e);if(!n.length)return i;let s="",r=0;for(const o of n)s+=i.slice(r,o.index),s+=t(o),r=o.index+o.length;return s+=i.slice(r),s}function eh(i){return/@binding\(\s*auto\s*\)/.test(Tr(i))}function yy(i,e){return Ai(i,e===Sn||e===ua?by:e).find(n=>n.bindingToken==="auto")}function th(i,e={}){const t=ih(i),n=_y(t);if(!n)return null;const s=vy(t,n);if(!s)return null;const r=xy(t,n,s);if(!r)return null;if(e.scanVertexAttributes===!1)return{attributes:[],bindings:r};const o=wy(t,n);if(!o)return null;const a=Ly(t,n,s,o,e.vertexEntryPoint);return a?{attributes:a,bindings:r}:null}function ih(i){const e=Tr(i),t=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,n=[];let s=t.exec(e);for(;s;)n.push({value:s[0],index:s.index}),s=t.exec(e);return n}function _y(i){const e=[];let t=0;for(const n of i){if(n.value==="}"&&t===0)return null;e.push(t),n.value==="{"?t++:n.value==="}"&&t--}return t===0?e:null}function vy(i,e){var n,s;const t=new Map;for(let r=0;r<i.length;r++){if(e[r]!==0||i[r].value!=="alias")continue;const o=(n=i[r+1])==null?void 0:n.value;if(!$n(o)||((s=i[r+2])==null?void 0:s.value)!=="="||t.has(o))return null;const a=rh(i,e,r+3,";");if(a<0||a===r+3)return null;t.set(o,Ms(i.slice(r+3,a))),r=a}return t}function wy(i,e){var n,s;const t=new Map;for(let r=0;r<i.length;r++){if(e[r]!==0||i[r].value!=="struct")continue;const o=(n=i[r+1])==null?void 0:n.value,a=r+2;if(!$n(o)||t.has(o)||((s=i[a])==null?void 0:s.value)!=="{")return null;const c=vc(i,a,"{","}");if(c<0)return null;t.set(o,i.slice(a+1,c)),r=c}return t}function xy(i,e,t){var o,a,c;const n=[],s=new Set,r=new Set;for(let l=0;l<i.length;l++){if(e[l]!==0||i[l].value!=="var")continue;const u=oh(i,e,l),f=i.slice(u,l),d=fa(f,"group"),g=fa(f,"binding");if(d===null||g===null||d===void 0!=(g===void 0))return null;if(d===void 0||g===void 0)continue;let p=l+1,m=[];if(((o=i[p])==null?void 0:o.value)==="<"){const x=vc(i,p,"<",">");if(x<0)return null;const P=Lr(i.slice(p+1,x),",");if(!P)return null;m=P.map(Ms),p=x+1}const b=(a=i[p])==null?void 0:a.value;if(!$n(b)||((c=i[p+1])==null?void 0:c.value)!==":")return null;const v=rh(i,e,p+2,";");if(v<0||v===p+2)return null;const _=_c(Ms(i.slice(p+2,v)),t);if(!_)return null;const y=Py({name:b,group:d,location:g,addressSpace:m,resourceType:_}),w=`${d}:${g}`;if(!y||s.has(w)||r.has(b))return null;n.push(y),s.add(w),r.add(b),l=v}return Ty(n),n.sort((l,u)=>l.group-u.group||l.location-u.location||l.name.localeCompare(u.name))}function Py(i){const{name:e,group:t,location:n,addressSpace:s,resourceType:r}=i,o={name:e,group:t,location:n};if(s[0]==="uniform"&&s.length===1)return{...o,type:"uniform"};if(s[0]==="storage"&&s.length<=2){const a=s[1]||"read";return a==="read"?{...o,type:"read-only-storage"}:a==="read_write"?{...o,type:"storage"}:null}return s.length>0?null:r==="sampler"||r==="sampler_comparison"?{...o,type:"sampler",...r==="sampler_comparison"?{samplerType:"comparison"}:{}}:r==="texture_external"?{...o,type:"external-texture"}:Ey(o,r)||Sy(o,r)}function Ey(i,e){const t=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(e);if(!t)return null;const n={read:"read-only",write:"write-only",read_write:"read-write"}[t[3]];return{...i,type:"storage",format:t[2],access:n,viewDimension:da(t[1])}}function Sy(i,e){const t=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(e);if(t){if(t[1]&&t[2]!=="2d")return null;const s={f32:"float",i32:"sint",u32:"uint"}[t[3]];return{...i,type:"texture",viewDimension:da(t[2]),sampleType:s,multisampled:!!t[1]}}const n=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(e);return!n||n[1]&&n[2]!=="2d"?null:{...i,type:"texture",viewDimension:da(n[2]),sampleType:"depth",multisampled:!!n[1]}}function Ty(i){for(const e of i){if(e.type!=="sampler"||e.samplerType||!e.name.endsWith("Sampler"))continue;const t=e.name.slice(0,-7),n=i.find(s=>s.type==="texture"&&s.name===t&&s.group===e.group);(n==null?void 0:n.sampleType)==="depth"&&(e.samplerType="non-filtering")}}function Ly(i,e,t,n,s){const r=Ay(i,e);if(!r)return null;const o=r.filter(g=>g.vertex),a=s?o.find(g=>g.name===s):o.length===1?o[0]:void 0;if(!a)return o.length===0&&!s?[]:null;const c=Lr(a.parameters,",");if(!c)return null;const l=[],u=new Set,f=new Set,d=new Set;for(const g of c)if(g.length>0&&!nh({declaration:g,aliases:t,structures:n,attributes:l,attributeLocations:u,attributeNames:f,visitedStructures:d}))return null;return l.sort((g,p)=>g.location-p.location||g.name.localeCompare(p.name))}function Ay(i,e){var s,r;const t=[],n=new Set;for(let o=0;o<i.length;o++){if(e[o]!==0||i[o].value!=="fn")continue;const a=(s=i[o+1])==null?void 0:s.value,c=o+2;if(!$n(a)||n.has(a)||((r=i[c])==null?void 0:r.value)!=="(")return null;const l=vc(i,c,"(",")");if(l<0)return null;const u=oh(i,e,o);t.push({name:a,vertex:sh(i.slice(u,o),"vertex"),parameters:i.slice(c+1,l)}),n.add(a),o=l}return t}function nh(i){const{declaration:e,aliases:t,structures:n,attributes:s,attributeLocations:r,attributeNames:o,visitedStructures:a}=i,c=Iy(e,":");if(c<1||c===e.length-1)return!1;const l=Ry(e.slice(0,c)),u=fa(e.slice(0,c),"location"),f=sh(e.slice(0,c),"builtin"),d=_c(Ms(e.slice(c+1)),t);if(!l||u===null||!d||u!==void 0&&f)return!1;if(u!==void 0){const m=My(d);return!m||r.has(u)||o.has(l)?!1:(s.push({name:l,location:u,type:m}),r.add(u),o.add(l),!0)}if(f)return!0;const g=n.get(d);if(!g||a.has(d))return!1;const p=Lr(g,",");if(!p)return!1;a.add(d);for(const m of p)if(m.length>0&&!nh({...i,declaration:m}))return!1;return a.delete(d),!0}function _c(i,e,t=new Set){const n=ih(i);let s="";for(const r of n){const o=e.get(r.value);if(!o){s+=Cy(r.value);continue}if(t.has(r.value))return null;const a=new Set(t);a.add(r.value);const c=_c(o,e,a);if(!c)return null;s+=c}return s}function Cy(i){const e=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(i);if(!e)return i;const t={f:"f32",i:"i32",u:"u32",h:"f16"}[e[2]];return`${e[1]}<${t}>`}function My(i){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(i)?i:null}function fa(i,e){var n,s,r,o;let t;for(let a=0;a<i.length;a++)if(!(i[a].value!=="@"||((n=i[a+1])==null?void 0:n.value)!==e)){if(t!==void 0||((s=i[a+2])==null?void 0:s.value)!=="("||!/^\d+$/.test(((r=i[a+3])==null?void 0:r.value)||"")||((o=i[a+4])==null?void 0:o.value)!==")")return null;t=Number(i[a+3].value)}return t}function sh(i,e){return i.some((t,n)=>{var s;return t.value==="@"&&((s=i[n+1])==null?void 0:s.value)===e})}function da(i){return i.replace("_","-")}function vc(i,e,t,n){let s=0;for(let r=e;r<i.length;r++)if(i[r].value===t)s++;else if(i[r].value===n&&--s===0)return r;return-1}function Lr(i,e){const t=[];let n=0;const s={"(":0,"<":0,"[":0,"{":0},r=Object.keys(s),o={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<i.length;a++){const c=i[a].value;if(c===e&&r.every(l=>s[l]===0)){t.push(i.slice(n,a)),n=a+1;continue}if(c in s)s[c]++;else if(c in o){const l=o[c];if(s[l]--,s[l]<0)return null}}return r.every(a=>s[a]===0)?(t.push(i.slice(n)),t):null}function Iy(i,e){const t=Lr(i,e);return t&&t.length===2?t[0].length:-1}function rh(i,e,t,n){for(let s=t;s<i.length;s++)if(e[s]===0&&i[s].value===n)return s;return-1}function oh(i,e,t){for(let n=t-1;n>=0;n--)if(i[n].value===";"&&e[n]===0||i[n].value==="}"&&e[n]===1)return n+1;return 0}function Ry(i){for(let e=i.length-1;e>=0;e--)if($n(i[e].value))return i[e].value;return null}function Ms(i){return i.map(e=>e.value).join("")}function $n(i){return!!(i&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(i))}function Ci(i,e){var t;if(!i){const n=new Error(e||"shadertools: assertion failed.");throw(t=Error.captureStackTrace)==null||t.call(Error,n,Ci),n}}const Xr={number:{type:"number",validate(i,e){return Number.isFinite(i)&&typeof e=="object"&&(e.max===void 0||i<=e.max)&&(e.min===void 0||i>=e.min)}},array:{type:"array",validate(i,e){return Array.isArray(i)||ArrayBuffer.isView(i)}}};function By(i){const e={};for(const[t,n]of Object.entries(i))e[t]=Oy(n);return e}function Oy(i){let e=Gl(i);if(e!=="object")return{value:i,...Xr[e],type:e};if(typeof i=="object")return i?i.type!==void 0?{...i,...Xr[i.type],type:i.type}:i.value===void 0?{type:"object",value:i}:(e=Gl(i.value),{...i,...Xr[e],type:e}):{type:"object",value:null};throw new Error("props")}function Gl(i){return Array.isArray(i)||ArrayBuffer.isView(i)?"array":typeof i}const ky=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,Dy=`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`,$y={vertex:ky,fragment:Dy},jl=/void\s+main\s*\([^)]*\)\s*\{\n?/,Vl=/}\n?[^{}]*$/,Zr=[],gs="__LUMA_INJECT_DECLARATIONS__";function Fy(i){const e={vertex:{},fragment:{}};for(const t in i){let n=i[t];const s=Ny(t);typeof n=="string"&&(n={order:0,injection:n}),e[s][t]=n}return e}function Ny(i){const e=i.slice(0,2);switch(e){case"vs":return"vertex";case"fs":return"fragment";default:throw new Error(e)}}function Is(i,e,t,n=!1,s="glsl",r={}){const o=e==="vertex";for(const a in t){const c=t[a];c.sort((u,f)=>u.order-f.order),Zr.length=c.length;for(let u=0,f=c.length;u<f;++u)Zr[u]=c[u].injection;const l=`${Zr.join(`
`)}
`;switch(a){case"vs:#decl":(s==="wgsl"||o)&&(i=i.replace(gs,l));break;case"vs:#main-start":(s==="wgsl"||o)&&(i=s==="wgsl"?Hn(i,"vertex",l,"start",r.vertex):i.replace(jl,u=>u+l));break;case"vs:#main-end":(s==="wgsl"||o)&&(i=s==="wgsl"?Hn(i,"vertex",l,"end",r.vertex):i.replace(Vl,u=>l+u));break;case"fs:#decl":(s==="wgsl"||!o)&&(i=i.replace(gs,l));break;case"fs:#main-start":(s==="wgsl"||!o)&&(i=s==="wgsl"?Hn(i,"fragment",l,"start",r.fragment):i.replace(jl,u=>u+l));break;case"fs:#main-end":(s==="wgsl"||!o)&&(i=s==="wgsl"?Hn(i,"fragment",l,"end",r.fragment):i.replace(Vl,u=>l+u));break;default:i=i.replace(a,u=>u+l)}}return i=i.replace(gs,""),n&&(i=i.replace(/\}\s*$/,a=>a+$y[e])),i}function Hn(i,e,t,n,s){const r=Uy(i,e,s);if(!r)return i;if(n==="start"){const o=r.openBraceIndex+1;return`${i.slice(0,o)}
${t}${i.slice(o)}`}return`${i.slice(0,r.closeBraceIndex)}${t}${i.slice(r.closeBraceIndex)}`}function Uy(i,e,t){const n=e==="vertex"?"@vertex":"@fragment",s=i.indexOf(n);if(s<0)return null;const r=t?i.search(new RegExp(`\\bfn\\s+${zy(t)}\\s*\\(`)):i.indexOf("fn",s);if(r<0)return null;const o=i.indexOf("{",r);if(o<0)return null;let a=0;for(let c=o;c<i.length;c++){const l=i[c];if(l==="{")a++;else if(l==="}"&&(a--,a===0))return{openBraceIndex:o,closeBraceIndex:c}}return null}function zy(i){return i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Rs(i){i.map(e=>Gy(e))}function Gy(i){if(i.instance)return;Rs(i.dependencies||[]);const{propTypes:e={},deprecations:t=[],inject:n={}}=i,s={normalizedInjections:Fy(n),parsedDeprecations:jy(t)};e&&(s.propValidators=By(e)),i.instance=s;let r={};e&&(r=Object.entries(e).reduce((o,[a,c])=>{const l=c==null?void 0:c.value;return l&&(o[a]=l),o},{})),i.defaultUniforms={...i.defaultUniforms,...r}}function ah(i,e,t){var n;(n=i.deprecations)==null||n.forEach(s=>{var r;(r=s.regex)!=null&&r.test(e)&&(s.deprecated?t.deprecated(s.old,s.new)():t.removed(s.old,s.new)())})}function jy(i){return i.forEach(e=>{switch(e.type){case"function":e.regex=new RegExp(`\\b${e.old}\\(`);break;default:e.regex=new RegExp(`${e.type} ${e.old};`)}}),i}function Bs(i){Rs(i);const e={},t={};ch({modules:i,level:0,moduleMap:e,moduleDepth:t});const n=Object.keys(t).sort((s,r)=>t[r]-t[s]).map(s=>e[s]);return Rs(n),n}function ch(i){const{modules:e,level:t,moduleMap:n,moduleDepth:s}=i;if(t>=5)throw new Error("Possible loop in shader dependency graph");for(const r of e)n[r.name]=r,(s[r.name]===void 0||s[r.name]<t)&&(s[r.name]=t);for(const r of e)r.dependencies&&ch({modules:r.dependencies,level:t+1,moduleMap:n,moduleDepth:s})}const E=new kn({id:"luma.gl"}),lh={id:null,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1,featureLevel:void 0,optionalFeatures:[],xrCompatible:!1,createCanvasContext:void 0,webgl:{},onError:(i,e)=>{},onResize:(i,e)=>{const[t,n]=i.getDevicePixelSize();E.log(1,`${i} resized => ${t}x${n}px`)()},onPositionChange:(i,e)=>{const[t,n]=i.getPosition();E.log(1,`${i} repositioned => ${t},${n}`)()},onVisibilityChange:i=>E.log(1,`${i} Visibility changed ${i.isVisible}`)(),onDevicePixelRatioChange:(i,e)=>E.log(1,`${i} DPR changed ${e.oldRatio} => ${i.devicePixelRatio}`)(),debug:Wy(),debugGPUTime:!1,debugShaders:E.get("debug-shaders")||void 0,debugFramebuffers:!!E.get("debug-framebuffers"),debugFactories:!!E.get("debug-factories"),debugWebGL:!!E.get("debug-webgl"),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,_reuseDevices:!1,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0};function Vy(i,e){return i!=null?!!i:e!==void 0?e!=="production":!1}function Wy(){return Vy(E.get("debug"),Hy())}function Hy(){const i=globalThis.process;if(i!=null&&i.env)return i.env.NODE_ENV}const qy="GPU Time and Memory",Yy=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","External Buffer Memory","External Texture Memory","Swap Chain Texture"],Wl=new WeakMap,Hl=new WeakMap;class Xy{constructor(){h(this,"stats",new Map)}getStats(e){return this.get(e)}get(e){this.stats.has(e)||this.stats.set(e,new xr({id:e}));const t=this.stats.get(e);return e===qy&&Zy(t,Yy),t}}const uh=new Xy;function Zy(i,e){const t=i.stats;let n=!1;for(const c of e)t[c]||(i.get(c),n=!0);const s=Object.keys(t).length,r=Wl.get(i);if(!n&&(r==null?void 0:r.orderedStatNames)===e&&r.statCount===s)return;const o={};let a=Hl.get(e);a||(a=new Set(e),Hl.set(e,a));for(const c of e)t[c]&&(o[c]=t[c]);for(const[c,l]of Object.entries(t))a.has(c)||(o[c]=l);for(const c of Object.keys(t))delete t[c];Object.assign(t,o),Wl.set(i,{orderedStatNames:e,statCount:s})}const Ky="set luma.log.level=1 (or higher) to trace rendering",ql="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.",_n=class _n{constructor(){h(this,"stats",uh);h(this,"log",E);h(this,"VERSION","9.4.3");h(this,"spector");h(this,"preregisteredAdapters",new Map);if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw E.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),E.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),new Error("luma.gl - multiple versions detected: see console log");E.error("This version of luma.gl has already been initialized")()}E.log(1,`${this.VERSION} - ${Ky}`)(),globalThis.luma=this}async createDevice(e={}){const t={..._n.defaultProps,...e},n=this.selectAdapter(t.type,t.adapters);if(!n)throw new Error(ql);return t.waitForPageLoad&&await n.pageLoaded,await n.create(t)}async attachDevice(e,t){var r;const n=this._getTypeFromHandle(e,t.adapters),s=n&&this.selectAdapter(n,t.adapters);if(!s)throw new Error(ql);return await((r=s==null?void 0:s.attach)==null?void 0:r.call(s,e,t))}registerAdapters(e){for(const t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){const t=this._getAdapterMap(e);return Array.from(t).map(([,n])=>n).filter(n=>{var s;return(s=n.isSupported)==null?void 0:s.call(n)}).map(n=>n.type)}getBestAvailableAdapterType(e=[]){var s,r;const t=["webgpu","webgl","null"],n=this._getAdapterMap(e);for(const o of t)if((r=(s=n.get(o))==null?void 0:s.isSupported)!=null&&r.call(s))return o;return null}selectAdapter(e,t=[]){let n=e;e==="best-available"&&(n=this.getBestAvailableAdapterType(t));const s=this._getAdapterMap(t);return n&&s.get(n)||null}enforceWebGL2(e=!0,t=[]){var r;const s=this._getAdapterMap(t).get("webgl");s||E.warn("enforceWebGL2: webgl adapter not found")(),(r=s==null?void 0:s.enforceWebGL2)==null||r.call(s,e)}setDefaultDeviceProps(e){Object.assign(_n.defaultProps,e)}_getAdapterMap(e=[]){const t=new Map(this.preregisteredAdapters);for(const n of e)t.set(n.type,n);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?"webgl":typeof GPUDevice<"u"&&e instanceof GPUDevice||e!=null&&e.queue?"webgpu":e===null?"null":(e instanceof WebGLRenderingContext?E.warn("WebGL1 is not supported",e)():E.warn("Unknown handle type",e)(),null)}};h(_n,"defaultProps",{...lh,type:"best-available",adapters:void 0,waitForPageLoad:!0});let ha=_n;const ga=new ha;class Qy{get pageLoaded(){return t_()}}const Jy=Li()&&typeof document<"u",e_=()=>Jy&&document.readyState==="complete";let qn=null;function t_(){return qn||(e_()||typeof window>"u"?qn=Promise.resolve():qn=new Promise(i=>window.addEventListener("load",()=>i()))),qn}const Kr={};function Fn(i="id"){Kr[i]=Kr[i]||1;const e=Kr[i]++;return`${i}-${e}`}const i_="cpu-hotspot-profiler",Yl="GPU Resource Counts",Xl="Resource Counts",Zl="GPU Time and Memory",n_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],s_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],r_=n_.flatMap(i=>[`${i} Created`,`${i} Active`]),o_=s_.flatMap(i=>[`${i} Created`,`${i} Active`]),Kl=new WeakMap,Ql=new WeakMap;var Qo;let V=(Qo=class{constructor(e,t,n){h(this,"id");h(this,"props");h(this,"userData",{});h(this,"_device");h(this,"destroyed",!1);h(this,"allocatedBytes",0);h(this,"allocatedBytesName",null);h(this,"_attachedResources",new Set);if(!e)throw new Error("no device");this._device=e,this.props=a_(t,n);const s=this.props.id!=="undefined"?this.props.id:Fn(this[Symbol.toStringTag]);this.props.id=s,this.id=s,this.userData=this.props.userData||{},this.addStats()}toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}toJSON(){return this.toString()}get ownsHandle(){return(this.props.handle===void 0||this.props.handle===null)&&!this.isHandleBorrowed}get isHandleBorrowed(){return!!this.props._isHandleBorrowed}destroy(){this.destroyed||this.destroyResource()}delete(){return this.destroy(),this}getProps(){return this.props}attachResource(e){this._attachedResources.add(e)}detachResource(e){this._attachedResources.delete(e)}destroyAttachedResource(e){this._attachedResources.delete(e)&&e.destroy()}destroyAttachedResources(){for(const e of this._attachedResources)e.destroy();this._attachedResources=new Set}destroyResource(){this.destroyed||(this.destroyAttachedResources(),this.removeStats(),this.destroyed=!0)}removeStats(){const e=tn(this._device),t=e?rt():0,n=[this._device.statsManager.getStats(Yl),this._device.statsManager.getStats(Xl)],s=eu(this._device);for(const o of n)Jl(o,s);const r=this.getStatsName();for(const o of n)o.get("Resources Active").decrementCount(),o.get(`${r}s Active`).decrementCount();e&&(e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(rt()-t))}trackAllocatedMemory(e,t=this.getStatsName()){const n=tn(this._device),s=n?rt():0,r=this._device.statsManager.getStats(Zl);this.allocatedBytes>0&&this.allocatedBytesName&&(r.get("GPU Memory").subtractCount(this.allocatedBytes),r.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),r.get("GPU Memory").addCount(e),r.get(`${t} Memory`).addCount(e),n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(rt()-s)),this.allocatedBytes=e,this.allocatedBytesName=t}trackReferencedMemory(e,t=this.getStatsName()){this.trackAllocatedMemory(e,`External ${t}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}const t=tn(this._device),n=t?rt():0,s=this._device.statsManager.getStats(Zl);s.get("GPU Memory").subtractCount(this.allocatedBytes),s.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),t&&(t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(rt()-n)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){const e=this.getStatsName(),t=tn(this._device),n=t?rt():0,s=[this._device.statsManager.getStats(Yl),this._device.statsManager.getStats(Xl)],r=eu(this._device);for(const o of s)Jl(o,r);for(const o of s)o.get("Resources Created").incrementCount(),o.get("Resources Active").incrementCount(),o.get(`${e}s Created`).incrementCount(),o.get(`${e}s Active`).incrementCount();t&&(t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(rt()-n)),c_(this._device,e)}getStatsName(){return l_(this)}},h(Qo,"defaultProps",{id:"undefined",handle:void 0,_isHandleBorrowed:!1,userData:void 0}),Qo);function a_(i,e){const t={...e};for(const n in i)i[n]!==void 0&&(t[n]=i[n]);return t}function Jl(i,e){const t=i.stats;let n=!1;for(const c of e)t[c]||(i.get(c),n=!0);const s=Object.keys(t).length,r=Kl.get(i);if(!n&&(r==null?void 0:r.orderedStatNames)===e&&r.statCount===s)return;const o={};let a=Ql.get(e);a||(a=new Set(e),Ql.set(e,a));for(const c of e)t[c]&&(o[c]=t[c]);for(const[c,l]of Object.entries(t))a.has(c)||(o[c]=l);for(const c of Object.keys(t))delete t[c];Object.assign(t,o),Kl.set(i,{orderedStatNames:e,statCount:s})}function eu(i){return i.type==="webgl"?o_:r_}function tn(i){const e=i.userData[i_];return e!=null&&e.enabled?e:null}function rt(){var i,e;return((e=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:e.call(i))??Date.now()}function c_(i,e){const t=tn(i);if(!(!t||!t.activeDefaultFramebufferAcquireDepth))switch(t.transientCanvasResourceCreates=(t.transientCanvasResourceCreates||0)+1,e){case"Texture":t.transientCanvasTextureCreates=(t.transientCanvasTextureCreates||0)+1;break;case"TextureView":t.transientCanvasTextureViewCreates=(t.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":t.transientCanvasSamplerCreates=(t.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":t.transientCanvasFramebufferCreates=(t.transientCanvasFramebufferCreates||0)+1;break}}function l_(i){let e=Object.getPrototypeOf(i);for(;e;){const t=Object.getPrototypeOf(e);if(!t||t===V.prototype)return u_(e)||i[Symbol.toStringTag]||i.constructor.name;e=t}return i[Symbol.toStringTag]||i.constructor.name}function u_(i){const e=Object.getOwnPropertyDescriptor(i,Symbol.toStringTag);return typeof(e==null?void 0:e.get)=="function"?e.get.call(i):typeof(e==null?void 0:e.value)=="string"?e.value:null}const de=class de extends V{constructor(t,n){const s={...n};(n.usage||0)&de.INDEX&&!n.indexType&&(n.data instanceof Uint32Array?s.indexType="uint32":n.data instanceof Uint16Array?s.indexType="uint16":n.data instanceof Uint8Array&&(s.indexType="uint8")),delete s.data;super(t,s,de.defaultProps);h(this,"usage");h(this,"indexType");h(this,"updateTimestamp");h(this,"debugData",new ArrayBuffer(0));this.usage=s.usage||0,this.indexType=s.indexType,this.updateTimestamp=t.incrementTimestamp()}get[Symbol.toStringTag](){return"Buffer"}clone(t){return this.device.createBuffer({...this.props,...t})}_setDebugData(t,n,s){if(!this.device.props.debug)return;let r=null,o;ArrayBuffer.isView(t)?(r=t,o=t.buffer):o=t;const a=Math.min(t?t.byteLength:s,de.DEBUG_DATA_MAX_LENGTH);if(o===null)this.debugData=new ArrayBuffer(a);else{const c=Math.min((r==null?void 0:r.byteOffset)||0,o.byteLength),l=Math.max(0,o.byteLength-c),u=Math.min(a,l);this.debugData=new Uint8Array(o,c,u).slice().buffer}}};h(de,"INDEX",16),h(de,"VERTEX",32),h(de,"UNIFORM",64),h(de,"STORAGE",128),h(de,"INDIRECT",256),h(de,"QUERY_RESOLVE",512),h(de,"MAP_READ",1),h(de,"MAP_WRITE",2),h(de,"COPY_SRC",4),h(de,"COPY_DST",8),h(de,"DEBUG_DATA_MAX_LENGTH",32),h(de,"defaultProps",{...V.defaultProps,handle:void 0,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0});let U=de;const pa=globalThis.Float16Array;function f_(){return pa??Uint16Array}function d_(i){return!!(pa&&i===pa)}function h_(i){const e=i.includes("norm"),t=!e&&!i.startsWith("float"),n=i.startsWith("s"),s=xc[i],[r,o,a]=s||["uint8 ","i32",1];return{signedType:r,primitiveType:o,byteLength:a,normalized:e,integer:t,signed:n}}function g_(i){const e=i;switch(e){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return e}}function qe(i,e){switch(e){case 1:return i;case 2:return i+i%2;default:return i+(4-i%4)%4}}function fh(i){const e=ArrayBuffer.isView(i)?i.constructor:i;if(d_(e))return"float16";if(e===Uint8ClampedArray)return"uint8";const t=Object.values(xc).find(n=>e===n[4]);if(!t)throw new Error(e.name);return t[0]}function p_(i){return fh(i)}function cn(i){if(i==="float16")return f_();const e=xc[i];if(!e)throw new Error(i);const[,,,,t]=e;return t}function wc(i){return cn(i)}const xc={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};class m_{getDataTypeInfo(e){return h_(e)}getNormalizedDataType(e){return g_(e)}alignTo(e,t){return qe(e,t)}getDataType(e){return p_(e)}getTypedArrayConstructor(e){return wc(e)}}const Ke=new m_;class b_{getVertexFormatInfo(e){if(e==="unorm10-10-10-2")return{type:"unorm8",components:4,byteLength:4,integer:!1,signed:!1,normalized:!0};let t=e==="unorm8x4-bgra"?"unorm8x4":e,n;t.endsWith("-webgl")&&(t=t.slice(0,-6),n=!0);const s=t.split("x");if(s.length>2)throw new Error(`Unsupported vertex format: ${e}`);const[r,o]=s,a=r,c=__(e,o),l=y_(e,a);let u;try{u=n?v_(e,a,c):this.makeVertexFormat(l.signedType,c,l.normalized)}catch{throw new Error(`Unsupported vertex format: ${e}`)}if(u!==(n?e:t))throw new Error(`Unsupported vertex format: ${e}`);const f={type:a,components:c,byteLength:l.byteLength*c,integer:l.integer,signed:l.signed,normalized:l.normalized};return n&&(f.webglOnly=!0),f}makeVertexFormat(e,t,n){const s=n?Ke.getNormalizedDataType(e):e;switch(s){case"unorm8":return t===1?"unorm8":t===3?"unorm8x3-webgl":`${s}x${t}`;case"snorm8":return t===1?"snorm8":t===3?"snorm8x3-webgl":`${s}x${t}`;case"uint8":case"sint8":if(t===3)throw new Error(`size: ${t}`);return t===1?s:`${s}x${t}`;case"uint16":return t===1?"uint16":t===3?"uint16x3-webgl":`${s}x${t}`;case"sint16":return t===1?"sint16":t===3?"sint16x3-webgl":`${s}x${t}`;case"unorm16":return t===1?"unorm16":t===3?"unorm16x3-webgl":`${s}x${t}`;case"snorm16":return t===1?"snorm16":t===3?"snorm16x3-webgl":`${s}x${t}`;case"float16":if(t===3)throw new Error(`size: ${t}`);return t===1?s:`${s}x${t}`;default:return t===1?s:`${s}x${t}`}}getVertexFormatFromAttribute(e,t,n){if(!t||t>4)throw new Error(`size ${t}`);const s=t,r=Ke.getDataType(e);return this.makeVertexFormat(r,s,n)}getCompatibleVertexFormat(e){let t;switch(e.primitiveType){case"f32":t="float32";break;case"i32":t="sint32";break;case"u32":t="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}return e.components===1?t:`${t}x${e.components}`}}const me=new b_;function y_(i,e){try{return Ke.getDataTypeInfo(e)}catch{throw new Error(`Unsupported vertex format: ${i}`)}}function __(i,e){if(!e)return 1;const t=Number(e);if(t===2||t===3||t===4)return t;throw new Error(`Unsupported vertex format: ${i}`)}function v_(i,e,t){if(t!==3)throw new Error(`Unsupported vertex format: ${i}`);switch(e){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return`${e}x3-webgl`;default:throw new Error(`Unsupported vertex format: ${i}`)}}const ge="texture-compression-bc",X="texture-compression-astc",Ne="texture-compression-etc2",w_="texture-compression-etc1-webgl",Yn="texture-compression-pvrtc-webgl",Qr="texture-compression-atc-webgl",Xn="float32-renderable-webgl",Jr="float16-renderable-webgl",x_="rgb9e5ufloat-renderable-webgl",eo="snorm8-renderable-webgl",ot="norm16-webgl",to="norm16-renderable-webgl",io="snorm16-renderable-webgl",Zn="float32-filterable",tu="float16-filterable-webgl",Nn=1,Un=2,Pc=4,Ec=8,Mi=16,Ar=5,dh=10,ae=Nn|Un,Kn=Nn|Pc,tt=Nn|Un|Pc|Ec,Ue=Nn|Un|Mi,P_=Nn|Pc|Mi,ma=tt|Mi,iu=(Un|Ec|Mi)<<Ar,E_=(Un|Ec)<<Ar,be=Mi<<Ar,Xt=ma<<Ar,S_=tt<<dh,no=Mi<<dh;function Sc(i){const e=hh[i];if(!e)throw new Error(`Unsupported texture format ${i}`);return e}function T_(){return hh}const L_={r8unorm:{webgpu:tt|be},rg8unorm:{webgpu:tt|be},"rgb8unorm-webgl":{},rgba8unorm:{webgpu:ma},"rgba8unorm-srgb":{webgpu:tt},r8snorm:{render:eo,webgpu:Kn|iu},rg8snorm:{render:eo,webgpu:Kn|iu},"rgb8snorm-webgl":{},rgba8snorm:{render:eo,webgpu:P_|E_},r8uint:{webgpu:ae|be},rg8uint:{webgpu:ae|be},rgba8uint:{webgpu:Ue},r8sint:{webgpu:ae|be},rg8sint:{webgpu:ae|be},rgba8sint:{webgpu:Ue},bgra8unorm:{webgpu:tt},"bgra8unorm-srgb":{webgpu:S_},r16unorm:{f:ot,render:to,webgpu:Xt},rg16unorm:{f:ot,render:to,webgpu:Xt},"rgb16unorm-webgl":{f:ot,render:!1},rgba16unorm:{f:ot,render:to,webgpu:Xt},r16snorm:{f:ot,render:io,webgpu:Xt},rg16snorm:{f:ot,render:io,webgpu:Xt},"rgb16snorm-webgl":{f:ot,render:!1},rgba16snorm:{f:ot,render:io,webgpu:Xt},r16uint:{webgpu:ae|be},rg16uint:{webgpu:ae|be},rgba16uint:{webgpu:Ue},r16sint:{webgpu:ae|be},rg16sint:{webgpu:ae|be},rgba16sint:{webgpu:Ue},r16float:{render:Jr,filter:"float16-filterable-webgl",webgpu:tt|be},rg16float:{render:Jr,filter:tu,webgpu:tt|be},rgba16float:{render:Jr,filter:tu,webgpu:ma},r32uint:{webgpu:Ue},rg32uint:{webgpu:ae|no},rgba32uint:{webgpu:Ue},r32sint:{webgpu:Ue},rg32sint:{webgpu:ae|no},rgba32sint:{webgpu:Ue},r32float:{render:Xn,filter:Zn,webgpu:Ue},rg32float:{render:!1,filter:Zn,webgpu:ae|no},"rgb32float-webgl":{render:Xn,filter:Zn},rgba32float:{render:Xn,filter:Zn,webgpu:Ue},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:x_,webgpu:Kn},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:Xn,webgpu:Kn|be},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:tt|be},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:ae|be},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8",webgpu:ae},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16",webgpu:ae},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32",webgpu:ae},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32",webgpu:ae},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0,webgpu:ae},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0,f:"depth32float-stencil8",webgpu:ae}},A_={"bc1-rgb-unorm-webgl":{f:ge},"bc1-rgb-unorm-srgb-webgl":{f:ge},"bc1-rgba-unorm":{f:ge},"bc1-rgba-unorm-srgb":{f:ge},"bc2-rgba-unorm":{f:ge},"bc2-rgba-unorm-srgb":{f:ge},"bc3-rgba-unorm":{f:ge},"bc3-rgba-unorm-srgb":{f:ge},"bc4-r-unorm":{f:ge},"bc4-r-snorm":{f:ge},"bc5-rg-unorm":{f:ge},"bc5-rg-snorm":{f:ge},"bc6h-rgb-ufloat":{f:ge},"bc6h-rgb-float":{f:ge},"bc7-rgba-unorm":{f:ge},"bc7-rgba-unorm-srgb":{f:ge},"etc2-rgb8unorm":{f:Ne},"etc2-rgb8unorm-srgb":{f:Ne},"etc2-rgb8a1unorm":{f:Ne},"etc2-rgb8a1unorm-srgb":{f:Ne},"etc2-rgba8unorm":{f:Ne},"etc2-rgba8unorm-srgb":{f:Ne},"eac-r11unorm":{f:Ne},"eac-r11snorm":{f:Ne},"eac-rg11unorm":{f:Ne},"eac-rg11snorm":{f:Ne},"astc-4x4-unorm":{f:X},"astc-4x4-unorm-srgb":{f:X},"astc-5x4-unorm":{f:X},"astc-5x4-unorm-srgb":{f:X},"astc-5x5-unorm":{f:X},"astc-5x5-unorm-srgb":{f:X},"astc-6x5-unorm":{f:X},"astc-6x5-unorm-srgb":{f:X},"astc-6x6-unorm":{f:X},"astc-6x6-unorm-srgb":{f:X},"astc-8x5-unorm":{f:X},"astc-8x5-unorm-srgb":{f:X},"astc-8x6-unorm":{f:X},"astc-8x6-unorm-srgb":{f:X},"astc-8x8-unorm":{f:X},"astc-8x8-unorm-srgb":{f:X},"astc-10x5-unorm":{f:X},"astc-10x5-unorm-srgb":{f:X},"astc-10x6-unorm":{f:X},"astc-10x6-unorm-srgb":{f:X},"astc-10x8-unorm":{f:X},"astc-10x8-unorm-srgb":{f:X},"astc-10x10-unorm":{f:X},"astc-10x10-unorm-srgb":{f:X},"astc-12x10-unorm":{f:X},"astc-12x10-unorm-srgb":{f:X},"astc-12x12-unorm":{f:X},"astc-12x12-unorm-srgb":{f:X},"pvrtc-rgb4unorm-webgl":{f:Yn},"pvrtc-rgba4unorm-webgl":{f:Yn},"pvrtc-rgb2unorm-webgl":{f:Yn},"pvrtc-rgba2unorm-webgl":{f:Yn},"etc1-rbg-unorm-webgl":{f:w_},"atc-rgb-unorm-webgl":{f:Qr},"atc-rgba-unorm-webgl":{f:Qr},"atc-rgbai-unorm-webgl":{f:Qr}},hh={...L_,...A_},C_=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,M_=["rgb","rgba","bgra"],I_=["depth","stencil"],R_=5,B_=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];class O_{isColor(e){return M_.some(t=>e.startsWith(t))}isDepthStencil(e){return I_.some(t=>e.startsWith(t))}isCompressed(e){return B_.some(t=>e.startsWith(t))}getInfo(e){return gh(e)}getCapabilities(e){return D_(e)}getWebGPUCapabilities(e){const t=Sc(e);return t.webgpu!==void 0?t.webgpu:this.isCompressed(e)&&!e.endsWith("-webgl")?R_:0}computeMemoryLayout(e){return k_(e)}}const Be=new O_;function k_({format:i,width:e,height:t,depth:n,byteAlignment:s}){const r=Be.getInfo(i),{bytesPerPixel:o,bytesPerBlock:a=o,blockWidth:c=1,blockHeight:l=1,compressed:u=!1}=r,f=u?Math.ceil(e/c):e,d=u?Math.ceil(t/l):t,g=f*a,p=Math.ceil(g/s)*s,m=d,b=p*m*n;return{bytesPerPixel:o,bytesPerRow:p,rowsPerImage:m,depthOrArrayLayers:n,bytesPerImage:p*m,byteLength:b}}function D_(i){const e=Sc(i),t={format:i,create:e.f??!0,render:e.render??!0,filter:e.filter??!0,blend:e.blend??!0,store:e.store??!0},n=gh(i),s=i.startsWith("depth")||i.startsWith("stencil"),r=n==null?void 0:n.signed,o=n==null?void 0:n.integer,a=n==null?void 0:n.webgl,c=!!(n!=null&&n.compressed);return t.render&&(t.render=!s&&!c),t.filter&&(t.filter=!s&&!r&&!o&&!a),t}function gh(i){let e=$_(i);if(Be.isCompressed(i)){e.channels="rgb",e.components=3,e.bytesPerPixel=1,e.srgb=!1,e.compressed=!0,e.bytesPerBlock=N_(i);const n=F_(i);n&&(e.blockWidth=n.blockWidth,e.blockHeight=n.blockHeight)}const t=e.packed?null:C_.exec(i);if(t){const[,n,s,r,o,a]=t,c=`${r}${s}`,l=Ke.getDataTypeInfo(c),u=l.byteLength*8,f=(n==null?void 0:n.length)??1,d=[u,f>=2?u:0,f>=3?u:0,f>=4?u:0];e={format:i,attachment:e.attachment,dataType:l.signedType,components:f,channels:n,integer:l.integer,signed:l.signed,normalized:l.normalized,bitsPerChannel:d,bytesPerPixel:l.byteLength*f,packed:e.packed,srgb:e.srgb},a==="-webgl"&&(e.webgl=!0),o==="-srgb"&&(e.srgb=!0)}return i.endsWith("-webgl")&&(e.webgl=!0),i.endsWith("-srgb")&&(e.srgb=!0),e}function $_(i){var r;const e={...Sc(i)},t=e.bytesPerPixel||1,n=e.bitsPerChannel||[8,8,8,8];return delete e.bitsPerChannel,delete e.bytesPerPixel,delete e.f,delete e.render,delete e.filter,delete e.blend,delete e.store,delete e.webgpu,{...e,format:i,attachment:e.attachment||"color",channels:e.channels||"r",components:e.components||((r=e.channels)==null?void 0:r.length)||1,bytesPerPixel:t,bitsPerChannel:n,dataType:e.dataType||"uint8",srgb:e.srgb??!1,packed:e.packed??!1,webgl:e.webgl??!1,integer:e.integer??!1,signed:e.signed??!1,normalized:e.normalized??!1,compressed:e.compressed??!1}}function F_(i){const t=/.*-(\d+)x(\d+)-.*/.exec(i);if(t){const[,n,s]=t;return{blockWidth:Number(n),blockHeight:Number(s)}}return i.startsWith("bc")||i.startsWith("etc1")||i.startsWith("etc2")||i.startsWith("eac")||i.startsWith("atc")?{blockWidth:4,blockHeight:4}:i.startsWith("pvrtc-rgb4")||i.startsWith("pvrtc-rgba4")?{blockWidth:4,blockHeight:4}:i.startsWith("pvrtc-rgb2")||i.startsWith("pvrtc-rgba2")?{blockWidth:8,blockHeight:4}:null}function N_(i){return i.startsWith("bc1")||i.startsWith("bc4")||i.startsWith("etc1")||i.startsWith("etc2-rgb8")||i.startsWith("etc2-rgb8a1")||i.startsWith("eac-r11")||i==="atc-rgb-unorm-webgl"?8:i.startsWith("bc2")||i.startsWith("bc3")||i.startsWith("bc5")||i.startsWith("bc6h")||i.startsWith("bc7")||i.startsWith("etc2-rgba8")||i.startsWith("eac-rg11")||i.startsWith("astc")||i==="atc-rgba-unorm-webgl"||i==="atc-rgbai-unorm-webgl"?16:i.startsWith("pvrtc")?8:16}function U_(i){return typeof ImageData<"u"&&i instanceof ImageData||typeof ImageBitmap<"u"&&i instanceof ImageBitmap||typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement||typeof VideoFrame<"u"&&i instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas}function z_(i){if(typeof ImageData<"u"&&i instanceof ImageData||typeof ImageBitmap<"u"&&i instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas)return{width:i.width,height:i.height};if(typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement)return{width:i.naturalWidth,height:i.naturalHeight};if(typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement)return{width:i.videoWidth,height:i.videoHeight};if(typeof VideoFrame<"u"&&i instanceof VideoFrame)return{width:i.displayWidth,height:i.displayHeight};throw new Error("Unknown image type")}class G_{}function j_(i,e){const t=ba(i),n=e.map(ba).filter(s=>s!==void 0);return[t,...n].filter(s=>s!==void 0)}function ba(i){var e;if(i!==void 0){if(i===null||typeof i=="string"||typeof i=="number"||typeof i=="boolean")return i;if(i instanceof Error)return i.message;if(Array.isArray(i))return i.map(ba);if(typeof i=="object"){if(V_(i)){const t=String(i);if(t!=="[object Object]")return t}return W_(i)?H_(i):((e=i.constructor)==null?void 0:e.name)||"Object"}return String(i)}}function V_(i){return"toString"in i&&typeof i.toString=="function"&&i.toString!==Object.prototype.toString}function W_(i){return"message"in i&&"type"in i}function H_(i){const e=typeof i.type=="string"?i.type:"message",t=typeof i.message=="string"?i.message:"",n=typeof i.lineNum=="number"?i.lineNum:null,s=typeof i.linePos=="number"?i.linePos:null,r=n!==null&&s!==null?` @ ${n}:${s}`:n!==null?` @ ${n}`:"";return`${e}${r}: ${t}`.trim()}class q_{constructor(e=[],t){h(this,"features");h(this,"disabledFeatures");this.features=new Set(e),this.disabledFeatures=t||{}}*[Symbol.iterator](){yield*this.features}has(e){var t;return!((t=this.disabledFeatures)!=null&&t[e])&&this.features.has(e)}}function Y_(){if(typeof HTMLCanvasElement>"u")return!1;const i=HTMLCanvasElement.prototype;return"layoutSubtree"in i&&typeof i.requestPaint=="function"}const rr=class rr{constructor(e){h(this,"id");h(this,"props");h(this,"userData",{});h(this,"statsManager",uh);h(this,"_factories",{});h(this,"timestamp",0);h(this,"_reused",!1);h(this,"_moduleData",{});h(this,"wgslLanguageFeatures",new Set);h(this,"_textureCaps",{});h(this,"_debugGPUTimeQuery",null);this.props={...rr.defaultProps,...e},this.id=this.props.id||Fn(this[Symbol.toStringTag].toLowerCase())}get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}toJSON(){return this.toString()}getVertexFormatInfo(e){return me.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return Be.getInfo(e)}getTextureFormatCapabilities(e){let t=this._textureCaps[e];if(!t){const n=this._getDeviceTextureFormatCapabilities(e);t=this._getDeviceSpecificTextureFormatCapabilities(n),this._textureCaps[e]=t}return t}getMipLevelCount(e,t,n=1){const s=Math.max(e,t,n);return 1+Math.floor(Math.log2(s))}isExternalImage(e){return U_(e)}getExternalImageSize(e){return z_(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return Be.isCompressed(e)}getSupportedCompressedTextureFormats(){const e=[];for(const t of Object.keys(T_()))this.isTextureFormatCompressed(t)&&this.isTextureFormatSupported(t)&&e.push(t);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){var e;(e=this.commandEncoder)==null||e.popDebugGroup()}insertDebugMarker(e){var t;(t=this.commandEncoder)==null||t.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,t,...n){if(!this.props.onError(e,t)){const r=j_(t,n);return E.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...r)}return()=>{}}debug(){if(this.props.debug)debugger;else E.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}createFence(){throw new Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}writeBufferViaCommandEncoder(e,t,n,s=0){throw new Error("writeBufferViaCommandEncoder() not implemented")}generateMipmapsWebGPU(e){throw new Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw new Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,t){throw new Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,t,n,s,r){throw new Error("_createBindGroupWebGPU() not implemented")}_supportsDebugGPUTime(){return this.features.has("timestamp-query")&&!!(this.props.debug||this.props.debugGPUTime)}_enableDebugGPUTime(e=256){if(!this._supportsDebugGPUTime())return null;if(this._debugGPUTimeQuery)return this._debugGPUTimeQuery;try{this._debugGPUTimeQuery=this.createQuerySet({type:"timestamp",count:e}),this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id,timeProfilingQuerySet:this._debugGPUTimeQuery})}catch{this._debugGPUTimeQuery=null}return this._debugGPUTimeQuery}_disableDebugGPUTime(){this._debugGPUTimeQuery&&(this.commandEncoder.getTimeProfilingQuerySet()===this._debugGPUTimeQuery&&(this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id})),this._debugGPUTimeQuery.destroy(),this._debugGPUTimeQuery=null)}_isDebugGPUTimeEnabled(){return this._debugGPUTimeQuery!==null}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,t){throw new Error("not implemented")}readPixelsToBufferWebGL(e,t){throw new Error("not implemented")}setParametersWebGL(e){throw new Error("not implemented")}getParametersWebGL(e){throw new Error("not implemented")}withParametersWebGL(e,t){throw new Error("not implemented")}clearWebGL(e){throw new Error("not implemented")}resetWebGL(){throw new Error("not implemented")}getModuleData(e){var t;return(t=this._moduleData)[e]||(t[e]={}),this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){const t=Be.getCapabilities(e),n=r=>(typeof r=="string"?this.features.has(r):r)??!0,s=n(t.create);return{format:e,create:s,render:s&&n(t.render),filter:s&&n(t.filter),blend:s&&n(t.blend),store:s&&n(t.store)}}_normalizeBufferProps(e){(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e={data:e});const t={...e};if((e.usage||0)&U.INDEX&&(e.indexType||(e.data instanceof Uint32Array?t.indexType="uint32":e.data instanceof Uint16Array?t.indexType="uint16":e.data instanceof Uint8Array&&(t.data=new Uint16Array(e.data),t.indexType="uint16")),!t.indexType))throw new Error("indices buffer content must be of type uint16 or uint32");return t}};h(rr,"defaultProps",{...lh});let _i=rr;class X_{constructor(e){h(this,"props");h(this,"_resizeObserver");h(this,"_intersectionObserver");h(this,"_observeDevicePixelRatioTimeout",null);h(this,"_observeDevicePixelRatioMediaQuery",null);h(this,"_handleDevicePixelRatioChange",()=>this._refreshDevicePixelRatio());h(this,"_trackPositionInterval",null);h(this,"_started",!1);this.props=e}get started(){return this._started}start(){if(this._started||!this.props.canvas)return;this._started=!0,this._intersectionObserver||(this._intersectionObserver=new IntersectionObserver(t=>this.props.onIntersection(t))),this._resizeObserver||(this._resizeObserver=new ResizeObserver(t=>this.props.onResize(t))),this._intersectionObserver.observe(this.props.canvas);const e=this.props.resizeObserverBox;try{this._resizeObserver.observe(this.props.canvas,{box:e})}catch{this._resizeObserver.observe(this.props.canvas,{box:"content-box"})}this._observeDevicePixelRatioTimeout=setTimeout(()=>this._refreshDevicePixelRatio(),0),this.props.trackPosition&&this._trackPosition()}stop(){var e,t;this._started&&(this._started=!1,this._observeDevicePixelRatioTimeout&&(clearTimeout(this._observeDevicePixelRatioTimeout),this._observeDevicePixelRatioTimeout=null),this._observeDevicePixelRatioMediaQuery&&(this._observeDevicePixelRatioMediaQuery.removeEventListener("change",this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=null),this._trackPositionInterval&&(clearInterval(this._trackPositionInterval),this._trackPositionInterval=null),(e=this._resizeObserver)==null||e.disconnect(),(t=this._intersectionObserver)==null||t.disconnect())}_refreshDevicePixelRatio(){var e;this._started&&(this.props.onDevicePixelRatioChange(),(e=this._observeDevicePixelRatioMediaQuery)==null||e.removeEventListener("change",this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),this._observeDevicePixelRatioMediaQuery.addEventListener("change",this._handleDevicePixelRatioChange,{once:!0}))}_trackPosition(e=100){this._trackPositionInterval||(this._trackPositionInterval=setInterval(()=>{this._started?this.props.onPositionChange():this._trackPositionInterval&&(clearInterval(this._trackPositionInterval),this._trackPositionInterval=null)},e))}}function Z_(){let i,e;return{promise:new Promise((n,s)=>{i=n,e=s}),resolve:i,reject:e}}function Tn(i,e){var t;if(!i){const n=new Error(e??"luma.gl assertion failed.");throw(t=Error.captureStackTrace)==null||t.call(Error,n,Tn),n}}function Os(i,e){return Tn(i,e),i}const li=class li{constructor(e){h(this,"id");h(this,"props");h(this,"canvas");h(this,"htmlCanvas");h(this,"offscreenCanvas");h(this,"type");h(this,"initialized");h(this,"isInitialized",!1);h(this,"isVisible",!0);h(this,"cssWidth");h(this,"cssHeight");h(this,"devicePixelRatio");h(this,"devicePixelWidth");h(this,"devicePixelHeight");h(this,"drawingBufferWidth");h(this,"drawingBufferHeight");h(this,"_initializedResolvers",Z_());h(this,"_canvasObserver");h(this,"_position",[0,0]);h(this,"destroyed",!1);h(this,"_needsDrawingBufferResize",!0);h(this,"_configuredDrawingBufferSize",[0,0]);h(this,"_canvasSizeAtResizeRequest",[0,0]);var t,n;this.props={...li.defaultProps,...e},e=this.props,this.initialized=this._initializedResolvers.promise,Li()?e.canvas?typeof e.canvas=="string"?this.canvas=Q_(e.canvas):this.canvas=e.canvas:this.canvas=J_(e):this.canvas={width:e.width||1,height:e.height||1},li.isHTMLCanvas(this.canvas)?(this.id=e.id||this.canvas.id,this.type="html-canvas",this.htmlCanvas=this.canvas):li.isOffscreenCanvas(this.canvas)?(this.id=e.id||"offscreen-canvas",this.type="offscreen-canvas",this.offscreenCanvas=this.canvas):(this.id=e.id||"node-canvas-context",this.type="node"),this.cssWidth=((t=this.htmlCanvas)==null?void 0:t.clientWidth)||this.canvas.width,this.cssHeight=((n=this.htmlCanvas)==null?void 0:n.clientHeight)||this.canvas.height,this.devicePixelWidth=this.canvas.width,this.devicePixelHeight=this.canvas.height,this.drawingBufferWidth=this.canvas.width,this.drawingBufferHeight=this.canvas.height,this._configuredDrawingBufferSize=[this.canvas.width,this.canvas.height],this._canvasSizeAtResizeRequest=[this.canvas.width,this.canvas.height],this.devicePixelRatio=globalThis.devicePixelRatio||1,this._position=[0,0],this._canvasObserver=new X_({canvas:this.htmlCanvas,trackPosition:this.props.trackPosition,resizeObserverBox:this.props.pixelSizeSource==="css-dpr"?"content-box":"device-pixel-content-box",onResize:s=>this._handleResize(s),onIntersection:s=>this._handleIntersection(s),onDevicePixelRatioChange:()=>this._observeDevicePixelRatio(),onPositionChange:()=>this.updatePosition()})}static isHTMLCanvas(e){return typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement}static isOffscreenCanvas(e){return typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas}toString(){return`${this[Symbol.toStringTag]}(${this.id})`}destroy(){this.destroyed||(this.destroyed=!0,this._stopObservers(),this.device=null)}setProps(e){return"useDevicePixels"in e&&(this.props.useDevicePixels=e.useDevicePixels||!1,this._updateDrawingBufferSize()),this}getCurrentFramebuffer(e){return this._resizeDrawingBufferIfNeeded(),this._getCurrentFramebuffer(e)}getCSSSize(){return[this.cssWidth,this.cssHeight]}getPosition(){return this._position}getDevicePixelSize(){return[this.devicePixelWidth,this.devicePixelHeight]}getDrawingBufferSize(){return[this.drawingBufferWidth,this.drawingBufferHeight]}getMaxDrawingBufferSize(){const e=this.device.limits.maxTextureDimension2D;return[e,e]}setDrawingBufferSize(e,t){if(e=Math.floor(e),t=Math.floor(t),this.drawingBufferWidth===e&&this.drawingBufferHeight===t){this._needsDrawingBufferResize&&(this._canvasSizeAtResizeRequest=[this.canvas.width,this.canvas.height]);return}this.drawingBufferWidth=e,this.drawingBufferHeight=t,this._canvasSizeAtResizeRequest=[this.canvas.width,this.canvas.height],this._needsDrawingBufferResize=!0}getDevicePixelRatio(){return typeof window<"u"&&window.devicePixelRatio||1}cssToDevicePixels(e,t=!0){const n=this.cssToDeviceRatio(),[s,r]=this.getDrawingBufferSize();return ev(e,n,s,r,t)}getPixelSize(){return this.getDevicePixelSize()}getAspect(){const[e,t]=this.getDrawingBufferSize();return e>0&&t>0?e/t:1}cssToDeviceRatio(){try{const[e]=this.getDrawingBufferSize(),[t]=this.getCSSSize();return t?e/t:1}catch{return 1}}resize(e){this.setDrawingBufferSize(e.width,e.height)}_setAutoCreatedCanvasId(e){var t;((t=this.htmlCanvas)==null?void 0:t.id)==="lumagl-auto-created-canvas"&&(this.htmlCanvas.id=e)}_startObservers(){this.destroyed||this._canvasObserver.start()}_stopObservers(){this._canvasObserver.stop()}_handleIntersection(e){if(this.destroyed)return;const t=e.find(s=>s.target===this.canvas);if(!t)return;const n=t.isIntersecting;this.isVisible!==n&&(this.isVisible=n,this.device.props.onVisibilityChange(this))}_handleResize(e){var r;if(this.destroyed)return;const t=e.find(o=>o.target===this.canvas);if(!t)return;const n=Os((r=t.contentBoxSize)==null?void 0:r[0]);this.cssWidth=n.inlineSize,this.cssHeight=n.blockSize;const s=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromResizeEntry(t)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:s})}_updateDrawingBufferSize(){if(this.props.autoResize)if(typeof this.props.useDevicePixels=="number"){const e=this.props.useDevicePixels;this.setDrawingBufferSize(this.cssWidth*e,this.cssHeight*e)}else this.props.useDevicePixels?this.setDrawingBufferSize(this.devicePixelWidth,this.devicePixelHeight):this.setDrawingBufferSize(this.cssWidth,this.cssHeight);this._initializedResolvers.resolve(),this.isInitialized=!0,this.updatePosition()}_getDevicePixelSizeFromResizeEntry(e){var n,s,r,o,a;const t=Os((n=e.contentBoxSize)==null?void 0:n[0]);return this.props.pixelSizeSource==="css-dpr"?this._getDevicePixelSizeFromCSSSize(t.inlineSize,t.blockSize):{devicePixelWidth:((r=(s=e.devicePixelContentBoxSize)==null?void 0:s[0])==null?void 0:r.inlineSize)||t.inlineSize*devicePixelRatio,devicePixelHeight:((a=(o=e.devicePixelContentBoxSize)==null?void 0:o[0])==null?void 0:a.blockSize)||t.blockSize*devicePixelRatio}}_getDevicePixelSizeFromCSSSize(e,t){const n=this.getDevicePixelRatio();return{devicePixelWidth:Math.floor(e*n),devicePixelHeight:Math.floor(t*n)}}_setDevicePixelSize({devicePixelWidth:e,devicePixelHeight:t}){const[n,s]=this.getMaxDrawingBufferSize();this.devicePixelWidth=Math.max(1,Math.min(e,n)),this.devicePixelHeight=Math.max(1,Math.min(t,s))}_resizeDrawingBufferIfNeeded(){if(this._needsDrawingBufferResize){this._needsDrawingBufferResize=!1;const[e,t]=this._canvasSizeAtResizeRequest;(this.canvas.width!==e||this.canvas.height!==t)&&(this.drawingBufferWidth=this.canvas.width,this.drawingBufferHeight=this.canvas.height),(this.drawingBufferWidth!==this.canvas.width||this.drawingBufferHeight!==this.canvas.height)&&(this.canvas.width=this.drawingBufferWidth,this.canvas.height=this.drawingBufferHeight);const[s,r]=this._configuredDrawingBufferSize;(this.drawingBufferWidth!==s||this.drawingBufferHeight!==r)&&(this._configureDevice(),this._configuredDrawingBufferSize=[this.drawingBufferWidth,this.drawingBufferHeight])}}_observeDevicePixelRatio(){var t,n;if(this.destroyed||!this._canvasObserver.started)return;const e=this.devicePixelRatio;if(this.devicePixelRatio=window.devicePixelRatio,this.props.pixelSizeSource==="css-dpr"){const s=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromCSSSize(this.cssWidth,this.cssHeight)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:s})}this.updatePosition(),(n=(t=this.device.props).onDevicePixelRatioChange)==null||n.call(t,this,{oldRatio:e})}updatePosition(){var t,n,s;if(this.destroyed)return;const e=(t=this.htmlCanvas)==null?void 0:t.getBoundingClientRect();if(e){const r=[e.left,e.top];if(this._position??(this._position=r),r[0]!==this._position[0]||r[1]!==this._position[1]){const a=this._position;this._position=r,(s=(n=this.device.props).onPositionChange)==null||s.call(n,this,{oldPosition:a})}}}};h(li,"defaultProps",{id:void 0,canvas:null,width:800,height:600,useDevicePixels:!0,pixelSizeSource:"exact",autoResize:!0,container:null,visible:!0,alphaMode:"opaque",colorSpace:"srgb",colorFormat:void 0,toneMapping:"standard",trackPosition:!1});let vi=li;function K_(i){if(typeof i=="string"){const e=document.getElementById(i);if(!e)throw new Error(`${i} is not an HTML element`);return e}return i||document.body}function Q_(i){const e=document.getElementById(i);if(!vi.isHTMLCanvas(e))throw new Error("Object is not a canvas element");return e}function J_(i){const{width:e,height:t}=i,n=document.createElement("canvas");n.id=Fn("lumagl-auto-created-canvas"),n.width=e||1,n.height=t||1,n.style.width=Number.isFinite(e)?`${e}px`:"100%",n.style.height=Number.isFinite(t)?`${t}px`:"100%",i!=null&&i.visible||(n.style.visibility="hidden");const s=K_((i==null?void 0:i.container)||null);return s.insertBefore(n,s.firstChild),n}function ev(i,e,t,n,s){const r=i,o=nu(r[0],e,t);let a=su(r[1],e,n,s),c=nu(r[0]+1,e,t);const l=c===t-1?c:c-1;c=su(r[1]+1,e,n,s);let u;return s?(c=c===0?c:c+1,u=a,a=c):u=c===n-1?c:c-1,{x:o,y:a,width:Math.max(l-o+1,1),height:Math.max(u-a+1,1)}}function nu(i,e,t){return Math.min(Math.round(i*e),t-1)}function su(i,e,t,n){return n?Math.max(0,t-1-Math.round(i*e)):Math.min(Math.round(i*e),t-1)}class ph extends vi{}h(ph,"defaultProps",vi.defaultProps);class tv extends vi{}const vn=class vn extends V{get[Symbol.toStringTag](){return"Sampler"}constructor(e,t){t=vn.normalizeProps(e,t),super(e,t,vn.defaultProps)}static normalizeProps(e,t){return t}};h(vn,"defaultProps",{...V.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1});let ks=vn;const iv={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"},Z=class Z extends V{constructor(t,n,s){n=Z.normalizeProps(t,n);super(t,n,Z.defaultProps);h(this,"dimension");h(this,"baseDimension");h(this,"format");h(this,"width");h(this,"height");h(this,"depth");h(this,"mipLevels");h(this,"samples");h(this,"byteAlignment");h(this,"ready",Promise.resolve(this));h(this,"isReady",!0);h(this,"updateTimestamp");if(this.dimension=this.props.dimension,this.baseDimension=iv[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube"&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(t.isExternalImage(n.data)){const r=t.getExternalImageSize(n.data);this.width=(r==null?void 0:r.width)||1,this.height=(r==null?void 0:r.height)||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&E.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=(s==null?void 0:s.byteAlignment)||1,this.updateTimestamp=t.incrementTimestamp()}get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}clone(t){return this.device.createTexture({...this.props,...t})}setSampler(t){this.sampler=t instanceof ks?t:this.device.createSampler(t)}copyImageData(t){const{data:n,depth:s,...r}=t;this.writeData(n,{...r,depthOrArrayLayers:r.depthOrArrayLayers??s})}computeMemoryLayout(t={}){const n=this._normalizeTextureReadOptions(t),{width:s=this.width,height:r=this.height,depthOrArrayLayers:o=this.depth}=n,{format:a,byteAlignment:c}=this;return Be.computeMemoryLayout({format:a,width:s,height:r,depth:o,byteAlignment:c})}readBuffer(t,n){throw new Error("readBuffer not implemented")}readDataAsync(t){throw new Error("readBuffer not implemented")}writeBuffer(t,n){throw new Error("readBuffer not implemented")}writeData(t,n){throw new Error("readBuffer not implemented")}readDataSyncWebGL(t){throw new Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw new Error("generateMipmapsWebGL not available")}static normalizeProps(t,n){const s={...n},{width:r,height:o}=s;return typeof r=="number"&&(s.width=Math.max(1,Math.ceil(r))),typeof o=="number"&&(s.height=Math.max(1,Math.ceil(o))),s}_initializeData(t){this.device.isExternalImage(t)?this.copyExternalImage({image:t,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}):t&&this.copyImageData({data:t,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(t){const{data:n,depth:s,...r}=t,o=this._normalizeTextureWriteOptions({...r,depthOrArrayLayers:r.depthOrArrayLayers??s});return{data:n,depth:o.depthOrArrayLayers,...o}}_normalizeCopyExternalImageOptions(t){const n=Z._omitUndefined(t),s=n.mipLevel??0,r=this._getMipLevelSize(s),o=this.device.getExternalImageSize(t.image),a={...Z.defaultCopyExternalImageOptions,...r,...o,...n};return a.width=Math.min(a.width,r.width-a.x),a.height=Math.min(a.height,r.height-a.y),a.depth=Math.min(a.depth,r.depthOrArrayLayers-a.z),a}_normalizeCopyElementImageOptions(t){const n=Z._omitUndefined(t),s=n.mipLevel??0,r=this._getMipLevelSize(s),o={...Z.defaultCopyElementImageOptions,...r,...n};return o.width=Math.min(o.width,r.width-o.x),o.height=Math.min(o.height,r.height-o.y),o.depth=Math.min(o.depth,r.depthOrArrayLayers-o.z),o}_normalizeTextureReadOptions(t){const n=Z._omitUndefined(t),s=n.mipLevel??0,r=this._getMipLevelSize(s),o={...Z.defaultTextureReadOptions,...r,...n};return o.width=Math.min(o.width,r.width-o.x),o.height=Math.min(o.height,r.height-o.y),o.depthOrArrayLayers=Math.min(o.depthOrArrayLayers,r.depthOrArrayLayers-o.z),o}_getSupportedColorReadOptions(t){const n=this._normalizeTextureReadOptions(t),s=Be.getInfo(this.format);switch(this._validateColorReadAspect(n),this._validateColorReadFormat(s),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return n;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(t){if(t.aspect!=="all")throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(t){if(t.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(t.attachment){case"color":return;case"depth":throw new Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(t){const n=Z._omitUndefined(t),s=n.mipLevel??0,r=this._getMipLevelSize(s),o={...Z.defaultTextureWriteOptions,...r,...n};o.width=Math.min(o.width,r.width-o.x),o.height=Math.min(o.height,r.height-o.y),o.depthOrArrayLayers=Math.min(o.depthOrArrayLayers,r.depthOrArrayLayers-o.z);const a=Be.computeMemoryLayout({format:this.format,width:o.width,height:o.height,depth:o.depthOrArrayLayers,byteAlignment:this.byteAlignment}),c=a.bytesPerPixel*o.width;if(o.bytesPerRow=n.bytesPerRow??a.bytesPerRow,o.rowsPerImage=n.rowsPerImage??o.height,o.bytesPerRow<c)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be at least ${c} for ${this.format}`);if(o.rowsPerImage<o.height)throw new Error(`rowsPerImage (${o.rowsPerImage}) must be at least ${o.height} for ${this.format}`);const l=this.device.getTextureFormatInfo(this.format).bytesPerPixel;if(l&&o.bytesPerRow%l!==0)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be a multiple of bytesPerPixel (${l}) for ${this.format}`);return o}_getMipLevelSize(t){const n=Math.max(1,this.width>>t),s=this.baseDimension==="1d"?1:Math.max(1,this.height>>t),r=this.dimension==="3d"?Math.max(1,this.depth>>t):this.depth;return{width:n,height:s,depthOrArrayLayers:r}}getAllocatedByteLength(){let t=0;for(let n=0;n<this.mipLevels;n++){const{width:s,height:r,depthOrArrayLayers:o}=this._getMipLevelSize(n);t+=Be.computeMemoryLayout({format:this.format,width:s,height:r,depth:o,byteAlignment:1}).byteLength}return t*this.samples}static _omitUndefined(t){return Object.fromEntries(Object.entries(t).filter(([,n])=>n!==void 0))}};h(Z,"SAMPLE",4),h(Z,"STORAGE",8),h(Z,"RENDER",16),h(Z,"COPY_SRC",1),h(Z,"COPY_DST",2),h(Z,"TEXTURE",4),h(Z,"RENDER_ATTACHMENT",16),h(Z,"defaultProps",{...V.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:Z.SAMPLE|Z.RENDER|Z.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0}),h(Z,"defaultCopyDataOptions",{data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"}),h(Z,"defaultCopyExternalImageOptions",{image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}),h(Z,"defaultCopyElementImageOptions",{element:void 0,width:void 0,height:void 0,sourceX:0,sourceY:0,sourceWidth:void 0,sourceHeight:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}),h(Z,"defaultTextureReadOptions",{x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}),h(Z,"defaultTextureWriteOptions",{byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"});let ue=Z;const or=class or extends V{get[Symbol.toStringTag](){return"TextureView"}constructor(e,t){super(e,t,or.defaultProps)}};h(or,"defaultProps",{...V.defaultProps,format:void 0,dimension:void 0,aspect:"all",baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0});let Ds=or;const ar=class ar extends V{constructor(t,n){super(t,n,ar.defaultProps);h(this,"width");h(this,"height");h(this,"updateTimestamp");const s=this.props.source?t.getExternalImageSize(this.props.source):null;this.width=this.props.width||(s==null?void 0:s.width)||0,this.height=this.props.height||(s==null?void 0:s.height)||0,this.updateTimestamp=t.incrementTimestamp()}get[Symbol.toStringTag](){return"ExternalTexture"}};h(ar,"defaultProps",{...V.defaultProps,source:void 0,width:0,height:0,colorSpace:"srgb",sampler:{}});let ya=ar;function nv(i,e,t){let n="";const s=e.split(/\r?\n/),r=i.slice().sort((o,a)=>o.lineNum-a.lineNum);switch((t==null?void 0:t.showSourceCode)||"no"){case"all":let o=0;for(let a=1;a<=s.length;a++){const c=s[a-1],l=r[o];for(c&&l&&(n+=mh(c,a,t));r.length>o&&l.lineNum===a;){const u=r[o++];u&&(n+=so(u,s,u.lineNum,{...t,inlineSource:!1}))}}for(;r.length>o;){const a=r[o++];a&&(n+=so(a,[],0,{...t,inlineSource:!1}))}return n;case"issues":case"no":for(const a of i)n+=so(a,s,a.lineNum,{inlineSource:(t==null?void 0:t.showSourceCode)!=="no"});return n}}function so(i,e,t,n){if(n!=null&&n.inlineSource){const r=sv(e,t),o=i.linePos>0?`${" ".repeat(i.linePos+5)}^^^
`:"";return`
${r}${o}${i.type.toUpperCase()}: ${i.message}

`}const s=i.type==="error"?"red":"orange";return n!=null&&n.html?`<div class='luma-compiler-log-${i.type}' style="color:${s};"><b> ${i.type.toUpperCase()}: ${i.message}</b></div>`:`${i.type.toUpperCase()}: ${i.message}`}function sv(i,e,t){let n="";for(let s=e-2;s<=e;s++){const r=i[s-1];r!==void 0&&(n+=mh(r,e,t))}return n}function mh(i,e,t){const n=t!=null&&t.html?ov(i):i;return`${rv(String(e),4)}: ${n}${t!=null&&t.html?"<br/>":`
`}`}function rv(i,e){let t="";for(let n=i.length;n<e;++n)t+=" ";return t+i}function ov(i){return i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}const cr=class cr extends V{constructor(t,n){n={...n,debugShaders:n.debugShaders||t.props.debugShaders||"errors"};super(t,{id:av(n),...n},cr.defaultProps);h(this,"stage");h(this,"source");h(this,"compilationStatus","pending");this.stage=this.props.stage,this.source=this.props.source}get[Symbol.toStringTag](){return"Shader"}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){const t=this.props.debugShaders;switch(t){case"never":return;case"errors":if(this.compilationStatus==="success")return;break}try{const n=await this.getCompilationInfo();if(t==="warnings"&&(n==null?void 0:n.length)===0)return;this._displayShaderLog(n,this.id)}catch(n){E.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`,n)()}}_displayShaderLog(t,n){if(typeof document>"u"||!(document!=null&&document.createElement))return;const s=n,r=`${this.stage} shader "${s}"`,o=nv(t,this.source,{showSourceCode:"all",html:!0}),a=this.getTranslatedSource(),c=document.createElement("div");c.innerHTML=`<h1>Compilation error in ${r}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${o}</pre></code>`,a&&(c.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${a}</pre></code>`),c.style.top="0",c.style.left="0",c.style.background="white",c.style.position="fixed",c.style.zIndex="9999",c.style.maxWidth="100vw",c.style.maxHeight="100vh",c.style.overflowY="auto",document.body.appendChild(c);const l=c.querySelector(".luma-compiler-log-error");l==null||l.scrollIntoView(),c.querySelector("button#close").onclick=()=>{c.remove()},c.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}};h(cr,"defaultProps",{...V.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0});let $s=cr;function av(i){return cv(i.source)||i.id||Fn(`unnamed ${i.stage}-shader`)}function cv(i,e="unnamed"){const n=/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(i);return(n==null?void 0:n[1])??e}const lr=class lr extends V{constructor(t,n={}){super(t,n,lr.defaultProps);h(this,"width");h(this,"height");this.width=this.props.width,this.height=this.props.height}get[Symbol.toStringTag](){return"Framebuffer"}clone(t){const n=this.colorAttachments.map(r=>r.texture.clone(t)),s=this.depthStencilAttachment&&this.depthStencilAttachment.texture.clone(t);return this.device.createFramebuffer({...this.props,...t,colorAttachments:n,depthStencilAttachment:s})}resize(t){let n=!t;if(t){const[s,r]=Array.isArray(t)?t:[t.width,t.height];n=n||r!==this.height||s!==this.width,this.width=s,this.height=r}n&&(E.log(2,`Resizing framebuffer ${this.id} to ${this.width}x${this.height}`)(),this.resizeAttachments(this.width,this.height))}autoCreateAttachmentTextures(){if(this.props.colorAttachments.length===0&&!this.props.depthStencilAttachment)throw new Error("Framebuffer has noattachments");this.colorAttachments=this.props.colorAttachments.map((n,s)=>{if(typeof n=="string"){const r=this.createColorTexture(n,s);return this.attachResource(r),r.view}return n instanceof ue?n.view:n});const t=this.props.depthStencilAttachment;if(t)if(typeof t=="string"){const n=this.createDepthStencilTexture(t);this.attachResource(n),this.depthStencilAttachment=n.view}else t instanceof ue?this.depthStencilAttachment=t.view:this.depthStencilAttachment=t}createColorTexture(t,n){return this.device.createTexture({id:`${this.id}-color-attachment-${n}`,usage:ue.RENDER_ATTACHMENT,format:t,width:this.width,height:this.height,sampler:{magFilter:"linear",minFilter:"linear"}})}createDepthStencilTexture(t){return this.device.createTexture({id:`${this.id}-depth-stencil-attachment`,usage:ue.RENDER_ATTACHMENT|ue.SAMPLE,format:t,width:this.width,height:this.height})}resizeAttachments(t,n){if(this.colorAttachments.forEach((s,r)=>{const o=s.texture.clone({width:t,height:n});this.destroyAttachedResource(s),this.colorAttachments[r]=o.view,this.attachResource(o.view)}),this.depthStencilAttachment){const s=this.depthStencilAttachment.texture.clone({width:t,height:n});this.destroyAttachedResource(this.depthStencilAttachment),this.depthStencilAttachment=s.view,this.attachResource(s)}this.updateAttachments()}};h(lr,"defaultProps",{...V.defaultProps,width:1,height:1,colorAttachments:[],depthStencilAttachment:null});let Fs=lr;const ur=class ur extends V{constructor(t,n){super(t,n,ur.defaultProps);h(this,"shaderLayout");h(this,"bufferLayout");h(this,"linkStatus","pending");h(this,"hash","");h(this,"sharedRenderPipeline",null);this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}get[Symbol.toStringTag](){return"RenderPipeline"}get isPending(){var t;return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||((t=this.fs)==null?void 0:t.compilationStatus)==="pending"}get isErrored(){var t;return this.linkStatus==="error"||this.vs.compilationStatus==="error"||((t=this.fs)==null?void 0:t.compilationStatus)==="error"}};h(ur,"defaultProps",{...V.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,_uniformBlockLayouts:[],bindings:void 0,bindGroups:void 0});let dt=ur;class lv extends V{get[Symbol.toStringTag](){return"SharedRenderPipeline"}constructor(e,t){super(e,t,{...V.defaultProps,handle:void 0,vs:void 0,fs:void 0,varyings:void 0,bufferMode:void 0})}}const fr=class fr extends V{constructor(t,n){super(t,n,fr.defaultProps);h(this,"hash","");h(this,"shaderLayout");this.shaderLayout=n.shaderLayout}get[Symbol.toStringTag](){return"ComputePipeline"}};h(fr,"defaultProps",{...V.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0});let Ln=fr;const dr=class dr{constructor(e){h(this,"device");h(this,"_hashCounter",0);h(this,"_hashes",{});h(this,"_renderPipelineCache",{});h(this,"_computePipelineCache",{});h(this,"_sharedRenderPipelineCache",{});this.device=e}static getDefaultPipelineFactory(e){const t=e.getModuleData("@luma.gl/core");return t.defaultPipelineFactory||(t.defaultPipelineFactory=new dr(e)),t.defaultPipelineFactory}get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}createRenderPipeline(e){var o;if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);const t={...dt.defaultProps,...e},n=this._renderPipelineCache,s=this._hashRenderPipeline(t);let r=(o=n[s])==null?void 0:o.resource;if(r)n[s].useCount++,this.device.props.debugFactories&&E.log(3,`${this}: ${n[s].resource} reused, count=${n[s].useCount}, (id=${e.id})`)();else{const a=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(t):void 0;r=this.device.createRenderPipeline({...t,id:t.id?`${t.id}-cached`:Fn("unnamed-cached"),_sharedRenderPipeline:a}),r.hash=s,n[s]={resource:r,useCount:1},this.device.props.debugFactories&&E.log(3,`${this}: ${r} created, count=${n[s].useCount}`)()}return r}createComputePipeline(e){var o;if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);const t={...Ln.defaultProps,...e},n=this._computePipelineCache,s=this._hashComputePipeline(t);let r=(o=n[s])==null?void 0:o.resource;return r?(n[s].useCount++,this.device.props.debugFactories&&E.log(3,`${this}: ${n[s].resource} reused, count=${n[s].useCount}, (id=${e.id})`)()):(r=this.device.createComputePipeline({...t,id:t.id?`${t.id}-cached`:void 0}),r.hash=s,n[s]={resource:r,useCount:1},this.device.props.debugFactories&&E.log(3,`${this}: ${r} created, count=${n[s].useCount}`)()),r}release(e){if(!this.device.props._cachePipelines){e.destroy();return}const t=this._getCache(e),n=e.hash;t[n].useCount--,t[n].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&E.log(3,`${this}: ${e} released and destroyed`)()):t[n].useCount<0?(E.error(`${this}: ${e} released, useCount < 0, resetting`)(),t[n].useCount=0):this.device.props.debugFactories&&E.log(3,`${this}: ${e} released, count=${t[n].useCount}`)()}createSharedRenderPipeline(e){const t=this._hashSharedRenderPipeline(e);let n=this._sharedRenderPipelineCache[t];return n||(n={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[t]=n),n.useCount++,n.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;const t=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),n=this._sharedRenderPipelineCache[t];n&&(n.useCount--,n.useCount===0&&(n.resource.destroy(),delete this._sharedRenderPipelineCache[t]))}_destroyPipeline(e){const t=this._getCache(e);return this.device.props._destroyPipelines?(delete t[e.hash],e.destroy(),e instanceof dt&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let t;if(e instanceof Ln&&(t=this._computePipelineCache),e instanceof dt&&(t=this._renderPipelineCache),!t)throw new Error(`${this}`);if(!t[e.hash])throw new Error(`${this}: ${e} matched incorrect entry`);return t}_hashComputePipeline(e){const{type:t}=this.device,n=this._getHash(e.shader.source),s=this._getHash(JSON.stringify(e.shaderLayout));return`${t}/C/${n}SL${s}`}_hashRenderPipeline(e){const t=e.vs?this._getHash(e.vs.source):0,n=e.fs?this._getHash(e.fs.source):0,s=this._getWebGLVaryingHash(e),r=this._getHash(JSON.stringify(e.shaderLayout)),o=this._getHash(JSON.stringify(e._uniformBlockLayouts)),a=this._getHash(JSON.stringify(e.bufferLayout)),{type:c}=this.device;switch(c){case"webgl":const l=this._getHash(JSON.stringify(e.parameters));return`${c}/R/${t}/${n}V${s}T${e.topology}P${l}SL${r}UBL${o}BL${a}`;case"webgpu":default:const u=this._getHash(JSON.stringify({vertexEntryPoint:e.vertexEntryPoint,fragmentEntryPoint:e.fragmentEntryPoint})),f=this._getHash(JSON.stringify(e.parameters)),d=this._getWebGPUAttachmentHash(e);return`${c}/R/${t}/${n}V${s}T${e.topology}EP${u}P${f}SL${r}BL${a}A${d}`}}_hashSharedRenderPipeline(e){const t=e.vs?this._getHash(e.vs.source):0,n=e.fs?this._getHash(e.fs.source):0,s=this._getWebGLVaryingHash(e);return`webgl/S/${t}/${n}V${s}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){const{varyings:t=[],bufferMode:n=null}=e;return this._getHash(JSON.stringify({varyings:t,bufferMode:n}))}_getWebGPUAttachmentHash(e){var s;const t=e.colorAttachmentFormats??[this.device.preferredColorFormat],n=e.depthStencilAttachmentFormat??((s=e.parameters)!=null&&s.depthWriteEnabled?this.device.preferredDepthFormat:null);return this._getHash(JSON.stringify({colorAttachmentFormats:t,depthStencilAttachmentFormat:n}))}};h(dr,"defaultProps",{...dt.defaultProps});let Ns=dr;const hr=class hr{constructor(e){h(this,"device");h(this,"_cache",{});this.device=e}static getDefaultShaderFactory(e){const t=e.getModuleData("@luma.gl/core");return t.defaultShaderFactory||(t.defaultShaderFactory=new hr(e)),t.defaultShaderFactory}get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);const t=this._hashShader(e);let n=this._cache[t];if(n)n.useCount++,this.device.props.debugFactories&&E.log(3,`${this}: Reusing shader ${n.resource.id} count=${n.useCount}`)();else{const s=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[t]=n={resource:s,useCount:1},this.device.props.debugFactories&&E.log(3,`${this}: Created new shader ${s.id}`)()}return n.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}const t=this._hashShader(e),n=this._cache[t];if(n)if(n.useCount--,n.useCount===0)this.device.props._destroyShaders&&(delete this._cache[t],n.resource.destroy(),this.device.props.debugFactories&&E.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else{if(n.useCount<0)throw new Error(`ShaderFactory: Shader ${e.id} released too many times`);this.device.props.debugFactories&&E.log(3,`${this}: Releasing shader ${e.id} count=${n.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}};h(hr,"defaultProps",{...$s.defaultProps});let Us=hr;function bh(i,e,t){const n=i.bindings.find(s=>s.name===e||`${s.name.toLocaleLowerCase()}uniforms`===e.toLocaleLowerCase());return!n&&!(t!=null&&t.ignoreWarnings)&&E.warn(`Binding ${e} not set: Not found in shader layout.`)(),n||null}function Tc(i,e){if(!e)return{};if(uv(e))return Object.fromEntries(Object.entries(e).map(([s,r])=>[Number(s),{...r}]));const t={};for(const[n,s]of Object.entries(e)){const r=bh(i,n),o=(r==null?void 0:r.group)??0;t[o]||(t[o]={}),t[o][n]=s}return t}function _a(i){const e={};for(const t of Object.values(i))Object.assign(e,t);return e}function uv(i){const e=Object.keys(i);return e.length>0&&e.every(t=>/^\d+$/.test(t))}const Ie=class Ie extends V{get[Symbol.toStringTag](){return"RenderPass"}constructor(e,t,n=Ie.defaultProps){t=Ie.normalizeProps(e,t),super(e,t,n)}static normalizeProps(e,t){return t}};h(Ie,"defaultClearColor",[0,0,0,1]),h(Ie,"defaultClearDepth",1),h(Ie,"defaultClearStencil",0),h(Ie,"defaultProps",{...V.defaultProps,framebuffer:null,resolveTargets:void 0,parameters:void 0,clearColor:Ie.defaultClearColor,clearColors:void 0,clearDepth:Ie.defaultClearDepth,clearStencil:Ie.defaultClearStencil,depthReadOnly:!1,stencilReadOnly:!1,discard:!1,occlusionQuerySet:void 0,timestampQuerySet:void 0,beginTimestampIndex:void 0,endTimestampIndex:void 0});let va=Ie;const gr=class gr extends V{constructor(t,n){super(t,n,gr.defaultProps);h(this,"_timeProfilingQuerySet",null);h(this,"_timeProfilingSlotCount",0);h(this,"_gpuTimeMs");this._timeProfilingQuerySet=n.timeProfilingQuerySet??null,this._timeProfilingSlotCount=0,this._gpuTimeMs=void 0}get[Symbol.toStringTag](){return"CommandEncoder"}async resolveTimeProfilingQuerySet(){if(this._gpuTimeMs=void 0,!this._timeProfilingQuerySet)return;const t=Math.floor(this._timeProfilingSlotCount/2);if(t<=0)return;const n=t*2,s=await this._timeProfilingQuerySet.readResults({firstQuery:0,queryCount:n});let r=0n;for(let o=0;o<n;o+=2)r+=s[o+1]-s[o];this._gpuTimeMs=Number(r)/1e6}getTimeProfilingSlotCount(){return this._timeProfilingSlotCount}getTimeProfilingQuerySet(){return this._timeProfilingQuerySet}_applyTimeProfilingToPassProps(t){const n=t||{};if(!this._supportsTimestampQueries()||!this._timeProfilingQuerySet||n.timestampQuerySet!==void 0||n.beginTimestampIndex!==void 0||n.endTimestampIndex!==void 0)return n;const s=this._timeProfilingSlotCount;return s+1>=this._timeProfilingQuerySet.props.count?n:(this._timeProfilingSlotCount+=2,{...n,timestampQuerySet:this._timeProfilingQuerySet,beginTimestampIndex:s,endTimestampIndex:s+1})}_supportsTimestampQueries(){return this.device.features.has("timestamp-query")}};h(gr,"defaultProps",{...V.defaultProps,measureExecutionTime:void 0,timeProfilingQuerySet:void 0});let wa=gr;const pr=class pr extends V{get[Symbol.toStringTag](){return"CommandBuffer"}constructor(e,t){super(e,t,pr.defaultProps)}};h(pr,"defaultProps",{...V.defaultProps});let xa=pr;const mr=class mr extends V{constructor(t,n){super(t,n,mr.defaultProps);h(this,"maxVertexAttributes");h(this,"indexBuffer",null);h(this,"attributes");this.maxVertexAttributes=t.limits.maxVertexAttributes,this.attributes=new Array(this.maxVertexAttributes).fill(null)}get[Symbol.toStringTag](){return"VertexArray"}getBufferSlot(t){return null}getDrawValidationError(){return null}setConstantWebGL(t,n){this.device.reportError(new Error("constant attributes not supported"),this)()}};h(mr,"defaultProps",{...V.defaultProps,shaderLayout:void 0,bufferLayout:[]});let Pa=mr;const br=class br extends V{get[Symbol.toStringTag](){return"TransformFeedback"}constructor(e,t){super(e,t,br.defaultProps)}};h(br,"defaultProps",{...V.defaultProps,layout:void 0,buffers:{}});let Ea=br;const yr=class yr extends V{get[Symbol.toStringTag](){return"QuerySet"}constructor(e,t){super(e,t,yr.defaultProps)}};h(yr,"defaultProps",{...V.defaultProps,type:void 0,count:void 0});let Sa=yr;const _r=class _r extends V{get[Symbol.toStringTag](){return"Fence"}constructor(e,t={}){super(e,t,_r.defaultProps)}};h(_r,"defaultProps",{...V.defaultProps});let Ta=_r;function Lc(i){const e=Ac(i),t=mv[e];if(!t)throw new Error(`Unsupported variable shader type: ${i}`);return t}function fv(i){const e=yh(i),t=pv[e];if(!t)throw new Error(`Unsupported attribute shader type: ${i}`);const[n,s]=t,r=n==="i32"||n==="u32",o=n!=="u32",a=gv[n]*s;return{primitiveType:n,components:s,byteLength:a,integer:r,signed:o}}class dv{getVariableShaderTypeInfo(e){return Lc(e)}getAttributeShaderTypeInfo(e){return fv(e)}makeShaderAttributeType(e,t){return hv(e,t)}resolveAttributeShaderTypeAlias(e){return yh(e)}resolveVariableShaderTypeAlias(e){return Ac(e)}}function hv(i,e){return e===1?i:`vec${e}<${i}>`}function yh(i){return bv[i]||i}function Ac(i){return yv[i]||i}const Ii=new dv,gv={f32:4,f16:2,i32:4,u32:4},pv={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},mv={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}},bv={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},yv={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"};function Cc(i,e={}){const t={...i},n=e.layout??"std140",s={};let r=0;for(const[o,a]of Object.entries(t))r=La(s,o,a,r,n);return r=qe(r,bt(t,n)),{layout:n,byteLength:r*4,uniformTypes:t,fields:s}}function Cr(i,e){const t=Ac(i),n=Lc(t),s=/^mat(\d)x(\d)<.+>$/.exec(t);if(s){const o=Number(s[1]),a=Number(s[2]),c=ru(a,t,n.type),l=vv(c.size,c.alignment,e);return{alignment:c.alignment,size:o*l,components:o*a,columns:o,rows:a,columnStride:l,shaderType:t,type:n.type}}const r=/^vec(\d)<.+>$/.exec(t);return r?ru(Number(r[1]),t,n.type):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:t,type:n.type}}function _h(i){return!!i&&typeof i=="object"&&!Array.isArray(i)}function La(i,e,t,n,s){if(typeof t=="string"){const r=Cr(t,s),o=qe(n,r.alignment);return i[e]={offset:o,...r},o+r.size}if(Array.isArray(t)){if(Array.isArray(t[0]))throw new Error(`Nested arrays are not supported for ${e}`);const r=t[0],o=t[1],a=wh(r,s),c=qe(n,bt(t,s));for(let l=0;l<o;l++)La(i,`${e}[${l}]`,r,c+l*a,s);return c+a*o}if(_h(t)){const r=bt(t,s);let o=qe(n,r);for(const[a,c]of Object.entries(t))o=La(i,`${e}.${a}`,c,o,s);return qe(o,r)}throw new Error(`Unsupported CompositeShaderType for ${e}`)}function vh(i,e){if(typeof i=="string")return Cr(i,e).size;if(Array.isArray(i)){const n=i[0],s=i[1];if(Array.isArray(n))throw new Error("Nested arrays are not supported");return wh(n,e)*s}let t=0;for(const n of Object.values(i)){const s=n;t=qe(t,bt(s,e)),t+=vh(s,e)}return qe(t,bt(i,e))}function bt(i,e){if(typeof i=="string")return Cr(i,e).alignment;if(Array.isArray(i)){const n=i[0],s=bt(n,e);return xh(e)?Math.max(s,4):s}let t=1;for(const n of Object.values(i)){const s=bt(n,e);t=Math.max(t,s)}return wv(e)?Math.max(t,4):t}function ru(i,e,t,n){return{alignment:i===2?2:4,size:i===3?3:i,components:i,columns:1,rows:i,columnStride:i===3?3:i,shaderType:e,type:t}}function wh(i,e){const t=vh(i,e),n=bt(i,e);return _v(t,n,e)}function _v(i,e,t){return qe(i,xh(t)?4:e)}function vv(i,e,t){return t==="std140"?4:qe(i,e)}function xh(i){return i==="std140"||i==="wgsl-uniform"}function wv(i){return i==="std140"||i==="wgsl-uniform"}let Qn;function Ph(i){return(!Qn||Qn.byteLength<i)&&(Qn=new ArrayBuffer(i)),Qn}function xv(i,e){const t=Ph(i.BYTES_PER_ELEMENT*e);return new i(t,0,e)}function Pv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return Array.isArray(i)?i.length===0||typeof i[0]=="number":Pv(i)}class Ev{constructor(e){h(this,"layout");this.layout=e}has(e){return!!this.layout.fields[e]}get(e){const t=this.layout.fields[e];return t?{offset:t.offset,size:t.size}:void 0}getFlatUniformValues(e){const t={};for(const[n,s]of Object.entries(e)){const r=this.layout.uniformTypes[n];r?this._flattenCompositeValue(t,n,r,s):this.layout.fields[n]&&(t[n]=s)}return t}getData(e){const t=Ph(this.layout.byteLength);new Uint8Array(t,0,this.layout.byteLength).fill(0);const n={i32:new Int32Array(t),u32:new Uint32Array(t),f32:new Float32Array(t),f16:new Uint16Array(t)},s=this.getFlatUniformValues(e);for(const[r,o]of Object.entries(s))this._writeLeafValue(n,r,o);return new Uint8Array(t,0,this.layout.byteLength)}_flattenCompositeValue(e,t,n,s){if(s!==void 0){if(typeof n=="string"||this.layout.fields[t]){e[t]=s;return}if(Array.isArray(n)){const r=n[0],o=n[1];if(Array.isArray(r))throw new Error(`Nested arrays are not supported for ${t}`);if(typeof r=="string"&&zs(s)){this._flattenPackedArray(e,t,r,o,s);return}if(!Array.isArray(s)){E.warn(`Unsupported uniform array value for ${t}:`,s)();return}for(let a=0;a<Math.min(s.length,o);a++){const c=s[a];c!==void 0&&this._flattenCompositeValue(e,`${t}[${a}]`,r,c)}return}if(_h(n)&&Sv(s)){for(const[r,o]of Object.entries(s)){if(o===void 0)continue;const a=`${t}.${r}`;this._flattenCompositeValue(e,a,n[r],o)}return}E.warn(`Unsupported uniform value for ${t}:`,s)()}}_flattenPackedArray(e,t,n,s,r){const o=r,c=Cr(n,this.layout.layout).components;for(let l=0;l<s;l++){const u=l*c;if(u>=o.length)break;c===1?e[`${t}[${l}]`]=Number(o[u]):e[`${t}[${l}]`]=Tv(r,u,u+c)}}_writeLeafValue(e,t,n){const s=this.layout.fields[t];if(!s){E.warn(`Uniform ${t} not found in layout`)();return}const{type:r,components:o,columns:a,rows:c,offset:l,columnStride:u}=s,f=e[r];if(o===1){f[l]=Number(n);return}const d=n;if(a===1){for(let p=0;p<o;p++)f[l+p]=Number(d[p]??0);return}let g=0;for(let p=0;p<a;p++){const m=l+p*u;for(let b=0;b<c;b++)f[m+b]=Number(d[g++]??0)}}}function Sv(i){return!!i&&typeof i=="object"&&!Array.isArray(i)&&!ArrayBuffer.isView(i)}function Tv(i,e,t){return Array.prototype.slice.call(i,e,t)}const Lv=128;function Av(i,e,t=16){if(i===e)return!0;const n=i,s=e;if(!zs(n)||!zs(s)||n.length!==s.length)return!1;const r=Math.min(t,Lv);if(n.length>r)return!1;for(let o=0;o<n.length;++o)if(s[o]!==n[o])return!1;return!0}function Cv(i){return zs(i)?i.slice():i}class Mv{constructor(e){h(this,"name");h(this,"uniforms",{});h(this,"modifiedUniforms",{});h(this,"modified",!0);h(this,"bindingLayout",{});h(this,"needsRedraw","initialized");var t;if(this.name=(e==null?void 0:e.name)||"unnamed",e!=null&&e.name&&(e!=null&&e.shaderLayout)){const n=(t=e==null?void 0:e.shaderLayout.bindings)==null?void 0:t.find(r=>r.type==="uniform"&&r.name===(e==null?void 0:e.name));if(!n)throw new Error(e==null?void 0:e.name);const s=n;for(const r of s.uniforms||[])this.bindingLayout[r.name]=r}}setUniforms(e){for(const[t,n]of Object.entries(e))this._setUniform(t,n)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${t}=${n}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,t){return Av(this.uniforms[e],t)?!1:(this.uniforms[e]=Cv(t),this.modifiedUniforms[e]=!0,this.modified=!0,!0)}}const Iv=1024;class Eh{constructor(e,t){h(this,"device");h(this,"uniformBlocks",new Map);h(this,"shaderBlockLayouts",new Map);h(this,"shaderBlockWriters",new Map);h(this,"uniformBuffers",new Map);this.device=e;for(const[n,s]of Object.entries(t)){const r=n,o=Cc(s.uniformTypes??{},{layout:s.layout??Rv(e)}),a=new Ev(o);this.shaderBlockLayouts.set(r,o),this.shaderBlockWriters.set(r,a);const c=new Mv({name:n});c.setUniforms(a.getFlatUniformValues(s.defaultUniforms||{})),this.uniformBlocks.set(r,c)}}destroy(){for(const e of this.uniformBuffers.values())e.destroy()}setUniforms(e,t){var n;for(const[s,r]of Object.entries(e)){const o=s,a=this.shaderBlockWriters.get(o),c=a==null?void 0:a.getFlatUniformValues(r||{});(n=this.uniformBlocks.get(o))==null||n.setUniforms(c||{})}this.updateUniformBuffers(t)}getUniformBufferByteLength(e){var n;const t=((n=this.shaderBlockLayouts.get(e))==null?void 0:n.byteLength)||0;return Math.max(t,Iv)}getUniformBufferData(e){var s;const t=((s=this.uniformBlocks.get(e))==null?void 0:s.getAllUniforms())||{},n=this.shaderBlockWriters.get(e);return(n==null?void 0:n.getData(t))||new Uint8Array(0)}createUniformBuffer(e,t){t&&this.setUniforms(t);const n=this.getUniformBufferByteLength(e),s=this.device.createBuffer({usage:U.UNIFORM|U.COPY_DST,byteLength:n}),r=this.getUniformBufferData(e);return s.write(r),s}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){const t=this.getUniformBufferByteLength(e),n=this.device.createBuffer({usage:U.UNIFORM|U.COPY_DST,byteLength:t});this.uniformBuffers.set(e,n)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let t=!1;for(const n of this.uniformBlocks.keys()){const s=this.updateUniformBuffer(n,e);t||(t=s)}return t&&E.log(3,`UniformStore.updateUniformBuffers(): ${t}`)(),t}updateUniformBuffer(e,t){var o;const n=this.uniformBlocks.get(e);let s=this.uniformBuffers.get(e),r=!1;if(s&&(n!=null&&n.needsRedraw)){r||(r=n.needsRedraw);const a=this.getUniformBufferData(e);if(s=this.uniformBuffers.get(e),s&&(t?this.device.writeBufferViaCommandEncoder(t,s,a):s.write(a)),E.level>=4){const c=(o=this.uniformBlocks.get(e))==null?void 0:o.getAllUniforms();E.log(4,`Writing to uniform buffer ${String(e)}`,a,c)()}}return r}}function Rv(i){return i.type==="webgpu"?"wgsl-uniform":"std140"}function Aa(i){return i.attributes?i.attributes.map(e=>e.attribute):[i.name]}function Bv(i){return Object.fromEntries(i.attributes.map(e=>[e.name,e.location]))}function ou(i){let e=1/0;for(const t of i)t!==void 0&&(e=Math.min(e,t));return e}function Ov(i,e,t){kv(e);const n=new Map;for(const s of e){const r=Dv(s);if(s.attributes)for(const o of s.attributes)n.has(o.attribute)||n.set(o.attribute,{bufferName:s.name,stepMode:s.stepMode,vertexFormat:o.format,byteOffset:o.byteOffset,byteStride:r});else s.format&&!n.has(s.name)&&n.set(s.name,{bufferName:s.name,stepMode:s.stepMode,vertexFormat:s.format,byteOffset:0,byteStride:r})}return i.attributes.map(s=>{const r=n.get(s.name);!r&&(t!=null&&t.warnOnMissingBufferLayout)&&E.warn(`layout for attribute "${s.name}" not present in buffer layout`)();const o=Ii.getAttributeShaderTypeInfo(s.type),a=(r==null?void 0:r.vertexFormat)||me.getCompatibleVertexFormat(o);return{attributeName:s.name,bufferName:(r==null?void 0:r.bufferName)||s.name,location:s.location,vertexFormat:a,byteOffset:(r==null?void 0:r.byteOffset)??0,byteStride:(r==null?void 0:r.byteStride)??me.getVertexFormatInfo(a).byteLength,stepMode:(r==null?void 0:r.stepMode)||s.stepMode||(s.name.startsWith("instance")?"instance":"vertex")}}).sort((s,r)=>s.location-r.location)}function kv(i){for(const e of i)(e.attributes&&e.format||!e.attributes&&!e.format)&&E.warn(`BufferLayout ${e.name} must have either 'attributes' or 'format' field`)()}function Dv(i){if(typeof i.byteStride=="number")return i.byteStride;if(i.attributes){let e=0;for(const t of i.attributes)e+=me.getVertexFormatInfo(t.format).byteLength;return e}return me.getVertexFormatInfo(i.format).byteLength}function Sh(i,e){const t={},n=Ov(i,e,{warnOnMissingBufferLayout:!0});for(const s of n){const r=$v(i,s);t[s.attributeName]=r}return t}function $v(i,e){const t=Fv(i,e.attributeName),n=Ii.getAttributeShaderTypeInfo(t.type),s=e.vertexFormat,r=me.getVertexFormatInfo(s);return{attributeName:e.attributeName,bufferName:e.bufferName,location:t.location,shaderType:t.type,primitiveType:n.primitiveType,shaderComponents:n.components,vertexFormat:s,bufferDataType:r.type,bufferComponents:r.components,normalized:r.normalized,integer:n.integer,stepMode:e.stepMode,byteOffset:e.byteOffset,byteStride:e.byteStride}}function Fv(i,e){const t=i.attributes.find(n=>n.name===e);return t||E.warn(`shader layout attribute "${e}" not present in shader`)(),t||null}const Nv=/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][\w-]*)$/;function Th(i=[],e){const t=[],n={},s={},r={},o={};for(const a of i)au({modules:t,defines:n,injections:s,vertexInputs:r,varyings:o},a),au({modules:t,defines:n,injections:s,vertexInputs:r,varyings:o},a[e]);for(const a of Object.keys(o))if(r[a])throw new Error(`ShaderPlugin name "${a}" cannot be both a vertex input and a varying`);return{modules:t,defines:n,injections:s,vertexInputs:r,varyings:o}}function Lh(i=[],e=[]){const t=[...i],n=new Set(t.map(s=>s.name));for(const s of e)n.has(s.name)||(t.push(s),n.add(s.name));return t}function au(i,e){var t;if(e){(t=e.modules)!=null&&t.length&&i.modules.push(...e.modules),e.defines&&Object.assign(i.defines,e.defines);for(const[n,s]of Object.entries(e.vertexInputs||{})){cu(n,"vertex input");const r=i.vertexInputs[n];if(r&&r!==s)throw new Error(`ShaderPlugin vertex input "${n}" has conflicting types "${r}" and "${s}"`);i.vertexInputs[n]=s}for(const[n,s]of Object.entries(e.varyings||{})){cu(n,"varying");const r=Uv(n,s),o=i.varyings[n];if(o&&(o.type!==r.type||o.interpolation!==r.interpolation))throw new Error(`ShaderPlugin varying "${n}" has conflicting declarations "${o.type}/${o.interpolation}" and "${r.type}/${r.interpolation}"`);i.varyings[n]=r}for(const n of e.injections||[])zv(n.target),i.injections[n.target]||(i.injections[n.target]=[]),i.injections[n.target].push({injection:n.injection,order:n.order??0})}}function cu(i,e){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(i)||i.startsWith("_luma_"))throw new Error(`ShaderPlugin ${e} "${i}" must be a valid non-reserved identifier`)}function Uv(i,e){const{primitiveType:t}=Ii.getAttributeShaderTypeInfo(e.type),n=t==="i32"||t==="u32",s=e.interpolation||(n?"flat":"smooth");if(n&&s==="smooth")throw new Error(`ShaderPlugin integer varying "${i}" must use flat interpolation`);return{type:e.type,interpolation:s}}function zv(i){if(!Nv.test(i))throw new Error(`ShaderPlugin injection target "${i}" must be a named shader anchor or hook`)}const Gv=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,jv=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function Mc(i){return`${i.name}Uniforms`}function Vv(i,e){const t=e==="wgsl"?i.source:e==="vertex"?i.vs:i.fs;if(!t)return null;const n=Mc(i);return Yv(t,e==="wgsl"?"wgsl":"glsl",n)}function Wv(i,e){const t=Object.keys(i.uniformTypes||{});if(!t.length)return null;const n=Vv(i,e);return n?{moduleName:i.name,uniformBlockName:Mc(i),stage:e,expectedUniformNames:t,actualUniformNames:n,matches:Kv(t,n)}:null}function Hv(i,e,t={}){var r,o;const n=Wv(i,e);if(!n||n.matches)return n;const s=Qv(n);return(o=(r=t.log)==null?void 0:r.error)==null||o.call(r,s,n)(),t.throwOnError!==!1&&Ci(!1,s),n}function Ic(i){var n;const e=[],t=Jv(i);for(const s of t.matchAll(jv)){const r=((n=s[1])==null?void 0:n.trim())||null;e.push({blockName:s[2],body:s[3],instanceName:s[4]||null,layoutQualifier:r,hasLayoutQualifier:!!r,isStd140:!!(r&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(r))})}return e}function qv(i,e,t,n){var o;const s=Ic(i).filter(a=>!a.isStd140),r=new Set;for(const a of s){if(r.has(a.blockName))continue;r.add(a.blockName);const c="",l=a.hasLayoutQualifier?`declares ${e0(a.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",u=`${c}${e} shader uniform block ${a.blockName} ${l}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;(o=t==null?void 0:t.warn)==null||o.call(t,u,a)()}return s}function Yv(i,e,t){const n=e==="wgsl"?Xv(i,t):Zv(i,t);if(!n)return null;const s=[];for(const r of n.split(`
`)){const o=r.replace(/\/\/.*$/,"").trim();if(!o||o.startsWith("#"))continue;const a=e==="wgsl"?o.match(/^([A-Za-z0-9_]+)\s*:/):o.match(Gv);a&&s.push(a[1])}return s}function Xv(i,e){const t=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(i);if(!t)return null;const n=i.indexOf("{",t.index);if(n<0)return null;let s=0;for(let r=n;r<i.length;r++){const o=i[r];if(o==="{"){s++;continue}if(o==="}"&&(s--,s===0))return i.slice(n+1,r)}return null}function Zv(i,e){const t=Ic(i).find(n=>n.blockName===e);return(t==null?void 0:t.body)||null}function Kv(i,e){if(i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0}function Qv(i){const{expectedUniformNames:e,actualUniformNames:t}=i,n=e.filter(a=>!t.includes(a)),s=t.filter(a=>!e.includes(a)),r=[`Expected ${e.length} fields, found ${t.length}.`],o=t0(e,t);return o&&r.push(o),n.length&&r.push(`Missing from shader block (${n.length}): ${lu(n)}.`),s.length&&r.push(`Unexpected in shader block (${s.length}): ${lu(s)}.`),e.length<=12&&t.length<=12&&(n.length||s.length)&&(r.push(`Expected: ${e.join(", ")}.`),r.push(`Actual: ${t.join(", ")}.`)),`${i.moduleName}: ${i.stage} shader uniform block ${i.uniformBlockName} does not match module.uniformTypes. ${r.join(" ")}`}function Jv(i){return i.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function e0(i){return i.replace(/\s+/g," ").trim()}function t0(i,e){const t=Math.min(i.length,e.length);for(let n=0;n<t;n++)if(i[n]!==e[n])return`First mismatch at field ${n+1}: expected ${i[n]}, found ${e[n]}.`;return i.length>e.length?`Shader block ends after field ${e.length}; expected next field ${i[e.length]}.`:e.length>i.length?`Shader block has extra field ${e.length}: ${e[i.length]}.`:null}function lu(i,e=8){if(i.length<=e)return i.join(", ");const t=i.length-e;return`${i.slice(0,e).join(", ")}, ... (${t} more)`}function i0(i){switch(i==null?void 0:i.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"nvidia":return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case"intel":return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"amd":return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function n0(i,e){var n;if(Number(((n=i.match(/^#version[ \t]+(\d+)/m))==null?void 0:n[1])||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return i=uu(i,s0),i;case"fragment":return i=uu(i,r0),i;default:throw new Error(e)}}const Ah=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],s0=[...Ah,[Ca("attribute"),"in $1"],[Ca("varying"),"out $1"]],r0=[...Ah,[Ca("varying"),"in $1"]];function uu(i,e){for(const[t,n]of e)i=i.replace(t,n);return i}function Ca(i){return new RegExp(`\\b${i}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}function Ma(i,e,t="glsl"){let n="";for(const s in i){const r=i[s];if(n+=`${t==="wgsl"?"fn":"void"} ${r.signature} {
`,r.header&&(n+=`  ${r.header}`),e[s]){const a=e[s];a.sort((c,l)=>c.order-l.order);for(const c of a)n+=`  ${c.injection}
`}r.footer&&(n+=`  ${r.footer}`),n+=`}
`}return n}function Ch(i){const e={vertex:{},fragment:{}};for(const t of i){let n,s;typeof t!="string"?(n=t,s=n.hook):(n={},s=t),s=s.trim();const r=s.indexOf(":"),o=s.slice(0,r),a=s.slice(r+1),c=s.replace(/\(.+/,""),l=Object.assign(n,{signature:a});switch(o){case"vs":e.vertex[c]=l;break;case"fs":e.fragment[c]=l;break;default:throw new Error(o)}}return e}function o0(i,e){return{name:a0(i,e),language:"glsl",version:c0(i)}}function a0(i,e="unnamed"){const n=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(i);return n?n[1]:e}function c0(i){let e=100;const t=i.match(/[^\s]+/g);if(t&&t.length>=2&&t[0]==="#version"){const n=parseInt(t[1],10);Number.isFinite(n)&&(e=n)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}const fu=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Ae}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Ae}\\s*:\\s*([^;]+);`,"g")];function Mh(i,e=[]){var r;const t=Tr(i),n=new Map;for(const o of e)n.set(du(o.name,o.group,o.location),o.moduleName);const s=[];for(const o of fu){o.lastIndex=0;let a;for(a=o.exec(t);a;){const c=o===fu[0],l=Number(a[c?1:2]),u=Number(a[c?2:1]),f=(r=a[3])==null?void 0:r.trim(),d=a[4],g=a[5].trim(),p=n.get(du(d,u,l));s.push(l0({name:d,group:u,binding:l,owner:p?"module":"application",moduleName:p,accessDeclaration:f,resourceType:g})),a=o.exec(t)}}return s.sort((o,a)=>o.group!==a.group?o.group-a.group:o.binding!==a.binding?o.binding-a.binding:o.name.localeCompare(a.name))}function l0(i){const e={name:i.name,group:i.group,binding:i.binding,owner:i.owner,kind:"unknown",moduleName:i.moduleName,resourceType:i.resourceType};if(i.accessDeclaration){const t=i.accessDeclaration.split(",").map(n=>n.trim());if(t[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(t[0]==="storage"){const n=t[1]||"read_write";return{...e,kind:n==="read"?"read-only-storage":"storage",access:n}}}return i.resourceType==="sampler"||i.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:i.resourceType==="sampler_comparison"?"comparison":"filtering"}:i.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:f0(i.resourceType),viewDimension:hu(i.resourceType)}:i.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:hu(i.resourceType),sampleType:u0(i.resourceType),multisampled:i.resourceType.startsWith("texture_multisampled_")}:e}function du(i,e,t){return`${e}:${t}:${i}`}function hu(i){if(i.includes("cube_array"))return"cube-array";if(i.includes("2d_array"))return"2d-array";if(i.includes("cube"))return"cube";if(i.includes("3d"))return"3d";if(i.includes("2d"))return"2d";if(i.includes("1d"))return"1d"}function u0(i){if(i.startsWith("texture_depth_"))return"depth";if(i.includes("<i32>"))return"sint";if(i.includes("<u32>"))return"uint";if(i.includes("<f32>"))return"float"}function f0(i){const e=/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(i);return e==null?void 0:e[1]}const Ct="([a-zA-Z_][a-zA-Z0-9_]*)",d0=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,h0=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Ct}\\s*$`),g0=new RegExp(`^\\s*\\#\\s*ifndef\\s*${Ct}\\s*(?:\\/\\/.*)?$`),p0=/^\s*\#\s*else\s*(?:\/\/.*)?$/,m0=/^\s*\#\s*endif\s*$/,b0=new RegExp(`^\\s*\\#\\s*ifdef\\s*${Ct}\\s*(?:\\/\\/.*)?$`),y0=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function An(i,e){var o,a;const t=i.split(`
`),n=[],s=[];let r=!0;for(const c of t){const l=c.match(d0),u=c.match(b0)||c.match(h0),f=c.match(g0),d=c.match(p0),g=c.match(y0)||c.match(m0);if(l){const p=_0(l[1],(e==null?void 0:e.defines)||{}),m=r&&p;s.push({parentActive:r,branchTaken:p,active:m}),r=m}else if(u||f){const p=(o=u||f)==null?void 0:o[1],m=!!((a=e==null?void 0:e.defines)!=null&&a[p]),b=u?m:!m,v=r&&b;s.push({parentActive:r,branchTaken:b,active:v}),r=v}else if(d){const p=s[s.length-1];if(!p)throw new Error("Encountered #else without matching #if, #ifdef or #ifndef");p.active=p.parentActive&&!p.branchTaken,p.branchTaken=!0,r=p.active}else g?(s.pop(),r=s.length?s[s.length-1].active:!0):r&&n.push(c)}if(s.length>0)throw new Error("Unterminated conditional block in shader source");return n.join(`
`)}function _0(i,e){const t=i.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(t))return Number(t)!==0;if(t==="true")return!0;if(t==="false")return!1;const n=t.match(new RegExp(`^!\\s*${Ct}$`));if(n)return!e[n[1]];const s=t.match(new RegExp(`^${Ct}$`));if(s)return!!e[s[1]];const r=t.match(new RegExp(`^defined\\s*\\(\\s*${Ct}\\s*\\)$`));if(r)return e[r[1]]!==void 0;const o=t.match(new RegExp(`^!\\s*defined\\s*\\(\\s*${Ct}\\s*\\)$`));if(o)return e[o[1]]===void 0;throw new Error(`Unsupported #if expression "${i}"`)}function v0(i,e){const t=[];for(const[n,s]of Object.entries(e))x0(i,n),t.push(`in ${Rc(s)} ${n};`);return t.join(`
`)}function w0(i,e,t){const n=Object.entries(t);if(n.length===0)return{source:i,declarations:"",initialization:""};const s=P0(i,e),r=i.slice(s.openParenthesis+1,s.closeParenthesis),o=E0(i,r),a=new Set(o.locations),c=[],l=[],u=[];for(const[m,b]of n){if(o.names.has(m)||L0(i,m))throw new Error(`ShaderPlugin vertex input "${m}" conflicts with an existing WGSL shader input or variable`);const v=A0(a);a.add(v);const _=`_luma_${m}`;c.push(`@location(${v}) ${_}: ${b}`),l.push(`var<private> ${m}: ${b};`),u.push(`${m} = ${_};`)}const f=r.trim()?`,
  `:`
  `,d=r.trim()?"":`
`,g=`${r}${f}${c.join(`,
  `)}${d}`;return{source:i.slice(0,s.openParenthesis+1)+g+i.slice(s.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}function Rc(i){const{primitiveType:e,components:t}=Ii.getAttributeShaderTypeInfo(i),n=e==="i32"?"int":e==="u32"?"uint":"float";return t===1?n:`${n==="int"?"i":n==="uint"?"u":""}vec${t}`}function x0(i,e){const t=Mr(e);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${t}\\s*(?:\\[|;)`).test(i))throw new Error(`ShaderPlugin vertex input "${e}" conflicts with an existing GLSL input`)}function P0(i,e){const n=new RegExp(`\\bfn\\s+${Mr(e)}\\s*\\(`,"g").exec(i);if(!n)throw new Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${e}"`);const s=i.indexOf("(",n.index),r=Ih(i,s,"(",")");if(r<0)throw new Error(`Unable to parse WGSL vertex entry point "${e}" parameters`);return{openParenthesis:s,closeParenthesis:r}}function E0(i,e){const t=gu(e),n=new Set(pu(e)),s=S0(e);for(const r of s){const o=T0(i,r);if(o!==null){t.push(...gu(o));for(const a of pu(o))n.add(a)}}return{locations:t,names:n}}function gu(i){const e=[],t=/@location\s*\(\s*(\d+)\s*\)/g;let n=t.exec(i);for(;n;)e.push(Number(n[1])),n=t.exec(i);return e}function pu(i){const e=[],t=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let n=t.exec(i);for(;n;)e.push(n[1]),n=t.exec(i);return e}function S0(i){const e=[],t=/:\s*([A-Za-z_][\w]*)\b/g;let n=t.exec(i);for(;n;)e.push(n[1]),n=t.exec(i);return e}function T0(i,e){const n=new RegExp(`\\bstruct\\s+${Mr(e)}\\s*\\{`,"g").exec(i);if(!n)return null;const s=i.indexOf("{",n.index),r=Ih(i,s,"{","}");return r<0?null:i.slice(s+1,r)}function L0(i,e){const t=Mr(e),n=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${t}\\b`,"g");let s=n.exec(i);for(;s;){if(C0(i,s.index)===0)return!0;s=n.exec(i)}return!1}function A0(i){let e=0;for(;i.has(e);)e++;return e}function Ih(i,e,t,n){let s=0,r=0,o=!1;for(let a=e;a<i.length;a++){const c=i[a],l=i[a+1];if(o){c===`
`&&(o=!1);continue}if(r>0){c==="/"&&l==="*"?(r++,a++):c==="*"&&l==="/"&&(r--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){r=1,a++;continue}if(c===t&&s++,c===n&&--s===0)return a}return-1}function C0(i,e){let t=0,n=0,s=!1;for(let r=0;r<e;r++){const o=i[r],a=i[r+1];if(s){o===`
`&&(s=!1);continue}if(n>0){o==="/"&&a==="*"?(n++,r++):o==="*"&&a==="/"&&(n--,r++);continue}o==="/"&&a==="/"?(s=!0,r++):o==="/"&&a==="*"?(n=1,r++):o==="{"?t++:o==="}"&&t--}return t}function Mr(i){return i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function M0(i,e,t){const n=[],s=[];for(const[r,o]of Object.entries(t)){V0(i,r);const a=o.interpolation==="flat"?"flat ":"",c=e==="vertex"?"out":"in";n.push(`${a}${c} ${Rc(o.type)} ${r};`),e==="vertex"&&s.push(`${r} = ${G0(o.type)};`)}return{declarations:n.join(`
`),initialization:s.join(`
`)}}function I0(i,e,t,n){const s=Object.entries(n);if(s.length===0)return{source:i,declarations:"",vertexInitialization:"",fragmentInitialization:""};let r=i,o=Jn(r,e,"vertex");const a=R0(r,o);let c=Jn(r,t,"fragment");const l=B0(r,c),u=ro(r,a),f=ro(r,l.type),d=new Set([...es(o.parameters),...es(u.body),...es(c.parameters),...es(f.body)]),g=new Set([...mu(u.body),...mu(f.body)]),p=[],m=[],b=[],v=[];for(const[x,P]of s){if(d.has(x)||U0(r,x))throw new Error(`ShaderPlugin varying "${x}" conflicts with existing WGSL stage I/O or a module variable`);const L=z0(g);g.add(L);const C=P.interpolation==="flat"?" @interpolate(flat)":"";p.push(`  @location(${L})${C} ${x}: ${P.type},`),m.push(`var<private> ${x}: ${P.type};`),b.push(`${x} = ${j0(P.type)};`),v.push(`${x} = ${l.name}.${x};`)}O0(r,a,o.openBrace,o.closeBrace),r=k0(r,a,o,s.map(([x])=>x)),o=Jn(r,e,"vertex"),r=D0(r,o,s.map(([x])=>x));const y=(a===l.type?[a]:[a,l.type]).map(x=>ro(r,x).closeBrace).sort((x,P)=>P-x);for(const x of y)r=r.slice(0,x)+`${p.join(`
`)}
`+r.slice(x);if(c=Jn(r,t,"fragment"),!new RegExp(`\\b${Wt(l.name)}\\s*:`).test(c.parameters))throw new Error(`Unable to preserve WGSL fragment input "${l.name}"`);return{source:r,declarations:m.join(`
`),vertexInitialization:b.join(`
`),fragmentInitialization:v.join(`
`)}}function Jn(i,e,t){const s=new RegExp(`\\bfn\\s+${Wt(e)}\\s*\\(`,"g").exec(i);if(!s)throw new Error(`ShaderPlugin varyings require WGSL ${t} entry point "${e}"`);const r=i.indexOf("(",s.index),o=Gs(i,r,"(",")"),a=i.indexOf("{",o),c=Gs(i,a,"{","}");if(o<0||a<0||c<0)throw new Error(`Unable to parse WGSL ${t} entry point "${e}"`);return{openParenthesis:r,closeParenthesis:o,openBrace:a,closeBrace:c,parameters:i.slice(r+1,o)}}function R0(i,e){const t=i.slice(e.closeParenthesis+1,e.openBrace),n=/->\s*([A-Za-z_][\w]*)\s*$/.exec(t.trim());if(!n||Bc(i,n[1])===null)throw new Error("ShaderPlugin varyings require the WGSL vertex entry point to return a named struct");return n[1]}function B0(i,e){const t=[];for(const n of N0(e.parameters,",")){const s=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(n.trim());s&&Bc(i,s[2])&&t.push({name:s[1],type:s[2]})}if(t.length!==1)throw new Error(`ShaderPlugin varyings require exactly one named WGSL fragment input struct; found ${t.length}`);return t[0]}function ro(i,e){const t=Bc(i,e);if(!t)throw new Error(`Unable to find WGSL stage I/O struct "${e}"`);return t}function Bc(i,e){const n=new RegExp(`\\bstruct\\s+${Wt(e)}\\s*\\{`,"g").exec(i);if(!n)return null;const s=i.indexOf("{",n.index),r=Gs(i,s,"{","}");return r<0?null:{openBrace:s,closeBrace:r,body:i.slice(s+1,r)}}function O0(i,e,t,n){const s=new RegExp(`\\b${Wt(e)}\\s*\\(`,"g");let r=s.exec(i);for(;r;){if(r.index<t||r.index>n)throw new Error(`ShaderPlugin varying output struct "${e}" is constructed outside the selected vertex entry point`);r=s.exec(i)}}function k0(i,e,t,n){const s=new RegExp(`\\b${Wt(e)}\\s*\\(`,"g"),r=[];let o=s.exec(i);for(;o;){if(o.index>t.openBrace&&o.index<t.closeBrace){const a=i.indexOf("(",o.index),c=Gs(i,a,"(",")");if(c<0||c>t.closeBrace)throw new Error(`Unable to parse WGSL output constructor "${e}"`);r.push({openParenthesis:a,closeParenthesis:c})}o=s.exec(i)}for(const a of r.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){const l=i.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";i=i.slice(0,a.closeParenthesis)+l+n.join(", ")+i.slice(a.closeParenthesis)}return i}function D0(i,e,t){const n=$0(i,e.openBrace+1,e.closeBrace);for(let s=n.length-1;s>=0;s--){const r=n[s],o=i.slice(r.expressionStart,r.semicolon).trim();if(!o)throw new Error("ShaderPlugin varying vertex entry point cannot use an empty return");const a=`_luma_vertexOutput${s}`,c=t.map(u=>`${a}.${u} = ${u};`).join(`
`),l=`{
var ${a} = ${o};
${c}
return ${a};
}`;i=i.slice(0,r.start)+l+i.slice(r.semicolon+1)}return i}function $0(i,e,t){const n=[];let s=e;for(;s<t;)if(s=Oc(i,s,t),i.slice(s,s+6)==="return"&&!/[A-Za-z0-9_]/.test(i[s+6]||"")){const r=s+6,o=F0(i,r,t);if(o<0)throw new Error("Unable to parse WGSL return statement in selected vertex entry point");n.push({start:s,expressionStart:r,semicolon:o}),s=o+1}else s++;return n}function F0(i,e,t){let n=0,s=0;for(let r=e;r<t;r++){const o=Oc(i,r,t);if(o!==r){r=o-1;continue}const a=i[r];if(a==="("&&n++,a===")"&&n--,a==="["&&s++,a==="]"&&s--,a===";"&&n===0&&s===0)return r}return-1}function Oc(i,e,t){let n=e;if(i[n]==="/"&&i[n+1]==="/"){const s=i.indexOf(`
`,n+2);return s<0||s>t?t:s+1}if(i[n]==="/"&&i[n+1]==="*"){let s=1;for(n+=2;n<t&&s>0;)i[n]==="/"&&i[n+1]==="*"?(s++,n+=2):i[n]==="*"&&i[n+1]==="/"?(s--,n+=2):n++}return n}function N0(i,e){const t=[];let n=0,s=0,r=0;for(let o=0;o<i.length;o++){const a=i[o];a==="("&&s++,a===")"&&s--,a==="<"&&r++,a===">"&&r--,a===e&&s===0&&r===0&&(t.push(i.slice(n,o)),n=o+1)}return t.push(i.slice(n)),t}function mu(i){const e=[],t=/@location\s*\(\s*(\d+)\s*\)/g;let n=t.exec(i);for(;n;)e.push(Number(n[1])),n=t.exec(i);return e}function es(i){const e=[],t=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let n=t.exec(i);for(;n;)e.push(n[1]),n=t.exec(i);return e}function U0(i,e){const t=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Wt(e)}\\b`,"g");let n=t.exec(i);for(;n;){if(W0(i,n.index)===0)return!0;n=t.exec(i)}return!1}function z0(i){let e=0;for(;i.has(e);)e++;return e}function G0(i){const{primitiveType:e,components:t}=Ii.getAttributeShaderTypeInfo(i),n=e==="u32"?"0u":e==="i32"?"0":"0.0";return t===1?n:`${Rc(i)}(${n})`}function j0(i){const{primitiveType:e,components:t}=Ii.getAttributeShaderTypeInfo(i),n=`${e}(0)`;return t===1?n:`${i}(${n})`}function V0(i,e){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Wt(e)}\\s*(?:\\[|;)`).test(i))throw new Error(`ShaderPlugin varying "${e}" conflicts with existing GLSL stage I/O`)}function Gs(i,e,t,n){let s=0,r=0,o=!1;for(let a=e;a<i.length;a++){const c=i[a],l=i[a+1];if(o){c===`
`&&(o=!1);continue}if(r>0){c==="/"&&l==="*"?(r++,a++):c==="*"&&l==="/"&&(r--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){r=1,a++;continue}if(c===t&&s++,c===n&&--s===0)return a}return-1}function W0(i,e){let t=0;for(let n=0;n<e;n++){const s=Oc(i,n,e);if(s!==n){n=s-1;continue}i[n]==="{"&&t++,i[n]==="}"&&t--}return t}function Wt(i){return i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const kc=`

${gs}
`,Cn=100,H0=`precision highp float;
`;function q0(i){const e=Bs(i.modules||[]),{source:t,bindingAssignments:n}=X0(i.platformInfo,{...i,source:i.source,stage:"vertex",modules:e});return{source:t,getUniforms:Rh(e),bindingAssignments:n,bindingTable:Mh(t,n),shaderLayout:th(t,{vertexEntryPoint:i.vertexEntryPoint,scanVertexAttributes:i.scanVertexAttributes})}}function Y0(i){const{vs:e,fs:t}=i,n=Bs(i.modules||[]);return{vs:bu(i.platformInfo,{...i,source:e,stage:"vertex",modules:n}),fs:bu(i.platformInfo,{...i,source:t,stage:"fragment",modules:n}),getUniforms:Rh(n)}}function X0(i,e){const{source:t,stage:n,modules:s,defines:r={},hookFunctions:o=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginVaryings:u={},vertexEntryPoint:f="vertexMain",fragmentEntryPoint:d="fragmentMain",log:g}=e;Ci(typeof t=="string","shader source must be a string");const p=An(t,{defines:r}),m=w0(p,f,l),b=I0(m.source,f,d,u),v=b.source;let _="";const y=Ch(o),w={},x={},P={};Bh(c,w,x,P);for(const A in a){const B=typeof a[A]=="string"?{injection:a[A],order:0}:a[A],D=/^(v|f)s:(#)?([\w-]+)$/.exec(A);if(D){const ee=D[2],re=D[3];ee?re==="decl"?x[A]=[B]:P[A]=[B]:w[A]=[B]}else P[A]=[B]}Z0(m.declarations,m.initialization,x,P),K0(b,x,P);const L=s,C=nw(v),O=iw(C.source),M=aw(L,e._bindingRegistry,O,r),k=[];for(const A of L){g&&ah(A,v,g);const B=An(Oh(A,"wgsl",g),{defines:r}),D=sw(B,A,{usedBindingsByGroup:O,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:M});k.push(...D.bindingAssignments);const ee=D.source;_+=ee;const re=Q0(A);for(const fe in re){const wt=/^(v|f)s:#([\w-]+)$/.exec(fe);if(wt){const $i=wt[2]==="decl"?x:P;$i[fe]=$i[fe]||[],$i[fe].push(re[fe])}else w[fe]=w[fe]||[],w[fe].push(re[fe])}}return _+=kc,_=Is(_,n,J0(x),!1,"wgsl",{vertex:f,fragment:d}),_+=ew(y,w),_+=hw(k),_+=C.source,_=Is(_,n,P,!1,"wgsl",{vertex:f,fragment:d}),dw(_),{source:_,bindingAssignments:k}}function bu(i,e){var M;const{source:t,stage:n,language:s="glsl",modules:r,defines:o={},hookFunctions:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginVaryings:f={},prologue:d=!0,log:g}=e;Ci(typeof t=="string","shader source must be a string");const p=s==="glsl"?o0(t).version:-1,m=i.shaderLanguageVersion,b=p===100?"#version 100":"#version 300 es",_=t.split(`
`).slice(1).join(`
`),y={};r.forEach(k=>{Object.assign(y,k.defines)}),Object.assign(y,o);let w="";switch(s){case"wgsl":break;case"glsl":w=d?`${b}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${n.toUpperCase()}`}

${i0(i)}
${n==="fragment"?H0:""}

// ----- APPLICATION DEFINES -------------------------

${tw(y)}

`:`${b}
`;break}const x=Ch(a),P={},L={},C={};Bh(l,P,L,C);for(const k in c){const A=typeof c[k]=="string"?{injection:c[k],order:0}:c[k],B=/^(v|f)s:(#)?([\w-]+)$/.exec(k);if(B){const D=B[2],ee=B[3];D?ee==="decl"?L[k]=[A]:C[k]=[A]:P[k]=[A]}else C[k]=[A]}if(n==="vertex"){const k=v0(_,u);k&&(L["vs:#decl"]=L["vs:#decl"]||[],L["vs:#decl"].push({injection:k,order:Number.MIN_SAFE_INTEGER}))}const O=M0(_,n,f);if(O.declarations){const k=n==="vertex"?"vs:#decl":"fs:#decl";L[k]=L[k]||[],L[k].push({injection:O.declarations,order:Number.MIN_SAFE_INTEGER})}O.initialization&&(C["vs:#main-start"]=C["vs:#main-start"]||[],C["vs:#main-start"].push({injection:O.initialization,order:Number.MIN_SAFE_INTEGER}));for(const k of r){g&&ah(k,_,g);const A=Oh(k,n,g);w+=A;const B=((M=k.instance)==null?void 0:M.normalizedInjections[n])||{};for(const D in B){const ee=/^(v|f)s:#([\w-]+)$/.exec(D);if(ee){const fe=ee[2]==="decl"?L:C;fe[D]=fe[D]||[],fe[D].push(B[D])}else P[D]=P[D]||[],P[D].push(B[D])}}return w+="// ----- MAIN SHADER SOURCE -------------------------",w+=kc,w=Is(w,n,L),w+=Ma(x[n],P),w+=_,w=Is(w,n,C),s==="glsl"&&p!==m&&(w=n0(w,n)),s==="glsl"&&qv(w,n,g),w.trim()}function Rh(i){return function(t){var s;const n={};for(const r of i){const o=(s=r.getUniforms)==null?void 0:s.call(r,t,n);Object.assign(n,o)}return n}}function Bh(i,e,t,n){for(const s in i){const r=/^(v|f)s:(#)?([\w-]+)$/.exec(s);if(r){const o=r[2],a=r[3],c=o?a==="decl"?t:n:e;c[s]=c[s]||[],c[s].push(...i[s])}else n[s]=n[s]||[],n[s].push(...i[s])}}function Z0(i,e,t,n){i&&(t["vs:#decl"]=t["vs:#decl"]||[],t["vs:#decl"].push({injection:i,order:Number.MIN_SAFE_INTEGER})),e&&(n["vs:#main-start"]=n["vs:#main-start"]||[],n["vs:#main-start"].push({injection:e,order:Number.MIN_SAFE_INTEGER}))}function K0(i,e,t){i.declarations&&(e["vs:#decl"]=e["vs:#decl"]||[],e["vs:#decl"].push({injection:i.declarations,order:Number.MIN_SAFE_INTEGER})),i.vertexInitialization&&(t["vs:#main-start"]=t["vs:#main-start"]||[],t["vs:#main-start"].push({injection:i.vertexInitialization,order:Number.MIN_SAFE_INTEGER})),i.fragmentInitialization&&(t["fs:#main-start"]=t["fs:#main-start"]||[],t["fs:#main-start"].push({injection:i.fragmentInitialization,order:Number.MIN_SAFE_INTEGER}))}function Q0(i){var e,t;return{...((e=i.instance)==null?void 0:e.normalizedInjections.vertex)||{},...((t=i.instance)==null?void 0:t.normalizedInjections.fragment)||{}}}function J0(i){const e=[...i["vs:#decl"]||[],...i["fs:#decl"]||[]];return e.length?{"vs:#decl":e}:{}}function ew(i,e){return Ma(i.vertex,e,"wgsl")+Ma(i.fragment,e,"wgsl")}function tw(i={}){let e="";for(const t in i){const n=i[t];(n||Number.isFinite(n))&&(e+=`#define ${t.toUpperCase()} ${i[t]}
`)}return e}function Oh(i,e,t){let n;switch(e){case"vertex":n=i.vs||"";break;case"fragment":n=i.fs||"";break;case"wgsl":n=i.source||"";break;default:Ci(!1)}if(!i.name)throw new Error("Shader module must have a name");Hv(i,e,{log:t});const s=i.name.toUpperCase().replace(/[^0-9a-z]/gi,"_");let r=`// ----- MODULE ${i.name} ---------------

`;return e!=="wgsl"&&(r+=`#define MODULE_${s}
`),r+=`${n}
`,r}function iw(i){const e=new Map;for(const t of Ai(i,my)){const n=Number(t.bindingToken),s=Number(t.groupToken);Dc(s,n,t.name),wi(e,s,n,`application binding "${t.name}"`)}return e}function nw(i){const e=Ai(i,ua),t=new Map;for(const r of e){if(r.bindingToken==="auto")continue;const o=Number(r.bindingToken),a=Number(r.groupToken);Dc(a,o,r.name),wi(t,a,o,`application binding "${r.name}"`)}const n={sawSupportedBindingDeclaration:e.length>0},s=Jd(i,ua,r=>ow(r,t,n));if(eh(i)&&!n.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:s}}function sw(i,e,t){const n=[],r={sawSupportedBindingDeclaration:Ai(i,Sn).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},o=Jd(i,Sn,a=>rw(a,{module:e,context:t,bindingAssignments:n,relocationState:r}));if(eh(i)&&!r.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o,bindingAssignments:n}}function rw(i,e){var d,g;const{module:t,context:n,bindingAssignments:s,relocationState:r}=e,{match:o,bindingToken:a,groupToken:c,name:l}=i,u=Number(c);if(a==="auto"){const p=kh(u,t.name,l),m=(d=n.bindingRegistry)==null?void 0:d.get(p),b=m!==void 0?m:uw(u,n.usedBindingsByGroup,t.name,r.nextHintedBindingLocation??void 0,n.bindingRegistry);return yu(t.name,u,b,l),m!==void 0&&cw(n.reservedBindingKeysByGroup,u,b,p)?(s.push({moduleName:t.name,name:l,group:u,location:b}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${b})`)):(wi(n.usedBindingsByGroup,u,b,`module "${t.name}" binding "${l}"`),(g=n.bindingRegistry)==null||g.set(p,b),s.push({moduleName:t.name,name:l,group:u,location:b}),r.nextHintedBindingLocation!==null&&m===void 0&&(r.nextHintedBindingLocation=b+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${b})`))}const f=Number(a);return yu(t.name,u,f,l),wi(n.usedBindingsByGroup,u,f,`module "${t.name}" binding "${l}"`),s.push({moduleName:t.name,name:l,group:u,location:f}),o}function ow(i,e,t){const{match:n,bindingToken:s,groupToken:r,name:o}=i,a=Number(r);if(s==="auto"){const c=fw(a,e);return Dc(a,c,o),wi(e,a,c,`application binding "${o}"`),n.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return t.sawSupportedBindingDeclaration=!0,n}function aw(i,e,t,n){const s=new Map;if(!e)return s;for(const r of i)for(const o of lw(r,n)){const a=kh(o.group,r.name,o.name),c=e.get(a);if(c!==void 0){const l=s.get(o.group)||new Map,u=l.get(c);if(u&&u!==a)throw new Error(`Duplicate WGSL binding reservation for modules "${u}" and "${a}": group ${o.group}, binding ${c}.`);wi(t,o.group,c,`registered module binding "${a}"`),l.set(c,a),s.set(o.group,l)}}return s}function cw(i,e,t,n){const s=i.get(e);if(!s)return!1;const r=s.get(t);if(!r)return!1;if(r!==n)throw new Error(`Registered module binding "${n}" collided with "${r}": group ${e}, binding ${t}.`);return!0}function lw(i,e){const t=[],n=An(i.source||"",{defines:e});for(const s of Ai(n,Sn))t.push({name:s.name,group:Number(s.groupToken)});return t}function Dc(i,e,t){if(i===0&&e>=Cn)throw new Error(`Application binding "${t}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${Cn}.`)}function yu(i,e,t,n){if(e===0&&t<Cn)throw new Error(`Module "${i}" binding "${n}" in group 0 uses reserved application binding ${t}. Module-owned explicit group-0 bindings must be ${Cn} or higher.`)}function wi(i,e,t,n){const s=i.get(e)||new Set;if(s.has(t))throw new Error(`Duplicate WGSL binding assignment for ${n}: group ${e}, binding ${t}.`);s.add(t),i.set(e,s)}function uw(i,e,t,n,s){const r=e.get(i)||new Set,o=new Set,a=`${i}:`,c=`${a}${t}:`;for(const[u,f]of s||[])u.startsWith(c)&&o.add(f);let l=n??(i===0?Cn:r.size>0?Math.max(...r)+1:0);for(;r.has(l)||o.has(l);)l++;for(const[u,f]of s||[])f===l&&u.startsWith(a)&&(s==null||s.delete(u));return l}function fw(i,e){const t=e.get(i)||new Set;let n=0;for(;t.has(n);)n++;return n}function dw(i){const e=yy(i,Sn);if(!e)return;const t=gw(i,e.index);throw t?new Error(`Unresolved @binding(auto) for module "${t}" binding "${e.name}" remained in assembled WGSL source.`):pw(i,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${mw(e.match)}".`)}function hw(i){if(i.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(const t of i)e+=`// ${t.moduleName}.${t.name} -> @group(${t.group}) @binding(${t.location})
`;return e+=`
`,e}function kh(i,e,t){return`${i}:${e}:${t}`}function gw(i,e){const t=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm;let n,s;for(s=t.exec(i);s&&s.index<=e;)n=s[1],s=t.exec(i);return n}function pw(i,e){const t=i.indexOf(kc);return t>=0?e>t:!0}function mw(i){return i.replace(/\s+/g," ").trim()}const it=class it{constructor(){h(this,"_hookFunctions",[]);h(this,"_defaultModules",[])}static getDefaultShaderAssembler(e){return Ci(e==="glsl"||e==="wgsl"),e==="wgsl"?(it.defaultShaderAssemblers.wgsl=it.defaultShaderAssemblers.wgsl||new xi,it.defaultShaderAssemblers.wgsl):(it.defaultShaderAssemblers.glsl=it.defaultShaderAssemblers.glsl||new bw,it.defaultShaderAssemblers.glsl)}addDefaultModule(e){this._defaultModules.find(t=>t.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){const t=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(n=>n.name!==t)}addShaderHook(e,t){t&&(e=Object.assign(t,{hook:e})),this._hookFunctions.push(e)}_getModuleList(e=[]){const t=new Array(this._defaultModules.length+e.length),n={};let s=0;for(let r=0,o=this._defaultModules.length;r<o;++r){const a=this._defaultModules[r],c=a.name;t[s++]=a,n[c]=!0}for(let r=0,o=e.length;r<o;++r){const a=e[r],c=a.name;n[c]||(t[s++]=a,n[c]=!0)}return t.length=s,Rs(t),t}};h(it,"defaultShaderAssemblers",{});let yt=it;class bw extends yt{constructor(){super(...arguments);h(this,"shaderLanguage","glsl")}assembleGLSLShaderPair(t){const n=this._getModuleList(t.modules),s=this._hookFunctions;return{...Y0({...t,vs:t.vs,fs:t.fs,modules:n,hookFunctions:s}),modules:n}}}class xi extends yt{constructor(){super(...arguments);h(this,"shaderLanguage","wgsl");h(this,"_wgslBindingRegistry",new Map)}assembleWGSLShader(t){const n=this._getModuleList(t.modules),s=this._hookFunctions,r=xi.getShaderPreprocessorDefines(t,n),o=t.platformInfo.shaderLanguage==="wgsl"&&t.source?An(t.source,{defines:r}):t.source,{source:a,getUniforms:c,bindingAssignments:l}=q0({...t,source:o,defines:r,_bindingRegistry:this._wgslBindingRegistry,modules:n,hookFunctions:s}),u=t.platformInfo.shaderLanguage==="wgsl"?An(a,{defines:r}):a;return{source:u,getUniforms:c,modules:n,bindingAssignments:l,bindingTable:Mh(u,l),shaderLayout:th(u,{vertexEntryPoint:t.vertexEntryPoint,scanVertexAttributes:t.scanVertexAttributes})}}static getShaderPreprocessorDefines(t,n){return{...xi.getPlatformPreprocessorDefines(t.platformInfo),...n.reduce((s,r)=>(Object.assign(s,r.defines),s),{}),...t.defines}}static getPlatformPreprocessorDefines(t){const n=t.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:t.type==="webgpu"&&(n.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:t.type==="webgpu"&&t.gpu.toLowerCase()!=="nvidia"&&t.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:t.type==="webgpu"&&t.gpu.toLowerCase()==="apple"}}}const yw=`out vec4 transform_output;
void main() {
  transform_output = vec4(0);
}`,_w=`#version 300 es
${yw}`;function Dh(i){const{input:e,inputChannels:t,output:n}=i||{};if(!e)return _w;if(!t)throw new Error("inputChannels");const s=vw(t),r=ww(e,t);return`#version 300 es
in ${s} ${e};
out vec4 ${n};
void main() {
  ${n} = ${r};
}`}function vw(i){switch(i){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw new Error(`invalid channels: ${i}`)}}function ww(i,e){switch(e){case 1:return`vec4(${i}, 0.0, 0.0, 1.0)`;case 2:return`vec4(${i}, 0.0, 1.0)`;case 3:return`vec4(${i}, 1.0)`;case 4:return i;default:throw new Error(`invalid channels: ${e}`)}}const xw={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...xw}};const we=globalThis.mathgl.config;function Pw(i,{precision:e=we.precision}={}){return i=Ew(i),`${parseFloat(i.toPrecision(e))}`}function $t(i){return Array.isArray(i)||ArrayBuffer.isView(i)&&!(i instanceof DataView)}function te(i,e,t){return Tw(i,n=>Math.max(e,Math.min(t,n)))}function js(i,e,t){return $t(i)?i.map((n,s)=>js(n,e[s],t)):t*e+(1-t)*i}function gi(i,e,t){const n=we.EPSILON;try{if(i===e)return!0;if($t(i)&&$t(e)){if(i.length!==e.length)return!1;for(let s=0;s<i.length;++s)if(!gi(i[s],e[s]))return!1;return!0}return i&&i.equals?i.equals(e):e&&e.equals?e.equals(i):typeof i=="number"&&typeof e=="number"?Math.abs(i-e)<=we.EPSILON*Math.max(1,Math.abs(i),Math.abs(e)):!1}finally{we.EPSILON=n}}function Ew(i){return Math.round(i/we.EPSILON)*we.EPSILON}function Sw(i){return i.clone?i.clone():new Array(i.length)}function Tw(i,e,t){if($t(i)){const n=i;t=t||Sw(n);for(let s=0;s<t.length&&s<n.length;++s){const r=typeof i=="number"?i:i[s];t[s]=e(r,s,t)}return t}return e(i)}class $c extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let n=0;n<this.ELEMENTS;++n)this[n]=e[n+t];return this.check()}toArray(e=[],t=0){for(let n=0;n<this.ELEMENTS;++n)e[t+n]=this[n];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:$t(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toFloat32Array(){return new Float32Array(this)}toString(){return this.formatString(we)}formatString(e){let t="";for(let n=0;n<this.ELEMENTS;++n)t+=(n>0?", ":"")+Pw(this[n],e);return`${e.printTypes?this.constructor.name:""}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!gi(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,n){if(n===void 0)return this.lerp(this,e,t);for(let s=0;s<this.ELEMENTS;++s){const r=e[s],o=typeof t=="number"?t:t[s];this[s]=r+n*(o-r)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(Math.max(this[n],e[n]),t[n]);return this.check()}add(...e){for(const t of e)for(let n=0;n<this.ELEMENTS;++n)this[n]+=t[n];return this.check()}subtract(...e){for(const t of e)for(let n=0;n<this.ELEMENTS;++n)this[n]-=t[n];return this.check()}scale(e){if(typeof e=="number")for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(we.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e=e&&Number.isFinite(this[t]);return e}sub(e){return this.subtract(e)}setScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=e;return this.check()}addScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]+=e;return this.check()}subScalar(e){return this.addScalar(-e)}multiplyScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}divideScalar(e){return this.multiplyByScalar(1/e)}clampScalar(e,t){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(Math.max(this[n],e),t);return this.check()}get elements(){return this}}function Lw(i,e){if(i.length!==e)return!1;for(let t=0;t<i.length;++t)if(!Number.isFinite(i[t]))return!1;return!0}function K(i){if(!Number.isFinite(i))throw new Error(`Invalid number ${JSON.stringify(i)}`);return i}function ps(i,e,t=""){if(we.debug&&!Lw(i,e))throw new Error(`math.gl: ${t} some fields set to invalid numbers'`);return i}function _u(i,e){if(!i)throw new Error(`math.gl assertion ${e}`)}class $h extends $c{get x(){return this[0]}set x(e){this[0]=K(e)}get y(){return this[1]}set y(e){this[1]=K(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let t=0;t<this.ELEMENTS;++t)e+=this[t]*this[t];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let t=0;for(let n=0;n<this.ELEMENTS;++n){const s=this[n]-e[n];t+=s*s}return K(t)}dot(e){let t=0;for(let n=0;n<this.ELEMENTS;++n)t+=this[n]*e[n];return K(t)}normalize(){const e=this.magnitude();if(e!==0)for(let t=0;t<this.ELEMENTS;++t)this[t]/=e;return this.check()}multiply(...e){for(const t of e)for(let n=0;n<this.ELEMENTS;++n)this[n]*=t[n];return this.check()}divide(...e){for(const t of e)for(let n=0;n<this.ELEMENTS;++n)this[n]/=t[n];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return _u(e>=0&&e<this.ELEMENTS,"index is out of range"),K(this[e])}setComponent(e,t){return _u(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=t,this.check()}addVectors(e,t){return this.copy(e).add(t)}subVectors(e,t){return this.copy(e).subtract(t)}multiplyVectors(e,t){return this.copy(e).multiply(t)}addScaledVector(e,t){return this.add(new this.constructor(e).multiplyScalar(t))}}const ln=1e-6;let De=typeof Float32Array<"u"?Float32Array:Array;function Aw(){const i=new De(2);return De!=Float32Array&&(i[0]=0,i[1]=0),i}function vu(i,e,t){return i[0]=e[0]+t[0],i[1]=e[1]+t[1],i}function Cw(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i}function Mw(i,e){return i[0]=-e[0],i[1]=-e[1],i}function Fh(i,e,t,n){const s=e[0],r=e[1];return i[0]=s+n*(t[0]-s),i[1]=r+n*(t[1]-r),i}function Iw(i,e,t){const n=e[0],s=e[1];return i[0]=t[0]*n+t[4]*s+t[12],i[1]=t[1]*n+t[5]*s+t[13],i}const Rw=Cw;(function(){const i=Aw();return function(e,t,n,s,r,o){let a,c;for(t||(t=2),n||(n=0),s?c=Math.min(s*t+n,e.length):c=e.length,a=n;a<c;a+=t)i[0]=e[a],i[1]=e[a+1],r(i,i,o),e[a]=i[0],e[a+1]=i[1];return e}})();function Bw(i,e,t){const n=e[0],s=e[1],r=t[3]*n+t[7]*s||1;return i[0]=(t[0]*n+t[4]*s)/r,i[1]=(t[1]*n+t[5]*s)/r,i}function Nh(i,e,t){const n=e[0],s=e[1],r=e[2],o=t[3]*n+t[7]*s+t[11]*r||1;return i[0]=(t[0]*n+t[4]*s+t[8]*r)/o,i[1]=(t[1]*n+t[5]*s+t[9]*r)/o,i[2]=(t[2]*n+t[6]*s+t[10]*r)/o,i}function Ow(i,e,t){const n=e[0],s=e[1];return i[0]=t[0]*n+t[2]*s,i[1]=t[1]*n+t[3]*s,i[2]=e[2],i}function kw(i,e,t){const n=e[0],s=e[1];return i[0]=t[0]*n+t[2]*s,i[1]=t[1]*n+t[3]*s,i[2]=e[2],i[3]=e[3],i}function Dw(i,e,t){const n=e[0],s=e[1],r=e[2];return i[0]=t[0]*n+t[3]*s+t[6]*r,i[1]=t[1]*n+t[4]*s+t[7]*r,i[2]=t[2]*n+t[5]*s+t[8]*r,i[3]=e[3],i}function Uh(){const i=new De(3);return De!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0),i}function $w(i){const e=i[0],t=i[1],n=i[2];return Math.sqrt(e*e+t*t+n*n)}function wu(i,e,t){const n=new De(3);return n[0]=i,n[1]=e,n[2]=t,n}function Fw(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],i}function Nw(i){const e=i[0],t=i[1],n=i[2];return e*e+t*t+n*n}function Uw(i,e){return i[0]=-e[0],i[1]=-e[1],i[2]=-e[2],i}function zh(i,e){const t=e[0],n=e[1],s=e[2];let r=t*t+n*n+s*s;return r>0&&(r=1/Math.sqrt(r)),i[0]=e[0]*r,i[1]=e[1]*r,i[2]=e[2]*r,i}function un(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function It(i,e,t){const n=e[0],s=e[1],r=e[2],o=t[0],a=t[1],c=t[2];return i[0]=s*c-r*a,i[1]=r*o-n*c,i[2]=n*a-s*o,i}function zw(i,e,t,n){const s=e[0],r=e[1],o=e[2];return i[0]=s+n*(t[0]-s),i[1]=r+n*(t[1]-r),i[2]=o+n*(t[2]-o),i}function Fc(i,e,t){const n=e[0],s=e[1],r=e[2];let o=t[3]*n+t[7]*s+t[11]*r+t[15];return o=o||1,i[0]=(t[0]*n+t[4]*s+t[8]*r+t[12])/o,i[1]=(t[1]*n+t[5]*s+t[9]*r+t[13])/o,i[2]=(t[2]*n+t[6]*s+t[10]*r+t[14])/o,i}function Gw(i,e,t){const n=e[0],s=e[1],r=e[2];return i[0]=n*t[0]+s*t[3]+r*t[6],i[1]=n*t[1]+s*t[4]+r*t[7],i[2]=n*t[2]+s*t[5]+r*t[8],i}function Nc(i,e,t){const n=t[0],s=t[1],r=t[2],o=t[3],a=e[0],c=e[1],l=e[2];let u=s*l-r*c,f=r*a-n*l,d=n*c-s*a,g=s*d-r*f,p=r*u-n*d,m=n*f-s*u;const b=o*2;return u*=b,f*=b,d*=b,g*=2,p*=2,m*=2,i[0]=a+u+g,i[1]=c+f+p,i[2]=l+d+m,i}function jw(i,e,t,n){const s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],s[2]=e[2]-t[2],r[0]=s[0],r[1]=s[1]*Math.cos(n)-s[2]*Math.sin(n),r[2]=s[1]*Math.sin(n)+s[2]*Math.cos(n),i[0]=r[0]+t[0],i[1]=r[1]+t[1],i[2]=r[2]+t[2],i}function Vw(i,e,t,n){const s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],s[2]=e[2]-t[2],r[0]=s[2]*Math.sin(n)+s[0]*Math.cos(n),r[1]=s[1],r[2]=s[2]*Math.cos(n)-s[0]*Math.sin(n),i[0]=r[0]+t[0],i[1]=r[1]+t[1],i[2]=r[2]+t[2],i}function Ww(i,e,t,n){const s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],s[2]=e[2]-t[2],r[0]=s[0]*Math.cos(n)-s[1]*Math.sin(n),r[1]=s[0]*Math.sin(n)+s[1]*Math.cos(n),r[2]=s[2],i[0]=r[0]+t[0],i[1]=r[1]+t[1],i[2]=r[2]+t[2],i}function Hw(i,e){const t=i[0],n=i[1],s=i[2],r=e[0],o=e[1],a=e[2],c=Math.sqrt((t*t+n*n+s*s)*(r*r+o*o+a*a)),l=c&&un(i,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}const Gh=Fw,jh=$w,oo=Nw;(function(){const i=Uh();return function(e,t,n,s,r,o){let a,c;for(t||(t=3),n||(n=0),s?c=Math.min(s*t+n,e.length):c=e.length,a=n;a<c;a+=t)i[0]=e[a],i[1]=e[a+1],i[2]=e[a+2],r(i,i,o),e[a]=i[0],e[a+1]=i[1],e[a+2]=i[2];return e}})();const ao=[0,0,0];let ts;class Qe extends $h{static get ZERO(){return ts||(ts=new Qe(0,0,0),Object.freeze(ts)),ts}constructor(e=0,t=0,n=0){super(-0,-0,-0),arguments.length===1&&$t(e)?this.copy(e):(we.debug&&(K(e),K(t),K(n)),this[0]=e,this[1]=t,this[2]=n)}set(e,t,n){return this[0]=e,this[1]=t,this[2]=n,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return we.debug&&(K(e.x),K(e.y),K(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=K(e)}angle(e){return Hw(this,e)}cross(e){return It(this,this,e),this.check()}rotateX({radians:e,origin:t=ao}){return jw(this,this,t,e),this.check()}rotateY({radians:e,origin:t=ao}){return Vw(this,this,t,e),this.check()}rotateZ({radians:e,origin:t=ao}){return Ww(this,this,t,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return Fc(this,this,e),this.check()}transformAsVector(e){return Nh(this,this,e),this.check()}transformByMatrix3(e){return Gw(this,this,e),this.check()}transformByMatrix2(e){return Ow(this,this,e),this.check()}transformByQuaternion(e){return Nc(this,this,e),this.check()}}let is;class Uc extends $h{static get ZERO(){return is||(is=new Uc(0,0,0,0),Object.freeze(is)),is}constructor(e=0,t=0,n=0,s=0){super(-0,-0,-0,-0),$t(e)&&arguments.length===1?this.copy(e):(we.debug&&(K(e),K(t),K(n),K(s)),this[0]=e,this[1]=t,this[2]=n,this[3]=s)}set(e,t,n,s){return this[0]=e,this[1]=t,this[2]=n,this[3]=s,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}fromObject(e){return we.debug&&(K(e.x),K(e.y),K(e.z),K(e.w)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e.w=this[3],e}get ELEMENTS(){return 4}get z(){return this[2]}set z(e){this[2]=K(e)}get w(){return this[3]}set w(e){this[3]=K(e)}transform(e){return Fc(this,this,e),this.check()}transformByMatrix3(e){return Dw(this,this,e),this.check()}transformByMatrix2(e){return kw(this,this,e),this.check()}transformByQuaternion(e){return Nc(this,this,e),this.check()}applyMatrix4(e){return e.transform(this,this),this}}class qw extends $c{toString(){let e="[";if(we.printRowMajor){e+="row-major:";for(let t=0;t<this.RANK;++t)for(let n=0;n<this.RANK;++n)e+=` ${this[n*this.RANK+t]}`}else{e+="column-major:";for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+="]",e}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,n){return this[t*this.RANK+e]=K(n),this}getColumn(e,t=new Array(this.RANK).fill(-0)){const n=e*this.RANK;for(let s=0;s<this.RANK;++s)t[s]=this[n+s];return t}setColumn(e,t){const n=e*this.RANK;for(let s=0;s<this.RANK;++s)this[n+s]=t[s];return this}}function Yw(){const i=new De(9);return De!=Float32Array&&(i[1]=0,i[2]=0,i[3]=0,i[5]=0,i[6]=0,i[7]=0),i[0]=1,i[4]=1,i[8]=1,i}function Xw(i){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function Zw(i,e){if(i===e){const t=e[1],n=e[2],s=e[3],r=e[6],o=e[7],a=e[11];i[1]=e[4],i[2]=e[8],i[3]=e[12],i[4]=t,i[6]=e[9],i[7]=e[13],i[8]=n,i[9]=r,i[11]=e[14],i[12]=s,i[13]=o,i[14]=a}else i[0]=e[0],i[1]=e[4],i[2]=e[8],i[3]=e[12],i[4]=e[1],i[5]=e[5],i[6]=e[9],i[7]=e[13],i[8]=e[2],i[9]=e[6],i[10]=e[10],i[11]=e[14],i[12]=e[3],i[13]=e[7],i[14]=e[11],i[15]=e[15];return i}function Ia(i,e){const t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],g=e[11],p=e[12],m=e[13],b=e[14],v=e[15],_=t*a-n*o,y=t*c-s*o,w=t*l-r*o,x=n*c-s*a,P=n*l-r*a,L=s*l-r*c,C=u*m-f*p,O=u*b-d*p,M=u*v-g*p,k=f*b-d*m,A=f*v-g*m,B=d*v-g*b;let D=_*B-y*A+w*k+x*M-P*O+L*C;return D?(D=1/D,i[0]=(a*B-c*A+l*k)*D,i[1]=(s*A-n*B-r*k)*D,i[2]=(m*L-b*P+v*x)*D,i[3]=(d*P-f*L-g*x)*D,i[4]=(c*M-o*B-l*O)*D,i[5]=(t*B-s*M+r*O)*D,i[6]=(b*w-p*L-v*y)*D,i[7]=(u*L-d*w+g*y)*D,i[8]=(o*A-a*M+l*C)*D,i[9]=(n*M-t*A-r*C)*D,i[10]=(p*P-m*w+v*_)*D,i[11]=(f*w-u*P-g*_)*D,i[12]=(a*O-o*k-c*C)*D,i[13]=(t*k-n*O+s*C)*D,i[14]=(m*y-p*x-b*_)*D,i[15]=(u*x-f*y+d*_)*D,i):null}function Kw(i){const e=i[0],t=i[1],n=i[2],s=i[3],r=i[4],o=i[5],a=i[6],c=i[7],l=i[8],u=i[9],f=i[10],d=i[11],g=i[12],p=i[13],m=i[14],b=i[15],v=e*o-t*r,_=e*a-n*r,y=t*a-n*o,w=l*p-u*g,x=l*m-f*g,P=u*m-f*p,L=e*P-t*x+n*w,C=r*P-o*x+a*w,O=l*y-u*_+f*v,M=g*y-p*_+m*v;return c*L-s*C+b*O-d*M}function Rt(i,e,t){const n=e[0],s=e[1],r=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],d=e[9],g=e[10],p=e[11],m=e[12],b=e[13],v=e[14],_=e[15];let y=t[0],w=t[1],x=t[2],P=t[3];return i[0]=y*n+w*a+x*f+P*m,i[1]=y*s+w*c+x*d+P*b,i[2]=y*r+w*l+x*g+P*v,i[3]=y*o+w*u+x*p+P*_,y=t[4],w=t[5],x=t[6],P=t[7],i[4]=y*n+w*a+x*f+P*m,i[5]=y*s+w*c+x*d+P*b,i[6]=y*r+w*l+x*g+P*v,i[7]=y*o+w*u+x*p+P*_,y=t[8],w=t[9],x=t[10],P=t[11],i[8]=y*n+w*a+x*f+P*m,i[9]=y*s+w*c+x*d+P*b,i[10]=y*r+w*l+x*g+P*v,i[11]=y*o+w*u+x*p+P*_,y=t[12],w=t[13],x=t[14],P=t[15],i[12]=y*n+w*a+x*f+P*m,i[13]=y*s+w*c+x*d+P*b,i[14]=y*r+w*l+x*g+P*v,i[15]=y*o+w*u+x*p+P*_,i}function Vs(i,e,t){const n=t[0],s=t[1],r=t[2];let o,a,c,l,u,f,d,g,p,m,b,v;return e===i?(i[12]=e[0]*n+e[4]*s+e[8]*r+e[12],i[13]=e[1]*n+e[5]*s+e[9]*r+e[13],i[14]=e[2]*n+e[6]*s+e[10]*r+e[14],i[15]=e[3]*n+e[7]*s+e[11]*r+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],u=e[4],f=e[5],d=e[6],g=e[7],p=e[8],m=e[9],b=e[10],v=e[11],i[0]=o,i[1]=a,i[2]=c,i[3]=l,i[4]=u,i[5]=f,i[6]=d,i[7]=g,i[8]=p,i[9]=m,i[10]=b,i[11]=v,i[12]=o*n+u*s+p*r+e[12],i[13]=a*n+f*s+m*r+e[13],i[14]=c*n+d*s+b*r+e[14],i[15]=l*n+g*s+v*r+e[15]),i}function zc(i,e,t){const n=t[0],s=t[1],r=t[2];return i[0]=e[0]*n,i[1]=e[1]*n,i[2]=e[2]*n,i[3]=e[3]*n,i[4]=e[4]*s,i[5]=e[5]*s,i[6]=e[6]*s,i[7]=e[7]*s,i[8]=e[8]*r,i[9]=e[9]*r,i[10]=e[10]*r,i[11]=e[11]*r,i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15],i}function Qw(i,e,t,n){let s=n[0],r=n[1],o=n[2],a=Math.sqrt(s*s+r*r+o*o),c,l,u,f,d,g,p,m,b,v,_,y,w,x,P,L,C,O,M,k,A,B,D,ee;return a<ln?null:(a=1/a,s*=a,r*=a,o*=a,l=Math.sin(t),c=Math.cos(t),u=1-c,f=e[0],d=e[1],g=e[2],p=e[3],m=e[4],b=e[5],v=e[6],_=e[7],y=e[8],w=e[9],x=e[10],P=e[11],L=s*s*u+c,C=r*s*u+o*l,O=o*s*u-r*l,M=s*r*u-o*l,k=r*r*u+c,A=o*r*u+s*l,B=s*o*u+r*l,D=r*o*u-s*l,ee=o*o*u+c,i[0]=f*L+m*C+y*O,i[1]=d*L+b*C+w*O,i[2]=g*L+v*C+x*O,i[3]=p*L+_*C+P*O,i[4]=f*M+m*k+y*A,i[5]=d*M+b*k+w*A,i[6]=g*M+v*k+x*A,i[7]=p*M+_*k+P*A,i[8]=f*B+m*D+y*ee,i[9]=d*B+b*D+w*ee,i[10]=g*B+v*D+x*ee,i[11]=p*B+_*D+P*ee,e!==i&&(i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i)}function Vh(i,e,t){const n=Math.sin(t),s=Math.cos(t),r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],f=e[10],d=e[11];return e!==i&&(i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=e[3],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i[4]=r*s+l*n,i[5]=o*s+u*n,i[6]=a*s+f*n,i[7]=c*s+d*n,i[8]=l*s-r*n,i[9]=u*s-o*n,i[10]=f*s-a*n,i[11]=d*s-c*n,i}function Jw(i,e,t){const n=Math.sin(t),s=Math.cos(t),r=e[0],o=e[1],a=e[2],c=e[3],l=e[8],u=e[9],f=e[10],d=e[11];return e!==i&&(i[4]=e[4],i[5]=e[5],i[6]=e[6],i[7]=e[7],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i[0]=r*s-l*n,i[1]=o*s-u*n,i[2]=a*s-f*n,i[3]=c*s-d*n,i[8]=r*n+l*s,i[9]=o*n+u*s,i[10]=a*n+f*s,i[11]=c*n+d*s,i}function Wh(i,e,t){const n=Math.sin(t),s=Math.cos(t),r=e[0],o=e[1],a=e[2],c=e[3],l=e[4],u=e[5],f=e[6],d=e[7];return e!==i&&(i[8]=e[8],i[9]=e[9],i[10]=e[10],i[11]=e[11],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i[0]=r*s+l*n,i[1]=o*s+u*n,i[2]=a*s+f*n,i[3]=c*s+d*n,i[4]=l*s-r*n,i[5]=u*s-o*n,i[6]=f*s-a*n,i[7]=d*s-c*n,i}function ex(i,e){const t=e[0],n=e[1],s=e[2],r=e[3],o=t+t,a=n+n,c=s+s,l=t*o,u=n*o,f=n*a,d=s*o,g=s*a,p=s*c,m=r*o,b=r*a,v=r*c;return i[0]=1-f-p,i[1]=u+v,i[2]=d-b,i[3]=0,i[4]=u-v,i[5]=1-l-p,i[6]=g+m,i[7]=0,i[8]=d+b,i[9]=g-m,i[10]=1-l-f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function tx(i,e,t,n,s,r,o){const a=1/(t-e),c=1/(s-n),l=1/(r-o);return i[0]=r*2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=r*2*c,i[6]=0,i[7]=0,i[8]=(t+e)*a,i[9]=(s+n)*c,i[10]=(o+r)*l,i[11]=-1,i[12]=0,i[13]=0,i[14]=o*r*2*l,i[15]=0,i}function ix(i,e,t,n,s){const r=1/Math.tan(e/2);if(i[0]=r/t,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=r,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,s!=null&&s!==1/0){const o=1/(n-s);i[10]=(s+n)*o,i[14]=2*s*n*o}else i[10]=-1,i[14]=-2*n;return i}const nx=ix;function sx(i,e,t,n,s,r,o){const a=1/(e-t),c=1/(n-s),l=1/(r-o);return i[0]=-2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=-2*c,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=2*l,i[11]=0,i[12]=(e+t)*a,i[13]=(s+n)*c,i[14]=(o+r)*l,i[15]=1,i}const rx=sx;function ox(i,e,t,n){let s,r,o,a,c,l,u,f,d,g;const p=e[0],m=e[1],b=e[2],v=n[0],_=n[1],y=n[2],w=t[0],x=t[1],P=t[2];return Math.abs(p-w)<ln&&Math.abs(m-x)<ln&&Math.abs(b-P)<ln?Xw(i):(f=p-w,d=m-x,g=b-P,s=1/Math.sqrt(f*f+d*d+g*g),f*=s,d*=s,g*=s,r=_*g-y*d,o=y*f-v*g,a=v*d-_*f,s=Math.sqrt(r*r+o*o+a*a),s?(s=1/s,r*=s,o*=s,a*=s):(r=0,o=0,a=0),c=d*a-g*o,l=g*r-f*a,u=f*o-d*r,s=Math.sqrt(c*c+l*l+u*u),s?(s=1/s,c*=s,l*=s,u*=s):(c=0,l=0,u=0),i[0]=r,i[1]=c,i[2]=f,i[3]=0,i[4]=o,i[5]=l,i[6]=d,i[7]=0,i[8]=a,i[9]=u,i[10]=g,i[11]=0,i[12]=-(r*p+o*m+a*b),i[13]=-(c*p+l*m+u*b),i[14]=-(f*p+d*m+g*b),i[15]=1,i)}function ax(){const i=new De(4);return De!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0,i[3]=0),i}function cx(i,e,t){return i[0]=e[0]+t[0],i[1]=e[1]+t[1],i[2]=e[2]+t[2],i[3]=e[3]+t[3],i}function Gc(i,e,t){return i[0]=e[0]*t,i[1]=e[1]*t,i[2]=e[2]*t,i[3]=e[3]*t,i}function lx(i){const e=i[0],t=i[1],n=i[2],s=i[3];return Math.sqrt(e*e+t*t+n*n+s*s)}function ux(i){const e=i[0],t=i[1],n=i[2],s=i[3];return e*e+t*t+n*n+s*s}function fx(i,e){const t=e[0],n=e[1],s=e[2],r=e[3];let o=t*t+n*n+s*s+r*r;return o>0&&(o=1/Math.sqrt(o)),i[0]=t*o,i[1]=n*o,i[2]=s*o,i[3]=r*o,i}function dx(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]+i[3]*e[3]}function hx(i,e,t,n){const s=e[0],r=e[1],o=e[2],a=e[3];return i[0]=s+n*(t[0]-s),i[1]=r+n*(t[1]-r),i[2]=o+n*(t[2]-o),i[3]=a+n*(t[3]-a),i}function Ri(i,e,t){const n=e[0],s=e[1],r=e[2],o=e[3];return i[0]=t[0]*n+t[4]*s+t[8]*r+t[12]*o,i[1]=t[1]*n+t[5]*s+t[9]*r+t[13]*o,i[2]=t[2]*n+t[6]*s+t[10]*r+t[14]*o,i[3]=t[3]*n+t[7]*s+t[11]*r+t[15]*o,i}function gx(i,e,t){const n=e[0],s=e[1],r=e[2],o=t[0],a=t[1],c=t[2],l=t[3],u=l*n+a*r-c*s,f=l*s+c*n-o*r,d=l*r+o*s-a*n,g=-o*n-a*s-c*r;return i[0]=u*l+g*-o+f*-c-d*-a,i[1]=f*l+g*-a+d*-o-u*-c,i[2]=d*l+g*-c+u*-a-f*-o,i[3]=e[3],i}(function(){const i=ax();return function(e,t,n,s,r,o){let a,c;for(t||(t=4),n||(n=0),s?c=Math.min(s*t+n,e.length):c=e.length,a=n;a<c;a+=t)i[0]=e[a],i[1]=e[a+1],i[2]=e[a+2],i[3]=e[a+3],r(i,i,o),e[a]=i[0],e[a+1]=i[1],e[a+2]=i[2],e[a+3]=i[3];return e}})();var Ra;(function(i){i[i.COL0ROW0=0]="COL0ROW0",i[i.COL0ROW1=1]="COL0ROW1",i[i.COL0ROW2=2]="COL0ROW2",i[i.COL0ROW3=3]="COL0ROW3",i[i.COL1ROW0=4]="COL1ROW0",i[i.COL1ROW1=5]="COL1ROW1",i[i.COL1ROW2=6]="COL1ROW2",i[i.COL1ROW3=7]="COL1ROW3",i[i.COL2ROW0=8]="COL2ROW0",i[i.COL2ROW1=9]="COL2ROW1",i[i.COL2ROW2=10]="COL2ROW2",i[i.COL2ROW3=11]="COL2ROW3",i[i.COL3ROW0=12]="COL3ROW0",i[i.COL3ROW1=13]="COL3ROW1",i[i.COL3ROW2=14]="COL3ROW2",i[i.COL3ROW3=15]="COL3ROW3"})(Ra||(Ra={}));const px=45*Math.PI/180,mx=1,co=.1,lo=500,bx=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);class $e extends qw{static get IDENTITY(){return _x()}static get ZERO(){return yx()}get ELEMENTS(){return 16}get RANK(){return 4}get INDICES(){return Ra}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,n,s,r,o,a,c,l,u,f,d,g,p,m,b){return this[0]=e,this[1]=t,this[2]=n,this[3]=s,this[4]=r,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this[9]=u,this[10]=f,this[11]=d,this[12]=g,this[13]=p,this[14]=m,this[15]=b,this.check()}setRowMajor(e,t,n,s,r,o,a,c,l,u,f,d,g,p,m,b){return this[0]=e,this[1]=r,this[2]=l,this[3]=g,this[4]=t,this[5]=o,this[6]=u,this[7]=p,this[8]=n,this[9]=a,this[10]=f,this[11]=m,this[12]=s,this[13]=c,this[14]=d,this[15]=b,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(bx)}fromObject(e){return this.check()}fromQuaternion(e){return ex(this,e),this.check()}frustum(e){const{left:t,right:n,bottom:s,top:r,near:o=co,far:a=lo}=e;return a===1/0?vx(this,t,n,s,r,o):tx(this,t,n,s,r,o,a),this.check()}lookAt(e){const{eye:t,center:n=[0,0,0],up:s=[0,1,0]}=e;return ox(this,t,n,s),this.check()}ortho(e){const{left:t,right:n,bottom:s,top:r,near:o=co,far:a=lo}=e;return rx(this,t,n,s,r,o,a),this.check()}orthographic(e){const{fovy:t=px,aspect:n=mx,focalDistance:s=1,near:r=co,far:o=lo}=e;xu(t);const a=t/2,c=s*Math.tan(a),l=c*n;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:r,far:o})}perspective(e){const{fovy:t=45*Math.PI/180,aspect:n=1,near:s=.1,far:r=500}=e;return xu(t),nx(this,t,n,s,r),this.check()}determinant(){return Kw(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];const n=this.getScale(t),s=1/n[0],r=1/n[1],o=1/n[2];return e[0]=this[0]*s,e[1]=this[1]*r,e[2]=this[2]*o,e[3]=0,e[4]=this[4]*s,e[5]=this[5]*r,e[6]=this[6]*o,e[7]=0,e[8]=this[8]*s,e[9]=this[9]*r,e[10]=this[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}getRotationMatrix3(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];const n=this.getScale(t),s=1/n[0],r=1/n[1],o=1/n[2];return e[0]=this[0]*s,e[1]=this[1]*r,e[2]=this[2]*o,e[3]=this[4]*s,e[4]=this[5]*r,e[5]=this[6]*o,e[6]=this[8]*s,e[7]=this[9]*r,e[8]=this[10]*o,e}transpose(){return Zw(this,this),this.check()}invert(){return Ia(this,this),this.check()}multiplyLeft(e){return Rt(this,e,this),this.check()}multiplyRight(e){return Rt(this,this,e),this.check()}rotateX(e){return Vh(this,this,e),this.check()}rotateY(e){return Jw(this,this,e),this.check()}rotateZ(e){return Wh(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return Qw(this,this,e,t),this.check()}scale(e){return zc(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return Vs(this,this,e),this.check()}transform(e,t){return e.length===4?(t=Ri(t||[-0,-0,-0,-0],e,this),ps(t,4),t):this.transformAsPoint(e,t)}transformAsPoint(e,t){const{length:n}=e;let s;switch(n){case 2:s=Iw(t||[-0,-0],e,this);break;case 3:s=Fc(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return ps(s,e.length),s}transformAsVector(e,t){let n;switch(e.length){case 2:n=Bw(t||[-0,-0],e,this);break;case 3:n=Nh(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return ps(n,e.length),n}transformPoint(e,t){return this.transformAsPoint(e,t)}transformVector(e,t){return this.transformAsPoint(e,t)}transformDirection(e,t){return this.transformAsVector(e,t)}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,n){return this.identity().translate([e,t,n])}}let ns,ss;function yx(){return ns||(ns=new $e([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(ns)),ns}function _x(){return ss||(ss=new $e,Object.freeze(ss)),ss}function xu(i){if(i>Math.PI*2)throw Error("expected radians")}function vx(i,e,t,n,s,r){const o=2*r/(t-e),a=2*r/(s-n),c=(t+e)/(t-e),l=(s+n)/(s-n),u=-1,f=-1,d=-2*r;return i[0]=o,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=a,i[6]=0,i[7]=0,i[8]=c,i[9]=l,i[10]=u,i[11]=f,i[12]=0,i[13]=0,i[14]=d,i[15]=0,i}function Pu(){const i=new De(4);return De!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0),i[3]=1,i}function wx(i){return i[0]=0,i[1]=0,i[2]=0,i[3]=1,i}function Hh(i,e,t){t=t*.5;const n=Math.sin(t);return i[0]=n*e[0],i[1]=n*e[1],i[2]=n*e[2],i[3]=Math.cos(t),i}function Eu(i,e,t){const n=e[0],s=e[1],r=e[2],o=e[3],a=t[0],c=t[1],l=t[2],u=t[3];return i[0]=n*u+o*a+s*l-r*c,i[1]=s*u+o*c+r*a-n*l,i[2]=r*u+o*l+n*c-s*a,i[3]=o*u-n*a-s*c-r*l,i}function xx(i,e,t){t*=.5;const n=e[0],s=e[1],r=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return i[0]=n*c+o*a,i[1]=s*c+r*a,i[2]=r*c-s*a,i[3]=o*c-n*a,i}function Px(i,e,t){t*=.5;const n=e[0],s=e[1],r=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return i[0]=n*c-r*a,i[1]=s*c+o*a,i[2]=r*c+n*a,i[3]=o*c-s*a,i}function Ex(i,e,t){t*=.5;const n=e[0],s=e[1],r=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return i[0]=n*c+s*a,i[1]=s*c-n*a,i[2]=r*c+o*a,i[3]=o*c-r*a,i}function Sx(i,e){const t=e[0],n=e[1],s=e[2];return i[0]=t,i[1]=n,i[2]=s,i[3]=Math.sqrt(Math.abs(1-t*t-n*n-s*s)),i}function ms(i,e,t,n){const s=e[0],r=e[1],o=e[2],a=e[3];let c=t[0],l=t[1],u=t[2],f=t[3],d,g,p,m,b;return d=s*c+r*l+o*u+a*f,d<0&&(d=-d,c=-c,l=-l,u=-u,f=-f),1-d>ln?(g=Math.acos(d),b=Math.sin(g),p=Math.sin((1-n)*g)/b,m=Math.sin(n*g)/b):(p=1-n,m=n),i[0]=p*s+m*c,i[1]=p*r+m*l,i[2]=p*o+m*u,i[3]=p*a+m*f,i}function Tx(i,e){const t=e[0],n=e[1],s=e[2],r=e[3],o=t*t+n*n+s*s+r*r,a=o?1/o:0;return i[0]=-t*a,i[1]=-n*a,i[2]=-s*a,i[3]=r*a,i}function Lx(i,e){return i[0]=-e[0],i[1]=-e[1],i[2]=-e[2],i[3]=e[3],i}function qh(i,e){const t=e[0]+e[4]+e[8];let n;if(t>0)n=Math.sqrt(t+1),i[3]=.5*n,n=.5/n,i[0]=(e[5]-e[7])*n,i[1]=(e[6]-e[2])*n,i[2]=(e[1]-e[3])*n;else{let s=0;e[4]>e[0]&&(s=1),e[8]>e[s*3+s]&&(s=2);const r=(s+1)%3,o=(s+2)%3;n=Math.sqrt(e[s*3+s]-e[r*3+r]-e[o*3+o]+1),i[s]=.5*n,n=.5/n,i[3]=(e[r*3+o]-e[o*3+r])*n,i[r]=(e[r*3+s]+e[s*3+r])*n,i[o]=(e[o*3+s]+e[s*3+o])*n}return i}const Ax=cx,Cx=Gc,Mx=dx,Ix=hx,Rx=lx,Bx=ux,Yh=fx,Ox=(function(){const i=Uh(),e=wu(1,0,0),t=wu(0,1,0);return function(n,s,r){const o=un(s,r);return o<-.999999?(It(i,e,s),jh(i)<1e-6&&It(i,t,s),zh(i,i),Hh(n,i,Math.PI),n):o>.999999?(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n):(It(i,s,r),n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=1+o,Yh(n,n))}})();(function(){const i=Pu(),e=Pu();return function(t,n,s,r,o,a){return ms(i,n,o,a),ms(e,s,r,a),ms(t,i,e,2*a*(1-a)),t}})();(function(){const i=Yw();return function(e,t,n,s){return i[0]=n[0],i[3]=n[1],i[6]=n[2],i[1]=s[0],i[4]=s[1],i[7]=s[2],i[2]=-t[0],i[5]=-t[1],i[8]=-t[2],Yh(e,qh(e,i))}})();const kx=[0,0,0,1];class Dx extends $c{constructor(e=0,t=0,n=0,s=1){super(-0,-0,-0,-0),Array.isArray(e)&&arguments.length===1?this.copy(e):this.set(e,t,n,s)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,t,n,s){return this[0]=e,this[1]=t,this[2]=n,this[3]=s,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return qh(this,e),this.check()}fromAxisRotation(e,t){return Hh(this,e,t),this.check()}identity(){return wx(this),this.check()}setAxisAngle(e,t){return this.fromAxisRotation(e,t)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=K(e)}get y(){return this[1]}set y(e){this[1]=K(e)}get z(){return this[2]}set z(e){this[2]=K(e)}get w(){return this[3]}set w(e){this[3]=K(e)}len(){return Rx(this)}lengthSquared(){return Bx(this)}dot(e){return Mx(this,e)}rotationTo(e,t){return Ox(this,e,t),this.check()}add(e){return Ax(this,this,e),this.check()}calculateW(){return Sx(this,this),this.check()}conjugate(){return Lx(this,this),this.check()}invert(){return Tx(this,this),this.check()}lerp(e,t,n){return n===void 0?this.lerp(this,e,t):(Ix(this,e,t,n),this.check())}multiplyRight(e){return Eu(this,this,e),this.check()}multiplyLeft(e){return Eu(this,e,this),this.check()}normalize(){const e=this.len(),t=e>0?1/e:0;return this[0]=this[0]*t,this[1]=this[1]*t,this[2]=this[2]*t,this[3]=this[3]*t,e===0&&(this[3]=1),this.check()}rotateX(e){return xx(this,this,e),this.check()}rotateY(e){return Px(this,this,e),this.check()}rotateZ(e){return Ex(this,this,e),this.check()}scale(e){return Cx(this,this,e),this.check()}slerp(e,t,n){let s,r,o;switch(arguments.length){case 1:({start:s=kx,target:r,ratio:o}=e);break;case 2:s=this,r=e,o=t;break;default:s=e,r=t,o=n}return ms(this,s,r,o),this.check()}transformVector4(e,t=new Uc){return gx(t,e,this),ps(t,4)}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,t){return this.setAxisAngle(e,t)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}function Xh(i,e=[],t=0){const n=Math.fround(i),s=i-n;return e[t]=n,e[t+1]=s,e}function $x(i){return i-Math.fround(i)}function Fx(i){const e=new Float32Array(32);for(let t=0;t<4;++t)for(let n=0;n<4;++n){const s=t*4+n;Xh(i[n*4+t],e,s*2)}return e}function Nx(i,e=!0){return i??e}function Ux(i=[0,0,0],e=!0){return e?i.map(t=>t/255):[...i]}function zx(i,e=!0){const t=Ux(i.slice(0,3),e),n=Number.isFinite(i[3]),s=n?i[3]:1;return[t[0],t[1],t[2],e&&n?s/255:s]}const Gx=`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND

// All these functions are for substituting tan() function from Intel GPU only
const float TWO_PI = 6.2831854820251465;
const float PI_2 = 1.5707963705062866;
const float PI_16 = 0.1963495463132858;

const float SIN_TABLE_0 = 0.19509032368659973;
const float SIN_TABLE_1 = 0.3826834261417389;
const float SIN_TABLE_2 = 0.5555702447891235;
const float SIN_TABLE_3 = 0.7071067690849304;

const float COS_TABLE_0 = 0.9807852506637573;
const float COS_TABLE_1 = 0.9238795042037964;
const float COS_TABLE_2 = 0.8314695954322815;
const float COS_TABLE_3 = 0.7071067690849304;

const float INVERSE_FACTORIAL_3 = 1.666666716337204e-01; // 1/3!
const float INVERSE_FACTORIAL_5 = 8.333333767950535e-03; // 1/5!
const float INVERSE_FACTORIAL_7 = 1.9841270113829523e-04; // 1/7!
const float INVERSE_FACTORIAL_9 = 2.75573188446287533e-06; // 1/9!

float sin_taylor_fp32(float a) {
  float r, s, t, x;

  if (a == 0.0) {
    return 0.0;
  }

  x = -a * a;
  s = a;
  r = a;

  r = r * x;
  t = r * INVERSE_FACTORIAL_3;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_5;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_7;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_9;
  s = s + t;

  return s;
}

void sincos_taylor_fp32(float a, out float sin_t, out float cos_t) {
  if (a == 0.0) {
    sin_t = 0.0;
    cos_t = 1.0;
  }
  sin_t = sin_taylor_fp32(a);
  cos_t = sqrt(1.0 - sin_t * sin_t);
}

float tan_taylor_fp32(float a) {
    float sin_a;
    float cos_a;

    if (a == 0.0) {
        return 0.0;
    }

    // 2pi range reduction
    float z = floor(a / TWO_PI);
    float r = a - TWO_PI * z;

    float t;
    float q = floor(r / PI_2 + 0.5);
    int j = int(q);

    if (j < -2 || j > 2) {
        return 1.0 / 0.0;
    }

    t = r - PI_2 * q;

    q = floor(t / PI_16 + 0.5);
    int k = int(q);
    int abs_k = int(abs(float(k)));

    if (abs_k > 4) {
        return 1.0 / 0.0;
    } else {
        t = t - PI_16 * q;
    }

    float u = 0.0;
    float v = 0.0;

    float sin_t, cos_t;
    float s, c;
    sincos_taylor_fp32(t, sin_t, cos_t);

    if (k == 0) {
        s = sin_t;
        c = cos_t;
    } else {
        if (abs(float(abs_k) - 1.0) < 0.5) {
            u = COS_TABLE_0;
            v = SIN_TABLE_0;
        } else if (abs(float(abs_k) - 2.0) < 0.5) {
            u = COS_TABLE_1;
            v = SIN_TABLE_1;
        } else if (abs(float(abs_k) - 3.0) < 0.5) {
            u = COS_TABLE_2;
            v = SIN_TABLE_2;
        } else if (abs(float(abs_k) - 4.0) < 0.5) {
            u = COS_TABLE_3;
            v = SIN_TABLE_3;
        }
        if (k > 0) {
            s = u * sin_t + v * cos_t;
            c = u * cos_t - v * sin_t;
        } else {
            s = u * sin_t - v * cos_t;
            c = u * cos_t + v * sin_t;
        }
    }

    if (j == 0) {
        sin_a = s;
        cos_a = c;
    } else if (j == 1) {
        sin_a = c;
        cos_a = -s;
    } else if (j == -1) {
        sin_a = -c;
        cos_a = s;
    } else {
        sin_a = -s;
        cos_a = -c;
    }
    return sin_a / cos_a;
}
#endif

float tan_fp32(float a) {
#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
  return tan_taylor_fp32(a);
#else
  return tan(a);
#endif
}
`,jx=`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
const FP32_TWO_PI: f32 = 6.2831854820251465;
const FP32_PI_2: f32 = 1.5707963705062866;
const FP32_PI_16: f32 = 0.1963495463132858;

const FP32_SIN_TABLE_0: f32 = 0.19509032368659973;
const FP32_SIN_TABLE_1: f32 = 0.3826834261417389;
const FP32_SIN_TABLE_2: f32 = 0.5555702447891235;
const FP32_SIN_TABLE_3: f32 = 0.7071067690849304;

const FP32_COS_TABLE_0: f32 = 0.9807852506637573;
const FP32_COS_TABLE_1: f32 = 0.9238795042037964;
const FP32_COS_TABLE_2: f32 = 0.8314695954322815;
const FP32_COS_TABLE_3: f32 = 0.7071067690849304;

const FP32_INVERSE_FACTORIAL_3: f32 = 1.666666716337204e-01;
const FP32_INVERSE_FACTORIAL_5: f32 = 8.333333767950535e-03;
const FP32_INVERSE_FACTORIAL_7: f32 = 1.9841270113829523e-04;
const FP32_INVERSE_FACTORIAL_9: f32 = 2.75573188446287533e-06;
const FP32_OVERFLOW: f32 = 3.402823466e+38;

fn sin_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let x = -a * a;
  var sum = a;
  var term = a;

  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_3;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_5;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_7;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_9;

  return sum;
}

fn tan_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let z = floor(a / FP32_TWO_PI);
  let reduced = a - FP32_TWO_PI * z;

  var quadrantValue = floor(reduced / FP32_PI_2 + 0.5);
  let quadrant = i32(quadrantValue);
  if (quadrant < -2 || quadrant > 2) {
    return FP32_OVERFLOW;
  }

  var angle = reduced - FP32_PI_2 * quadrantValue;
  quadrantValue = floor(angle / FP32_PI_16 + 0.5);
  let tableIndex = i32(quadrantValue);
  let absoluteTableIndex = abs(tableIndex);
  if (absoluteTableIndex > 4) {
    return FP32_OVERFLOW;
  }

  angle = angle - FP32_PI_16 * quadrantValue;
  let sinAngle = sin_taylor_fp32(angle);
  let cosAngle = sqrt(1.0 - sinAngle * sinAngle);

  var tableCos = 0.0;
  var tableSin = 0.0;
  if (absoluteTableIndex == 1) {
    tableCos = FP32_COS_TABLE_0;
    tableSin = FP32_SIN_TABLE_0;
  } else if (absoluteTableIndex == 2) {
    tableCos = FP32_COS_TABLE_1;
    tableSin = FP32_SIN_TABLE_1;
  } else if (absoluteTableIndex == 3) {
    tableCos = FP32_COS_TABLE_2;
    tableSin = FP32_SIN_TABLE_2;
  } else if (absoluteTableIndex == 4) {
    tableCos = FP32_COS_TABLE_3;
    tableSin = FP32_SIN_TABLE_3;
  }

  var sinReduced = sinAngle;
  var cosReduced = cosAngle;
  if (tableIndex > 0) {
    sinReduced = tableCos * sinAngle + tableSin * cosAngle;
    cosReduced = tableCos * cosAngle - tableSin * sinAngle;
  } else if (tableIndex < 0) {
    sinReduced = tableCos * sinAngle - tableSin * cosAngle;
    cosReduced = tableCos * cosAngle + tableSin * sinAngle;
  }

  var sinValue = 0.0;
  var cosValue = 0.0;
  if (quadrant == 0) {
    sinValue = sinReduced;
    cosValue = cosReduced;
  } else if (quadrant == 1) {
    sinValue = cosReduced;
    cosValue = -sinReduced;
  } else if (quadrant == -1) {
    sinValue = -cosReduced;
    cosValue = sinReduced;
  } else {
    sinValue = -sinReduced;
    cosValue = -cosReduced;
  }

  return sinValue / cosValue;
}

fn tan_fp32(a: f32) -> f32 {
  return tan_taylor_fp32(a);
}
#else
fn tan_fp32(a: f32) -> f32 {
  return tan(a);
}
#endif
`,Vx={name:"fp32",source:jx,vs:Gx},Su=`
layout(std140) uniform fp64arithmeticUniforms {
  uniform float ONE;
  uniform float SPLIT;
} fp64;

/*
About LUMA_FP64_CODE_ELIMINATION_WORKAROUND

The purpose of this workaround is to prevent shader compilers from
optimizing away necessary arithmetic operations by swapping their sequences
or transform the equation to some 'equivalent' form.

These helpers implement Dekker/Veltkamp-style error tracking. If the compiler
folds constants or reassociates the arithmetic, the high/low split can stop
tracking the rounding error correctly. That failure mode tends to look fine in
simple coordinate setup, but then breaks down inside iterative arithmetic such
as fp64 Mandelbrot loops.

The method is to multiply an artifical variable, ONE, which will be known to
the compiler to be 1 only at runtime. The whole expression is then represented
as a polynomial with respective to ONE. In the coefficients of all terms, only one a
and one b should appear

err = (a + b) * ONE^6 - a * ONE^5 - (a + b) * ONE^4 + a * ONE^3 - b - (a + b) * ONE^2 + a * ONE
*/

float prevent_fp64_optimization(float value) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  return value + fp64.ONE * 0.0;
#else
  return value;
#endif
}

// Divide float number to high and low floats to extend fraction bits
vec2 split(float a) {
  // Keep SPLIT as a runtime uniform so the compiler cannot fold the Dekker
  // split into a constant expression and reassociate the recovery steps.
  float split = prevent_fp64_optimization(fp64.SPLIT);
  float t = prevent_fp64_optimization(a * split);
  float temp = t - a;
  float a_hi = t - temp;
  float a_lo = a - a_hi;
  return vec2(a_hi, a_lo);
}

// Divide float number again when high float uses too many fraction bits
vec2 split2(vec2 a) {
  vec2 b = split(a.x);
  b.y += a.y;
  return b;
}

// Special sum operation when a > b
vec2 quickTwoSum(float a, float b) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float sum = (a + b) * fp64.ONE;
  float err = b - (sum - a) * fp64.ONE;
#else
  float sum = a + b;
  float err = b - (sum - a);
#endif
  return vec2(sum, err);
}

// General sum operation
vec2 twoSum(float a, float b) {
  float s = (a + b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE + (b - v);
#else
  float v = s - a;
  float err = (a - (s - v)) + (b - v);
#endif
  return vec2(s, err);
}

vec2 twoSub(float a, float b) {
  float s = (a - b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE - (b + v);
#else
  float v = s - a;
  float err = (a - (s - v)) - (b + v);
#endif
  return vec2(s, err);
}

vec2 twoSqr(float a) {
  float prod = a * a;
  vec2 a_fp64 = split(a);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err = ((a_fp64.x * a_fp64.x - prod) * fp64.ONE + 2.0 * a_fp64.x *
    a_fp64.y * fp64.ONE * fp64.ONE) + a_fp64.y * a_fp64.y * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err = ((a_fp64.x * a_fp64.x - prod) + 2.0 * a_fp64.x * a_fp64.y) + a_fp64.y * a_fp64.y;
#endif
  return vec2(prod, err);
}

vec2 twoProd(float a, float b) {
  float prod = a * b;
  vec2 a_fp64 = split(a);
  vec2 b_fp64 = split(b);
  // twoProd is especially sensitive because mul_fp64 and div_fp64 both depend
  // on the split terms and cross terms staying in the original evaluation
  // order. If the compiler folds or reassociates them, the low part tends to
  // collapse to zero or NaN on some drivers.
  float highProduct = prevent_fp64_optimization(a_fp64.x * b_fp64.x);
  float crossProduct1 = prevent_fp64_optimization(a_fp64.x * b_fp64.y);
  float crossProduct2 = prevent_fp64_optimization(a_fp64.y * b_fp64.x);
  float lowProduct = prevent_fp64_optimization(a_fp64.y * b_fp64.y);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err1 = (highProduct - prod) * fp64.ONE;
  float err2 = crossProduct1 * fp64.ONE * fp64.ONE;
  float err3 = crossProduct2 * fp64.ONE * fp64.ONE * fp64.ONE;
  float err4 = lowProduct * fp64.ONE * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err1 = highProduct - prod;
  float err2 = crossProduct1;
  float err3 = crossProduct2;
  float err4 = lowProduct;
#endif
  float err = ((err1 + err2) + err3) + err4;
  return vec2(prod, err);
}

vec2 sum_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSum(a.x, b.x);
  t = twoSum(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 sub_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSub(a.x, b.x);
  t = twoSub(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 mul_fp64(vec2 a, vec2 b) {
  vec2 prod = twoProd(a.x, b.x);
  // y component is for the error
  prod.y += a.x * b.y;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  prod.y += a.y * b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

vec2 div_fp64(vec2 a, vec2 b) {
  float xn = 1.0 / b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  vec2 yn = mul_fp64(a, vec2(xn, 0));
#else
  vec2 yn = a * xn;
#endif
  float diff = (sub_fp64(a, mul_fp64(b, yn))).x;
  vec2 prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

vec2 sqrt_fp64(vec2 a) {
  if (a.x == 0.0 && a.y == 0.0) return vec2(0.0, 0.0);
  if (a.x < 0.0) return vec2(0.0 / 0.0, 0.0 / 0.0);

  float x = 1.0 / sqrt(a.x);
  float yn = a.x * x;
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  vec2 yn_sqr = twoSqr(yn) * fp64.ONE;
#else
  vec2 yn_sqr = twoSqr(yn);
#endif
  float diff = sub_fp64(a, yn_sqr).x;
  vec2 prod = twoProd(x * 0.5, diff);
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2(yn, 0.0), prod);
#endif
}
`,Wx=`struct Fp64F32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent.
fn fp64_decode_f32_bits(bits: u32) -> Fp64F32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64F32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64F32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64F32Bits(sign, i32(exponentBits) - 150, 0x800000u | fraction, false, false, false);
}

fn fp64_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return exactSign << 31u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;

  // A normal two-sum/two-product residual never needs a shift this large.
  // This guard gives deterministic underflow behavior outside that contract.
  if (exactShift >= 64 || highShift >= 64) {
    return exactSign << 31u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let lowBits = fp64_make_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  return vec2u(highBits, lowBits);
}

fn fp64_two_sum_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u((a.sign & b.sign) << 31u, 0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = select(
    b.baseExponent - a.baseExponent,
    a.baseExponent - b.baseExponent,
    a.baseExponent >= b.baseExponent
  );

  // Beyond half an ulp, rounding cannot change the larger operand. Returning
  // the smaller operand intact also avoids an unbounded integer alignment.
  // At a power-of-two boundary the spacing below the larger operand is half
  // the spacing above it, so an opposite-sign gap-25 operand can still change
  // the rounded high limb. Gap 26 is the first universally safe early-out.
  if (exponentDifference > 25) {
    if (fp64_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u, 0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_accumulator_bits(resultSign, resultMagnitude, commonBaseExponent);
}

fn fp64_two_sum_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_multiply_significands(a: u32, b: u32) -> vec2u {
  let aLow = a & 0xffffu;
  let aHigh = a >> 16u;
  let bLow = b & 0xffffu;
  let bHigh = b >> 16u;
  let lowProduct = aLow * bLow;
  let crossProduct = aLow * bHigh + aHigh * bLow;
  let highProduct = aHigh * bHigh;

  var result = vec2u(0u, lowProduct);
  result = fp64_u64_add(
    result,
    fp64_u64_shift_left(vec2u(0u, crossProduct), 16u)
  );
  result = fp64_u64_add(result, vec2u(highProduct, 0u));
  return result;
}

fn fp64_two_prod_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);
  let resultSign = a.sign ^ b.sign;

  if (a.isNan || b.isNan || ((a.isZero || b.isZero) && (a.isInf || b.isInf))) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    return vec2u((resultSign << 31u) | 0x7f800000u, resultSign << 31u);
  }
  if (a.isZero || b.isZero) {
    return vec2u(resultSign << 31u, resultSign << 31u);
  }

  let magnitude = fp64_multiply_significands(a.significand, b.significand);
  return fp64_split_accumulator_bits(
    resultSign,
    magnitude,
    a.baseExponent + b.baseExponent
  );
}

fn fp64_two_prod_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_prod_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_round_add_integer(a: f32, b: f32) -> f32 {
  return fp64_two_sum_integer(a, b).x;
}

fn fp64_round_mul_integer(a: f32, b: f32) -> f32 {
  return fp64_two_prod_integer(a, b).x;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_finite_exponent(value: Fp64F32Bits) -> i32 {
  let mostSignificantBit = 31u - countLeadingZeros(value.significand);
  return value.baseExponent + i32(mostSignificantBit);
}

fn fp64_scale_f32_integer(value: f32, exponent: i32) -> f32 {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(value));
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return value;
  }
  let resultBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent + exponent
  );
  return bitcast<f32>(resultBits);
}

// Divide normalized significands so the hardware operation cannot overflow,
// underflow, or flush a subnormal result. Reapply the exponent with integer
// packing, which also produces subnormal correction limbs without relying on
// floating-point arithmetic to preserve them.
fn fp64_divide_f32_integer(aValue: f32, bValue: f32) -> f32 {
  let a = fp64_decode_f32_bits(bitcast<u32>(aValue));
  let b = fp64_decode_f32_bits(bitcast<u32>(bValue));
  if (a.isZero || b.isZero || a.isInf || b.isInf || a.isNan || b.isNan) {
    return aValue / bValue;
  }

  let aMostSignificantBit = 31u - countLeadingZeros(a.significand);
  let bMostSignificantBit = 31u - countLeadingZeros(b.significand);
  let normalizedABits = fp64_make_f32_bits_from_u64(
    a.sign,
    vec2u(0u, a.significand),
    -i32(aMostSignificantBit)
  );
  let normalizedBBits = fp64_make_f32_bits_from_u64(
    b.sign,
    vec2u(0u, b.significand),
    -i32(bMostSignificantBit)
  );
  let normalizedQuotient = bitcast<f32>(normalizedABits) / bitcast<f32>(normalizedBBits);
  let quotient = fp64_decode_f32_bits(bitcast<u32>(normalizedQuotient));
  let exponentShift =
    a.baseExponent + i32(aMostSignificantBit) -
    b.baseExponent - i32(bMostSignificantBit);
  let quotientBits = fp64_make_f32_bits_from_u64(
    quotient.sign,
    vec2u(0u, quotient.significand),
    quotient.baseExponent + exponentShift
  );
  return bitcast<f32>(quotientBits);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn split(a: f32) -> vec2f {
  let aBits = bitcast<u32>(a);
  let decoded = fp64_decode_f32_bits(aBits);
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return vec2f(a, 0.0);
  }

  var roundedHigh = decoded.significand >> 12u;
  let remainder = decoded.significand & 0xfffu;
  if (remainder > 0x800u || (remainder == 0x800u && (roundedHigh & 1u) == 1u)) {
    roundedHigh = roundedHigh + 1u;
  }
  var highMagnitude = vec2u(0u, roundedHigh << 12u);
  var highBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    highMagnitude,
    decoded.baseExponent
  );
  // Rounding the high limb of a maximum-exponent value can overflow even
  // though the original value is finite. Truncate only in that boundary case
  // so split remains an exact finite decomposition.
  if (fp64_decode_f32_bits(highBits).isInf) {
    roundedHigh = decoded.significand >> 12u;
    highMagnitude = vec2u(0u, roundedHigh << 12u);
    highBits = fp64_make_f32_bits_from_u64(
      decoded.sign,
      highMagnitude,
      decoded.baseExponent
    );
  }
  let lowBits = fp64_make_residual_f32_bits(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent,
    highBits
  );
  return vec2f(bitcast<f32>(highBits), bitcast<f32>(lowBits));
}

fn split2(a: vec2f) -> vec2f {
  var result = split(a.x);
  result.y = fp64_round_add_integer(result.y, a.y);
  return result;
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn quickTwoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}
#endif

fn twoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let bBits = bitcast<u32>(b) ^ 0x80000000u;
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn twoSqr(a: f32) -> vec2f {
  return fp64_two_prod_integer(a, a);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  return fp64_two_prod_integer(a, b);
}
#endif

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var sum = fp64_two_sum_integer(a.x, b.x);
  let lowSum = fp64_two_sum_integer(a.y, b.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.x);
  sum = fp64_two_sum_integer(sum.x, sum.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.y);
  return fp64_two_sum_integer(sum.x, sum.y);
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  let negatedB = vec2f(
    bitcast<f32>(bitcast<u32>(b.x) ^ 0x80000000u),
    bitcast<f32>(bitcast<u32>(b.y) ^ 0x80000000u)
  );
  return sum_fp64(a, negatedB);
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var product = fp64_two_prod_integer(a.x, b.x);
  let crossProduct1 = fp64_round_mul_integer(a.x, b.y);
  product.y = fp64_round_add_integer(product.y, crossProduct1);
  product = fp64_two_sum_integer(product.x, product.y);
  let crossProduct2 = fp64_round_mul_integer(a.y, b.x);
  product.y = fp64_round_add_integer(product.y, crossProduct2);
  return fp64_two_sum_integer(product.x, product.y);
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_scale_fp64_integer(value: vec2f, exponent: i32) -> vec2f {
  let high = fp64_scale_f32_integer(value.x, exponent);
  let low = fp64_scale_f32_integer(value.y, exponent);
  return sum_fp64(vec2f(high, 0.0), vec2f(low, 0.0));
}

fn fp64_div_fp64_normalized(a: vec2f, b: vec2f) -> vec2f {
  let quotientHigh = fp64_divide_f32_integer(a.x, b.x);
  var quotient = vec2f(quotientHigh, 0.0);

  let remainder = sub_fp64(a, mul_fp64(b, quotient));
  let quotientLow = fp64_divide_f32_integer(remainder.x, b.x);
  quotient = sum_fp64(quotient, vec2f(quotientLow, 0.0));

  let secondRemainder = sub_fp64(a, mul_fp64(b, quotient));
  let correction = fp64_divide_f32_integer(secondRemainder.x, b.x);
  return sum_fp64(quotient, vec2f(correction, 0.0));
}

fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let decodedA = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedB = fp64_decode_f32_bits(bitcast<u32>(b.x));
  if (
    decodedA.isZero || decodedB.isZero ||
    decodedA.isInf || decodedB.isInf ||
    decodedA.isNan || decodedB.isNan
  ) {
    return fp64_div_fp64_normalized(a, b);
  }

  let exponentA = fp64_f32_finite_exponent(decodedA);
  let exponentB = fp64_f32_finite_exponent(decodedB);
  // Correct the quotient near unity so b * q and the remainder stay clear of
  // both f32 underflow and overflow. The exponent difference is applied once.
  let normalizedA = fp64_scale_fp64_integer(a, -exponentA);
  let normalizedB = fp64_scale_fp64_integer(b, -exponentB);
  let normalizedQuotient = fp64_div_fp64_normalized(normalizedA, normalizedB);
  return fp64_scale_fp64_integer(normalizedQuotient, exponentA - exponentB);
}

fn fp64_sqrt_fp64_normalized(a: vec2f) -> vec2f {
  let estimate = sqrt(a.x);
  let difference = sub_fp64(a, fp64_two_prod_integer(estimate, estimate)).x;
  let denominator = fp64_round_add_integer(estimate, estimate);
  let correction = fp64_divide_f32_integer(difference, denominator);
  return sum_fp64(vec2f(estimate, 0.0), vec2f(correction, 0.0));
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedLow = fp64_decode_f32_bits(bitcast<u32>(a.y));
  if (decoded.isZero && decodedLow.isZero) {
    return vec2f(0.0, 0.0);
  }
  if (decoded.sign == 1u) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  if (decoded.isInf || decoded.isNan) {
    return fp64_sqrt_fp64_normalized(a);
  }
  let exponent = fp64_f32_finite_exponent(decoded);
  // An even scale lets the final square-root rescale use an integer exponent.
  let evenExponent = exponent - (exponent & 1);
  let normalizedA = fp64_scale_fp64_integer(a, -evenExponent);
  let normalizedRoot = fp64_sqrt_fp64_normalized(normalizedA);
  return fp64_scale_fp64_integer(normalizedRoot, evenExponent / 2);
}
#endif
`,Hx=`struct Fp64ArithmeticUniforms {
  ONE: f32,
  SPLIT: f32,
};

@group(0) @binding(auto) var<uniform> fp64arithmetic : Fp64ArithmeticUniforms;

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64Bits {
  sign: u32,
  exponent: i32,
  significand: vec2u,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_nan(seed: f32) -> f32 {
  let nanBits = 0x7fc00000u | select(0u, 1u, seed < 0.0);
  return bitcast<f32>(nanBits);
}
#endif

fn fp64_u64_is_zero(value: vec2u) -> bool {
  return value.x == 0u && value.y == 0u;
}

fn fp64_u64_compare(a: vec2u, b: vec2u) -> i32 {
  if (a.x != b.x) {
    return select(-1, 1, a.x > b.x);
  }
  if (a.y != b.y) {
    return select(-1, 1, a.y > b.y);
  }
  return 0;
}

fn fp64_u64_add(a: vec2u, b: vec2u) -> vec2u {
  let low = a.y + b.y;
  let carry = select(0u, 1u, low < a.y);
  return vec2u(a.x + b.x + carry, low);
}

fn fp64_u64_sub(a: vec2u, b: vec2u) -> vec2u {
  let borrow = select(0u, 1u, a.y < b.y);
  return vec2u(a.x - b.x - borrow, a.y - b.y);
}

fn fp64_u64_shift_left(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u((value.x << shift) | (value.y >> (32u - shift)), value.y << shift);
  }
  if (shift == 32u) {
    return vec2u(value.y, 0u);
  }
  if (shift < 64u) {
    return vec2u(value.y << (shift - 32u), 0u);
  }
  return vec2u(0u);
}

fn fp64_u64_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u(value.x >> shift, (value.y >> shift) | (value.x << (32u - shift)));
  }
  if (shift == 32u) {
    return vec2u(0u, value.x);
  }
  if (shift < 64u) {
    return vec2u(0u, value.x >> (shift - 32u));
  }
  return vec2u(0u);
}

fn fp64_u64_get_bit(value: vec2u, bitIndex: u32) -> bool {
  if (bitIndex >= 64u) {
    return false;
  }
  if (bitIndex >= 32u) {
    return ((value.x >> (bitIndex - 32u)) & 1u) != 0u;
  }
  return ((value.y >> bitIndex) & 1u) != 0u;
}

fn fp64_u64_has_bits_below(value: vec2u, bitCount: u32) -> bool {
  if (bitCount == 0u) {
    return false;
  }
  if (bitCount >= 64u) {
    return !fp64_u64_is_zero(value);
  }
  if (bitCount > 32u) {
    let highBitCount = bitCount - 32u;
    let highMask = (1u << highBitCount) - 1u;
    return value.y != 0u || (value.x & highMask) != 0u;
  }
  if (bitCount == 32u) {
    return value.y != 0u;
  }
  let lowMask = (1u << bitCount) - 1u;
  return (value.y & lowMask) != 0u;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_u64_shift_right_sticky(value: vec2u, shift: u32) -> vec2u {
  var shifted = fp64_u64_shift_right(value, shift);
  if (fp64_u64_has_bits_below(value, shift)) {
    shifted.y = shifted.y | 1u;
  }
  return shifted;
}
#endif

fn fp64_u64_count_leading_zeros(value: vec2u) -> u32 {
  if (value.x != 0u) {
    return countLeadingZeros(value.x);
  }
  return 32u + countLeadingZeros(value.y);
}

fn fp64_round_shift_right_to_u32(value: vec2u, shift: u32) -> u32 {
  if (shift == 0u) {
    return value.y;
  }

  let truncated = fp64_u64_shift_right(value, shift);
  var rounded = truncated.y;
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded & 1u) == 1u)) {
    rounded = rounded + 1u;
  }
  return rounded;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_round_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }

  var rounded = fp64_u64_shift_right(value, shift);
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded.y & 1u) == 1u)) {
    rounded = fp64_u64_add(rounded, vec2u(0u, 1u));
  }
  return rounded;
}
#endif

fn fp64_make_f32_bits_from_u64(sign: u32, significand: vec2u, baseExponent: i32) -> u32 {
  if (fp64_u64_is_zero(significand)) {
    return sign << 31u;
  }

  let leadingZeros = fp64_u64_count_leading_zeros(significand);
  let mostSignificantBit = 63u - leadingZeros;
  var exponent = baseExponent + i32(mostSignificantBit);

  if (exponent > 127) {
    return (sign << 31u) | 0x7f800000u;
  }

  if (exponent >= -126) {
    let shift = i32(mostSignificantBit) - 23;
    var significand24: u32;
    if (shift > 0) {
      significand24 = fp64_round_shift_right_to_u32(significand, u32(shift));
    } else {
      significand24 = fp64_u64_shift_left(significand, u32(-shift)).y;
    }

    if (significand24 >= 0x1000000u) {
      significand24 = significand24 >> 1u;
      exponent = exponent + 1;
      if (exponent > 127) {
        return (sign << 31u) | 0x7f800000u;
      }
    }

    return (sign << 31u) | (u32(exponent + 127) << 23u) | (significand24 & 0x7fffffu);
  }

  let scaleExponent = baseExponent + 149;
  var mantissa: u32;
  if (scaleExponent >= 0) {
    mantissa = fp64_u64_shift_left(significand, u32(scaleExponent)).y;
  } else {
    mantissa = fp64_round_shift_right_to_u32(significand, u32(-scaleExponent));
  }

  if (mantissa >= 0x800000u) {
    return (sign << 31u) | 0x00800000u;
  }
  return (sign << 31u) | mantissa;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_decode_bits(bits: vec2u) -> Fp64Bits {
  let sign = bits.x >> 31u;
  let exponentBits = (bits.x >> 20u) & 0x7ffu;
  let fractionHigh = bits.x & 0xfffffu;
  let fractionLow = bits.y;
  let fraction = vec2u(fractionHigh, fractionLow);

  if (exponentBits == 0x7ffu) {
    let isInf = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, 0, vec2u(0u), false, isInf, !isInf);
  }

  if (exponentBits == 0u) {
    let isZero = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, -1022, fraction, isZero, false, false);
  }

  return Fp64Bits(sign, i32(exponentBits) - 1023, vec2u((1u << 20u) | fractionHigh, fractionLow), false, false, false);
}

fn fp64_finite_magnitude_compare(a: Fp64Bits, b: Fp64Bits) -> i32 {
  if (a.exponent != b.exponent) {
    return select(-1, 1, a.exponent > b.exponent);
  }
  return fp64_u64_compare(a.significand, b.significand);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64RawF32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent. This shared
// integer representation lets normalization remain independent of the
// selected double-single arithmetic implementation.
fn fp64_decode_raw_f32_bits(bits: u32) -> Fp64RawF32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64RawF32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64RawF32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64RawF32Bits(
    sign,
    i32(exponentBits) - 150,
    0x800000u | fraction,
    false,
    false,
    false
  );
}

fn fp64_raw_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_raw_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_raw_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return 0u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;
  if (exactShift >= 64 || highShift >= 64) {
    return 0u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_raw_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let rawLowBits = fp64_make_raw_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  let lowBits = select(rawLowBits, 0u, (rawLowBits & 0x7fffffffu) == 0u);
  if ((highBits & 0x7fffffffu) == 0u && (lowBits & 0x7fffffffu) == 0u) {
    return vec2u(0u);
  }
  return vec2u(highBits, lowBits);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
// Round an arithmetic accumulator to binary64 before splitting it. The
// aligned add/subtract paths retain three guard bits plus a sticky bit, which
// is sufficient for round-to-nearest-even at the binary64 boundary.
fn fp64_split_binary64_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }

  let mostSignificantBit = 63u - fp64_u64_count_leading_zeros(magnitude);
  let exponent = baseExponent + i32(mostSignificantBit);
  if (exponent > 1023) {
    return vec2u((sign << 31u) | 0x7f800000u, 0u);
  }

  var roundedMagnitude = magnitude;
  var roundedBaseExponent = baseExponent;
  if (exponent >= -1022) {
    if (mostSignificantBit > 52u) {
      let shift = mostSignificantBit - 52u;
      roundedMagnitude = fp64_round_shift_right(magnitude, shift);
      roundedBaseExponent = baseExponent + i32(shift);
    }
  } else {
    let shift = -1074 - baseExponent;
    if (shift > 0) {
      roundedMagnitude = fp64_round_shift_right(magnitude, u32(shift));
      roundedBaseExponent = -1074;
    }
  }

  if (fp64_u64_is_zero(roundedMagnitude)) {
    return vec2u(0u);
  }
  return fp64_split_raw_accumulator_bits(sign, roundedMagnitude, roundedBaseExponent);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_add_raw_f32_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_raw_f32_bits(aBits);
  let b = fp64_decode_raw_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = abs(a.baseExponent - b.baseExponent);
  if (exponentDifference > 25) {
    if (fp64_raw_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_raw_accumulator_bits(
    resultSign,
    resultMagnitude,
    commonBaseExponent
  );
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_add_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_sub_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_add_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

fn fp64_sub_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

// Subtract two raw binary64 values and round the exact result once to f32.
// The input words are canonical high/low words: .x contains sign/exponent/high
// fraction bits, and .y contains the low 32 fraction bits.
fn sub_fp64u32_to_f32_bits(aBits: vec2u, bBits: vec2u) -> u32 {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return 0x7fc00000u;
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return (a.sign << 31u) | 0x7f800000u;
    }
    return 0x7fc00000u;
  }
  if (a.isInf) {
    return (a.sign << 31u) | 0x7f800000u;
  }
  if (b.isInf) {
    return (bSubtractionSign << 31u) | 0x7f800000u;
  }
  if (a.isZero && b.isZero) {
    return select(0u, 0x80000000u, a.sign == 1u && b.sign == 0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return 0u;
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_f32_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_f32_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_f32(aBits: vec2u, bBits: vec2u) -> f32 {
  return bitcast<f32>(sub_fp64u32_to_f32_bits(aBits, bBits));
}

// Subtract two raw binary64 values, round once to binary64, then split the
// result into normalized f32 limbs. Finite results must fit within the f32
// exponent range; larger magnitudes map to infinity and smaller magnitudes
// map to zero. The input words use canonical high/low word order.
fn sub_fp64u32_to_fp64_bits(aBits: vec2u, bBits: vec2u) -> vec2u {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
    }
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf) {
    return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
  }
  if (b.isInf) {
    return vec2u((bSubtractionSign << 31u) | 0x7f800000u, 0u);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return vec2u(0u);
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_fp64_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_fp64(aBits: vec2u, bBits: vec2u) -> vec2f {
  let resultBits = sub_fp64u32_to_fp64_bits(aBits, bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_runtime_zero() -> f32 {
  return fp64arithmetic.ONE * 0.0;
}

fn prevent_fp64_optimization(value: f32) -> f32 {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  return value + fp64_runtime_zero();
#else
  return value;
#endif
}
#endif

#ifdef LUMA_FP64_INTEGER_ARITHMETIC
${Wx}
#else
fn split(a: f32) -> vec2f {
  let splitValue = prevent_fp64_optimization(fp64arithmetic.SPLIT + fp64_runtime_zero());
  let t = prevent_fp64_optimization(a * splitValue);
  let temp = prevent_fp64_optimization(t - a);
  let aHi = prevent_fp64_optimization(t - temp);
  let aLo = prevent_fp64_optimization(a - aHi);
  return vec2f(aHi, aLo);
}

fn split2(a: vec2f) -> vec2f {
  var b = split(a.x);
  b.y = b.y + a.y;
  return b;
}

fn quickTwoSum(a: f32, b: f32) -> vec2f {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let sum = prevent_fp64_optimization((a + b) * fp64arithmetic.ONE);
  let err = prevent_fp64_optimization(b - (sum - a) * fp64arithmetic.ONE);
#else
  let sum = prevent_fp64_optimization(a + b);
  let err = prevent_fp64_optimization(b - (sum - a));
#endif
  return vec2f(sum, err);
}

fn twoSum(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a + b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) +
    prevent_fp64_optimization(b - v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) + prevent_fp64_optimization(b - v);
#endif
  return vec2f(s, err);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a - b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) -
    prevent_fp64_optimization(b + v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) - prevent_fp64_optimization(b + v);
#endif
  return vec2f(s, err);
}

fn twoSqr(a: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * a);
  let aFp64 = split(a);
  let highProduct = prevent_fp64_optimization(aFp64.x * aFp64.x);
  let crossProduct = prevent_fp64_optimization(2.0 * aFp64.x * aFp64.y);
  let lowProduct = prevent_fp64_optimization(aFp64.y * aFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err =
    (prevent_fp64_optimization(highProduct - prod) * fp64arithmetic.ONE +
      crossProduct * fp64arithmetic.ONE * fp64arithmetic.ONE) +
    lowProduct * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
#else
  let err = ((prevent_fp64_optimization(highProduct - prod) + crossProduct) + lowProduct);
#endif
  return vec2f(prod, err);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * b);
  let aFp64 = split(a);
  let bFp64 = split(b);
  let highProduct = prevent_fp64_optimization(aFp64.x * bFp64.x);
  let crossProduct1 = prevent_fp64_optimization(aFp64.x * bFp64.y);
  let crossProduct2 = prevent_fp64_optimization(aFp64.y * bFp64.x);
  let lowProduct = prevent_fp64_optimization(aFp64.y * bFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err1 = (highProduct - prod) * fp64arithmetic.ONE;
  let err2 = crossProduct1 * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err3 = crossProduct2 * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err4 =
    lowProduct *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE;
#else
  let err1 = highProduct - prod;
  let err2 = crossProduct1;
  let err3 = crossProduct2;
  let err4 = lowProduct;
#endif
  let err12InputA = prevent_fp64_optimization(err1);
  let err12InputB = prevent_fp64_optimization(err2);
  let err12 = prevent_fp64_optimization(err12InputA + err12InputB);
  let err123InputA = prevent_fp64_optimization(err12);
  let err123InputB = prevent_fp64_optimization(err3);
  let err123 = prevent_fp64_optimization(err123InputA + err123InputB);
  let err1234InputA = prevent_fp64_optimization(err123);
  let err1234InputB = prevent_fp64_optimization(err4);
  let err = prevent_fp64_optimization(err1234InputA + err1234InputB);
  return vec2f(prod, err);
}

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSum(a.x, b.x);
  let t = twoSum(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSub(a.x, b.x);
  let t = twoSub(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var prod = twoProd(a.x, b.x);
  let crossProduct1 = prevent_fp64_optimization(a.x * b.y);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct1);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  let crossProduct2 = prevent_fp64_optimization(a.y * b.x);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct2);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let xn = prevent_fp64_optimization(1.0 / b.x);
  let yn = mul_fp64(a, vec2f(xn, fp64_runtime_zero()));
  let diff = prevent_fp64_optimization(sub_fp64(a, mul_fp64(b, yn)).x);
  let prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  if (a.x == 0.0 && a.y == 0.0) {
    return vec2f(0.0, 0.0);
  }
  if (a.x < 0.0) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  let x = prevent_fp64_optimization(1.0 / sqrt(a.x));
  let yn = prevent_fp64_optimization(a.x * x);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let ynSqr = twoSqr(yn) * fp64arithmetic.ONE;
#else
  let ynSqr = twoSqr(yn);
#endif
  let diff = prevent_fp64_optimization(sub_fp64(a, ynSqr).x);
  let prod = twoProd(prevent_fp64_optimization(x * 0.5), diff);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2f(yn, 0.0), prod);
#endif
}
#endif
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_bits_is_nan(bits: u32) -> bool {
  return (bits & 0x7fffffffu) > 0x7f800000u;
}

fn fp64_f32_bits_is_inf(bits: u32) -> bool {
  return (bits & 0x7fffffffu) == 0x7f800000u;
}

fn fp64_compare_f32_bits(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == 0u && bMagnitude == 0u) {
    return 0;
  }
  let aSign = aBits >> 31u;
  let bSign = bBits >> 31u;
  if (aSign != bSign) {
    return select(1, -1, aSign == 1u);
  }
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  let magnitudeComparison = select(-1, 1, aMagnitude > bMagnitude);
  return select(magnitudeComparison, -magnitudeComparison, aSign == 1u);
}

// Normalize an arbitrary pair of finite f32 limbs with integer accumulation.
// This is independent of LUMA_FP64_INTEGER_ARITHMETIC and canonicalizes every
// representation of zero to vec2f(+0.0, +0.0).
fn normalize_fp64(value: vec2f) -> vec2f {
  let resultBits = fp64_add_raw_f32_bits(bitcast<u32>(value.x), bitcast<u32>(value.y));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn is_nan_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  return fp64_f32_bits_is_nan(bitcast<u32>(normalized.x)) ||
    fp64_f32_bits_is_nan(bitcast<u32>(normalized.y));
}

fn is_finite_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  return !fp64_f32_bits_is_nan(highBits) && !fp64_f32_bits_is_nan(lowBits) &&
    !fp64_f32_bits_is_inf(highBits) && !fp64_f32_bits_is_inf(lowBits);
}

// Returns -1, 0, or 1. NaN is unordered and returns 0; call is_nan_fp64 or
// is_finite_fp64 first when 0 must mean a finite zero.
fn sign_fp64(value: vec2f) -> i32 {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  if (fp64_f32_bits_is_nan(highBits) || fp64_f32_bits_is_nan(lowBits)) {
    return 0;
  }
  if ((highBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (highBits >> 31u) == 1u);
  }
  if ((lowBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (lowBits >> 31u) == 1u);
  }
  return 0;
}

// Compares double-single values and returns -1, 0, or 1. NaN is unordered
// and returns 0; callers that require equality semantics must first check
// is_nan_fp64 or is_finite_fp64.
fn compare_fp64(a: vec2f, b: vec2f) -> i32 {
  let normalizedA = normalize_fp64(a);
  let normalizedB = normalize_fp64(b);
  let aHighBits = bitcast<u32>(normalizedA.x);
  let aLowBits = bitcast<u32>(normalizedA.y);
  let bHighBits = bitcast<u32>(normalizedB.x);
  let bLowBits = bitcast<u32>(normalizedB.y);
  if (fp64_f32_bits_is_nan(aHighBits) || fp64_f32_bits_is_nan(aLowBits) ||
      fp64_f32_bits_is_nan(bHighBits) || fp64_f32_bits_is_nan(bLowBits)) {
    return 0;
  }
  let highComparison = fp64_compare_f32_bits(aHighBits, bHighBits);
  if (highComparison != 0) {
    return highComparison;
  }
  return fp64_compare_f32_bits(aLowBits, bLowBits);
}
#endif
`,qx={ONE:1,SPLIT:4097},Yx={name:"fp64arithmetic",source:Hx,fs:Su,vs:Su,defaultUniforms:qx,uniformTypes:{ONE:"f32",SPLIT:"f32"},fp64ify:Xh,fp64LowPart:$x,fp64ifyMatrix4:Fx},Xx=[0,1,1,1],Zx=`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

out vec4 picking_vRGBcolor_Avalid;

// Normalize unsigned byte color to 0-1 range
vec3 picking_normalizeColor(vec3 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

// Normalize unsigned byte color to 0-1 range
vec4 picking_normalizeColor(vec4 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

bool picking_isColorZero(vec3 color) {
  return dot(color, vec3(1.0)) < 0.00001;
}

bool picking_isColorValid(vec3 color) {
  return dot(color, vec3(1.0)) > 0.00001;
}

// Check if this vertex is highlighted 
bool isVertexHighlighted(vec3 vertexColor) {
  vec3 highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
  return
    bool(picking.isHighlightActive) && picking_isColorZero(abs(vertexColor - highlightedObjectColor));
}

// Set the current picking color
void picking_setPickingColor(vec3 pickingColor) {
  pickingColor = picking_normalizeColor(pickingColor);

  if (bool(picking.isActive)) {
    // Use alpha as the validity flag. If pickingColor is [0, 0, 0] fragment is non-pickable
    picking_vRGBcolor_Avalid.a = float(picking_isColorValid(pickingColor));

    if (!bool(picking.isAttribute)) {
      // Stores the picking color so that the fragment shader can render it during picking
      picking_vRGBcolor_Avalid.rgb = pickingColor;
    }
  } else {
    // Do the comparison with selected item color in vertex shader as it should mean fewer compares
    picking_vRGBcolor_Avalid.a = float(isVertexHighlighted(pickingColor));
  }
}

void picking_setPickingAttribute(float value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.r = value;
  }
}

void picking_setPickingAttribute(vec2 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rg = value;
  }
}

void picking_setPickingAttribute(vec3 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rgb = value;
  }
}
`,Kx=`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

in vec4 picking_vRGBcolor_Avalid;

/*
 * Returns highlight color if this item is selected.
 */
vec4 picking_filterHighlightColor(vec4 color) {
  // If we are still picking, we don't highlight
  if (picking.isActive > 0.5) {
    return color;
  }

  bool selected = bool(picking_vRGBcolor_Avalid.a);

  if (selected) {
    // Blend in highlight color based on its alpha value
    float highLightAlpha = picking.highlightColor.a;
    float blendedAlpha = highLightAlpha + color.a * (1.0 - highLightAlpha);
    float highLightRatio = highLightAlpha / blendedAlpha;

    vec3 blendedRGB = mix(color.rgb, picking.highlightColor.rgb, highLightRatio);
    return vec4(blendedRGB, blendedAlpha);
  } else {
    return color;
  }
}

/*
 * Returns picking color if picking enabled else unmodified argument.
 */
vec4 picking_filterPickingColor(vec4 color) {
  if (bool(picking.isActive)) {
    if (picking_vRGBcolor_Avalid.a == 0.0) {
      discard;
    }
    return picking_vRGBcolor_Avalid;
  }
  return color;
}

/*
 * Returns picking color if picking is enabled if not
 * highlight color if this item is selected, otherwise unmodified argument.
 */
vec4 picking_filterColor(vec4 color) {
  vec4 highlightColor = picking_filterHighlightColor(color);
  return picking_filterPickingColor(highlightColor);
}
`,Zt={props:{},uniforms:{},name:"picking",uniformTypes:{isActive:"f32",isAttribute:"f32",isHighlightActive:"f32",useByteColors:"f32",highlightedObjectColor:"vec3<f32>",highlightColor:"vec4<f32>"},defaultUniforms:{isActive:!1,isAttribute:!1,isHighlightActive:!1,useByteColors:!0,highlightedObjectColor:[0,0,0],highlightColor:Xx},vs:Zx,fs:Kx,getUniforms:Qx};function Qx(i={},e){const t={},n=Nx(i.useByteColors,!0);if(i.highlightedObjectColor!==void 0)if(i.highlightedObjectColor===null)t.isHighlightActive=!1;else{t.isHighlightActive=!0;const s=i.highlightedObjectColor.slice(0,3);t.highlightedObjectColor=s}return i.highlightColor&&(t.highlightColor=zx(i.highlightColor,n)),i.isActive!==void 0&&(t.isActive=!!i.isActive,t.isAttribute=!!i.isAttribute),i.useByteColors!==void 0&&(t.useByteColors=!!i.useByteColors),t}const Jx=`struct LayerUniforms {
  opacity: f32,
};

@group(0) @binding(auto)
var<uniform> layer: LayerUniforms;
`,Tu=`layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,e2={name:"layer",source:Jx,vs:Tu,fs:Tu,getUniforms:i=>({opacity:Math.pow(i.opacity,1/2.2)}),uniformTypes:{opacity:"f32"}},t2=`

@must_use
fn deckgl_premultiplied_alpha(fragColor: vec4<f32>) -> vec4<f32> {
    return vec4(fragColor.rgb * fragColor.a, fragColor.a); 
};
`,jc={name:"color",dependencies:[],source:t2,getUniforms:i=>({})},i2=`const SMOOTH_EDGE_RADIUS: f32 = 0.5;

struct VertexGeometry {
  position: vec4<f32>,
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry_: VertexGeometry = VertexGeometry(
  vec4<f32>(0.0, 0.0, 1.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec2<f32>(0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0)
);

struct FragmentGeometry {
  uv: vec2<f32>,
};

var<private> fragmentGeometry: FragmentGeometry;

fn smoothedge(edge: f32, x: f32) -> f32 {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,Zh="#define SMOOTH_EDGE_RADIUS 0.5",n2=`${Zh}

struct VertexGeometry {
  vec4 position;
  vec3 worldPosition;
  vec3 worldPositionAlt;
  vec3 normal;
  vec2 uv;
  vec3 pickingColor;
} geometry = VertexGeometry(
  vec4(0.0, 0.0, 1.0, 0.0),
  vec3(0.0),
  vec3(0.0),
  vec3(0.0),
  vec2(0.0),
  vec3(0.0)
);
`,s2=`${Zh}

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,Kh={name:"geometry",source:i2,vs:n2,fs:s2},r2=25;var z;(function(i){i[i.Start=1]="Start",i[i.Move=2]="Move",i[i.End=4]="End",i[i.Cancel=8]="Cancel"})(z||(z={}));var ce;(function(i){i[i.None=0]="None",i[i.Left=1]="Left",i[i.Right=2]="Right",i[i.Up=4]="Up",i[i.Down=8]="Down",i[i.Horizontal=3]="Horizontal",i[i.Vertical=12]="Vertical",i[i.All=15]="All"})(ce||(ce={}));var R;(function(i){i[i.Possible=1]="Possible",i[i.Began=2]="Began",i[i.Changed=4]="Changed",i[i.Ended=8]="Ended",i[i.Recognized=8]="Recognized",i[i.Cancelled=16]="Cancelled",i[i.Failed=32]="Failed"})(R||(R={}));const o2="compute",a2="auto",Ws="manipulation",bs="none",Ba="pan-x",Oa="pan-y";function c2(i){if(i.includes(bs))return bs;const e=i.includes(Ba),t=i.includes(Oa);return e&&t?bs:e||t?e?Ba:Oa:i.includes(Ws)?Ws:a2}class l2{constructor(e,t){this.actions="",this.manager=e,this.set(t)}set(e){e===o2&&(e=this.compute()),this.manager.element&&(this.manager.element.style.touchAction=e,this.actions=e)}update(){this.set(this.manager.options.touchAction)}compute(){let e=[];for(const t of this.manager.recognizers)t.options.enable&&(e=e.concat(t.getTouchAction()));return c2(e.join(" "))}}function Hs(i){return i.trim().split(/\s+/g)}function uo(i,e,t){if(i)for(const n of Hs(e))i.addEventListener(n,t,!1)}function fo(i,e,t){if(i)for(const n of Hs(e))i.removeEventListener(n,t,!1)}function Lu(i){return(i.ownerDocument||i).defaultView}function u2(i,e){let t=i;for(;t;){if(t===e)return!0;t=t.parentNode}return!1}function Qh(i){const e=i.length;if(e===1)return{x:Math.round(i[0].clientX),y:Math.round(i[0].clientY)};let t=0,n=0,s=0;for(;s<e;)t+=i[s].clientX,n+=i[s].clientY,s++;return{x:Math.round(t/e),y:Math.round(n/e)}}function Au(i){const e=[];let t=0;for(;t<i.pointers.length;)e[t]={clientX:Math.round(i.pointers[t].clientX),clientY:Math.round(i.pointers[t].clientY)},t++;return{timeStamp:Date.now(),pointers:e,center:Qh(e),deltaX:i.deltaX,deltaY:i.deltaY}}function Vc(i,e){const t=e.x-i.x,n=e.y-i.y;return Math.sqrt(t*t+n*n)}function ka(i,e){const t=e.clientX-i.clientX,n=e.clientY-i.clientY;return Math.sqrt(t*t+n*n)}function f2(i,e){const t=e.x-i.x,n=e.y-i.y;return Math.atan2(n,t)*180/Math.PI}function Cu(i,e){const t=e.clientX-i.clientX,n=e.clientY-i.clientY;return Math.atan2(n,t)*180/Math.PI}function Wc(i,e){return i===e?ce.None:Math.abs(i)>=Math.abs(e)?i<0?ce.Left:ce.Right:e<0?ce.Up:ce.Down}function d2(i,e){const t=e.center;let n=i.offsetDelta,s=i.prevDelta;const r=i.prevInput;return(e.eventType===z.Start||(r==null?void 0:r.eventType)===z.End)&&(s=i.prevDelta={x:(r==null?void 0:r.deltaX)||0,y:(r==null?void 0:r.deltaY)||0},n=i.offsetDelta={x:t.x,y:t.y}),{deltaX:s.x+(t.x-n.x),deltaY:s.y+(t.y-n.y)}}function Jh(i,e,t){return{x:e/i||0,y:t/i||0}}function h2(i,e){return ka(e[0],e[1])/ka(i[0],i[1])}function g2(i,e){return Cu(e[1],e[0])-Cu(i[1],i[0])}function p2(i,e){const t=i.lastInterval||e,n=e.timeStamp-t.timeStamp;let s,r,o,a;if(e.eventType!==z.Cancel&&(n>r2||t.velocity===void 0)){const c=e.deltaX-t.deltaX,l=e.deltaY-t.deltaY,u=Jh(n,c,l);r=u.x,o=u.y,s=Math.abs(u.x)>Math.abs(u.y)?u.x:u.y,a=Wc(c,l),i.lastInterval=e}else s=t.velocity,r=t.velocityX,o=t.velocityY,a=t.direction;e.velocity=s,e.velocityX=r,e.velocityY=o,e.direction=a}function Da(i,e){return"pointerId"in i?i.pointerId:e}function Mu(i,e){i.movementOrigin=new Map(e.map((t,n)=>[Da(t,n),{clientX:t.clientX,clientY:t.clientY}])),i.firstMovementTime=void 0}function m2(i,e){var s;const t=e.pointers.map(Da);if(((s=i.movementOrigin)==null?void 0:s.size)===t.length&&t.every(r=>i.movementOrigin.has(r))||Mu(i,e.pointers),e.distancePerPointer=e.pointers.map((r,o)=>ka(i.movementOrigin.get(t[o]),r)),e.eventType&z.Move&&e.distancePerPointer.some(r=>r>0)&&(i.firstMovementTime??(i.firstMovementTime=e.timeStamp)),e.movementDeltaTime=i.firstMovementTime===void 0?0:e.timeStamp-i.firstMovementTime,e.eventType&(z.End|z.Cancel)){const r=e.changedPointers.map(o=>Da(o,e.pointers.indexOf(o)));Mu(i,e.pointers.filter((o,a)=>!r.includes(t[a])))}}function b2(i,e){const{session:t}=i,{pointers:n}=e,{length:s}=n;t.firstInput||(t.firstInput=Au(e)),s>1&&!t.firstMultiple?t.firstMultiple=Au(e):s===1&&(t.firstMultiple=!1);const{firstInput:r,firstMultiple:o}=t,a=o?o.center:r.center,c=e.center=Qh(n);e.timeStamp=Date.now(),e.deltaTime=e.timeStamp-r.timeStamp,m2(t,e),e.angle=f2(a,c),e.distance=Vc(a,c);const{deltaX:l,deltaY:u}=d2(t,e);e.deltaX=l,e.deltaY=u,e.offsetDirection=Wc(e.deltaX,e.deltaY);const f=Jh(e.deltaTime,e.deltaX,e.deltaY);e.overallVelocityX=f.x,e.overallVelocityY=f.y,e.overallVelocity=Math.abs(f.x)>Math.abs(f.y)?f.x:f.y,e.scale=o?h2(o.pointers,n):1,e.rotation=o?g2(o.pointers,n):0,e.maxPointers=t.prevInput?e.pointers.length>t.prevInput.maxPointers?e.pointers.length:t.prevInput.maxPointers:e.pointers.length;let d=i.element;return u2(e.srcEvent.target,d)&&(d=e.srcEvent.target),e.target=d,p2(t,e),e}function y2(i,e,t){const n=t.pointers.length,s=t.changedPointers.length,r=e&z.Start&&n-s===0,o=e&(z.End|z.Cancel)&&n-s===0;t.isFirst=!!r,t.isFinal=!!o,r&&(i.session={}),t.eventType=e;const a=b2(i,t);i.emit("hammer.input",a),i.recognize(a),i.session.prevInput=a}let _2=class{constructor(e){this.evEl="",this.evWin="",this.evTarget="",this.domHandler=t=>{this.manager.options.enable&&this.handler(t)},this.manager=e,this.element=e.element,this.target=e.options.inputTarget||e.element}callback(e,t){y2(this.manager,e,t)}init(){uo(this.element,this.evEl,this.domHandler),uo(this.target,this.evTarget,this.domHandler),uo(Lu(this.element),this.evWin,this.domHandler)}destroy(){fo(this.element,this.evEl,this.domHandler),fo(this.target,this.evTarget,this.domHandler),fo(Lu(this.element),this.evWin,this.domHandler)}};const v2={pointerdown:z.Start,pointermove:z.Move,pointerup:z.End,pointercancel:z.Cancel,pointerout:z.Cancel},w2="pointerdown",x2="pointermove pointerup pointercancel";class P2 extends _2{constructor(e){super(e),this.evEl=w2,this.evWin=x2,this.store=this.manager.session.pointerEvents=[],this.init()}handler(e){const{store:t}=this;let n=!1;const s=v2[e.type],r=e.pointerType,o=r==="touch";let a=t.findIndex(c=>c.pointerId===e.pointerId);s&z.Start&&(e.buttons||o)?a<0&&(t.push(e),a=t.length-1):s&(z.End|z.Cancel)&&(n=!0),!(a<0)&&(t[a]=e,this.callback(s,{pointers:t,changedPointers:[e],eventType:s,pointerType:r,srcEvent:e}),n&&t.splice(a,1))}}const E2=["","webkit","Moz","MS","ms","o"];function S2(i,e){const t=e[0].toUpperCase()+e.slice(1);for(const n of E2){const s=n?n+t:e;if(s in i)return s}}const T2=1,Iu=2,Ru={touchAction:"compute",enable:!0,inputTarget:null,cssProps:{userSelect:"none",userDrag:"none",touchCallout:"none",tapHighlightColor:"rgba(0,0,0,0)"}};class L2{constructor(e,t){this.options={...Ru,...t,cssProps:{...Ru.cssProps,...t.cssProps},inputTarget:t.inputTarget||e},this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=e,this.input=new P2(this),this.touchAction=new l2(this,this.options.touchAction),this.toggleCssProps(!0)}set(e){return Object.assign(this.options,e),e.touchAction&&this.touchAction.update(),e.inputTarget&&(this.input.destroy(),this.input.target=e.inputTarget,this.input.init()),this}stop(e){this.session.stopped=e?Iu:T2}recognize(e){const{session:t}=this;if(t.stopped)return;this.session.prevented&&e.srcEvent.preventDefault();let n;const{recognizers:s}=this;let{curRecognizer:r}=t;(!r||r&&r.state&R.Recognized)&&(r=t.curRecognizer=null);let o=0;for(;o<s.length;)n=s[o],t.stopped!==Iu&&(!r||n===r||n.canRecognizeWith(r))?n.recognize(e):n.reset(),!r&&n.state&(R.Began|R.Changed|R.Ended)&&(r=t.curRecognizer=n),o++}get(e){const{recognizers:t}=this;for(let n=0;n<t.length;n++)if(t[n].options.event===e)return t[n];return null}add(e){if(Array.isArray(e)){for(const n of e)this.add(n);return this}const t=this.get(e.options.event);return t&&this.remove(t),this.recognizers.push(e),e.manager=this,this.touchAction.update(),e}remove(e){if(Array.isArray(e)){for(const n of e)this.remove(n);return this}const t=typeof e=="string"?this.get(e):e;if(t){const{recognizers:n}=this,s=n.indexOf(t);s!==-1&&(n.splice(s,1),this.touchAction.update())}return this}on(e,t){if(!e||!t)return;const{handlers:n}=this;for(const s of Hs(e))n[s]=n[s]||[],n[s].push(t)}off(e,t){if(!e)return;const{handlers:n}=this;for(const s of Hs(e))t?n[s]&&n[s].splice(n[s].indexOf(t),1):delete n[s]}emit(e,t){const n=this.handlers[e]&&this.handlers[e].slice();if(!n||!n.length)return;const s=t;s.type=e,s.preventDefault=function(){t.srcEvent.preventDefault()};let r=0;for(;r<n.length;)n[r](s),r++}destroy(){this.toggleCssProps(!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}toggleCssProps(e){const{element:t}=this;if(t){for(const[n,s]of Object.entries(this.options.cssProps)){const r=S2(t.style,n);e?(this.oldCssProps[r]=t.style[r],t.style[r]=s):t.style[r]=this.oldCssProps[r]||""}e||(this.oldCssProps={})}}}let A2=1;function C2(){return A2++}function Bu(i){return i&R.Cancelled?"cancel":i&R.Ended?"end":i&R.Changed?"move":i&R.Began?"start":""}class Hc{constructor(e){this.options=e,this.id=C2(),this.state=R.Possible,this.simultaneous={},this.requireFail=[]}set(e){return Object.assign(this.options,e),this.manager.touchAction.update(),this}recognizeWith(e){if(Array.isArray(e)){for(const s of e)this.recognizeWith(s);return this}let t;if(typeof e=="string"){if(t=this.manager.get(e),!t)throw new Error(`Cannot find recognizer ${e}`)}else t=e;const{simultaneous:n}=this;return n[t.id]||(n[t.id]=t,t.recognizeWith(this)),this}dropRecognizeWith(e){if(Array.isArray(e)){for(const n of e)this.dropRecognizeWith(n);return this}let t;return typeof e=="string"?t=this.manager.get(e):t=e,t&&delete this.simultaneous[t.id],this}requireFailure(e){if(Array.isArray(e)){for(const s of e)this.requireFailure(s);return this}let t;if(typeof e=="string"){if(t=this.manager.get(e),!t)throw new Error(`Cannot find recognizer ${e}`)}else t=e;const{requireFail:n}=this;return n.indexOf(t)===-1&&(n.push(t),t.requireFailure(this)),this}dropRequireFailure(e){if(Array.isArray(e)){for(const n of e)this.dropRequireFailure(n);return this}let t;if(typeof e=="string"?t=this.manager.get(e):t=e,t){const n=this.requireFail.indexOf(t);n>-1&&this.requireFail.splice(n,1)}return this}hasRequireFailures(){return!!this.requireFail.find(e=>e.options.enable)}canRecognizeWith(e){return!!this.simultaneous[e.id]}emit(e){if(!e)return;const{state:t}=this;t<R.Ended&&this.manager.emit(this.options.event+Bu(t),e),this.manager.emit(this.options.event,e),e.additionalEvent&&this.manager.emit(e.additionalEvent,e),t>=R.Ended&&this.manager.emit(this.options.event+Bu(t),e)}tryEmit(e){this.canEmit()?this.emit(e):this.state=R.Failed}canEmit(){let e=0;for(;e<this.requireFail.length;){if(!(this.requireFail[e].state&(R.Failed|R.Possible)))return!1;e++}return!0}recognize(e){const t={...e};if(!this.options.enable){this.reset(),this.state=R.Failed;return}this.state&(R.Recognized|R.Cancelled|R.Failed)&&(this.state=R.Possible),this.state=this.process(t),this.state&(R.Began|R.Changed|R.Ended|R.Cancelled)&&this.tryEmit(t)}getEventNames(){return[this.options.event]}reset(){}}function M2(i){return Math.abs(((i+180)%360+360)%360-180)}function I2(i,e){return(e.distance===void 0||i.distance>=e.distance)&&(e.distancePerPointer===void 0||i.distancePerPointer.length>0&&i.distancePerPointer.every(t=>t>=e.distancePerPointer))&&(e.movementDeltaTime===void 0||i.movementDeltaTime>=e.movementDeltaTime)&&(e.rotation===void 0||M2(i.rotation)>=e.rotation)&&(e.scale===void 0||Math.abs(i.scale-1)>=e.scale)}class R2 extends Hc{attrTest(e){const t=this.options.pointers;return t===0||e.pointers.length===t}coherentTest(e){const t=this.options.coherent;return!(t!=null&&t.length)||t.some(n=>I2(e,n))}process(e){const{state:t}=this,{eventType:n}=e,s=t&(R.Began|R.Changed),r=this.attrTest(e);return s&&(n&z.Cancel||!r)?t|R.Cancelled:s||r?n&z.End?t|R.Ended:t&R.Began?t|R.Changed:R.Began:R.Failed}}const B2=["","start","move","end","cancel"];class O2 extends Hc{constructor(e={}){super({enable:!0,event:"doubleclickdrag",pointers:1,interval:500,time:350,threshold:28,dragThreshold:1,pixelsPerScale:120,...e}),this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}getTouchAction(){return[Ws]}getEventNames(){return B2.map(e=>this.options.event+e)}process(e){const{options:t}=this;return e.pointers.length===t.pointers?e.eventType&z.Start?this._handleStart(e):e.eventType&z.Move?this._handleMove(e):e.eventType&z.Cancel?this._handleEnd(e,!0):e.eventType&z.End?this._handleEnd(e,!1):R.Failed:(this.reset(),R.Failed)}reset(){this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}emit(e){var t;if(e){if(this.state===R.Began){if(!((t=this._drag)!=null&&t.active)||this._emittedStart)return;this._emittedStart=!0,this.manager.emit(`${this.options.event}start`,e),this.manager.emit(this.options.event,e);return}if(this.state===R.Changed){if(!this._emittedStart)return;this.manager.emit(`${this.options.event}move`,e),this.manager.emit(this.options.event,e);return}if(this.state===R.Ended){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}end`,e),this._emittedStart=!1;return}if(this.state===R.Cancelled){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}cancel`,e),this._emittedStart=!1}}}_handleStart(e){const t=this._getPointerId(e);return this._lastTap&&this._isTapMatch(e,this._lastTap)?(this._tapStart=null,this._lastTap=null,this._drag={startCenter:e.center,pointerId:t,active:!1},this._emittedStart=!1,R.Began):(this._tapStart={center:e.center,timeStamp:e.timeStamp,pointerId:t},this._lastTap=null,this._drag=null,this._emittedStart=!1,R.Failed)}_handleMove(e){if(!this._drag||!this._isSamePointer(e,this._drag.pointerId))return R.Failed;const t=this._drag.startCenter.y-e.center.y;return!this._drag.active&&Math.abs(t)<this.options.dragThreshold?R.Began:(this._drag.active=!0,e.scale=Math.pow(2,t/this.options.pixelsPerScale),this._emittedStart?R.Changed:R.Began)}_handleEnd(e,t){if(this._drag&&this._isSamePointer(e,this._drag.pointerId)){const{active:n,startCenter:s}=this._drag;if(this._drag=null,this._tapStart=null,this._lastTap=null,!n)return this._emittedStart=!1,R.Failed;const r=s.y-e.center.y;return e.scale=Math.pow(2,r/this.options.pixelsPerScale),t?R.Cancelled:R.Ended}return!this._tapStart||!this._isSamePointer(e,this._tapStart.pointerId)?(t&&this.reset(),R.Failed):(this._isValidTap(e)?this._lastTap={center:e.center,timeStamp:e.timeStamp,pointerId:this._tapStart.pointerId}:this._lastTap=null,this._tapStart=null,R.Failed)}_isTapMatch(e,t){return e.timeStamp-t.timeStamp<=this.options.interval&&Vc(e.center,t.center)<=this.options.threshold}_isValidTap(e){return e.deltaTime<=this.options.time&&e.distance<=this.options.threshold}_getPointerId(e){return"pointerId"in e.srcEvent?e.srcEvent.pointerId:null}_isSamePointer(e,t){return t===null||this._getPointerId(e)===t}}class Ou extends Hc{constructor(e={}){super({enable:!0,event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10,...e}),this.pTime=null,this.pCenter=null,this._timer=null,this._input=null,this.count=0}getTouchAction(){return[Ws]}process(e){const{options:t}=this,n=e.pointers.length===t.pointers,s=e.distance<t.threshold,r=e.deltaTime<t.time;if(this.reset(),e.eventType&z.Start&&this.count===0)return this.failTimeout();if(s&&r&&n){if(e.eventType!==z.End)return this.failTimeout();const o=this.pTime?e.timeStamp-this.pTime<t.interval:!0,a=!this.pCenter||Vc(this.pCenter,e.center)<t.posThreshold;if(this.pTime=e.timeStamp,this.pCenter=e.center,!a||!o?this.count=1:this.count+=1,this._input=e,this.count%t.taps===0)return this.hasRequireFailures()?(this._timer=setTimeout(()=>{this.state=R.Recognized,this.tryEmit(this._input)},t.interval),R.Began):R.Recognized}return R.Failed}failTimeout(){return this._timer=setTimeout(()=>{this.state=R.Failed},this.options.interval),R.Failed}reset(){clearTimeout(this._timer)}emit(e){this.state===R.Recognized&&(e.tapCount=this.count,this.manager.emit(this.options.event,e))}}class eg extends R2{constructor(){super(...arguments),this.wheelSession=null,this.wheelSessionUnsubscribe=null,this.handleWheelSessionEvent=e=>{e.device==="trackpad"&&this.handleTrackpadEvent(e)}}set(e){var s;const{wheelSession:t,...n}=e;return t&&t!==this.wheelSession&&((s=this.wheelSessionUnsubscribe)==null||s.call(this),this.wheelSessionUnsubscribe=null,this.wheelSession=t),super.set(n),this.updateWheelSessionSubscription(),this}getTrackpadInput(e,t={}){const{srcEvent:n}=e,s=t.deltaX??e.deltaX,r=t.deltaY??e.deltaY,o=Wc(s,r),a=Math.sqrt(e.deltaX*e.deltaX+e.deltaY*e.deltaY),c=n;return{pointers:[c,c],changedPointers:[c,c],pointerType:"trackpad",srcEvent:c,eventType:e.eventType,timeStamp:e.timeStamp,deltaTime:e.deltaTime,center:e.center,deltaX:s,deltaY:r,angle:Math.atan2(r,s)*180/Math.PI,distance:Math.sqrt(s*s+r*r),distancePerPointer:[a,a],movementDeltaTime:e.deltaTime,scale:1,rotation:0,direction:o,offsetDirection:o,velocity:e.velocity,velocityX:e.velocityX,velocityY:e.velocityY,overallVelocity:e.overallVelocity,overallVelocityX:e.overallVelocityX,overallVelocityY:e.overallVelocityY,maxPointers:2,target:n.target||this.manager.element,additionalEvent:"",...t}}updateWheelSessionSubscription(){const e=!!(this.wheelSession&&this.options.enable&&this.options.trackpad&&this.options.pointers===2);e&&!this.wheelSessionUnsubscribe?this.wheelSessionUnsubscribe=this.wheelSession.on(this.handleWheelSessionEvent):!e&&this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe(),this.wheelSessionUnsubscribe=null)}}const k2=["","start","move","end","cancel","up","down","left","right"];class ku extends eg{constructor(e={}){super({enable:!0,pointers:1,event:"pan",threshold:10,direction:ce.All,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1,this.pX=null,this.pY=null}getTouchAction(){const{options:{direction:e}}=this,t=[];return e&ce.Horizontal&&t.push(Oa),e&ce.Vertical&&t.push(Ba),t}getEventNames(){return k2.map(e=>this.options.event+e)}directionTest(e){const{options:t}=this;let n=!0,{distance:s}=e,{direction:r}=e;const o=e.deltaX,a=e.deltaY;return r&t.direction||(t.direction&ce.Horizontal?(r=o===0?ce.None:o<0?ce.Left:ce.Right,n=o!==this.pX,s=Math.abs(e.deltaX)):(r=a===0?ce.None:a<0?ce.Up:ce.Down,n=a!==this.pY,s=Math.abs(e.deltaY))),e.direction=r,n&&s>t.threshold&&!!(r&t.direction)}attrTest(e){var s;const t=!!(this.state&R.Began),n=!((s=this.options.coherent)!=null&&s.length&&e.eventType&(z.End|z.Cancel));return super.attrTest(e)&&(t||n&&this.coherentTest(e)&&this.directionTest(e))}emit(e){this.pX=e.deltaX,this.pY=e.deltaY;const t=ce[e.direction].toLowerCase();t&&(e.additionalEvent=this.options.event+t),super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=!e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(R.Recognized|R.Cancelled|R.Failed)&&(this.state=R.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:-e.deltaX,deltaY:-e.deltaY,velocity:-e.velocity,velocityX:-e.velocityX,velocityY:-e.velocityY,overallVelocity:-e.overallVelocity,overallVelocityX:-e.overallVelocityX,overallVelocityY:-e.overallVelocityY})),e.isFinal&&(this.trackpadGesture=!1))}}const D2=["","start","move","end","cancel","in","out"];class $2 extends eg{constructor(e={}){super({enable:!0,event:"pinch",threshold:0,pointers:2,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1}getTouchAction(){return[bs]}getEventNames(){return D2.map(e=>this.options.event+e)}attrTest(e){var r;const t=!!((r=this.options.coherent)!=null&&r.length),n=!!(this.state&R.Began),s=!(t&&e.eventType&(z.End|z.Cancel));return super.attrTest(e)&&(n||s&&(t?this.coherentTest(e):Math.abs(e.scale-1)>this.options.threshold))}emit(e){if(e.scale!==1){const t=e.scale<1?"in":"out";e.additionalEvent=this.options.event+t}super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(R.Recognized|R.Cancelled|R.Failed)&&(this.state=R.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:0,deltaY:0,velocity:0,velocityX:0,velocityY:0,overallVelocity:0,overallVelocityX:0,overallVelocityY:0,scale:Math.exp(-e.deltaY/100)})),e.isFinal&&(this.trackpadGesture=!1))}}class Ir{constructor(e,t,n){this.element=e,this.callback=t,this.options=n}listen(e,t){t?this.element.addEventListener(e,this.handleEvent,{passive:!1}):this.element.removeEventListener(e,this.handleEvent)}}const F2=typeof navigator<"u"&&navigator.userAgent?navigator.userAgent.toLowerCase():"",N2=F2.indexOf("firefox")!==-1,U2=40,z2=.25;class G2 extends Ir{constructor(e,t,n){var s;n.enable=n.enable??!1,super(e,t,n),this.handleEvent=r=>{var a;if(!this.options.enable)return;let o=r.deltaY;globalThis.WheelEvent&&(N2&&r.deltaMode===globalThis.WheelEvent.DOM_DELTA_PIXEL&&(o/=globalThis.devicePixelRatio),r.deltaMode===globalThis.WheelEvent.DOM_DELTA_LINE&&(o*=U2)),r.shiftKey&&o&&(o=o*z2),this.callback({type:"wheel",center:{x:r.clientX,y:r.clientY},delta:-o,device:((a=this.options.wheelSession)==null?void 0:a.device)??"unknown",srcEvent:r,pointerType:"mouse",target:r.target})},n.enable&&(this.wheelSessionUnsubscribe=(s=this.options.wheelSession)==null?void 0:s.on(()=>{}),this.listen("wheel",!0))}destroy(){var e;this.listen("wheel",!1),(e=this.wheelSessionUnsubscribe)==null||e.call(this),this.wheelSessionUnsubscribe=void 0}enableEventType(e,t){var n,s;e==="wheel"&&this.options.enable!==t&&(this.options.enable=t,t&&!this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe=(n=this.options.wheelSession)==null?void 0:n.on(()=>{})),this.listen("wheel",t),t||((s=this.wheelSessionUnsubscribe)==null||s.call(this),this.wheelSessionUnsubscribe=void 0))}}const j2=4.000244140625,Du=40,V2=0,W2=1,H2=40,$u=40,q2=120,Y2={classificationDelay:32,endDelay:80};class X2{constructor(e,t={}){var n;this.subscriptions=new Map,this.session=null,this.classificationTimer=null,this.endTimer=null,this.pressedControlKeys=new Set,this.listeningForControlKeys=!1,this.handleEvent=s=>{if(!this.hasSubscribers)return"unknown";const r=K2(s,this.pressedControlKeys.size>0);let o=this.session;if(o&&r.timeStamp-o.lastTimeStamp>=this.options.endDelay){if(this.end(),!this.hasSubscribers)return"unknown";o=null}o?(this.scheduleEnd(),this.addSample(o,r)):(o=this.startPendingSession(r),this.scheduleEnd());let{device:a}=o;return a==="unknown"&&(a=ho(o.samples,!1),a!=="unknown"&&this.begin(o,a)),a},this.finishClassification=()=>{if(this.classificationTimer=null,!this.session||this.session.device!=="unknown")return;const s=this.session,r=ho(s.samples,!0);this.begin(s,r==="unknown"?"mouse":r)},this.end=()=>{if(!this.session)return;if(this.session.device==="unknown"){const r=this.session,o=ho(r.samples,!0);this.begin(r,o==="unknown"?"mouse":o)}if(!this.session)return;const s=this.session;this.emit(z.End,s.lastEvent),this.reset()},this.handleKeyDown=s=>{s.key==="Control"&&this.pressedControlKeys.add(s.code||s.key)},this.handleKeyUp=s=>{s.key==="Control"&&(s.code?this.pressedControlKeys.delete(s.code):this.pressedControlKeys.clear())},this.handleWindowBlur=()=>{this.pressedControlKeys.clear()},this.element=e,this.options={...Y2,...t},(n=this.element)==null||n.addEventListener("wheel",this.handleEvent,{passive:!0})}get hasSubscribers(){return this.subscriptions.size>0}get device(){var e;return((e=this.session)==null?void 0:e.device)??"unknown"}on(e){const t={listener:e};return this.subscriptions.set(e,t),this.updateControlKeyEventListeners(),()=>{this.subscriptions.get(e)===t&&this.off(e)}}off(e){this.subscriptions.delete(e),this.updateControlKeyEventListeners(),this.hasSubscribers||this.reset()}cancel(){const e=this.session;e&&e.device!=="unknown"&&this.emit(z.Cancel,e.lastEvent),this.reset()}destroy(){var e;this.cancel(),this.subscriptions.clear(),this.updateControlKeyEventListeners(),(e=this.element)==null||e.removeEventListener("wheel",this.handleEvent)}startPendingSession(e){const t={samples:[e],device:"unknown",firstTimeStamp:e.timeStamp,lastTimeStamp:e.timeStamp,totalDeltaX:e.deltaX,totalDeltaY:e.deltaY,velocityX:0,velocityY:0,lastEvent:e.event};return this.session=t,this.classificationTimer=globalThis.setTimeout(this.finishClassification,this.options.classificationDelay),t}addSample(e,t){if(e.samples.push(t),e.lastTimeStamp=t.timeStamp,e.lastEvent=t.event,e.totalDeltaX+=t.deltaX,e.totalDeltaY+=t.deltaY,e.device!=="unknown"){const n=e.samples[e.samples.length-2],s=t.timeStamp-n.timeStamp;e.velocityX=s>0?t.deltaX/s:0,e.velocityY=s>0?t.deltaY/s:0,this.emit(z.Move,t.event,{velocityX:e.velocityX,velocityY:e.velocityY})}}begin(e,t){e.device=t,this.clearClassificationTimer(),this.emit(z.Start,e.samples[0].event);const n=e.lastTimeStamp-e.firstTimeStamp;e.velocityX=n>0?e.totalDeltaX/n:0,e.velocityY=n>0?e.totalDeltaY/n:0,this.emit(z.Move,e.lastEvent,{velocityX:e.velocityX,velocityY:e.velocityY})}scheduleEnd(){this.clearEndTimer(),this.endTimer=globalThis.setTimeout(this.end,this.options.endDelay)}emit(e,t,n){const s=this.session;if(!s||s.device==="unknown")return;const r=e===z.Start,o=e===z.End||e===z.Cancel,a=r?s.firstTimeStamp:s.lastTimeStamp,c=r?0:Math.max(0,a-s.firstTimeStamp),l=r?0:s.totalDeltaX,u=r?0:s.totalDeltaY,f=c>0?l/c:0,d=c>0?u/c:0,g=r?0:(n==null?void 0:n.velocityX)??s.velocityX,p=r?0:(n==null?void 0:n.velocityY)??s.velocityY,m={eventType:e,device:s.device,srcEvent:t,timeStamp:a,center:{x:t.clientX,y:t.clientY},deltaX:l,deltaY:u,deltaTime:c,velocity:Math.abs(g)>Math.abs(p)?g:p,velocityX:g,velocityY:p,overallVelocity:Math.abs(f)>Math.abs(d)?f:d,overallVelocityX:f,overallVelocityY:d,isFirst:r,isFinal:o};for(const{listener:b}of[...this.subscriptions.values()])b(m)}reset(){this.clearClassificationTimer(),this.clearEndTimer(),this.session=null}clearClassificationTimer(){this.classificationTimer!==null&&(globalThis.clearTimeout(this.classificationTimer),this.classificationTimer=null)}clearEndTimer(){this.endTimer!==null&&(globalThis.clearTimeout(this.endTimer),this.endTimer=null)}updateControlKeyEventListeners(){const e=this.hasSubscribers,t=Z2();!t||e===this.listeningForControlKeys||(this.listeningForControlKeys=e,e?(t.addEventListener("keydown",this.handleKeyDown,!0),t.addEventListener("keyup",this.handleKeyUp,!0),t.addEventListener("blur",this.handleWindowBlur)):(t.removeEventListener("keydown",this.handleKeyDown,!0),t.removeEventListener("keyup",this.handleKeyUp,!0),t.removeEventListener("blur",this.handleWindowBlur),this.pressedControlKeys.clear()))}}function Z2(){var i;return typeof window<"u"?window:(i=globalThis.document)==null?void 0:i.defaultView}function K2(i,e){let t=i.deltaX,n=i.deltaY;return i.deltaMode===W2&&(t*=Du,n*=Du),{event:i,timeStamp:i.timeStamp,deltaX:t,deltaY:n,isControlKeyDown:e}}function ho(i,e){return i.some(({event:t,isControlKeyDown:n})=>t.ctrlKey&&!n)?"trackpad":i.some(({event:t})=>t.deltaMode!==V2)||i.some(Q2)||i.every(({event:t})=>{const n=t.wheelDelta;return n!==void 0&&Math.abs(n)%40===0})?"mouse":i.some(({deltaX:t})=>t!==0)||i.length>1&&J2(i)?"trackpad":e?"mouse":"unknown"}function Q2({event:i,deltaX:e,deltaY:t}){if(e!==0||t===0)return!1;const n=Math.abs(t/j2);if(Number.isInteger(n))return!0;const s=i.wheelDelta;return typeof s=="number"&&s!==0&&s%q2===0}function J2(i){for(let e=0;e<i.length;e++){const t=i[e];if(Math.abs(t.deltaX)>$u||Math.abs(t.deltaY)>$u||e>0&&t.timeStamp-i[e-1].timeStamp>H2)return!1}return!0}const Fu=["mousedown","mousemove","mouseup","mouseover","mouseout","mouseenter","mouseleave"];class eP extends Ir{constructor(e,t,n){super(e,t,{enable:!0,...n}),this.handleEvent=r=>{this.handleOverEvent(r),this.handleOutEvent(r),this.handleEnterEvent(r),this.handleLeaveEvent(r),this.handleMoveEvent(r)},this.pressed=!1;const{enable:s=!1}=this.options;this.enableMoveEvent=s,this.enableLeaveEvent=s,this.enableEnterEvent=s,this.enableOutEvent=s,this.enableOverEvent=s,s&&Fu.forEach(r=>this.listen(r,!0))}destroy(){Fu.forEach(e=>this.listen(e,!1))}enableEventType(e,t){switch(e){case"pointermove":this.enableMoveEvent!==t&&(this.enableMoveEvent=t,this.listen("mousedown",t),this.listen("mousemove",t),this.listen("mouseup",t));break;case"pointerover":this.enableOverEvent!==t&&(this.enableOverEvent=t,this.listen("mouseover",t));break;case"pointerout":this.enableOutEvent!==t&&(this.enableOutEvent=t,this.listen("mouseout",t));break;case"pointerenter":this.enableEnterEvent!==t&&(this.enableEnterEvent=t,this.listen("mouseenter",t));break;case"pointerleave":this.enableLeaveEvent!==t&&(this.enableLeaveEvent=t,this.listen("mouseleave",t));break}}handleOverEvent(e){this.enableOverEvent&&e.type==="mouseover"&&this._emit("pointerover",e)}handleOutEvent(e){this.enableOutEvent&&e.type==="mouseout"&&this._emit("pointerout",e)}handleEnterEvent(e){this.enableEnterEvent&&e.type==="mouseenter"&&this._emit("pointerenter",e)}handleLeaveEvent(e){this.enableLeaveEvent&&e.type==="mouseleave"&&this._emit("pointerleave",e)}handleMoveEvent(e){if(this.enableMoveEvent)switch(e.type){case"mousedown":e.button>=0&&(this.pressed=!0);break;case"mousemove":e.buttons===0&&(this.pressed=!1),this.pressed||this._emit("pointermove",e);break;case"mouseup":this.pressed=!1;break}}_emit(e,t){this.callback({type:e,center:{x:t.clientX,y:t.clientY},srcEvent:t,pointerType:"mouse",target:t.target})}}const Nu=["keydown","keyup"];class tP extends Ir{constructor(e,t,n){super(e,t,{enable:!0,tabIndex:0,...n}),this.handleEvent=r=>{const o=r.target||r.srcElement;o.tagName==="INPUT"&&o.type==="text"||o.tagName==="TEXTAREA"||(this.enableDownEvent&&r.type==="keydown"&&this.callback({type:"keydown",srcEvent:r,key:r.key,target:r.target}),this.enableUpEvent&&r.type==="keyup"&&this.callback({type:"keyup",srcEvent:r,key:r.key,target:r.target}))};const{enable:s=!1}=this.options;this.enableDownEvent=s,this.enableUpEvent=s,e.tabIndex=this.options.tabIndex,e.style.outline="none",s&&Nu.forEach(r=>this.listen(r,!0))}destroy(){Nu.forEach(e=>this.listen(e,!1))}enableEventType(e,t){e==="keydown"&&this.enableDownEvent!==t&&(this.enableDownEvent=t,this.listen(e,t)),e==="keyup"&&this.enableUpEvent!==t&&(this.enableUpEvent=t,this.listen(e,t))}}class iP extends Ir{constructor(e,t,n){n.enable=n.enable??!1,super(e,t,n),this.handleEvent=s=>{this.options.enable&&this.callback({type:"contextmenu",center:{x:s.clientX,y:s.clientY},srcEvent:s,pointerType:"mouse",target:s.target})},n.enable&&this.listen("contextmenu",!0)}destroy(){this.listen("contextmenu",!1)}enableEventType(e,t){e==="contextmenu"&&this.options.enable!==t&&(this.options.enable=t,this.listen("contextmenu",t))}}const Uu=1,$a=2,zu=4,nP={pointerdown:Uu,pointermove:$a,pointerup:zu,mousedown:Uu,mousemove:$a,mouseup:zu},sP=0,rP=1,oP=2,aP=1,cP=2,lP=4;function uP(i){const e=nP[i.srcEvent.type];if(!e)return null;const{buttons:t,button:n}=i.srcEvent;let s=!1,r=!1,o=!1;return e===$a?(s=!!(t&aP),r=!!(t&lP),o=!!(t&cP)):(s=n===sP,r=n===rP,o=n===oP),{leftButton:s,middleButton:r,rightButton:o}}function fP(i,e){const t=i.center;if(!t)return null;const n=e.getBoundingClientRect(),s=n.width/e.offsetWidth||1,r=n.height/e.offsetHeight||1,o={x:(t.x-n.left-e.clientLeft)/s,y:(t.y-n.top-e.clientTop)/r};return{center:t,offsetCenter:o}}const dP={srcElement:"root",priority:0};class hP{constructor(e,t){this.handleEvent=n=>{if(this.isEmpty())return;const s=this._normalizeEvent(n);let r=n.srcEvent.target;for(;r&&r!==s.rootElement;){if(this._emit(s,r),s.handled)return;r=r.parentNode}this._emit(s,"root")},this.eventManager=e,this.recognizerName=t,this.handlers=[],this.handlersByElement=new Map,this._active=!1}isEmpty(){return!this._active}add(e,t,n,s=!1,r=!1){const{handlers:o,handlersByElement:a}=this,c={...dP,...n};let l=a.get(c.srcElement);l||(l=[],a.set(c.srcElement,l));const u={type:e,handler:t,srcElement:c.srcElement,priority:c.priority};s&&(u.once=!0),r&&(u.passive=!0),o.push(u),this._active=this._active||!u.passive;let f=l.length-1;for(;f>=0&&!(l[f].priority>=u.priority);)f--;l.splice(f+1,0,u)}remove(e,t){const{handlers:n,handlersByElement:s}=this;for(let r=n.length-1;r>=0;r--){const o=n[r];if(o.type===e&&o.handler===t){n.splice(r,1);const a=s.get(o.srcElement);a.splice(a.indexOf(o),1),a.length===0&&s.delete(o.srcElement)}}this._active=n.some(r=>!r.passive)}_emit(e,t){const n=this.handlersByElement.get(t);if(n){let s=!1;const r=()=>{e.handled=!0},o=()=>{e.handled=!0,s=!0},a=[];for(let c=0;c<n.length;c++){const{type:l,handler:u,once:f}=n[c];if(u({...e,type:l,stopPropagation:r,stopImmediatePropagation:o}),f&&a.push(n[c]),s)break}for(let c=0;c<a.length;c++){const{type:l,handler:u}=a[c];this.remove(l,u)}}}_normalizeEvent(e){const t=this.eventManager.getElement();return{...e,...uP(e),...fP(e,t),preventDefault:()=>{e.srcEvent.preventDefault()},stopImmediatePropagation:null,stopPropagation:null,handled:!1,rootElement:t}}}function gP(i){if("recognizer"in i)return i;let e;const t=Array.isArray(i)?[...i]:[i];if(typeof t[0]=="function"){const n=t.shift(),s=t.shift()||{};e=new n(s)}else e=t.shift();return{recognizer:e,recognizeWith:typeof t[0]=="string"?[t[0]]:t[0],requireFailure:typeof t[1]=="string"?[t[1]]:t[1]}}class pP{constructor(e=null,t={}){if(this._onBasicInput=n=>{this.manager.emit(n.srcEvent.type,n)},this._onOtherEvent=n=>{this.manager.emit(n.type,n)},this.options={recognizers:[],events:{},touchAction:"compute",tabIndex:0,cssProps:{},...t},this.events=new Map,this.element=e,this.wheelSession=new X2(e),!!e){this.manager=new L2(e,this.options);for(const n of this.options.recognizers){const{recognizer:s,recognizeWith:r,requireFailure:o}=gP(n);this.manager.add(s),r&&s.recognizeWith(r),o&&s.requireFailure(o)}this.manager.on("hammer.input",this._onBasicInput),this.wheelInput=new G2(e,this._onOtherEvent,{enable:!1,wheelSession:this.wheelSession}),this.moveInput=new eP(e,this._onOtherEvent,{enable:!1}),this.keyInput=new tP(e,this._onOtherEvent,{enable:!1,tabIndex:t.tabIndex}),this.contextmenuInput=new iP(e,this._onOtherEvent,{enable:!1}),this.on(this.options.events)}}getElement(){return this.element}destroy(){if(!this.element){this.wheelSession.destroy();return}this.wheelInput.destroy(),this.wheelSession.destroy(),this.moveInput.destroy(),this.keyInput.destroy(),this.contextmenuInput.destroy(),this.manager.destroy()}on(e,t,n){this._addEventHandler(e,t,n,!1)}once(e,t,n){this._addEventHandler(e,t,n,!0)}watch(e,t,n){this._addEventHandler(e,t,n,!1,!0)}off(e,t){this._removeEventHandler(e,t)}emit(e){var t;(t=this.manager)==null||t.emit(e.type,e)}_toggleRecognizer(e,t){var r,o,a,c;const{manager:n}=this;if(!n)return;const s=n.get(e);s&&(s.set({enable:t,wheelSession:this.wheelSession}),n.touchAction.update()),(r=this.wheelInput)==null||r.enableEventType(e,t),(o=this.moveInput)==null||o.enableEventType(e,t),(a=this.keyInput)==null||a.enableEventType(e,t),(c=this.contextmenuInput)==null||c.enableEventType(e,t)}_addEventHandler(e,t,n,s,r){if(typeof e!="string"){n=t;for(const[l,u]of Object.entries(e))this._addEventHandler(l,u,n,s,r);return}const{manager:o,events:a}=this;if(!o)return;let c=a.get(e);if(!c){const l=this._getRecognizerName(e)||e;c=new hP(this,l),a.set(e,c),o&&o.on(e,c.handleEvent)}c.add(e,t,n,s,r),c.isEmpty()||this._toggleRecognizer(c.recognizerName,!0)}_removeEventHandler(e,t){if(typeof e!="string"){for(const[r,o]of Object.entries(e))this._removeEventHandler(r,o);return}const{events:n}=this,s=n.get(e);if(s&&(s.remove(e,t),s.isEmpty())){const{recognizerName:r}=s;let o=!1;for(const a of n.values())if(a.recognizerName===r&&!a.isEmpty()){o=!0;break}o||this._toggleRecognizer(r,!1)}}_getRecognizerName(e){var t;return(t=this.manager.recognizers.find(n=>n.getEventNames().includes(e)))==null?void 0:t.options.event}}const _e={WEB_MERCATOR:1,GLOBE:2,WEB_MERCATOR_AUTO_OFFSET:4,IDENTITY:0},Ft={common:0,meters:1,pixels:2},ys={click:"onClick",dblclick:"onClick",panstart:"onDragStart",panmove:"onDrag",panend:"onDragEnd"},Gu={multipan:[ku,{threshold:10,pointers:2,trackpad:!0}],pinch:[$2,{trackpad:!0},null,["multipan"]],pan:[ku,{threshold:1},["pinch"],["multipan"]],dblclick:[Ou,{event:"dblclick",taps:2,enable:!1}],dblclickdrag:[O2,{event:"dblclickdrag",enable:!1},["dblclick"],null],click:[Ou,{event:"click"},["dblclickdrag"],["dblclick","dblclickdrag"]]};function mP(i,e){if(i===e)return!0;if(Array.isArray(i)){const t=i.length;if(!e||e.length!==t)return!1;for(let n=0;n<t;n++)if(i[n]!==e[n])return!1;return!0}return!1}function zn(i){let e={},t;return n=>{for(const s in n)if(!mP(n[s],e[s])){t=i(n),e=n;break}return t}}const ju=[0,0,0,0],bP=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],tg=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],yP=[0,0,0],ig=[0,0,0],_P={default:-1,cartesian:0,lnglat:1,"meter-offsets":2,"lnglat-offsets":3};function Rr(i){const e=_P[i];if(e===void 0)throw new Error(`Invalid coordinateSystem: ${i}`);return e}const vP=zn(PP);function ng(i,e,t=ig){t.length<3&&(t=[t[0],t[1],0]);let n=t,s,r=!0;switch(e==="lnglat-offsets"||e==="meter-offsets"?s=t:s=i.isGeospatial?[Math.fround(i.longitude),Math.fround(i.latitude),0]:null,i.projectionMode){case _e.WEB_MERCATOR:e==="lnglat"?(s=[0,0,0],r=!1):e==="cartesian"&&(r=!1,s=i.unprojectPosition([Math.fround(i.center[0]),Math.fround(i.center[1]),0]));break;case _e.WEB_MERCATOR_AUTO_OFFSET:e==="lnglat"?n=s:e==="cartesian"&&(n=[Math.fround(i.center[0]),Math.fround(i.center[1]),0],s=i.unprojectPosition(n),n[0]-=t[0],n[1]-=t[1],n[2]-=t[2]);break;case _e.IDENTITY:n=i.position.map(Math.fround),n[2]=n[2]||0;break;case _e.GLOBE:r=!1,s=null;break;default:r=!1}return{geospatialOrigin:s,shaderCoordinateOrigin:n,offsetMode:r}}function wP(i,e,t){const{viewMatrixUncentered:n,projectionMatrix:s}=i;let{viewMatrix:r,viewProjectionMatrix:o}=i,a=ju,c=ju,l=i.cameraPosition;const{geospatialOrigin:u,shaderCoordinateOrigin:f,offsetMode:d}=ng(i,e,t);return d&&(c=i.projectPosition(u||f),l=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],c[3]=1,a=Ri([],c,o),r=n||r,o=Rt([],s,r),o=Rt([],o,bP)),{viewMatrix:r,viewProjectionMatrix:o,projectionCenter:a,originCommon:c,cameraPosCommon:l,shaderCoordinateOrigin:f,geospatialOrigin:u}}function xP({viewport:i,devicePixelRatio:e=1,modelMatrix:t=null,coordinateSystem:n="default",coordinateOrigin:s=ig,autoWrapLongitude:r=!1}){n==="default"&&(n=i.isGeospatial?"lnglat":"cartesian");const o=vP({viewport:i,devicePixelRatio:e,coordinateSystem:n,coordinateOrigin:s});return o.wrapLongitude=r,o.modelMatrix=t||tg,o}function PP({viewport:i,devicePixelRatio:e,coordinateSystem:t,coordinateOrigin:n}){const{projectionCenter:s,viewProjectionMatrix:r,originCommon:o,cameraPosCommon:a,shaderCoordinateOrigin:c,geospatialOrigin:l}=wP(i,t,n),u=i.getDistanceScales(),f=[i.width*e,i.height*e],d=Ri([],[0,0,-i.focalDistance,1],i.projectionMatrix)[3]||1,g={coordinateSystem:Rr(t),projectionMode:i.projectionMode,coordinateOrigin:c,commonOrigin:o.slice(0,3),center:s,pseudoMeters:!!i._pseudoMeters,viewportSize:f,devicePixelRatio:e,focalDistance:d,commonUnitsPerMeter:u.unitsPerMeter,commonUnitsPerWorldUnit:u.unitsPerMeter,commonUnitsPerWorldUnit2:yP,scale:i.scale,wrapLongitude:!1,viewProjectionMatrix:r,modelMatrix:tg,cameraPosition:a};if(l){const p=i.getDistanceScales(l);switch(t){case"meter-offsets":g.commonUnitsPerWorldUnit=p.unitsPerMeter,g.commonUnitsPerWorldUnit2=p.unitsPerMeter2;break;case"lnglat":case"lnglat-offsets":i._pseudoMeters||(g.commonUnitsPerMeter=p.unitsPerMeter),g.commonUnitsPerWorldUnit=p.unitsPerDegree,g.commonUnitsPerWorldUnit2=p.unitsPerDegree2;break;case"cartesian":g.commonUnitsPerWorldUnit=[1,1,p.unitsPerMeter[2]],g.commonUnitsPerWorldUnit2=[0,0,p.unitsPerMeter2[2]];break}}if(i.projectionMode===_e.GLOBE&&t==="meter-offsets"){const b=n[0]*Math.PI/180,v=n[1]*Math.PI/180,_=Math.cos(v),y=((n[2]||0)/6370972+1)*256;g.commonOrigin=[Math.sin(b)*_*y,-Math.cos(b)*_*y,Math.sin(v)*y]}return g}const EP=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],SP=EP.map(i=>`const COORDINATE_SYSTEM_${i.toUpperCase().replaceAll("-","_")}: i32 = ${Rr(i)};`).join(""),TP=Object.keys(_e).map(i=>`const PROJECTION_MODE_${i}: i32 = ${_e[i]};`).join(""),LP=Object.keys(Ft).map(i=>`const UNIT_${i.toUpperCase()}: i32 = ${Ft[i]};`).join(""),AP=`${SP}
${TP}
${LP}

const TILE_SIZE: f32 = 512.0;
const PI: f32 = 3.1415926536;
const WORLD_SCALE: f32 = TILE_SIZE / (PI * 2.0);
const ZERO_64_LOW: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);
const EARTH_RADIUS: f32 = 6370972.0; // meters
const GLOBE_RADIUS: f32 = 256.0;

// -----------------------------------------------------------------------------
// Uniform block (converted from GLSL uniform block)
// -----------------------------------------------------------------------------
struct ProjectUniforms {
  wrapLongitude: i32,
  coordinateSystem: i32,
  commonUnitsPerMeter: vec3<f32>,
  projectionMode: i32,
  scale: f32,
  commonUnitsPerWorldUnit: vec3<f32>,
  commonUnitsPerWorldUnit2: vec3<f32>,
  center: vec4<f32>,
  modelMatrix: mat4x4<f32>,
  viewProjectionMatrix: mat4x4<f32>,
  viewportSize: vec2<f32>,
  devicePixelRatio: f32,
  focalDistance: f32,
  cameraPosition: vec3<f32>,
  coordinateOrigin: vec3<f32>,
  commonOrigin: vec3<f32>,
  pseudoMeters: i32,
};

@group(0) @binding(auto)
var<uniform> project: ProjectUniforms;

// -----------------------------------------------------------------------------
// Geometry data shared across the project helpers.
// The active layer shader is responsible for populating this private module
// state before calling the project functions below.
// -----------------------------------------------------------------------------

// Structure to carry additional geometry data used by deck.gl filters.
struct Geometry {
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  position: vec4<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry: Geometry;
`,CP=`${AP}

// -----------------------------------------------------------------------------
// Functions
// -----------------------------------------------------------------------------

// Returns an adjustment factor for commonUnitsPerMeter
fn _project_size_at_latitude(lat: f32) -> f32 {
  let y = clamp(lat, -89.9, 89.9);
  return 1.0 / cos(radians(y));
}

// Overloaded version: scales a value in meters at a given latitude.
fn _project_size_at_latitude_m(meters: f32, lat: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * _project_size_at_latitude(lat);
}

// Computes a non-linear scale factor based on geometry.
// (Note: This function relies on "geometry" being provided.)
fn project_size() -> f32 {
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
      project.pseudoMeters == 0) {
    if (geometry.position.w == 0.0) {
      return _project_size_at_latitude(geometry.worldPosition.y);
    }
    let y: f32 = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
    let y2 = y * y;
    let y4 = y2 * y2;
    let y6 = y4 * y2;
    return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
  }
  return 1.0;
}

// Overloads to scale offsets (meters to world units)
fn project_size_float(meters: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * project_size();
}

fn project_size_vec2(meters: vec2<f32>) -> vec2<f32> {
  return meters * project.commonUnitsPerMeter.xy * project_size();
}

fn project_size_vec3(meters: vec3<f32>) -> vec3<f32> {
  return meters * project.commonUnitsPerMeter * project_size();
}

fn project_size_vec4(meters: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(meters.xyz * project.commonUnitsPerMeter, meters.w);
}

// Returns a rotation matrix aligning the z‑axis with the given up vector.
fn project_get_orientation_matrix(up: vec3<f32>) -> mat3x3<f32> {
  let uz = normalize(up);
  let ux = select(
    vec3<f32>(1.0, 0.0, 0.0),
    normalize(vec3<f32>(uz.y, -uz.x, 0.0)),
    abs(uz.z) == 1.0
  );
  let uy = cross(uz, ux);
  return mat3x3<f32>(ux, uy, uz);
}

// Since WGSL does not support "out" parameters, we return a struct.
struct RotationResult {
  needsRotation: bool,
  transform: mat3x3<f32>,
};

fn project_needs_rotation(commonPosition: vec3<f32>) -> RotationResult {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return RotationResult(true, project_get_orientation_matrix(commonPosition));
  } else {
    return RotationResult(false, mat3x3<f32>());  // identity alternative if needed
  };
}

// Projects a normal vector from the current coordinate system to world space.
fn project_normal(vector: vec3<f32>) -> vec3<f32> {
  let normal_modelspace = project.modelMatrix * vec4<f32>(vector, 0.0);
  var n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
  let rotResult = project_needs_rotation(geometry.position.xyz);
  if (rotResult.needsRotation) {
    n = rotResult.transform * n;
  }
  return n;
}

// Applies a scale offset based on y-offset (dy)
fn project_offset_(offset: vec4<f32>) -> vec4<f32> {
  let dy: f32 = offset.y;
  let commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
  return vec4<f32>(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}

// Projects lng/lat coordinates to a unit tile [0,1]
fn project_mercator_(lnglat: vec2<f32>) -> vec2<f32> {
  var x = lnglat.x;
  if (project.wrapLongitude != 0) {
    x = ((x + 180.0) % 360.0) - 180.0;
  }
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// Projects lng/lat/z coordinates for a globe projection.
fn project_globe_(lnglatz: vec3<f32>) -> vec3<f32> {
  let lambda = radians(lnglatz.x);
  let phi = radians(lnglatz.y);
  let cosPhi = cos(phi);
  let D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
  return vec3<f32>(
    sin(lambda) * cosPhi,
    -cos(lambda) * cosPhi,
    sin(phi)
  ) * D;
}

// Mercator y of project_mercator_'s latitude clamp: log(tan(PI / 4 + radians(89.9) / 2))
const MAX_MERCATOR_Y: f32 = 7.0439589847;

// Inverse of project_globe_ followed by project_mercator_, without forming lat/lng:
// Mercator y = atanh(sin(lat)) = log((D + |z|) / |xy|), which stays accurate near the poles
fn project_globe_to_mercator_(spherePos: vec3<f32>) -> vec2<f32> {
  let D = length(spherePos);
  let h = max(length(spherePos.xy), 1e-20);
  let y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
  let x = atan2(spherePos.x, -spherePos.y);
  return (vec2<f32>(x, y) + PI) * WORLD_SCALE;
}

// Flat common space (Mercator or cartesian) of a common position; identity except under GLOBE.
// WGSL has no function overloading: pass position.xyz for a vec4. See project.glsl.ts.
fn project_common_position_to_flat(commonPosition: vec3<f32>) -> vec2<f32> {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return project_globe_to_mercator_(commonPosition);
  }
  return commonPosition.xy;
}

// World copy of a flat x nearest to referenceX
fn project_wrap_flat_x_(x: f32, referenceX: f32) -> f32 {
  return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}

// Flat position in the world copy nearest to referenceX (e.g. a bounds centre); geospatial only
fn project_common_position_to_flat_wrapped(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Flat position continuous across the antimeridian under GLOBE (seam moved opposite referenceX,
// e.g. the camera); identity for flat modes. For periodic patterns.
fn project_common_position_to_flat_continuous(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Projects positions (with an optional 64-bit low part) from the input
// coordinate system to the common space.
fn project_position_vec4_f64(position: vec4<f32>, position64Low: vec3<f32>) -> vec4<f32> {
  var position_world = project.modelMatrix * position;

  // Work around for a Mac+NVIDIA bug:
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_mercator_(position_world.xy),
        _project_size_at_latitude_m(position_world.z, position_world.y),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
      position_world = vec4f(position_world.xyz + project.coordinateOrigin, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_globe_(position_world.xyz),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
      let enuMatrix = project_get_orientation_matrix(project.commonOrigin);
      let metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
      let offsetCommon = (enuMatrix * vec3<f32>(-position_world.x, -position_world.y, position_world.z)) * metersToCommon;
      return vec4<f32>(project.commonOrigin + offsetCommon, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
        return vec4<f32>(
          project_mercator_(position_world.xy) - project.commonOrigin.xy,
          project_size_float(position_world.z),
          position_world.w
        );
      }
    }
  }
  if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
      (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
       (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
        project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
    position_world = vec4f(position_world.xyz - project.coordinateOrigin, position_world.w);
  }

  return project_offset_(position_world) +
         project_offset_(project.modelMatrix * vec4<f32>(position64Low, 0.0));
}

// Overloaded versions for different input types.
fn project_position_vec4_f32(position: vec4<f32>) -> vec4<f32> {
  return project_position_vec4_f64(position, ZERO_64_LOW);
}

fn project_position_vec3_f64(position: vec3<f32>, position64Low: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), position64Low);
  return projected_position.xyz;
}

fn project_position_vec3_f32(position: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), ZERO_64_LOW);
  return projected_position.xyz;
}

fn project_position_vec2_f32(position: vec2<f32>) -> vec2<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 0.0, 1.0), ZERO_64_LOW);
  return projected_position.xy;
}

// Transforms a common space position to clip space.
fn project_common_position_to_clipspace_with_projection(position: vec4<f32>, viewProjectionMatrix: mat4x4<f32>, center: vec4<f32>) -> vec4<f32> {
  var clipPosition = viewProjectionMatrix * position + center;
  // deck.gl projection matrices use WebGL's [-w, w] depth range; WebGPU clips z to [0, w].
  clipPosition.z = (clipPosition.z + clipPosition.w) * 0.5;
  return clipPosition;
}

// Uses the project viewProjectionMatrix and center.
fn project_common_position_to_clipspace(position: vec4<f32>) -> vec4<f32> {
  return project_common_position_to_clipspace_with_projection(position, project.viewProjectionMatrix, project.center);
}

// Returns a clip space offset corresponding to a given number of screen pixels.
fn project_pixel_size_to_clipspace(pixels: vec2<f32>) -> vec2<f32> {
  let offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
  return offset * project.focalDistance;
}

fn project_meter_size_to_pixel(meters: f32) -> f32 {
  return project_size_float(meters) * project.scale;
}

fn project_unit_size_to_pixel(size: f32, unit: i32) -> f32 {
  if (unit == UNIT_METERS) {
    return project_meter_size_to_pixel(size);
  } else if (unit == UNIT_COMMON) {
    return size * project.scale;
  }
  // UNIT_PIXELS: no scaling applied.
  return size;
}

fn project_pixel_size_float(pixels: f32) -> f32 {
  return pixels / project.scale;
}

fn project_pixel_size_vec2(pixels: vec2<f32>) -> vec2<f32> {
  return pixels / project.scale;
}

// True when the globe hides commonPosition from the camera: the segment from the camera to the
// position passes through the sphere. Exact at any altitude. Always false for flat projections.
fn project_globe_is_occluded(commonPosition: vec3<f32>) -> bool {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return false;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let rayLength2 = dot(ray, ray);
  if (rayLength2 == 0.0) {
    return false;
  }
  let t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
  let closest = eye + ray * t;
  return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}

// Distance from eye along the unit direction to the first globe surface point, or fallback
fn project_globe_ray_distance_(eye: vec3<f32>, direction: vec3<f32>, fallback: f32) -> f32 {
  let b = dot(eye, direction);
  let discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
  if (discriminant < 0.0) {
    return fallback;
  }
  let distance = -b - sqrt(discriminant);
  return select(fallback, distance, distance > 0.0);
}

// Screen-space radius, in pixels, that a billboard is assumed to cover around its anchor
const GLOBE_BILLBOARD_FOOTPRINT_PIXELS: f32 = 64.0;

// Clip-space position for a billboard anchored at commonPosition. Under GLOBE the billboard is
// moved toward the camera by the amount the globe surface rises within its footprint, so the
// curve of the globe does not clip a sprite whose anchor is visible. The shift is zero where the
// surface faces the camera and grows with the grazing angle, about 1.8 km at zoom 12 with pitch
// 60, so other 3D geometry that is in front of the anchor by less than the shift no longer hides
// the sprite. Pair with project_globe_is_occluded. Identity for flat projections.
fn project_globe_billboard_clipspace(clipPosition: vec4<f32>, commonPosition: vec3<f32>) -> vec4<f32> {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return clipPosition;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let anchorDistance = length(ray);
  if (anchorDistance == 0.0) {
    return clipPosition;
  }
  let direction = ray / anchorDistance;
  // On screen, the surface is nearest toward the point of the globe below the camera
  let inward = -eye - dot(-eye, direction) * direction;
  let inwardLength = length(inward);
  if (inwardLength == 0.0) {
    return clipPosition;
  }
  // Ray through the inward edge of the footprint
  let footprint = project_pixel_size_float(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
  let edgeDirection = normalize(ray + inward / inwardLength * footprint);
  let surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
  let edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
  let shift = surfaceDistance - edgeDistance;
  if (shift <= 0.0) {
    return clipPosition;
  }
  let shiftedClip = project_common_position_to_clipspace(vec4<f32>(commonPosition - direction * shift, 1.0));
  return vec4<f32>(clipPosition.xy, shiftedClip.z / shiftedClip.w * clipPosition.w, clipPosition.w);
}
`,MP=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],IP=MP.map(i=>`const int COORDINATE_SYSTEM_${i.toUpperCase().replaceAll("-","_")} = ${Rr(i)};`).join(""),RP=Object.keys(_e).map(i=>`const int PROJECTION_MODE_${i} = ${_e[i]};`).join(""),BP=Object.keys(Ft).map(i=>`const int UNIT_${i.toUpperCase()} = ${Ft[i]};`).join(""),OP=`${IP}
${RP}
${BP}
layout(std140) uniform projectUniforms {
bool wrapLongitude;
int coordinateSystem;
vec3 commonUnitsPerMeter;
int projectionMode;
float scale;
vec3 commonUnitsPerWorldUnit;
vec3 commonUnitsPerWorldUnit2;
vec4 center;
mat4 modelMatrix;
mat4 viewProjectionMatrix;
vec2 viewportSize;
float devicePixelRatio;
float focalDistance;
vec3 cameraPosition;
vec3 coordinateOrigin;
vec3 commonOrigin;
bool pseudoMeters;
} project;
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / (PI * 2.0);
const vec3 ZERO_64_LOW = vec3(0.0);
const float EARTH_RADIUS = 6370972.0;
const float GLOBE_RADIUS = 256.0;
float project_size_at_latitude(float lat) {
float y = clamp(lat, -89.9, 89.9);
return 1.0 / cos(radians(y));
}
float project_size() {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
project.pseudoMeters == false) {
if (geometry.position.w == 0.0) {
return project_size_at_latitude(geometry.worldPosition.y);
}
float y = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
float y2 = y * y;
float y4 = y2 * y2;
float y6 = y4 * y2;
return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
}
return 1.0;
}
float project_size_at_latitude(float meters, float lat) {
return meters * project.commonUnitsPerMeter.z * project_size_at_latitude(lat);
}
float project_size(float meters) {
return meters * project.commonUnitsPerMeter.z * project_size();
}
vec2 project_size(vec2 meters) {
return meters * project.commonUnitsPerMeter.xy * project_size();
}
vec3 project_size(vec3 meters) {
return meters * project.commonUnitsPerMeter * project_size();
}
vec4 project_size(vec4 meters) {
return vec4(meters.xyz * project.commonUnitsPerMeter, meters.w);
}
mat3 project_get_orientation_matrix(vec3 up) {
vec3 uz = normalize(up);
vec3 ux = abs(uz.z) == 1.0 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(uz.y, -uz.x, 0));
vec3 uy = cross(uz, ux);
return mat3(ux, uy, uz);
}
bool project_needs_rotation(vec3 commonPosition, out mat3 transform) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
transform = project_get_orientation_matrix(commonPosition);
return true;
}
return false;
}
vec3 project_normal(vec3 vector) {
vec4 normal_modelspace = project.modelMatrix * vec4(vector, 0.0);
vec3 n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
mat3 rotation;
if (project_needs_rotation(geometry.position.xyz, rotation)) {
n = rotation * n;
}
return n;
}
vec4 project_offset_(vec4 offset) {
float dy = offset.y;
vec3 commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
return vec4(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}
vec2 project_mercator_(vec2 lnglat) {
float x = lnglat.x;
if (project.wrapLongitude) {
x = mod(x + 180., 360.0) - 180.;
}
float y = clamp(lnglat.y, -89.9, 89.9);
return vec2(
radians(x) + PI,
PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
) * WORLD_SCALE;
}
vec3 project_globe_(vec3 lnglatz) {
float lambda = radians(lnglatz.x);
float phi = radians(lnglatz.y);
float cosPhi = cos(phi);
float D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
return vec3(
sin(lambda) * cosPhi,
-cos(lambda) * cosPhi,
sin(phi)
) * D;
}
const float MAX_MERCATOR_Y = 7.0439589847;
vec2 project_globe_to_mercator_(vec3 spherePos) {
float D = length(spherePos);
float h = max(length(spherePos.xy), 1e-20);
float y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
float x = atan(spherePos.x, -spherePos.y);
return (vec2(x, y) + PI) * WORLD_SCALE;
}
vec2 project_common_position_to_flat(vec3 commonPosition) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
return project_globe_to_mercator_(commonPosition);
}
return commonPosition.xy;
}
vec2 project_common_position_to_flat(vec4 commonPosition) {
return project_common_position_to_flat(commonPosition.xyz);
}
float project_wrap_flat_x_(float x, float referenceX) {
return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}
vec2 project_common_position_to_flat_wrapped(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_wrapped(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_wrapped(commonPosition.xyz, referenceX);
}
vec2 project_common_position_to_flat_continuous(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_continuous(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_continuous(commonPosition.xyz, referenceX);
}
vec4 project_position(vec4 position, vec3 position64Low) {
vec4 position_world = project.modelMatrix * position;
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_mercator_(position_world.xy),
project_size_at_latitude(position_world.z, position_world.y),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
position_world.xyz += project.coordinateOrigin;
}
}
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_globe_(position_world.xyz),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
mat3 enuMatrix = project_get_orientation_matrix(project.commonOrigin);
float metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
vec3 offsetCommon = (enuMatrix * vec3(-position_world.xy, position_world.z)) * metersToCommon;
return vec4(project.commonOrigin + offsetCommon, position_world.w);
}
}
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
return vec4(
project_mercator_(position_world.xy) - project.commonOrigin.xy,
project_size(position_world.z),
position_world.w
);
}
}
}
if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
(project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
(project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
position_world.xyz -= project.coordinateOrigin;
}
return project_offset_(position_world) + project_offset_(project.modelMatrix * vec4(position64Low, 0.0));
}
vec4 project_position(vec4 position) {
return project_position(position, ZERO_64_LOW);
}
vec3 project_position(vec3 position, vec3 position64Low) {
vec4 projected_position = project_position(vec4(position, 1.0), position64Low);
return projected_position.xyz;
}
vec3 project_position(vec3 position) {
vec4 projected_position = project_position(vec4(position, 1.0), ZERO_64_LOW);
return projected_position.xyz;
}
vec2 project_position(vec2 position) {
vec4 projected_position = project_position(vec4(position, 0.0, 1.0), ZERO_64_LOW);
return projected_position.xy;
}
vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
return viewProjectionMatrix * position + center;
}
vec4 project_common_position_to_clipspace(vec4 position) {
return project_common_position_to_clipspace(position, project.viewProjectionMatrix, project.center);
}
vec2 project_pixel_size_to_clipspace(vec2 pixels) {
vec2 offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
return offset * project.focalDistance;
}
float project_size_to_pixel(float meters) {
return project_size(meters) * project.scale;
}
vec2 project_size_to_pixel(vec2 meters) {
return project_size(meters) * project.scale;
}
float project_size_to_pixel(float size, int unit) {
if (unit == UNIT_METERS) return project_size_to_pixel(size);
if (unit == UNIT_COMMON) return size * project.scale;
return size;
}
float project_pixel_size(float pixels) {
return pixels / project.scale;
}
vec2 project_pixel_size(vec2 pixels) {
return pixels / project.scale;
}
bool project_globe_is_occluded(vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return false;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float rayLength2 = dot(ray, ray);
if (rayLength2 == 0.0) {
return false;
}
float t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
vec3 closest = eye + ray * t;
return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}
float project_globe_ray_distance_(vec3 eye, vec3 direction, float fallback) {
float b = dot(eye, direction);
float discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
if (discriminant < 0.0) {
return fallback;
}
float distance = -b - sqrt(discriminant);
return distance > 0.0 ? distance : fallback;
}
#define GLOBE_BILLBOARD_FOOTPRINT_PIXELS 64.0
vec4 project_globe_billboard_clipspace(vec4 clipPosition, vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return clipPosition;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float anchorDistance = length(ray);
if (anchorDistance == 0.0) {
return clipPosition;
}
vec3 direction = ray / anchorDistance;
vec3 inward = -eye - dot(-eye, direction) * direction;
float inwardLength = length(inward);
if (inwardLength == 0.0) {
return clipPosition;
}
float footprint = project_pixel_size(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
vec3 edgeDirection = normalize(ray + inward / inwardLength * footprint);
float surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
float edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
float shift = surfaceDistance - edgeDistance;
if (shift <= 0.0) {
return clipPosition;
}
vec4 shiftedClip = project_common_position_to_clipspace(vec4(commonPosition - direction * shift, 1.0));
clipPosition.z = shiftedClip.z / shiftedClip.w * clipPosition.w;
return clipPosition;
}
`,kP={};function DP(i=kP){return"viewport"in i?xP(i):{}}const Br={name:"project",dependencies:[Vx,Kh],source:CP,vs:OP,getUniforms:DP,uniformTypes:{wrapLongitude:"f32",coordinateSystem:"i32",commonUnitsPerMeter:"vec3<f32>",projectionMode:"i32",scale:"f32",commonUnitsPerWorldUnit:"vec3<f32>",commonUnitsPerWorldUnit2:"vec3<f32>",center:"vec4<f32>",modelMatrix:"mat4x4<f32>",viewProjectionMatrix:"mat4x4<f32>",viewportSize:"vec2<f32>",devicePixelRatio:"f32",focalDistance:"f32",cameraPosition:"vec3<f32>",coordinateOrigin:"vec3<f32>",commonOrigin:"vec3<f32>",pseudoMeters:"f32"}},$P=`// Define a structure to hold both the clip-space position and the common position.
struct ProjectResult {
  clipPosition: vec4<f32>,
  commonPosition: vec4<f32>,
};

// This function mimics the GLSL version with the 'out' parameter by returning both values.
fn project_position_to_clipspace_and_commonspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> ProjectResult {
  // Compute the projected position.
  let projectedPosition: vec3<f32> = project_position_vec3_f64(position, position64Low);

  // Start with the provided offset.
  var finalOffset: vec3<f32> = offset;

  // Get whether a rotation is needed and the rotation matrix.
  let rotationResult = project_needs_rotation(projectedPosition);

  // If rotation is needed, update the offset.
  if (rotationResult.needsRotation) {
    finalOffset = rotationResult.transform * offset;
  }

  // Compute the common position.
  let commonPosition: vec4<f32> = vec4<f32>(projectedPosition + finalOffset, 1.0);

  // Convert to clip-space.
  let clipPosition: vec4<f32> = project_common_position_to_clipspace(commonPosition);

  return ProjectResult(clipPosition, commonPosition);
}

// A convenience overload that returns only the clip-space position.
fn project_position_to_clipspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> vec4<f32> {
  return project_position_to_clipspace_and_commonspace(position, position64Low, offset).clipPosition;
}
`,FP=`vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset, out vec4 commonPosition
) {
  vec3 projectedPosition = project_position(position, position64Low);
  mat3 rotation;
  if (project_needs_rotation(projectedPosition, rotation)) {
    // offset is specified as ENU
    // when in globe projection, rotate offset so that the ground alighs with the surface of the globe
    offset = rotation * offset;
  }
  commonPosition = vec4(projectedPosition + offset, 1.0);
  return project_common_position_to_clipspace(commonPosition);
}

vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset
) {
  vec4 commonPosition;
  return project_position_to_clipspace(position, position64Low, offset, commonPosition);
}
`,Or={name:"project32",dependencies:[Br],source:$P,vs:FP};function NP(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function pi(i,e){const t=Ri([],e,i);return Gc(t,t,1/t[3]),t}function Fa(i,e,t){return i<e?e:i>t?t:i}function UP(i){return Math.log(i)*Math.LOG2E}const sg=Math.log2||UP;function st(i,e){if(!i)throw new Error(e||"@math.gl/web-mercator: assertion failed.")}const Oe=Math.PI,rg=Oe/4,Me=Oe/180,Na=180/Oe,Pi=512,qs=4003e4,Ye=85.051129,zP=1.5;function GP(i){return sg(i)}function Nt(i){const[e,t]=i;st(Number.isFinite(e)),st(Number.isFinite(t)&&t>=-90&&t<=90,"invalid latitude");const n=e*Me,s=t*Me,r=Pi*(n+Oe)/(2*Oe),o=Pi*(Oe+Math.log(Math.tan(rg+s*.5)))/(2*Oe);return[r,o]}function Gn(i){const[e,t]=i,n=e/Pi*(2*Oe)-Oe,s=2*(Math.atan(Math.exp(t/Pi*(2*Oe)-Oe))-rg);return[n*Na,s*Na]}function jP(i){const{latitude:e}=i;st(Number.isFinite(e));const t=Math.cos(e*Me);return GP(qs*t)-9}function _s(i){const e=Math.cos(i*Me);return Pi/qs/e}function Ua(i){const{latitude:e,longitude:t,highPrecision:n=!1}=i;st(Number.isFinite(e)&&Number.isFinite(t));const s=Pi,r=Math.cos(e*Me),o=s/360,a=o/r,c=s/qs/r,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,a,c],degreesPerUnit:[1/o,1/a,1/c]};if(n){const u=Me*Math.tan(e*Me)/r,f=o*u/2,d=s/qs*u,g=d/a*c;l.unitsPerDegree2=[0,f,d],l.unitsPerMeter2=[g,0,g]}return l}function og(i,e){const[t,n,s]=i,[r,o,a]=e,{unitsPerMeter:c,unitsPerMeter2:l}=Ua({longitude:t,latitude:n,highPrecision:!0}),u=Nt(i);u[0]+=r*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);const f=Gn(u),d=(s||0)+(a||0);return Number.isFinite(s)||Number.isFinite(a)?[f[0],f[1],d]:f}function VP(i){const{height:e,pitch:t,bearing:n,altitude:s,scale:r,center:o}=i,a=NP();Vs(a,a,[0,0,-s]),Vh(a,a,-t*Me),Wh(a,a,n*Me);const c=r/e;return zc(a,a,[c,c,c]),o&&Vs(a,a,Uw([],o)),a}function WP(i){const{width:e,height:t,altitude:n,pitch:s=0,offset:r,center:o,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=i;let{fovy:u=Mn(zP)}=i;n!==void 0&&(u=Mn(n));const f=u*Me,d=s*Me,g=qc(u);let p=g;o&&(p+=o[2]*a/Math.cos(d)/t);const m=f*(.5+(r?r[1]:0)/t),b=Math.sin(m)*p/Math.sin(Fa(Math.PI/2-d-m,.01,Math.PI-.01)),v=Math.sin(d)*b+p,_=p*10,y=Math.min(v*l,_);return{fov:f,aspect:e/t,focalDistance:g,near:c,far:y}}function Mn(i){return 2*Math.atan(.5/i)*Na}function qc(i){return .5/Math.tan(.5*i*Me)}function Yc(i,e){const[t,n,s=0]=i;return st(Number.isFinite(t)&&Number.isFinite(n)&&Number.isFinite(s)),pi(e,[t,n,s,1])}function Ys(i,e,t=0){const[n,s,r]=i;if(st(Number.isFinite(n)&&Number.isFinite(s),"invalid pixel coordinate"),Number.isFinite(r))return pi(e,[n,s,r,1]);const o=pi(e,[n,s,0,1]),a=pi(e,[n,s,1,1]),c=o[2],l=a[2],u=c===l?0:((t||0)-c)/(l-c);return Fh([],o,a,u)}function HP(i){const{width:e,height:t,bounds:n,minExtent:s=0,maxZoom:r=24,offset:o=[0,0]}=i,[[a,c],[l,u]]=n,f=qP(i.padding),d=Nt([a,Fa(u,-Ye,Ye)]),g=Nt([l,Fa(c,-Ye,Ye)]),p=[Math.max(Math.abs(g[0]-d[0]),s),Math.max(Math.abs(g[1]-d[1]),s)],m=[e-f.left-f.right-Math.abs(o[0])*2,t-f.top-f.bottom-Math.abs(o[1])*2];st(m[0]>0&&m[1]>0);const b=m[0]/p[0],v=m[1]/p[1],_=(f.right-f.left)/2/b,y=(f.top-f.bottom)/2/v,w=[(g[0]+d[0])/2+_,(g[1]+d[1])/2+y],x=Gn(w),P=Math.min(r,sg(Math.abs(Math.min(b,v))));return st(Number.isFinite(P)),{longitude:x[0],latitude:x[1],zoom:P}}function qP(i=0){return typeof i=="number"?{top:i,bottom:i,left:i,right:i}:(st(Number.isFinite(i.top)&&Number.isFinite(i.bottom)&&Number.isFinite(i.left)&&Number.isFinite(i.right)),i)}const Vu=Math.PI/180;function YP(i,e=0){const{width:t,height:n,unproject:s}=i,r={targetZ:e},o=s([0,n],r),a=s([t,n],r);let c,l;const u=i.fovy?.5*i.fovy*Vu:Math.atan(.5/i.altitude),f=(90-i.pitch)*Vu;return u>f-.01?(c=Wu(i,0,e),l=Wu(i,t,e)):(c=s([0,0],r),l=s([t,0],r)),[o,a,l,c]}function Wu(i,e,t){const{pixelUnprojectionMatrix:n}=i,s=pi(n,[e,0,1,1]),r=pi(n,[e,i.height,1,1]),a=(t*i.distanceScales.unitsPerMeter[2]-s[2])/(r[2]-s[2]),c=Fh([],s,r,a),l=Gn(c);return l.push(t),l}const ag=`
layout(std140) uniform shadowUniforms {
  bool drawShadowMap;
  bool useShadowMap;
  vec4 color;
  highp int lightId;
  float lightCount;
  mat4 viewProjectionMatrix0;
  mat4 viewProjectionMatrix1;
  vec4 projectCenter0;
  vec4 projectCenter1;
} shadow;
`,XP=`
const int max_lights = 2;

out vec3 shadow_vPosition[max_lights];

vec4 shadow_setVertexPosition(vec4 position_commonspace) {
  mat4 viewProjectionMatrices[max_lights];
  viewProjectionMatrices[0] = shadow.viewProjectionMatrix0;
  viewProjectionMatrices[1] = shadow.viewProjectionMatrix1;
  vec4 projectCenters[max_lights];
  projectCenters[0] = shadow.projectCenter0;
  projectCenters[1] = shadow.projectCenter1;

  if (shadow.drawShadowMap) {
    return project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[shadow.lightId], projectCenters[shadow.lightId]);
  }
  if (shadow.useShadowMap) {
    for (int i = 0; i < max_lights; i++) {
      if(i < int(shadow.lightCount)) {
        vec4 shadowMap_position = project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[i], projectCenters[i]);
        shadow_vPosition[i] = (shadowMap_position.xyz / shadowMap_position.w + 1.0) / 2.0;
      }
    }
  }
  return gl_Position;
}
`,ZP=`
${ag}
${XP}
`,KP=`
const int max_lights = 2;
uniform sampler2D shadow_uShadowMap0;
uniform sampler2D shadow_uShadowMap1;

in vec3 shadow_vPosition[max_lights];

const vec4 bitPackShift = vec4(1.0, 255.0, 65025.0, 16581375.0);
const vec4 bitUnpackShift = 1.0 / bitPackShift;
const vec4 bitMask = vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0,  0.0);

float shadow_getShadowWeight(vec3 position, sampler2D shadowMap) {
  vec4 rgbaDepth = texture(shadowMap, position.xy);

  float z = dot(rgbaDepth, bitUnpackShift);
  return smoothstep(0.001, 0.01, position.z - z);
}

vec4 shadow_filterShadowColor(vec4 color) {
  if (shadow.drawShadowMap) {
    vec4 rgbaDepth = fract(gl_FragCoord.z * bitPackShift);
    rgbaDepth -= rgbaDepth.gbaa * bitMask;
    return rgbaDepth;
  }
  if (shadow.useShadowMap) {
    float shadowAlpha = 0.0;
    shadowAlpha += shadow_getShadowWeight(shadow_vPosition[0], shadow_uShadowMap0);
    if(shadow.lightCount > 1.0) {
      shadowAlpha += shadow_getShadowWeight(shadow_vPosition[1], shadow_uShadowMap1);
    }
    shadowAlpha *= shadow.color.a / shadow.lightCount;
    float blendedAlpha = shadowAlpha + color.a * (1.0 - shadowAlpha);

    return vec4(
      mix(color.rgb, shadow.color.rgb, shadowAlpha / blendedAlpha),
      blendedAlpha
    );
  }
  return color;
}
`,QP=`
${ag}
${KP}
`,JP=zn(sE),eE=zn(rE),tE=[0,0,0,1],iE=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0];function nE(i){const{width:e,height:t,pixelUnprojectionMatrix:n}=i,s=[[0,0],[e,0],[e,t],[0,t]],r=s.map(([c,l])=>Ys([c,l,-1],n)),o=s.map(([c,l])=>Ys([c,l,1],n));if(!i.isGeospatial)return r.concat(o);const a=r.concat(o).filter(c=>c[2]>=0);for(let c=0;c<4;c++){const l=(c+1)%4;for(const[u,f]of[[r[c],o[c]],[r[c],r[l]],[o[c],o[l]]])if(u[2]<0!=f[2]<0){const d=u[2]/(u[2]-f[2]);a.push([u[0]+(f[0]-u[0])*d,u[1]+(f[1]-u[1])*d,0])}}return a.length>0?a:r.concat(o)}function sE({viewport:i,center:e}){return new $e(i.viewProjectionMatrix).invert().transform(e)}function rE({viewport:i,shadowMatrices:e}){const t=[],n=nE(i);for(const s of e){const r=s.clone().translate(new Qe(i.center).negate()),o=n.map(c=>r.transform(c)),a=new $e().ortho({left:Math.min(...o.map(c=>c[0])),right:Math.max(...o.map(c=>c[0])),bottom:Math.min(...o.map(c=>c[1])),top:Math.max(...o.map(c=>c[1])),near:Math.min(...o.map(c=>-c[2])),far:Math.max(...o.map(c=>-c[2]))});t.push(a.multiplyRight(s))}return t}function oE(i){const{shadowEnabled:e=!0,project:t}=i;if(!e||!t||!i.shadowMatrices||!i.shadowMatrices.length)return{drawShadowMap:!1,useShadowMap:!1,shadow_uShadowMap0:i.dummyShadowMap,shadow_uShadowMap1:i.dummyShadowMap};const n=Br.getUniforms(t),s=JP({viewport:t.viewport,center:n.center}),r=[],o=eE({shadowMatrices:i.shadowMatrices,viewport:t.viewport}).slice();for(let c=0;c<i.shadowMatrices.length;c++){const l=o[c],u=l.clone().translate(new Qe(t.viewport.center).negate());n.coordinateSystem===Rr("lnglat")&&n.projectionMode===_e.WEB_MERCATOR?(o[c]=u,r[c]=s):(o[c]=l.clone().multiplyRight(iE),r[c]=u.transform(s))}const a={drawShadowMap:!!i.drawToShadowMap,useShadowMap:i.shadowMaps?i.shadowMaps.length>0:!1,color:i.shadowColor||tE,lightId:i.shadowLightId||0,lightCount:i.shadowMatrices.length,shadow_uShadowMap0:i.dummyShadowMap,shadow_uShadowMap1:i.dummyShadowMap};for(let c=0;c<o.length;c++)a[`viewProjectionMatrix${c}`]=o[c],a[`projectCenter${c}`]=r[c];for(let c=0;c<2;c++)a[`shadow_uShadowMap${c}`]=i.shadowMaps&&i.shadowMaps[c]||i.dummyShadowMap;return a}const Hu={name:"shadow",dependencies:[Br],vs:ZP,fs:QP,inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    position = shadow_setVertexPosition(geometry.position);
    `,"fs:DECKGL_FILTER_COLOR":`
    color = shadow_filterShadowColor(color);
    `},getUniforms:oE,uniformTypes:{drawShadowMap:"f32",useShadowMap:"f32",color:"vec4<f32>",lightId:"i32",lightCount:"f32",viewProjectionMatrix0:"mat4x4<f32>",viewProjectionMatrix1:"mat4x4<f32>",projectCenter0:"vec4<f32>",projectCenter1:"vec4<f32>"}},Xs=10,Zs=16777215;function aE(i,e){i.length===Xs?q.warn(`pickMultipleObjects can only exclude ${Xs} previously picked objects for layers without picking buffers`)():i.push(e)}const cE=`  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
`;function qu(i){return i.replace(`  vec4 highlightColor;
} picking;`,`  vec4 highlightColor;
${cE}} picking;`)}function go(i,e){return[i[e]||0,i[e+1]||0,i[e+2]||0,i[e+3]||0]}const lE=`vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= ${Zs}.0) {
    return vec3(0.0);
  }

  for (int i = 0; i < ${Xs}; i++) {
    if (float(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    vec4 disabledIndices = i < 4
      ? picking.disabledPickingIndices0
      : (i < 8 ? picking.disabledPickingIndices1 : picking.disabledPickingIndices2);
    float disabledIndex = disabledIndices[i - (i / 4) * 4];
    if (disabledIndex == objectIndex) {
      return vec3(0.0);
    }
  }

  float encodedIndex = objectIndex + 1.0;
  return vec3(
    mod(encodedIndex, 256.0),
    mod(floor(encodedIndex / 256.0), 256.0),
    mod(floor(encodedIndex / 65536.0), 256.0)
  );
}

vec3 picking_getPickingColorFromIndex(uint objectIndex) {
  return picking_getPickingColorFromIndex(float(objectIndex));
}

vec3 picking_getPickingColorFromInstanceID() {
  return picking_getPickingColorFromIndex(float(gl_InstanceID));
}

void picking_setPickingColorFromInstanceID() {
  picking_setPickingColor(picking_getPickingColorFromInstanceID());
}
`,uE=`struct pickingUniforms {
  isActive: f32,
  isAttribute: f32,
  isHighlightActive: f32,
  useByteColors: f32,
  highlightedObjectColor: vec3<f32>,
  highlightColor: vec4<f32>,
  disabledPickingIndexCount: f32,
  disabledPickingIndices0: vec4<f32>,
  disabledPickingIndices1: vec4<f32>,
  disabledPickingIndices2: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> picking: pickingUniforms;

fn picking_normalizeColor(color: vec3<f32>) -> vec3<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_normalizeColor4(color: vec4<f32>) -> vec4<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_isColorZero(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) < 0.00001;
}

fn picking_isColorValid(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) > 0.00001;
}

fn picking_getPickingColorFromIndex(objectIndex: u32) -> vec3<f32> {
  if (objectIndex >= ${Zs}u) {
    return vec3<f32>(0.0);
  }

  for (var i = 0; i < ${Xs}; i = i + 1) {
    if (f32(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    let disabledIndices = select(
      picking.disabledPickingIndices2,
      select(picking.disabledPickingIndices1, picking.disabledPickingIndices0, i < 4),
      i < 8
    );
    let disabledIndex = disabledIndices[i % 4];
    if (disabledIndex == f32(objectIndex)) {
      return vec3<f32>(0.0);
    }
  }

  let encodedIndex = objectIndex + 1u;
  return vec3<f32>(
    f32(encodedIndex % 256u),
    f32((encodedIndex / 256u) % 256u),
    f32((encodedIndex / 65536u) % 256u)
  ) / 255.0;
}
`,cg={...Zt,vs:`${qu(Zt.vs)}
${lE}`,fs:qu(Zt.fs),source:uE,uniformTypes:{...Zt.uniformTypes,disabledPickingIndexCount:"f32",disabledPickingIndices0:"vec4<f32>",disabledPickingIndices1:"vec4<f32>",disabledPickingIndices2:"vec4<f32>"},defaultUniforms:{...Zt.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(i,e){const t=Zt.getUniforms(i),n=i.disabledPickingIndices||[];return t.disabledPickingIndexCount=n.length,t.disabledPickingIndices0=go(n,0),t.disabledPickingIndices1=go(n,4),t.disabledPickingIndices2=go(n,8),t},inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `,"vs:DECKGL_FILTER_COLOR":`
  picking_setPickingColor(geometry.pickingColor);
  `,"fs:DECKGL_FILTER_COLOR":{order:99,injection:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}}},fE=[Kh],dE=["vs:DECKGL_FILTER_SIZE(inout vec3 size, VertexGeometry geometry)","vs:DECKGL_FILTER_GL_POSITION(inout vec4 position, VertexGeometry geometry)","vs:DECKGL_FILTER_COLOR(inout vec4 color, VertexGeometry geometry)","fs:DECKGL_FILTER_COLOR(inout vec4 color, FragmentGeometry geometry)"],hE=[];function gE(i){const e=yt.getDefaultShaderAssembler(i);for(const n of fE)e.addDefaultModule(n);e._hookFunctions.length=0;const t=i==="glsl"?dE:hE;for(const n of t)e.addShaderHook(n);return e}const pE=[255,255,255],mE=1;let bE=0;class yE{constructor(e={}){this.type="ambient";const{color:t=pE}=e,{intensity:n=mE}=e;this.id=e.id||`ambient-${bE++}`,this.color=t,this.intensity=n}}const _E=[255,255,255],vE=1,wE=[0,0,-1];let xE=0;class Yu{constructor(e={}){this.type="directional";const{color:t=_E}=e,{intensity:n=vE}=e,{direction:s=wE}=e,{_shadow:r=!1}=e;this.id=e.id||`directional-${xE++}`,this.color=t,this.intensity=n,this.type="directional",this.direction=new Qe(s).normalize().toArray(),this.shadow=r}getProjectedLight(e){return this}}class PE{constructor(e,t={id:"pass"}){const{id:n}=t;this.id=n,this.device=e,this.props={...t}}setProps(e){Object.assign(this.props,e)}render(e){}cleanup(){}}const EE={depthWriteEnabled:!0,depthCompare:"less-equal",blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"};class Xc extends PE{constructor(){super(...arguments),this._lastRenderIndex=-1}render(e){this._render(e)}_render(e){const{canvasContext:t=this.device.canvasContext}=e,n=e.target??t.getCurrentFramebuffer(),[s,r]=t.getDrawingBufferSize(),o=e.clearCanvas??!0;let a=e.clearColor??(o?[0,0,0,0]:!1),c=o?1:!1,l=o?0:!1;const u=e.colorMask??15,f={viewport:[0,0,s,r]};e.colorMask&&(f.colorMask=u),e.scissorRect&&(f.scissorRect=e.scissorRect);const{shaderModuleProps:d,viewports:g,views:p,onViewportActive:m,clearStack:b=!0}=e,v=e.pass||"unknown",_=this.device.type==="webgpu";b&&(this._lastRenderIndex=-1);const y=[];if(!g.length)return this.device.beginRenderPass({framebuffer:n,parameters:f,clearColor:a,clearDepth:c,clearStencil:l}).end(),this.device.submit(),y;try{for(const w of g){m==null||m(w);const x=this._getDrawLayerParams(w,e),P=p&&p[w.id],L=w.subViewports||[w],C=_?L.map(O=>[O]):[L];for(const O of C){const M=this.device.beginRenderPass({framebuffer:n,parameters:f,clearColor:a,clearDepth:c,clearStencil:l});try{for(const k of O){const A=this._drawLayersInViewport(M,{target:n,canvasContext:t,shaderModuleProps:d,viewport:k,view:P,pass:v,layers:e.layers,isPicking:e.isPicking},x);y.push(A)}}finally{M.end(),_&&this.device.submit()}a=!1,c=!1,l=!1}}return y}finally{_||this.device.submit()}}_getDrawLayerParams(e,{layers:t,pass:n,isPicking:s=!1,layerFilter:r,cullRect:o,views:a,effects:c,canvasContext:l=this.device.canvasContext,shaderModuleProps:u},f=!1){var b,v;const d=[],g=lg(this._lastRenderIndex+1),p={layer:t[0],viewport:e,isPicking:s,renderPass:n,cullRect:o},m={};for(let _=0;_<t.length;_++){const y=t[_],w=this._shouldDrawLayer(y,p,r,m),x={shouldDrawLayer:w};if(w&&!f){x.shouldDrawLayer=!0,x.layerRenderIndex=g(y,w),x.shaderModuleProps=this._getShaderModuleProps(y,c,n,l,u);const P=y.context.device.type==="webgpu"?EE:null;x.layerParameters={...P,...(b=y.context.deck)==null?void 0:b.props.parameters,...(v=a==null?void 0:a[e.id])==null?void 0:v.props.parameters,...this.getLayerParameters(y,_,e)}}d[_]=x}return d}_drawLayersInViewport(e,{layers:t,shaderModuleProps:n,pass:s,target:r,canvasContext:o,viewport:a,view:c,isPicking:l},u){const f=SE(this.device,{canvasContext:o,shaderModuleProps:n,target:r,viewport:a});if(c){const{clear:g,clearColor:p,clearDepth:m,clearStencil:b}=c.props;if(g){let v=[0,0,0,0],_=1,y=0;Array.isArray(p)&&!l?v=[...p.slice(0,3),p[3]||255].map(x=>x/255):p===!1&&(v=!1),m!==void 0&&(_=m),b!==void 0&&(y=b),this.device.beginRenderPass({framebuffer:r,parameters:{viewport:f,scissorRect:f},clearColor:v,clearDepth:_,clearStencil:y}).end()}}const d={totalCount:t.length,visibleCount:0,compositeCount:0,pickableCount:0};e.setParameters({viewport:f});for(let g=0;g<t.length;g++){const p=t[g],m=u[g],{shouldDrawLayer:b}=m;if(b&&p.props.pickable&&d.pickableCount++,p.isComposite&&d.compositeCount++,p.isDrawable&&m.shouldDrawLayer){const{layerRenderIndex:v,shaderModuleProps:_,layerParameters:y}=m;d.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,v),_.project&&(_.project.viewport=a),p.context.renderPass=e;try{p._drawLayer({renderPass:e,shaderModuleProps:_,uniforms:{layerIndex:v},parameters:y})}catch(w){p.raiseError(w,`drawing ${p} to ${s}`)}}}return d}shouldDrawLayer(e){return!0}getShaderModuleProps(e,t,n){return null}getLayerParameters(e,t,n){return e.props.parameters}_shouldDrawLayer(e,t,n,s){if(!(e.props.visible&&this.shouldDrawLayer(e)))return!1;t.layer=e;let o=e.parent;for(;o;){if(!o.props.visible||!o.filterSubLayer(t))return!1;t.layer=o,o=o.parent}if(n){const a=t.layer.id;if(a in s||(s[a]=n(t)),!s[a])return!1}return e.activateViewport(t.viewport),!0}_getShaderModuleProps(e,t,n,s,r){var l,u;const o=s.cssToDeviceRatio(),a=((l=e.internalState)==null?void 0:l.propsInTransition)||e.props,c={layer:a,picking:{isActive:!1},project:{viewport:e.context.viewport,devicePixelRatio:o,modelMatrix:a.modelMatrix,coordinateSystem:a.coordinateSystem,coordinateOrigin:a.coordinateOrigin,autoWrapLongitude:e.wrapLongitude}};if(t)for(const f of t)Xu(c,(u=f.getShaderModuleProps)==null?void 0:u.call(f,e,c));for(const f of e.context.defaultShaderModules)f.name in c||(c[f.name]={});return Xu(c,this.getShaderModuleProps(e,t,c),r)}}function lg(i=0,e={}){const t={},n=(s,r)=>{const o=s.props._offset,a=s.id,c=s.parent&&s.parent.id;let l;if(c&&!(c in e)&&n(s.parent,!1),c in t){const u=t[c]=t[c]||lg(e[c],e);l=u(s,r),t[a]=u}else Number.isFinite(o)?(l=o+(e[c]||0),t[a]=null):l=i;return r&&l>=i&&(i=l+1),e[a]=l,l};return n}function SE(i,{canvasContext:e=i.canvasContext,shaderModuleProps:t,target:n,viewport:s}){var l;const r=((l=t==null?void 0:t.project)==null?void 0:l.devicePixelRatio)??e.cssToDeviceRatio(),[,o]=e.getDrawingBufferSize(),a=n?n.height:o,c=s;return[c.x*r,a-(c.y+c.height)*r,c.width*r,c.height*r]}function Xu(i,...e){for(const t of e)if(t)for(const n in t)i[n]?Object.assign(i[n],t[n]):i[n]=t[n];return i}class TE extends Xc{constructor(e,t){super(e,t);const n=e.createTexture({format:"rgba8unorm",width:1,height:1,sampler:{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}}),s=e.createTexture({format:"depth16unorm",width:1,height:1});this.fbo=e.createFramebuffer({id:"shadowmap",width:1,height:1,colorAttachments:[n],depthStencilAttachment:s})}delete(){this.fbo&&(this.fbo.destroy(),this.fbo=null)}getShadowMap(){return this.fbo.colorAttachments[0].texture}render(e){const t=this.fbo,n=this.device.canvasContext.cssToDeviceRatio(),s=e.viewports[0],r=s.width*n,o=s.height*n,a=[1,1,1,1];(r!==t.width||o!==t.height)&&t.resize({width:r,height:o}),super.render({...e,clearColor:a,target:t,pass:"shadow"})}getLayerParameters(e,t,n){return{...e.props.parameters,blend:!1,depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0}}shouldDrawLayer(e){return e.props.shadowEnabled!==!1}getShaderModuleProps(e,t,n){return{shadow:{project:n.project,drawToShadowMap:!0},lighting:{enabled:!1}}}}const LE={color:[255,255,255],intensity:1},Zu=[{color:[255,255,255],intensity:1,direction:[-1,3,-1]},{color:[255,255,255],intensity:.9,direction:[1,-8,-2.5]}],AE=[0,0,0,200/255];class ug{constructor(e={}){this.id="lighting-effect",this.shadowColor=AE,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.shadowPasses=[],this.dummyShadowMap=null,this.setProps(e)}setup(e){this.context=e;const{device:t,deck:n}=e;this.shadow&&!this.dummyShadowMap&&(this._createShadowPasses(t),n._addDefaultShaderModule(Hu),this.dummyShadowMap=t.createTexture({width:1,height:1}))}setProps(e){this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[];for(const t in e){const n=e[t];switch(n.type){case"ambient":this.ambientLight=n;break;case"directional":this.directionalLights.push(n);break;case"point":this.pointLights.push(n);break}}this._applyDefaultLights(),this.shadow=this.directionalLights.some(t=>t.shadow),this.context&&(this.shadow||this.cleanup(this.context),this.setup(this.context)),this.props=e}preRender({layers:e,layerFilter:t,viewports:n,onViewportActive:s,views:r}){if(this.shadow){this.shadowMatrices=this._calculateMatrices();for(let o=0;o<this.shadowPasses.length;o++)this.shadowPasses[o].render({layers:e,layerFilter:t,viewports:n,onViewportActive:s,views:r,shaderModuleProps:{shadow:{shadowLightId:o,dummyShadowMap:this.dummyShadowMap,shadowMatrices:this.shadowMatrices}}})}}getShaderModuleProps(e,t){const n=this.shadow?{project:t.project,shadowMaps:this.shadowPasses.map(o=>o.getShadowMap()),dummyShadowMap:this.dummyShadowMap,shadowColor:this.shadowColor,shadowMatrices:this.shadowMatrices}:{},s={enabled:!0,lights:this._getLights(e)},r=e.props.material;return{shadow:n,lighting:s,phongMaterial:r,gouraudMaterial:r}}cleanup(e){for(const t of this.shadowPasses)t.delete();this.shadowPasses.length=0,this.dummyShadowMap&&(this.dummyShadowMap.destroy(),this.dummyShadowMap=null,e.deck._removeDefaultShaderModule(Hu))}_calculateMatrices(){const e=[];for(const t of this.directionalLights){const n=new $e().lookAt({eye:new Qe(t.direction).negate()});e.push(n)}return e}_createShadowPasses(e){for(let t=0;t<this.directionalLights.length;t++){const n=new TE(e);this.shadowPasses[t]=n}}_applyDefaultLights(){const{ambientLight:e,pointLights:t,directionalLights:n}=this;!e&&t.length===0&&n.length===0&&(this.ambientLight=new yE(LE),this.directionalLights.push(new Yu(Zu[0]),new Yu(Zu[1])))}_getLights(e){const t=[];this.ambientLight&&t.push(this.ambientLight);for(const n of this.pointLights)t.push(n.getProjectedLight({layer:e}));for(const n of this.directionalLights)t.push(n.getProjectedLight({layer:e}));return t}}class CE{constructor(e={}){this._pool=[],this.opts={overAlloc:2,poolSize:100},this.setOptions(e)}setOptions(e){Object.assign(this.opts,e)}allocate(e,t,{size:n=1,type:s,padding:r=0,copy:o=!1,initialize:a=!1,maxCount:c}){const l=s||e&&e.constructor||Float32Array,u=t*n+r;if(ArrayBuffer.isView(e)){if(u<=e.length)return e;if(u*e.BYTES_PER_ELEMENT<=e.buffer.byteLength)return new l(e.buffer,0,u)}let f=1/0;c&&(f=c*n+r);const d=this._allocate(l,u,a,f);return e&&o?d.set(e):a||d.fill(0,0,4),this._release(e),d}release(e){this._release(e)}_allocate(e,t,n,s){let r=Math.max(Math.ceil(t*this.opts.overAlloc),1);r>s&&(r=s);const o=this._pool,a=e.BYTES_PER_ELEMENT*r,c=o.findIndex(l=>l.byteLength>=a);if(c>=0){const l=new e(o.splice(c,1)[0],0,r);return n&&l.fill(0),l}return new e(r)}_release(e){if(!ArrayBuffer.isView(e))return;const t=this._pool,{buffer:n}=e,{byteLength:s}=n,r=t.findIndex(o=>o.byteLength>=s);r<0?t.push(n):(r>0||t.length<this.opts.poolSize)&&t.splice(r,0,n),t.length>this.opts.poolSize&&t.shift()}}const Ei=new CE;function nn(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function In(i,e){const t=i%e;return t<0?e+t:t}function ME(i){return[i[12],i[13],i[14]]}function IE(i){return{left:Kt(i[3]+i[0],i[7]+i[4],i[11]+i[8],i[15]+i[12]),right:Kt(i[3]-i[0],i[7]-i[4],i[11]-i[8],i[15]-i[12]),bottom:Kt(i[3]+i[1],i[7]+i[5],i[11]+i[9],i[15]+i[13]),top:Kt(i[3]-i[1],i[7]-i[5],i[11]-i[9],i[15]-i[13]),near:Kt(i[3]+i[2],i[7]+i[6],i[11]+i[10],i[15]+i[14]),far:Kt(i[3]-i[2],i[7]-i[6],i[11]-i[10],i[15]-i[14])}}const Ku=new Qe;function Kt(i,e,t,n){Ku.set(i,e,t);const s=Ku.len();return{distance:n/s,normal:new Qe(-i/s,-e/s,-t/s)}}function RE(i){return i-Math.fround(i)}let Vi;function vs(i,e){const{size:t=1,startIndex:n=0}=e,s=e.endIndex!==void 0?e.endIndex:i.length,r=(s-n)/t;Vi=Ei.allocate(Vi,r,{type:Float32Array,size:t*2});let o=n,a=0;for(;o<s;){for(let c=0;c<t;c++){const l=i[o++];Vi[a+c]=l,Vi[a+c+t]=RE(l)}a+=t*2}return Vi.subarray(0,r*t*2)}function BE(i){let e=null,t=!1;for(const n of i)n&&(e?(t||(e=[[e[0][0],e[0][1]],[e[1][0],e[1][1]]],t=!0),e[0][0]=Math.min(e[0][0],n[0][0]),e[0][1]=Math.min(e[0][1],n[0][1]),e[1][0]=Math.max(e[1][0],n[1][0]),e[1][1]=Math.max(e[1][1],n[1][1])):e=n);return e}const OE=Math.PI/180,kE=nn(),Qu=[0,0,0],DE={unitsPerMeter:[1,1,1],metersPerUnit:[1,1,1]};function $E({width:i,height:e,orthographic:t,fovyRadians:n,focalDistance:s,padding:r,near:o,far:a}){const c=i/e,l=t?new $e().orthographic({fovy:n,aspect:c,focalDistance:s,near:o,far:a}):new $e().perspective({fovy:n,aspect:c,near:o,far:a});if(r){const{left:u=0,right:f=0,top:d=0,bottom:g=0}=r,p=te((u+i-f)/2,0,i)-i/2,m=te((d+e-g)/2,0,e)-e/2;l[8]-=p*2/i,l[9]+=m*2/e}return l}class Bi{constructor(e={}){this._frustumPlanes={},this.id=e.id||this.constructor.displayName||"viewport",this.x=e.x||0,this.y=e.y||0,this.width=e.width||1,this.height=e.height||1,this.zoom=e.zoom||0,this.padding=e.padding,this.distanceScales=e.distanceScales||DE,this.focalDistance=e.focalDistance||1,this.position=e.position||Qu,this.modelMatrix=e.modelMatrix||null;const{longitude:t,latitude:n}=e;this.isGeospatial=Number.isFinite(n)&&Number.isFinite(t),this._initProps(e),this._initMatrices(e),this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}get subViewports(){return null}get metersPerPixel(){return this.distanceScales.metersPerUnit[2]/this.scale}get projectionMode(){return this.isGeospatial?this.zoom<12?_e.WEB_MERCATOR:_e.WEB_MERCATOR_AUTO_OFFSET:_e.IDENTITY}equals(e){return e instanceof Bi?this===e?!0:e.width===this.width&&e.height===this.height&&e.scale===this.scale&&e.projectionMode===this.projectionMode&&e.resolution===this.resolution&&gi(e.distanceScales.unitsPerMeter,this.distanceScales.unitsPerMeter)&&gi(e.projectionMatrix,this.projectionMatrix)&&gi(e.viewMatrix,this.viewMatrix):!1}project(e,{topLeft:t=!0}={}){const n=this.projectPosition(e),s=Yc(n,this.pixelProjectionMatrix),[r,o]=s,a=t?o:this.height-o;return e.length===2?[r,a]:[r,a,s[2]]}unproject(e,{topLeft:t=!0,targetZ:n}={}){const[s,r,o]=e,a=t?r:this.height-r,c=n&&n*this.distanceScales.unitsPerMeter[2],l=Ys([s,a,o],this.pixelUnprojectionMatrix,c),[u,f,d]=this.unprojectPosition(l);return Number.isFinite(o)?[u,f,d]:Number.isFinite(n)?[u,f,n]:[u,f]}projectPosition(e){const[t,n]=this.projectFlat(e),s=(e[2]||0)*this.distanceScales.unitsPerMeter[2];return[t,n,s]}unprojectPosition(e){const[t,n]=this.unprojectFlat(e),s=(e[2]||0)*this.distanceScales.metersPerUnit[2];return[t,n,s]}projectFlat(e){if(this.isGeospatial){const t=Nt(e);return t[1]=te(t[1],-318,830),t}return e}unprojectFlat(e){return this.isGeospatial?Gn(e):e}getBounds(e={}){const t={targetZ:e.z||0},n=this.unproject([0,0],t),s=this.unproject([this.width,0],t),r=this.unproject([0,this.height],t),o=this.unproject([this.width,this.height],t);return[Math.min(n[0],s[0],r[0],o[0]),Math.min(n[1],s[1],r[1],o[1]),Math.max(n[0],s[0],r[0],o[0]),Math.max(n[1],s[1],r[1],o[1])]}getDistanceScales(e){return e&&this.isGeospatial?Ua({longitude:e[0],latitude:e[1],highPrecision:!0}):this.distanceScales}containsPixel({x:e,y:t,width:n=1,height:s=1}){return e<this.x+this.width&&this.x<e+n&&t<this.y+this.height&&this.y<t+s}getFrustumPlanes(){return this._frustumPlanes.near?this._frustumPlanes:(Object.assign(this._frustumPlanes,IE(this.viewProjectionMatrix)),this._frustumPlanes)}panByPosition(e,t,n){return null}_initProps(e){const t=e.longitude,n=e.latitude;this.isGeospatial&&(Number.isFinite(e.zoom)||(this.zoom=jP({latitude:n})+Math.log2(this.focalDistance)),this.distanceScales=e.distanceScales||Ua({latitude:n,longitude:t}));const s=Math.pow(2,this.zoom);this.scale=s;const{position:r,modelMatrix:o}=e;let a=Qu;if(r&&(a=o?new $e(o).transformAsVector(r,[]):r),this.isGeospatial){const c=this.projectPosition([t,n,0]);this.center=new Qe(a).scale(this.distanceScales.unitsPerMeter).add(c)}else this.center=this.projectPosition(a)}_initMatrices(e){const{viewMatrix:t=kE,projectionMatrix:n=null,orthographic:s=!1,fovyRadians:r,fovy:o=75,near:a=.1,far:c=1e3,padding:l=null,focalDistance:u=1}=e;this.viewMatrixUncentered=t,this.viewMatrix=new $e().multiplyRight(t).translate(new Qe(this.center).negate()),this.projectionMatrix=n||$E({width:this.width,height:this.height,orthographic:s,fovyRadians:r||o*OE,focalDistance:u,padding:l,near:a,far:c});const f=nn();Rt(f,f,this.projectionMatrix),Rt(f,f,this.viewMatrix),this.viewProjectionMatrix=f,this.viewMatrixInverse=Ia([],this.viewMatrix)||this.viewMatrix,this.cameraPosition=ME(this.viewMatrixInverse);const d=nn(),g=nn();zc(d,d,[this.width/2,-this.height/2,1]),Vs(d,d,[1,-1,0]),Rt(g,d,this.viewProjectionMatrix),this.pixelProjectionMatrix=g,this.pixelUnprojectionMatrix=Ia(nn(),this.pixelProjectionMatrix),this.pixelUnprojectionMatrix||q.warn("Pixel project matrix not invertible")()}}Bi.displayName="Viewport";class nt extends Bi{constructor(e={}){const{latitude:t=0,longitude:n=0,zoom:s=0,pitch:r=0,bearing:o=0,nearZMultiplier:a=.1,farZMultiplier:c=1.01,nearZ:l,farZ:u,orthographic:f=!1,projectionMatrix:d,repeat:g=!1,worldOffset:p=0,position:m,padding:b,legacyMeterSizes:v=!1}=e;let{width:_,height:y,altitude:w=1.5}=e;const x=Math.pow(2,s);_=_||1,y=y||1;let P,L=null;if(d)w=d[5]/2,P=Mn(w);else{e.fovy?(P=e.fovy,w=qc(P)):P=Mn(w);let O;if(b){const{top:M=0,bottom:k=0}=b;O=[0,te((M+y-k)/2,0,y)-y/2]}L=WP({width:_,height:y,scale:x,center:m&&[0,0,m[2]*_s(t)],offset:O,pitch:r,fovy:P,nearZMultiplier:a,farZMultiplier:c}),Number.isFinite(l)&&(L.near=l),Number.isFinite(u)&&(L.far=u)}let C=VP({height:y,pitch:r,bearing:o,scale:x,altitude:w});p&&(C=new $e().translate([512*p,0,0]).multiplyLeft(C)),super({...e,width:_,height:y,viewMatrix:C,longitude:n,latitude:t,zoom:s,...L,fovy:P,focalDistance:w}),this.latitude=t,this.longitude=n,this.zoom=s,this.pitch=r,this.bearing=o,this.altitude=w,this.fovy=P,this.orthographic=f,this._subViewports=g?[]:null,this._pseudoMeters=v,Object.freeze(this)}get subViewports(){if(this._subViewports&&!this._subViewports.length){const e=this.getBounds(),t=Math.floor((e[0]+180)/360),n=Math.ceil((e[2]-180)/360);for(let s=t;s<=n;s++){const r=s?new nt({...this,worldOffset:s}):this;this._subViewports.push(r)}}return this._subViewports}equals(e){return e instanceof nt&&e._pseudoMeters===this._pseudoMeters&&super.equals(e)}projectPosition(e){if(this._pseudoMeters)return super.projectPosition(e);const[t,n]=this.projectFlat(e),s=(e[2]||0)*_s(e[1]);return[t,n,s]}unprojectPosition(e){if(this._pseudoMeters)return super.unprojectPosition(e);const[t,n]=this.unprojectFlat(e),s=(e[2]||0)/_s(n);return[t,n,s]}addMetersToLngLat(e,t){return og(e,t)}panByPosition(e,t,n){const s=Ys(t,this.pixelUnprojectionMatrix),r=this.projectFlat(e),o=vu([],r,Mw([],s)),a=vu([],this.center,o),[c,l]=this.unprojectFlat(a);return{longitude:c,latitude:l}}panByPosition3D(e,t){const n=e[2]||0,s=Rw([],e,this.unproject(t,{targetZ:n}));return{longitude:this.longitude+s[0],latitude:this.latitude+s[1]}}getBounds(e={}){const t=YP(this,e.z||0);return[Math.min(t[0][0],t[1][0],t[2][0],t[3][0]),Math.min(t[0][1],t[1][1],t[2][1],t[3][1]),Math.max(t[0][0],t[1][0],t[2][0],t[3][0]),Math.max(t[0][1],t[1][1],t[2][1],t[3][1])]}fitBounds(e,t={}){const{width:n,height:s}=this,{longitude:r,latitude:o,zoom:a}=HP({width:n,height:s,bounds:e,...t});return new nt({width:n,height:s,longitude:r,latitude:o,zoom:a})}}nt.displayName="WebMercatorViewport";const Ju=[0,0,0];function po(i,e,t=!1){const n=e.projectPosition(i);if(t&&e instanceof nt){const[s,r,o=0]=i,a=e.getDistanceScales([s,r]);n[2]=o*a.unitsPerMeter[2]}return n}function FE(i){const{viewport:e,modelMatrix:t,coordinateOrigin:n}=i;let{coordinateSystem:s,fromCoordinateSystem:r,fromCoordinateOrigin:o}=i;return s==="default"&&(s=e.isGeospatial?"lnglat":"cartesian"),r===void 0?r=s:r==="default"&&(r=e.isGeospatial?"lnglat":"cartesian"),o===void 0&&(o=n),{viewport:e,coordinateSystem:s,coordinateOrigin:n,modelMatrix:t,fromCoordinateSystem:r,fromCoordinateOrigin:o}}function Zc(i,{viewport:e,modelMatrix:t,coordinateSystem:n,coordinateOrigin:s,offsetMode:r}){let[o,a,c=0]=i;switch(t&&([o,a,c]=Ri([],[o,a,c,1],t)),n){case"default":return Zc(i,{viewport:e,modelMatrix:t,coordinateSystem:e.isGeospatial?"lnglat":"cartesian",coordinateOrigin:s,offsetMode:r});case"lnglat":return po([o,a,c],e,r);case"lnglat-offsets":return po([o+s[0],a+s[1],c+(s[2]||0)],e,r);case"meter-offsets":return po(og(s,[o,a,c]),e,r);case"cartesian":return e.isGeospatial?[o+s[0],a+s[1],c+s[2]]:e.projectPosition([o,a,c]);default:throw new Error(`Invalid coordinateSystem: ${n}`)}}function NE(i,e){const{viewport:t,coordinateSystem:n,coordinateOrigin:s,modelMatrix:r,fromCoordinateSystem:o,fromCoordinateOrigin:a}=FE(e),{autoOffset:c=!0}=e,{geospatialOrigin:l=Ju,shaderCoordinateOrigin:u=Ju,offsetMode:f=!1}=c?ng(t,n,s):{},d=Zc(i,{viewport:t,modelMatrix:r,coordinateSystem:o,coordinateOrigin:a,offsetMode:f});if(f){const g=t.projectPosition(l||u);Gh(d,d,g)}return d}const mo={};function Oi(i="id"){mo[i]=mo[i]||1;const e=mo[i]++;return`${i}-${e}`}class Kc{constructor(e){h(this,"id");h(this,"topology");h(this,"vertexCount");h(this,"indices");h(this,"attributes");h(this,"bufferLayout");h(this,"userData",{});const{attributes:t={},indices:n=null,vertexCount:s=null}=e;this.id=e.id||Oi("geometry"),this.topology=e.topology,n&&(this.indices=ArrayBuffer.isView(n)?{value:n,size:1}:n),this.attributes={};for(const[r,o]of Object.entries(t)){const a=ArrayBuffer.isView(o)?{value:o}:o;if(!ArrayBuffer.isView(a.value))throw new Error(`${this._print(r)}: must be typed array or object with value as typed array`);if((r==="POSITION"||r==="positions")&&!a.size&&(a.size=3),r==="indices"){if(this.indices)throw new Error("Multiple indices detected");this.indices=a}else{const c=Rn(r),l=Object.keys(this.attributes).find(u=>Rn(u)===c);l&&delete this.attributes[l],this.attributes[r]=a}}this.indices&&this.indices.isIndexed!==void 0&&(this.indices=Object.assign({},this.indices),delete this.indices.isIndexed),this.vertexCount=s||this._calculateVertexCount(this.attributes,this.indices),this.bufferLayout=e.bufferLayout||UE(this.attributes)}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}_print(e){return`Geometry ${this.id} attribute ${e}`}_setAttributes(e,t){return this}_calculateVertexCount(e,t){if(t)return t.value.length;let n=1/0;for(const s of Object.values(e)){if(!s)continue;const{value:r,size:o,constant:a}=s;!a&&r&&o!==void 0&&o>=1&&(n=Math.min(n,r.length/o))}return n}}function Rn(i){switch(i){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return i}}function UE(i){const e=[];for(const[t,n]of Object.entries(i)){if(!n)continue;const{value:s,size:r,normalized:o}=n;if(r===void 0)throw new Error(`Attribute ${t} is missing a size`);e.push({name:Rn(t),format:me.getVertexFormatFromAttribute(s,r,o)})}return e}function zE(i,e={}){const t=e.bufferName||"geometry";if(GE(i,t))return i;const n=e.minAttributeAlignment||4,s=jE(i,e.attributes),r=[];let o=0,a=1/0;for(const[u,f]of s){if(!f)continue;if(f.constant)throw new Error(`Attribute ${u} is constant`);const{value:d,size:g,normalized:p}=f;if(!ArrayBuffer.isView(d))throw new Error(`Attribute ${u} is missing typed array data`);if(g===void 0)throw new Error(`Attribute ${u} is missing a size`);const m=me.getVertexFormatFromAttribute(d,g,p),b=me.getVertexFormatInfo(m);o=ef(o,n),r.push({sourceName:u,attributeName:Rn(u),value:d,size:g,format:m,byteOffset:o,byteLength:b.byteLength}),o+=b.byteLength;const v=d.length/g;if(!Number.isInteger(v))throw new Error(`Attribute ${u} length is not divisible by size`);a=Math.min(a,v)}if(r.length===0||!Number.isFinite(a))throw new Error(`Geometry ${i.id} has no interleavable attributes`);const c=ef(o,n),l=new ArrayBuffer(a*c);for(const u of r)VE(l,a,c,u);return new Kc({id:i.id,topology:i.topology||"triangle-list",vertexCount:i.vertexCount,indices:i.indices,attributes:{[t]:{value:new Uint8Array(l),size:c,byteStride:c}},bufferLayout:[{name:t,stepMode:"vertex",byteStride:c,attributes:r.map(u=>({attribute:u.attributeName,format:u.format,byteOffset:u.byteOffset}))}]})}function GE(i,e){var n;if(i.bufferLayout.length!==1)return!1;const t=i.bufferLayout[0];return t.name===e&&!!((n=t.attributes)!=null&&n.length)&&!!i.attributes[e]}function jE(i,e){return e?e.map(t=>[t,i.attributes[t]]):Object.entries(i.attributes)}function VE(i,e,t,n){const s=n.value.constructor,r=s.BYTES_PER_ELEMENT;if(n.byteOffset%r!==0||t%r!==0)throw new Error(`Attribute ${n.sourceName} is not aligned to its component type`);const o=new s(i),a=n.value,c=n.byteOffset/r,l=t/r;for(let u=0;u<e;u++){const f=u*n.size,d=u*l+c;for(let g=0;g<n.size;g++)o[d+g]=a[f+g]}}function ef(i,e){return Math.ceil(i/e)*e}let WE=1,HE=1;class fg{constructor(){h(this,"time",0);h(this,"channels",new Map);h(this,"animations",new Map);h(this,"playing",!1);h(this,"lastEngineTime",-1)}addChannel(e){const{delay:t=0,duration:n=Number.POSITIVE_INFINITY,rate:s=1,repeat:r=1}=e,o=WE++,a={time:0,delay:t,duration:n,rate:s,repeat:r};return this._setChannelTime(a,this.time),this.channels.set(o,a),o}removeChannel(e){this.channels.delete(e);for(const[t,n]of this.animations)n.channel===e&&this.detachAnimation(t)}isFinished(e){const t=this.channels.get(e);return t===void 0?!1:this.time>=t.delay+t.duration*t.repeat}getTime(e){if(e===void 0)return this.time;const t=this.channels.get(e);return t===void 0?-1:t.time}setTime(e){this.time=Math.max(0,e);const t=this.channels.values();for(const s of t)this._setChannelTime(s,this.time);const n=this.animations.values();for(const s of n){const{animation:r,channel:o}=s;r.setTime(this.getTime(o))}}play(){this.playing=!0}pause(){this.playing=!1,this.lastEngineTime=-1}reset(){this.setTime(0)}attachAnimation(e,t){const n=HE++;return this.animations.set(n,{animation:e,channel:t}),e.setTime(this.getTime(t)),n}detachAnimation(e){this.animations.delete(e)}update(e){this.playing&&(this.lastEngineTime===-1&&(this.lastEngineTime=e),this.setTime(this.time+(e-this.lastEngineTime)),this.lastEngineTime=e)}_setChannelTime(e,t){const n=t-e.delay,s=e.duration*e.repeat;n>=s?e.time=e.duration*e.rate:(e.time=Math.max(0,n)%e.duration,e.time*=e.rate)}}function qE(i){const e=typeof window<"u"?window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame:null;return e?e.call(window,i):setTimeout(()=>i(typeof performance<"u"?performance.now():Date.now()),1e3/60)}function YE(i){const e=typeof window<"u"?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame:null;if(e){e.call(window,i);return}clearTimeout(i)}let XE=0;const ZE="Animation Loop",tf={requestAnimationFrame:i=>qE(i),cancelAnimationFrame:i=>YE(i)},wn=class wn{constructor(e){h(this,"device",null);h(this,"canvas",null);h(this,"props");h(this,"animationProps",null);h(this,"timeline",null);h(this,"stats");h(this,"sharedStats");h(this,"cpuTime");h(this,"gpuTime");h(this,"frameRate");h(this,"display");h(this,"_needsRedraw","initialized");h(this,"_initialized",!1);h(this,"_running",!1);h(this,"_animationFrameId",null);h(this,"_nextFramePromise",null);h(this,"_resolveNextFrame",null);h(this,"_cpuStartTime",0);h(this,"_error",null);h(this,"_lastFrameTime",0);if(this.props={...wn.defaultAnimationLoopProps,...e},e=this.props,!e.device)throw new Error("No device provided");this.stats=e.stats||new xr({id:`animation-loop-${XE++}`}),this.sharedStats=ga.stats.get(ZE),this.frameRate=this.stats.get("Frame Rate"),this.frameRate.setSampleSize(1),this.cpuTime=this.stats.get("CPU Time"),this.gpuTime=this.stats.get("GPU Time"),this.setProps({autoResizeViewport:e.autoResizeViewport,animationFrameProvider:e.animationFrameProvider}),this.start=this.start.bind(this),this.stop=this.stop.bind(this),this._onMousemove=this._onMousemove.bind(this),this._onMouseleave=this._onMouseleave.bind(this)}destroy(){var e;this.stop(),this._setDisplay(null),(e=this.device)==null||e._disableDebugGPUTime()}delete(){this.destroy()}reportError(e){this._error=e,this.props.onError(e),this.props.onError===wn.defaultAnimationLoopProps.onError&&typeof window<"u"&&typeof ErrorEvent<"u"&&window.dispatchEvent(new ErrorEvent("error",{error:e,message:e.message}))}setNeedsRedraw(e){return this._needsRedraw=this._needsRedraw||e,this}needsRedraw(){const e=this._needsRedraw;return this._needsRedraw=!1,e}setProps(e){if("autoResizeViewport"in e&&(this.props.autoResizeViewport=e.autoResizeViewport||!1),"animationFrameProvider"in e){const t=e.animationFrameProvider||tf;if(t!==this.props.animationFrameProvider){const n=this._animationFrameId!==null;n&&this._cancelAnimationFrame(),this.props.animationFrameProvider=t,n&&this._requestAnimationFrame()}}return this}async start(){if(this._running)return this;this._running=!0;try{let e;if(!this._initialized){if(this._initialized=!0,await this._initDevice(),this._initialize(),!this._running)return null;await this.props.onInitialize(this._getAnimationProps())}return this._running?(e!==!1&&(this._cancelAnimationFrame(),this._requestAnimationFrame()),this):null}catch(e){const t=e instanceof Error?e:new Error("Unknown error");throw this.props.onError(t),t}}stop(){if(this._running){const e=this.animationProps;this._cancelAnimationFrame(),this._nextFramePromise=null,this._resolveNextFrame=null,this._running=!1,this._lastFrameTime=0,e&&this.props.onFinalize(e)}return this}redraw(e,t=null){var n;return(n=this.device)!=null&&n.isLost||this._error?this:(this._beginFrameTimers(e),this._setupFrame(),this.animationProps&&(this.animationProps.animationFrame=t),this._updateAnimationProps(),this._renderFrame(this._getAnimationProps()),this._clearNeedsRedraw(),this._resolveNextFrame&&(this._resolveNextFrame(this),this._nextFramePromise=null,this._resolveNextFrame=null),this._endFrameTimers(),this)}attachTimeline(e){return this.timeline=e,this.timeline}detachTimeline(){this.timeline=null}waitForRender(){return this.setNeedsRedraw("waitForRender"),this._nextFramePromise||(this._nextFramePromise=new Promise(e=>{this._resolveNextFrame=e})),this._nextFramePromise}async toDataURL(){if(this.setNeedsRedraw("toDataURL"),await this.waitForRender(),this.canvas instanceof HTMLCanvasElement)return this.canvas.toDataURL();throw new Error("OffscreenCanvas")}_initialize(){var e;this._startEventHandling(),this._initializeAnimationProps(),this._updateAnimationProps(),this._resizeViewport(),(e=this.device)==null||e._enableDebugGPUTime()}_setDisplay(e){this.display&&(this.display.destroy(),this.display.animationLoop=null),e&&(e.animationLoop=this),this.display=e}_requestAnimationFrame(){this._running&&(this._animationFrameId=this.props.animationFrameProvider.requestAnimationFrame(this._animationFrame.bind(this)))}_cancelAnimationFrame(){this._animationFrameId!==null&&(this.props.animationFrameProvider.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null)}_animationFrame(e,t){if(this._running)try{this.redraw(e,t??null),this._requestAnimationFrame()}catch(n){const s=n instanceof Error?n:new Error(String(n));this.reportError(s),this.stop()}}_renderFrame(e){if(this.display){this.display._renderFrame(e);return}const t=this.props.onRender(this._getAnimationProps());this.device&&t!==!1&&this.device.submit()}_clearNeedsRedraw(){this._needsRedraw=!1}_setupFrame(){this._resizeViewport()}_initializeAnimationProps(){var s;const e=(s=this.device)==null?void 0:s.getDefaultCanvasContext();if(!this.device||!e)throw new Error("loop");const t=e==null?void 0:e.canvas,n=e.props.useDevicePixels;this.animationProps={animationLoop:this,device:this.device,canvasContext:e,canvas:t,useDevicePixels:n,timeline:this.timeline,needsRedraw:!1,width:1,height:1,aspect:1,time:0,startTime:Date.now(),engineTime:0,tick:0,tock:0,animationFrame:null,_mousePosition:null}}_getAnimationProps(){if(!this.animationProps)throw new Error("animationProps");return this.animationProps}_updateAnimationProps(){if(!this.animationProps)return;const{width:e,height:t,aspect:n}=this._getSizeAndAspect();(e!==this.animationProps.width||t!==this.animationProps.height)&&this.setNeedsRedraw("drawing buffer resized"),n!==this.animationProps.aspect&&this.setNeedsRedraw("drawing buffer aspect changed"),this.animationProps.width=e,this.animationProps.height=t,this.animationProps.aspect=n,this.animationProps.needsRedraw=this._needsRedraw,this.animationProps.engineTime=Date.now()-this.animationProps.startTime,this.timeline&&this.timeline.update(this.animationProps.engineTime),this.animationProps.tick=Math.floor(this.animationProps.time/1e3*60),this.animationProps.tock++,this.animationProps.time=this.timeline?this.timeline.getTime():this.animationProps.engineTime}async _initDevice(){if(this.device=await this.props.device,!this.device)throw new Error("No device provided");this.canvas=this.device.getDefaultCanvasContext().canvas||null}_createInfoDiv(){if(this.canvas&&this.props.onAddHTML){const e=document.createElement("div");document.body.appendChild(e),e.style.position="relative";const t=document.createElement("div");t.style.position="absolute",t.style.left="10px",t.style.bottom="10px",t.style.width="300px",t.style.background="white",this.canvas instanceof HTMLCanvasElement&&e.appendChild(this.canvas),e.appendChild(t);const n=this.props.onAddHTML(t);n&&(t.innerHTML=n)}}_getSizeAndAspect(){if(!this.device)return{width:1,height:1,aspect:1};const[e,t]=this.device.getDefaultCanvasContext().getDrawingBufferSize(),n=e>0&&t>0?e/t:1;return{width:e,height:t,aspect:n}}_resizeViewport(){this.props.autoResizeViewport&&this.device.gl&&this.device.gl.viewport(0,0,this.device.gl.drawingBufferWidth,this.device.gl.drawingBufferHeight)}_beginFrameTimers(e){var n;const t=e??(typeof performance<"u"?performance.now():Date.now());if(this._lastFrameTime){const s=t-this._lastFrameTime;s>0&&this.frameRate.addTime(s)}this._lastFrameTime=t,(n=this.device)!=null&&n._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeStart()}_endFrameTimers(){var e;(e=this.device)!=null&&e._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeEnd(),this._updateSharedStats()}_consumeEncodedGpuTime(){if(!this.device)return;const e=this.device.commandEncoder._gpuTimeMs;e!==void 0&&(this.gpuTime.addTime(e),this.device.commandEncoder._gpuTimeMs=void 0)}_updateSharedStats(){if(this.stats!==this.sharedStats){for(const e of Object.keys(this.sharedStats.stats))this.stats.stats[e]||delete this.sharedStats.stats[e];this.stats.forEach(e=>{const t=this.sharedStats.get(e.name,e.type);t.sampleSize=e.sampleSize,t.time=e.time,t.count=e.count,t.samples=e.samples,t.lastTiming=e.lastTiming,t.lastSampleTime=e.lastSampleTime,t.lastSampleCount=e.lastSampleCount,t._count=e._count,t._time=e._time,t._samples=e._samples,t._startTime=e._startTime,t._timerPending=e._timerPending})}}_startEventHandling(){this.canvas&&(this.canvas.addEventListener("mousemove",this._onMousemove.bind(this)),this.canvas.addEventListener("mouseleave",this._onMouseleave.bind(this)))}_onMousemove(e){e instanceof MouseEvent&&(this._getAnimationProps()._mousePosition=[e.offsetX,e.offsetY])}_onMouseleave(e){this._getAnimationProps()._mousePosition=null}};h(wn,"defaultAnimationLoopProps",{device:null,onAddHTML:()=>"",onInitialize:async()=>null,onRender:()=>{},onFinalize:()=>{},onError:e=>{console.error(e)},stats:void 0,autoResizeViewport:!1,animationFrameProvider:tf});let za=wn;class nf{constructor(e){h(this,"id");h(this,"userData",{});h(this,"topology");h(this,"bufferLayout",[]);h(this,"vertexCount");h(this,"indices");h(this,"attributes");if(this.id=e.id||Oi("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&U.INDEX))throw new Error("Index buffer must have INDEX usage")}destroy(){var e;(e=this.indices)==null||e.destroy();for(const t of Object.values(this.attributes))t.destroy()}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function KE(i,e){if(e instanceof nf)return e;const t=zE(e),n=QE(i,t),{attributes:s,bufferLayout:r}=JE(i,t);return new nf({topology:t.topology||"triangle-list",bufferLayout:r,vertexCount:t.vertexCount,indices:n,attributes:s})}function QE(i,e){if(!e.indices)return;const t=e.indices.value;return i.createBuffer({usage:U.INDEX,data:t})}function JE(i,e){var n;const t={};for(const[s,r]of Object.entries(e.attributes)){const o=((n=e.bufferLayout.find(a=>a.name===s))==null?void 0:n.name)||Rn(s);r&&(t[o]=i.createBuffer({data:r.value,id:`${s}-buffer`}))}return{attributes:t,bufferLayout:e.bufferLayout,vertexCount:e.vertexCount}}function eS(i,e){var s;const t={},n="Values";if(i.attributes.length===0&&!((s=i.varyings)!=null&&s.length))return{"No attributes or varyings":{[n]:"N/A"}};for(const r of i.attributes)if(r){const o=`${r.location} ${r.name}: ${r.type}`;t[`in ${o}`]={[n]:r.stepMode||"vertex"}}for(const r of i.varyings||[]){const o=`${r.location} ${r.name}`;t[`out ${o}`]={[n]:JSON.stringify(r)}}return t}const rs="__debugFramebufferState",bo=8;function tS(i,e,t){if(i.device.type!=="webgl")return;const n=sS(i.device);if(!n.flushing){if(oS(i)){iS(i,t,n);return}e&&rS(e)&&e.handle!==null&&(n.queuedFramebuffers.includes(e)||n.queuedFramebuffers.push(e))}}function iS(i,e,t){if(t.queuedFramebuffers.length===0)return;const n=i.device,{gl:s}=n,r=s.getParameter(36010),o=s.getParameter(36006),[a,c]=i.device.getDefaultCanvasContext().getDrawingBufferSize();let l=sf(e.top,bo);const u=sf(e.left,bo);t.flushing=!0;try{for(const f of t.queuedFramebuffers){const[d,g,p,m,b]=nS({framebuffer:f,targetWidth:a,targetHeight:c,topPx:l,leftPx:u,minimap:e.minimap});s.bindFramebuffer(36008,f.handle),s.bindFramebuffer(36009,null),s.blitFramebuffer(0,0,f.width,f.height,d,g,p,m,16384,9728),l+=b+bo}}finally{s.bindFramebuffer(36008,r),s.bindFramebuffer(36009,o),t.flushing=!1}}function nS(i){const{framebuffer:e,targetWidth:t,targetHeight:n,topPx:s,leftPx:r}=i,o=Math.max(Math.floor(t/4),1),a=Math.max(Math.floor(n/4),1),c=Math.min(o/e.width,a/e.height),l=Math.max(Math.floor(e.width*c),1),u=Math.max(Math.floor(e.height*c),1),f=r,d=Math.max(n-s-u,0),g=f+l,p=d+u;return[f,d,g,p,u]}function sS(i){var e;return(e=i.userData)[rs]||(e[rs]={flushing:!1,queuedFramebuffers:[]}),i.userData[rs]}function rS(i){return"colorAttachments"in i}function oS(i){const e=i.props.framebuffer;return!e||e.handle===null}function sf(i,e){if(!i)return e;const t=Number.parseInt(i,10);return Number.isFinite(t)?t:e}function fn(i,e,t){if(i===e)return!0;if(!t||!i||!e)return!1;if(Array.isArray(i)){if(!Array.isArray(e)||i.length!==e.length)return!1;for(let n=0;n<i.length;n++)if(!fn(i[n],e[n],t-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof i=="object"&&typeof e=="object"){const n=Object.keys(i),s=Object.keys(e);if(n.length!==s.length)return!1;for(const r of n)if(!e.hasOwnProperty(r)||!fn(i[r],e[r],t-1))return!1;return!0}return!1}class yo{constructor(e){h(this,"bufferLayouts");this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(t=>t.name===e)||null}getAttributeNamesForBuffer(e){return Aa(e)}mergeBufferLayouts(e,t){const n=[...e];for(const s of t){const r=n.findIndex(o=>o.name===s.name);r<0?n.push(s):n[r]=s}return n}}function aS(i,e){const t=Bv(i),n=e.slice();return n.sort((s,r)=>{const o=ou(Aa(s).map(c=>t[c])),a=ou(Aa(r).map(c=>t[c]));return o-a}),n}function Ks(i,e){if(!i||!e.some(n=>{var s;return(s=n.bindingLayout)==null?void 0:s.length}))return i;const t={...i,bindings:i.bindings.map(n=>({...n}))};"attributes"in(i||{})&&(t.attributes=(i==null?void 0:i.attributes)||[]);for(const n of e)for(const s of n.bindingLayout||[])for(const r of uS(s.name)){const o=t.bindings.find(a=>a.name===r);(o==null?void 0:o.group)===0&&(o.group=s.group),o&&s.visibility!==void 0&&(o.visibility=s.visibility)}return t}function cS(i,e,t=[]){return i?e?{...i,attributes:i.attributes.length?hS(i.attributes,e.attributes.filter(n=>t.includes(n.name))):e.attributes,bindings:dS(i.bindings,e.bindings)}:i:e}function Qc(i){return!!(i.uniformTypes&&!fS(i.uniformTypes))}function lS(i){const e=[];for(const t of i){const n=Mc(t),s=new Set([t.vs,t.fs].flatMap(o=>o?Ic(o).filter(a=>a.isStd140).map(a=>a.blockName):[])),r=s.has(n)?n:s.size===1?s.values().next().value:void 0;Qc(t)&&r&&e.push({name:r,uniformTypes:t.uniformTypes})}return e}function dg(i,e){const t=[],n=new Set;for(const s of[...i||[],...e||[]])n.has(s.name)||(n.add(s.name),t.push(s));return t}function uS(i){const e=new Set([i,`${i}Uniforms`]);return i.endsWith("Uniforms")||e.add(`${i}Sampler`),[...e]}function fS(i){for(const e in i)return!1;return!0}function dS(i,e){const t=i.map(r=>({...r})),n=new Set(i.map(r=>r.name)),s=new Set(i.map(r=>`${r.group}:${r.location}`));for(const r of e){const o=`${r.group}:${r.location}`;!n.has(r.name)&&!s.has(o)&&t.push({...r})}return t}function hS(i,e){const t=i.map(r=>({...r})),n=new Map(i.map(r=>[r.name,r])),s=new Map(i.map(r=>[r.location,r]));for(const r of e){const o=n.get(r.name);if(o){if(o.type!==r.type||o.location!==r.location)throw new Error(`Shader attribute "${r.name}" conflicts with its inferred type or location`);continue}const a=s.get(r.location);if(a)throw new Error(`Shader attributes "${a.name}" and "${r.name}" both use location ${r.location}`);t.push({...r})}return t}function gS(i){return Xd(i)||typeof i=="number"||typeof i=="boolean"}function pS(i,e={}){const t={bindings:{},uniforms:{}};return Object.keys(i).forEach(n=>{const s=i[n];Object.prototype.hasOwnProperty.call(e,n)||gS(s)?t.uniforms[n]=s:t.bindings[n]=s}),t}class hg{constructor(e,t){h(this,"options",{disableWarnings:!1});h(this,"modules");h(this,"moduleUniforms");h(this,"moduleBindings");h(this,"directBindings",{});Object.assign(this.options,t);const n=Bs(Object.values(e).filter(mS));for(const s of n)e[s.name]=s;E.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(const[s,r]of Object.entries(e))r&&(this._addModule(r),r.name&&s!==r.name&&!this.options.disableWarnings&&E.warn(`Module name: ${s} vs ${r.name}`)())}destroy(){}setProps(e){var t;e.bindings&&Object.assign(this.directBindings,e.bindings);for(const n of Object.keys(e)){if(n==="bindings")continue;const s=n,r=e[s]||{},o=this.modules[s];if(!o)this.options.disableWarnings||E.warn(`Module ${n} not found`)();else{const a=this.moduleUniforms[s],c=this.moduleBindings[s],l=((t=o.getUniforms)==null?void 0:t.call(o,r,a))||r,{uniforms:u,bindings:f}=pS(l,o.uniformTypes);this.moduleUniforms[s]=rf(a,u,o.uniformTypes),this.moduleBindings[s]={...c,...f}}}}getModules(){return Object.values(this.modules)}addModules(e){const t=Bs(e);for(const n of t){const s=n.name;this.modules[s]||(this.modules[s]=n,this._addModule(n))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){const e={};for(const t of Object.values(this.moduleBindings))Object.assign(e,t);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){const t=this.moduleBindings[e];return t?{...t}:{}}getDebugTable(){var t;const e={};for(const[n,s]of Object.entries(this.moduleUniforms))for(const[r,o]of Object.entries(s))e[`${n}.${r}`]={type:(t=this.modules[n].uniformTypes)==null?void 0:t[r],value:String(o)};return e}_addModule(e){const t=e.name;this.moduleUniforms[t]=rf({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[t]={}}}function rf(i={},e={},t={}){const n={...i};for(const[s,r]of Object.entries(e))r!==void 0&&(n[s]=Ga(i[s],r,t[s]));return n}function Ga(i,e,t){if(!t||typeof t=="string")return dn(e);if(Array.isArray(t)){if(ja(e)||!Array.isArray(e))return dn(e);const o=Array.isArray(i)&&!ja(i)?[...i]:[],a=o.slice();for(let c=0;c<e.length;c++){const l=e[c];l!==void 0&&(a[c]=Ga(o[c],l,t[0]))}return a}if(!Va(e))return dn(e);const n=t,s=Va(i)?i:{},r={...s};for(const[o,a]of Object.entries(e))a!==void 0&&(r[o]=Ga(s[o],a,n[o]));return r}function dn(i){return ArrayBuffer.isView(i)?Array.prototype.slice.call(i):Array.isArray(i)?ja(i)?i.slice():i.map(t=>t===void 0?void 0:dn(t)):Va(i)?Object.fromEntries(Object.entries(i).map(([e,t])=>[e,t===void 0?void 0:dn(t)])):i}function ja(i){return ArrayBuffer.isView(i)||Array.isArray(i)&&(i.length===0||typeof i[0]=="number")}function Va(i){return!!i&&typeof i=="object"&&!Array.isArray(i)&&!ArrayBuffer.isView(i)}function mS(i){return!!(i!=null&&i.dependencies)}const bS=U.DEBUG_DATA_MAX_LENGTH;class Ve{constructor(e,t){h(this,"device");h(this,"id");h(this,"ready");h(this,"usage");h(this,"props");h(this,"isReady",!0);h(this,"destroyed",!1);h(this,"generation",0);h(this,"updateTimestamp");h(this,"debugData",new ArrayBuffer(0));h(this,"_debugDataEnabled");h(this,"_maxDebugDataByteLength");h(this,"_ownsBuffer");h(this,"_buffer");const{debugData:n=!1,buffer:s,ownsBuffer:r=!0,...o}=t;if(s&&s.device!==e)throw new Error("DynamicBuffer adopted buffers must belong to the supplied device");if(s&&(o.byteLength!==void 0||o.data!==void 0))throw new Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");const a=t.id||(s==null?void 0:s.id)||Oi("dynamic-buffer"),c={...o,id:a,usage:o.usage??(s==null?void 0:s.usage),indexType:o.indexType??(s==null?void 0:s.indexType)};(c.usage||0)&U.INDEX&&!c.indexType&&(o.data instanceof Uint32Array?c.indexType="uint32":o.data instanceof Uint16Array?c.indexType="uint16":o.data instanceof Uint8Array&&(c.indexType="uint8")),delete c.data,delete c.byteOffset,this.device=e,this.id=a,this.props=c,this.usage=c.usage||0,this._debugDataEnabled=!!n,this._maxDebugDataByteLength=typeof n=="object"&&n.maxByteLength!==void 0?n.maxByteLength:bS,this._ownsBuffer=r,this._buffer=s??this.device.createBuffer({...o,id:a}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data&&this._writeDebugData(o.data,o.byteOffset||0)}get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}write(e,t=0){this._buffer.write(e,t),this._touch(),this._writeDebugData(e,t)}async mapAndWriteAsync(e,t=0,n=this.byteLength-t){let s=null;await this._buffer.mapAndWriteAsync(async(r,o)=>{await e(r,o),s=new Uint8Array(r.slice(0,n))},t,n),this._touch(),s&&this._writeDebugData(s,t)}async readAsync(e=0,t=this.byteLength-e){const n=await this._buffer.readAsync(e,t);return this._writeDebugData(n,e)&&this._touch(),n}async mapAndReadAsync(e,t=0,n=this.byteLength-t){let s=null;const r=await this._buffer.mapAndReadAsync(async(o,a)=>(s=new Uint8Array(o.slice(0)),await e(o,a)),t,n);return s&&this._writeDebugData(s,t)&&this._touch(),r}resize(e){const{byteLength:t,preserveData:n=!1}=e;if(t===this.byteLength)return!1;const s=Math.min(e.copyByteLength??Math.min(this.byteLength,t),this.byteLength,t),r=this._buffer,o=this.debugData.slice(0),{data:a,byteOffset:c,...l}=this.props,u=this.device.createBuffer({...l,byteLength:t});return n&&s>0&&this._copyBufferContents(r,u,s),this._buffer=u,this._resetDebugData(t),n&&o.byteLength>0&&this._writeDebugData(o,0),this._ownsBuffer&&r.destroy(),this._ownsBuffer=!0,this.generation++,this._touch(),!0}ensureSize(e,t){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:t==null?void 0:t.preserveData})}getBinding(e){return(e==null?void 0:e.offset)===void 0&&(e==null?void 0:e.size)===void 0?this._buffer:{buffer:this._buffer,offset:e==null?void 0:e.offset,size:e==null?void 0:e.size}}destroy(){this.destroyed||(this._ownsBuffer&&this._buffer.destroy(),this.destroyed=!0,this.debugData=new ArrayBuffer(0))}_copyBufferContents(e,t,n){const s=this.device.type==="webgpu"?Math.ceil(n/4)*4:n,r=this.device.createCommandEncoder();r.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:t,size:s}),this.device.submit(r.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,t){if(!this._debugDataEnabled||this.debugData.byteLength===0||t>=this.debugData.byteLength)return!1;const n=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),s=new Uint8Array(this.debugData),r=Math.min(n.byteLength,s.byteLength-t);return s.set(n.subarray(0,r),t),r>0}}function gg(i){return i!==null&&typeof i=="object"&&"buffer"in i}function yS(i){return i instanceof Ve?i.buffer:i}function _S(i){return{buffer:yS(i.buffer),offset:i.offset,size:i.size}}function ws(i){return i!==null&&typeof i=="object"&&"resolveTextureBinding"in i&&typeof i.resolveTextureBinding=="function"}function vS(i){return(i==null?void 0:i.type)==="texture"||(i==null?void 0:i.type)==="external-texture"}function wS(i,e,t){const n=bh(i,e,{ignoreWarnings:!0});return vS(n)?n:i.bindings.length===0&&(t==null?void 0:t.fallbackGroup)!==void 0?{type:"texture",name:e,group:t.fallbackGroup,location:0}:null}const ze=2,xS=1e4,_o="render pipeline initialization failed",PS=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"],xn=class xn{constructor(e,t){h(this,"device");h(this,"id");h(this,"source");h(this,"vs");h(this,"fs");h(this,"pipelineFactory");h(this,"shaderFactory");h(this,"userData",{});h(this,"parameters");h(this,"topology");h(this,"bufferLayout");h(this,"isInstanced");h(this,"instanceCount",0);h(this,"vertexCount");h(this,"indexCount");h(this,"firstVertex");h(this,"firstIndex");h(this,"indexBuffer",null);h(this,"bufferAttributes",{});h(this,"constantAttributes",{});h(this,"bindings",{});h(this,"vertexArray");h(this,"transformFeedback",null);h(this,"pipeline");h(this,"shaderInputs");h(this,"material",null);h(this,"_uniformStore");h(this,"_attributeInfos",{});h(this,"_gpuGeometry",null);h(this,"props");h(this,"_dynamicIndexBufferSource",null);h(this,"_dynamicAttributeBufferSources",{});h(this,"_colorAttachmentFormats");h(this,"_depthStencilAttachmentFormat");h(this,"_pipelineNeedsUpdate","newly created");h(this,"_needsRedraw","initializing");h(this,"_drawBlockedReason",!1);h(this,"_destroyed",!1);h(this,"_vertexCountSet",!1);h(this,"_lastDrawTimestamp",-1);h(this,"_bindingTable",[]);h(this,"_lastLogTime",0);h(this,"_logOpen",!1);h(this,"_drawCount",0);var g;const n=xn.defaultProps.shaderAssembler,s=t.vertexCount!==void 0;this.props={...xn.defaultProps,...t,shaderAssembler:t.shaderAssembler??(vo(n,e.info.shadingLanguage)?n:yt.getDefaultShaderAssembler(e.info.shadingLanguage))},this._vertexCountSet=s,t=this.props,this.id=t.id||Oi("model"),this.device=e,Object.assign(this.userData,t.userData),this.material=t.material||null;const r=AS(e),o=Th(this.props.plugins,r.shaderLanguage),a=Lh(this.props.modules,o.modules),c=Object.fromEntries(a.map(p=>[p.name,p])),l=t.shaderInputs||new hg(c,{disableWarnings:this.props.disableWarnings});t.shaderInputs&&o.modules.length>0&&l.addModules(o.modules),this.setShaderInputs(l);const u=dg(this.props.modules,l.getModules()),f={...o.defines,...this.props.defines};if(this.device.type==="webgl"&&(this.props._uniformBlockLayouts=lS(u)),this.props.shaderLayout=Ks(this.props.shaderLayout,u)||null,this.device.type==="webgpu"&&this.props.source){const p=this.props.shaderAssembler;Tn(vo(p,"wgsl"));const{source:m,getUniforms:b,bindingTable:v,shaderLayout:_}=p.assembleWGSLShader({platformInfo:r,...this.props,modules:u,defines:f,pluginInjections:o.injections,pluginVertexInputs:o.vertexInputs,pluginVaryings:o.varyings});this.source=m,this._getModuleUniforms=b,this._bindingTable=v;const y=_??((g=e.getShaderLayout)==null?void 0:g.call(e,this.source)),w=ES(y,o.vertexInputs),x=cS(this.props.shaderLayout,w,Object.keys(o.vertexInputs));this.props.shaderLayout=Ks(x||null,u)||null}else{const p=this.props.shaderAssembler;Tn(vo(p,"glsl"));const{vs:m,fs:b,getUniforms:v}=p.assembleGLSLShaderPair({platformInfo:r,...this.props,modules:u,defines:f,pluginInjections:o.injections,pluginVertexInputs:o.vertexInputs,pluginVaryings:o.varyings});this.vs=m,this.fs=b,this._getModuleUniforms=v,this._bindingTable=[]}this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this._depthStencilAttachmentFormat=this.props.depthStencilAttachmentFormat,t.geometry&&this.setGeometry(t.geometry),this.pipelineFactory=t.pipelineFactory||Ns.getDefaultPipelineFactory(this.device),this.shaderFactory=t.shaderFactory||Us.getDefaultShaderFactory(this.device),this.pipeline=this._updatePipeline(),this.vertexArray=e.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry),"isInstanced"in t&&(this.isInstanced=t.isInstanced),t.instanceCount&&this.setInstanceCount(t.instanceCount),t.vertexCount&&this.setVertexCount(t.vertexCount),t.indexBuffer&&this.setIndexBuffer(t.indexBuffer),t.attributes&&this.setAttributes(t.attributes),t.constantAttributes&&this.setConstantAttributes(t.constantAttributes),t.bindings&&this.setBindings(t.bindings),t.transformFeedback&&(this.transformFeedback=t.transformFeedback)}get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}destroy(){var e;this._destroyed||(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.pipeline.vs),this.pipeline.fs&&this.pipeline.fs!==this.pipeline.vs&&this.shaderFactory.release(this.pipeline.fs),this._uniformStore.destroy(),(e=this._gpuGeometry)==null||e.destroy(),this._destroyed=!0)}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");const e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||(this._needsRedraw=e)}getBindingDebugTable(){return this._bindingTable}predraw(e){var t;this._syncDynamicBuffers(),this.updateShaderInputs(e),(t=this.material)==null||t.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e){var r;if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return E.info(ze,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;const t=this._areBindingsLoading();if(t)return E.info(ze,`>>> DRAWING ABORTED ${this.id}: ${t} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu"?(this.updateShaderInputs(),(r=this.material)==null||r.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let n,s=this.pipeline.isErrored;try{if(e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),s=this.pipeline.isErrored,s)E.info(ze,`>>> DRAWING ABORTED ${this.id}: ${_o}`)(),n=!1;else{const o=this.vertexArray.getDrawValidationError();if(o)E.info(ze,`>>> DRAWING ABORTED ${this.id}: ${o}`)(),this._drawBlockedReason=o,n=!1;else{const a=this._getCurrentShaderLayout(),c=this._getBindings(a),l=this._getBindGroups(a,c),{indexBuffer:u}=this.vertexArray,f=u?this.indexCount??(this._vertexCountSet?this.vertexCount:u.byteLength/(u.indexType==="uint32"?4:2)):void 0;e.setPipeline(this.pipeline),e.setBindings(l,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),n=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:f,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:this.parameters,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd()}return this._logFramebuffer(e),n?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):s?(this._needsRedraw=_o,this._drawBlockedReason=_o):this._drawBlockedReason?this._needsRedraw=this._drawBlockedReason:this._needsRedraw="waiting for resource initialization",n}setGeometry(e){var n;(n=this._gpuGeometry)==null||n.destroy();const t=e&&KE(this.device,e);if(t){this.setTopology(t.topology||"triangle-list");const s=new yo(this.bufferLayout);this.bufferLayout=s.mergeBufferLayouts(t.bufferLayout,this.bufferLayout),this.vertexArray&&this._setGeometryAttributes(t)}this._gpuGeometry=t}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){const t=new yo(this.bufferLayout),n=this._gpuGeometry?t.mergeBufferLayouts(e,this._gpuGeometry.bufferLayout):e;fn(n,this.bufferLayout,-1)||(this.bufferLayout=n,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline(),this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry))}setParameters(e){fn(e,this.parameters,2)||(this.parameters=e,this.device.type==="webgl"?this.setNeedsRedraw("parameters"):this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:t}){this.firstVertex=e,this.firstIndex=t,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){var t;this.shaderInputs=e,this._uniformStore=new Eh(this.device,this.shaderInputs.modules);for(const[n,s]of Object.entries(this.shaderInputs.modules))if(Qc(s)&&!((t=this.material)!=null&&t.ownsModule(n))){const r=this._uniformStore.getManagedUniformBuffer(n);this.bindings[`${n}Uniforms`]=r}this.setNeedsRedraw("shaderInputs")}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.setBindings(this._getNonMaterialBindings(this.shaderInputs.getBindingValues())),this.setNeedsRedraw("shaderInputs")}setBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){const t=e instanceof Ve?e.buffer:e;this.indexBuffer=t,this._dynamicIndexBufferSource=e instanceof Ve?{source:e,generation:e.generation}:null,this.vertexArray.setIndexBuffer(t),this.setNeedsRedraw("indexBuffer")}setAttributes(e,t){this._drawBlockedReason=!1;const n=(t==null?void 0:t.disableWarnings)??this.props.disableWarnings;e.indices&&E.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=aS(this.pipeline.shaderLayout,this.bufferLayout);const s=new yo(this.bufferLayout);for(const[r,o]of Object.entries(e)){const a=o instanceof Ve?o.buffer:o,c=s.getBufferLayout(r);if(!c){n||E.warn(`Model(${this.id}): Missing layout for buffer "${r}".`)();continue}const l=s.getAttributeNamesForBuffer(c);let u=!1;for(const f of l){const d=this._attributeInfos[f];if(d){const g=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(d.bufferName):d.location;if(g===null){n||E.warn(`Model(${this.id}): Missing vertex array slot for buffer "${d.bufferName}".`)();continue}this.vertexArray.setBuffer(g,a),o instanceof Ve?this._dynamicAttributeBufferSources[g]={source:o,generation:o.generation}:delete this._dynamicAttributeBufferSources[g],u=!0}}!u&&!n&&E.warn(`Model(${this.id}): Ignoring buffer "${a.id}" for unknown attribute "${r}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,t){for(const[n,s]of Object.entries(e)){const r=this._attributeInfos[n];r?this.vertexArray.setConstantWebGL(r.location,s):((t==null?void 0:t.disableWarnings)??this.props.disableWarnings)||E.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${n}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){var e;for(const t of Object.values(this.bindings))if(ws(t)&&!t.isReady)return t.id;for(const t of Object.values(((e=this.material)==null?void 0:e.bindings)||{}))if(ws(t)&&!t.isReady)return t.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){const t={};for(const[n,s]of Object.entries(this.bindings)){const r=SS(n,s,e);r&&(t[n]=r)}return t}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){const n=e.bindings.length?Tc(e,t):{0:t};if(!this.material)return n;for(const[s,r]of Object.entries(this.material.getBindingsByGroup(e))){const o=Number(s);n[o]={...n[o]||{},...r}}return n}_getBindGroupCacheKeys(){var t;const e=(t=this.material)==null?void 0:t.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){var t;let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(const n of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,n.source.updateTimestamp);for(const n of Object.values(this.bindings))n instanceof Ds?e=Math.max(e,n.texture.updateTimestamp):n instanceof U||n instanceof ue||n instanceof ya||n instanceof Ve?e=Math.max(e,n.updateTimestamp):ws(n)?e=n.isReady?Math.max(e,n.updateTimestamp):1/0:gg(n)&&(e=Math.max(e,(n.buffer instanceof Ve,n.buffer.updateTimestamp)));return Math.max(e,((t=this.material)==null?void 0:t.getBindingsUpdateTimestamp())||0)}_setGeometryAttributes(e){const t={...e.attributes};for(const[n]of Object.entries(t))!this.pipeline.shaderLayout.attributes.find(s=>s.name===n)&&n!=="positions"&&delete t[n];this.vertexCount=e.vertexCount,this._vertexCountSet=!0,this.setIndexBuffer(e.indices||null),this.setAttributes(e.attributes,{disableWarnings:!0}),this.setAttributes(t,{disableWarnings:this.props.disableWarnings}),this.setNeedsRedraw("geometry attributes")}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||(this._pipelineNeedsUpdate=e),this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null,t=null;this.pipeline&&(E.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.pipeline.vs,t=this.pipeline.fs),this._pipelineNeedsUpdate=!1;const n=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders});let s=null;this.source?s=n:this.fs&&(s=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.source||this.fs,debugShaders:this.props.debugShaders})),this.pipeline=this.pipelineFactory.createRenderPipeline({...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat,topology:this.topology,parameters:this.parameters,bindGroups:void 0,vs:n,fs:s}),this._attributeInfos=Sh(this.pipeline.shaderLayout,this.bufferLayout),e&&this.shaderFactory.release(e),t&&t!==e&&this.shaderFactory.release(t)}return this.pipeline}_logDrawCallStart(){const e=E.level>3?0:xS;E.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,E.group(ze,`>>> DRAWING MODEL ${this.id}`,{collapsed:E.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=eS(this.pipeline.shaderLayout,this.id);E.table(ze,e)();const t=this.shaderInputs.getDebugTable();E.table(ze,t)();const n=this._getAttributeDebugTable();E.table(ze,this._attributeInfos)(),E.table(ze,n)(),E.groupEnd(ze)(),this._logOpen=!1}}_logFramebuffer(e){const t=this.device.props.debugFramebuffers;if(this._drawCount++,!t)return;const n=e.props.framebuffer;tS(e,n,{id:(n==null?void 0:n.id)||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){const e={};for(const[t,n]of Object.entries(this._attributeInfos)){const s=this.vertexArray.attributes[n.location];e[n.location]={name:t,type:n.shaderType,values:s?this._getBufferOrConstantValues(s,n.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){const{indexBuffer:t}=this.vertexArray,n=t.indexType==="uint32"?new Uint32Array(t.debugData):new Uint16Array(t.debugData);e.indices={name:"indices",type:t.indexType,values:n.toString()}}return e}_getBufferOrConstantValues(e,t){const n=Ke.getTypedArrayConstructor(t);return(e instanceof U?new n(e.debugData):e).toString()}_getNonMaterialBindings(e){if(!this.material)return e;const t={};for(const[n,s]of Object.entries(e))this.material.ownsBinding(n)||(t[n]=s);return t}_getCurrentShaderLayout(){var e;return((e=this.pipeline)==null?void 0:e.shaderLayout)||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){const e=this._dynamicIndexBufferSource.source.buffer;this.indexBuffer=e,this.vertexArray.setIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(const[e,t]of Object.entries(this._dynamicAttributeBufferSources))t.generation!==t.source.generation&&(this.vertexArray.setBuffer(Number(e),t.source.buffer),t.generation=t.source.generation,this.setNeedsRedraw("dynamic attribute buffer"))}_syncAttachmentFormats(e){var o,a,c;if(this.device.type!=="webgpu")return;const t=e.framebuffer||e.props.framebuffer,n=e.props,s=n.colorAttachmentFormats??((o=t==null?void 0:t.colorAttachments)==null?void 0:o.map(l=>{var u;return TS((u=l==null?void 0:l.texture)==null?void 0:u.format)})),r=n.depthStencilAttachmentFormat===!1?void 0:n.depthStencilAttachmentFormat??LS((c=(a=t==null?void 0:t.depthStencilAttachment)==null?void 0:a.texture)==null?void 0:c.format);(!fn(this._colorAttachmentFormats,s,1)||this._depthStencilAttachmentFormat!==r)&&(this._colorAttachmentFormats=s,this._depthStencilAttachmentFormat=r,this._setPipelineNeedsUpdate("attachment formats"))}};h(xn,"defaultProps",{...dt.defaultProps,source:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],geometry:null,indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,material:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:yt.getDefaultShaderAssembler("glsl"),debugShaders:void 0,disableWarnings:void 0});let _t=xn;function vo(i,e){return i.shaderLanguage!==void 0&&i.shaderLanguage!==e?!1:e==="glsl"?"assembleGLSLShaderPair"in i&&typeof i.assembleGLSLShaderPair=="function":"assembleWGSLShader"in i&&typeof i.assembleWGSLShader=="function"}function ES(i,e){return!i||Object.keys(e).length===0?i:{...i,attributes:i.attributes.map(t=>{const n=t.name.startsWith("_luma_")?t.name.slice(6):null;return n&&e[n]?{...t,name:n}:t})}}function SS(i,e,t){if(ws(e)){const n=wS(t,i,{fallbackGroup:0});return n?e.resolveTextureBinding(n):null}return e instanceof Ve?e.buffer:gg(e)?_S(e):e}function TS(i){return i&&!pg(i)?i:null}function LS(i){return i&&pg(i)?i:void 0}function pg(i){return PS.includes(i)}function AS(i){return{type:i.type,shaderLanguage:i.info.shadingLanguage,shaderLanguageVersion:i.info.shadingLanguageVersion,gpu:i.info.gpu,limits:i.limits,features:i.features}}const CS=35980,MS=35981,Pn=class Pn{constructor(e,t=Pn.defaultProps){h(this,"device");h(this,"model");h(this,"transformFeedback");if(!Pn.isSupported(e))throw new Error("BufferTransform not yet implemented on WebGPU");this.device=e,this.model=new _t(this.device,{id:t.id||"buffer-transform-model",fs:t.fs||Dh(),topology:t.topology||"point-list",varyings:t.outputs||t.varyings,...t,bufferMode:t.bufferMode||(t.feedbackBufferMode==="interleaved"?CS:MS)}),this.transformFeedback=this.device.createTransformFeedback({layout:this.model.pipeline.shaderLayout,buffers:t.feedbackBuffers}),this.model.setTransformFeedback(this.transformFeedback)}static isSupported(e){var t;return((t=e==null?void 0:e.info)==null?void 0:t.type)==="webgl"}destroy(){this.model&&this.model.destroy()}delete(){this.destroy()}run(e){e!=null&&e.inputBuffers&&this.model.setAttributes(e.inputBuffers),e!=null&&e.outputBuffers&&this.transformFeedback.setBuffers(e.outputBuffers);const t=this.device.beginRenderPass({discard:!0,...e});this.model.draw(t),t.end()}getBuffer(e){return this.transformFeedback.getBuffer(e)}readAsync(e){const t=this.getBuffer(e);if(!t)throw new Error("BufferTransform#getBuffer");if(t instanceof U)return t.readAsync();const{buffer:n,byteOffset:s=0,byteLength:r=n.byteLength}=t;return n.readAsync(s,r)}};h(Pn,"defaultProps",{..._t.defaultProps,feedbackBufferMode:"separate",outputs:void 0,feedbackBuffers:void 0});let Bn=Pn;const IS="transform_output";class of{constructor(e,t){h(this,"device");h(this,"model");h(this,"sampler");h(this,"currentIndex",0);h(this,"samplerTextureMap",null);h(this,"bindings",[]);h(this,"resources",{});this.device=e,this.sampler=e.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}),this.model=new _t(this.device,{id:t.id||Oi("texture-transform-model"),fs:t.fs||Dh({input:t.targetTextureVarying,inputChannels:t.targetTextureChannels,output:IS}),vertexCount:t.vertexCount,...t}),this._initialize(t),Object.seal(this)}destroy(){var e;this.model.destroy();for(const t of this.bindings)(e=t.framebuffer)==null||e.destroy()}delete(){this.destroy()}run(e){const{framebuffer:t}=this.bindings[this.currentIndex],n=this.device.beginRenderPass({framebuffer:t,...e});this.model.draw(n),n.end(),this.device.submit()}getTargetTexture(){const{targetTexture:e}=this.bindings[this.currentIndex];return e}getFramebuffer(){return this.bindings[this.currentIndex].framebuffer}_initialize(e){this._updateBindings(e)}_updateBindings(e){this.bindings[this.currentIndex]=this._updateBinding(this.bindings[this.currentIndex],e)}_updateBinding(e,{sourceBuffers:t,sourceTextures:n,targetTexture:s}){if(e||(e={sourceBuffers:{},sourceTextures:{},targetTexture:null}),Object.assign(e.sourceTextures,n),Object.assign(e.sourceBuffers,t),s){e.targetTexture=s;const{width:r,height:o}=s;e.framebuffer&&e.framebuffer.destroy(),e.framebuffer=this.device.createFramebuffer({id:"transform-framebuffer",width:r,height:o,colorAttachments:[s]}),e.framebuffer.resize({width:r,height:o})}return e}_setSourceTextureParameters(){const e=this.currentIndex,{sourceTextures:t}=this.bindings[e];for(const n in t)t[n].sampler=this.sampler}}const wo=2,RS=1e4,vr=class vr{constructor(e,t){h(this,"device");h(this,"id");h(this,"pipelineFactory");h(this,"shaderFactory");h(this,"userData",{});h(this,"bindings",{});h(this,"pipeline");h(this,"source");h(this,"shader");h(this,"shaderInputs");h(this,"_uniformStore");h(this,"_pipelineNeedsUpdate","newly created");h(this,"_getModuleUniforms");h(this,"props");h(this,"_destroyed",!1);h(this,"_lastLogTime",0);h(this,"_logOpen",!1);h(this,"_drawCount",0);var p,m;if(e.type!=="webgpu")throw new Error("Computation is only supported in WebGPU");this.props={...vr.defaultProps,...t},t=this.props,this.id=t.id||Oi("model"),this.device=e,Object.assign(this.userData,t.userData);const n=BS(e),s=Th(this.props.plugins,n.shaderLanguage);if(Object.keys(s.vertexInputs).length>0||Object.keys(s.varyings).length>0)throw new Error("Computation does not support ShaderPlugin vertex inputs or varyings");const r=Lh(this.props.modules,s.modules),o=Object.fromEntries(r.map(b=>[b.name,b]));this.shaderInputs=t.shaderInputs||new hg(o),t.shaderInputs&&s.modules.length>0&&this.shaderInputs.addModules(s.modules),this.setShaderInputs(this.shaderInputs);const a=dg(this.props.modules,(p=this.shaderInputs)==null?void 0:p.getModules()),c={...s.defines,...this.props.defines};this.props.shaderLayout=Ks(this.props.shaderLayout,a)||null,this.pipelineFactory=t.pipelineFactory||Ns.getDefaultPipelineFactory(this.device),this.shaderFactory=t.shaderFactory||Us.getDefaultShaderFactory(this.device);const l=this.props.shaderAssembler;Tn(l instanceof xi);const{source:u,getUniforms:f,shaderLayout:d}=l.assembleWGSLShader({platformInfo:n,...this.props,modules:a,defines:c,scanVertexAttributes:!1,pluginInjections:s.injections});this.source=u,this._getModuleUniforms=f;const g=d??((m=e.getShaderLayout)==null?void 0:m.call(e,this.source,{scanVertexAttributes:!1}));this.props.shaderLayout=Ks(this.props.shaderLayout||g||null,a)||null,this.pipeline=this._updatePipeline(),t.bindings&&this.setBindings(t.bindings)}destroy(){this._destroyed||(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.shader),this._uniformStore.destroy(),this._destroyed=!0)}predraw(e){this.updateShaderInputs(e)}dispatch(e,t,n,s){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatch(t,n,s)}finally{this._logDrawCallEnd()}}dispatchIndirect(e,t,n=0){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatchIndirect(t,n)}finally{this._logDrawCallEnd()}}_setPipeline(e){this.pipeline=this._updatePipeline(),this.pipeline.setBindings(this.bindings),e.setPipeline(this.pipeline),e.setBindings({})}setVertexCount(e){}setInstanceCount(e){}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new Eh(this.device,this.shaderInputs.modules);for(const[t,n]of Object.entries(this.shaderInputs.modules))if(Qc(n)){const s=this._uniformStore.getManagedUniformBuffer(t);this.bindings[`${t}Uniforms`]=s}}setShaderModuleProps(e){const t=this._getModuleUniforms(e),n=Object.keys(t).filter(s=>{const r=t[s];return!Xd(r)&&typeof r!="number"&&typeof r!="boolean"});for(const s of n)t[s],delete t[s]}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e)}setBindings(e){Object.assign(this.bindings,e)}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate=this._pipelineNeedsUpdate||e}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null;this.pipeline&&(E.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.shader),this._pipelineNeedsUpdate=!1,this.shader=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"compute",source:this.source,debugShaders:this.props.debugShaders}),this.pipeline=this.pipelineFactory.createComputePipeline({...this.props,shader:this.shader}),e&&this.shaderFactory.release(e)}return this.pipeline}_logDrawCallStart(){const e=E.level>3?0:RS;E.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,E.group(wo,`>>> DRAWING MODEL ${this.id}`,{collapsed:E.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=this.shaderInputs.getDebugTable();E.table(wo,e)(),E.groupEnd(wo)(),this._logOpen=!1}}_getBufferOrConstantValues(e,t){const n=Ke.getTypedArrayConstructor(t);return(e instanceof U?new n(e.debugData):e).toString()}};h(vr,"defaultProps",{...Ln.defaultProps,id:"unnamed",handle:void 0,userData:{},source:"",modules:[],defines:{},plugins:[],bindings:void 0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,shaderAssembler:yt.getDefaultShaderAssembler("wgsl"),debugShaders:void 0});let Wa=vr;function BS(i){return{type:i.type,shaderLanguage:i.info.shadingLanguage,shaderLanguageVersion:i.info.shadingLanguageVersion,gpu:i.info.gpu,limits:i.limits,features:i.features}}const OS={blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"zero",blendAlphaOperation:"add",blendAlphaSrcFactor:"constant",blendAlphaDstFactor:"zero"};class mg extends Xc{constructor(){super(...arguments),this._colorEncoderState=null}render(e){return"pickingFBO"in e?this._drawPickingBuffer(e):{decodePickingColor:null,stats:super._render(e)}}_drawPickingBuffer({layers:e,layerFilter:t,views:n,viewports:s,onViewportActive:r,pickingFBO:o,deviceRect:{x:a,y:c,width:l,height:u},cullRect:f,effects:d,pass:g="picking",pickZ:p,canvasContext:m,shaderModuleProps:b,clearColor:v}){this.pickZ=p;const _=this._resetColorEncoder(p),y=[a,c,l,u],w=super._render({target:o,layers:e,layerFilter:t,views:n,viewports:s,onViewportActive:r,cullRect:f,effects:d==null?void 0:d.filter(P=>P.useInPicking),pass:g,canvasContext:m,isPicking:!0,shaderModuleProps:b,clearColor:v??[0,0,0,0],colorMask:15,scissorRect:y});return this._colorEncoderState=null,{decodePickingColor:_&&kS.bind(null,_),stats:w}}shouldDrawLayer(e){const{pickable:t,operation:n}=e.props;return t&&n.includes("draw")||n.includes("terrain")||n.includes("mask")}getShaderModuleProps(e,t,n){var s;return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:(s=e.internalState)==null?void 0:s.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(e,t,n){var a;const s={...e.props.parameters},{pickable:r,operation:o}=e.props;return this._colorEncoderState?r&&o.includes("draw")?(Object.assign(s,OS),s.blend=!0,this.device.type==="webgpu"?s.blendConstant=af(this._colorEncoderState,e,n):s.blendColor=af(this._colorEncoderState,e,n),o.includes("terrain")&&((a=e.state)!=null&&a._hasPickingCover)&&(s.blendAlphaSrcFactor="one")):o.includes("terrain")&&(s.blend=!1):s.blend=!1,s}_resetColorEncoder(e){return this._colorEncoderState=e?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}}function af(i,e,t){const{byLayer:n,byAlpha:s}=i;let r,o=n.get(e);return o?(o.viewports.push(t),r=o.a):(r=n.size+1,r<=255?(o={a:r,layer:e,viewports:[t]},n.set(e,o),s[r]=o):(q.warn("Too many pickable layers, only picking the first 255")(),r=0)),[0,0,0,r/255]}function kS(i,e){const t=i.byAlpha[e[3]];return t&&{pickedLayer:t.layer,pickedViewports:t.viewports,pickedObjectIndex:t.layer.decodePickingColor(e)}}const si={NO_STATE:"Awaiting state",MATCHED:"Matched. State transferred from previous layer",INITIALIZED:"Initialized",AWAITING_GC:"Discarded. Awaiting garbage collection",AWAITING_FINALIZATION:"No longer matched. Awaiting garbage collection",FINALIZED:"Finalized! Awaiting garbage collection"},Qs=Symbol.for("component"),pt=Symbol.for("propTypes"),xo=Symbol.for("deprecatedProps"),mi=Symbol.for("asyncPropDefaults"),Ut=Symbol.for("asyncPropOriginal"),ht=Symbol.for("asyncPropResolved");function Si(i,e=()=>!0){return Array.isArray(i)?bg(i,e,[]):e(i)?[i]:[]}function bg(i,e,t){let n=-1;for(;++n<i.length;){const s=i[n];Array.isArray(s)?bg(s,e,t):e(s)&&t.push(s)}return t}function DS({target:i,source:e,start:t=0,count:n=1}){const s=e.length,r=n*s;let o=0;for(let a=t;o<s;o++)i[a++]=e[o];for(;o<r;)o<r-o?(i.copyWithin(t+o,t,t+o),o*=2):(i.copyWithin(t+o,t,t+r-o),o=r);return i}class $S{constructor(e,t,n){this._loadCount=0,this._subscribers=new Set,this.id=e,this.context=n,this.setData(t)}subscribe(e){this._subscribers.add(e)}unsubscribe(e){this._subscribers.delete(e)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(e,t){if(e===this._data&&!t)return;this._data=e;const n=++this._loadCount;let s=e;typeof e=="string"&&(s=ra(e)),s instanceof Promise?(this.isLoaded=!1,this._loader=s.then(r=>{this._loadCount===n&&(this.isLoaded=!0,this._error=void 0,this._content=r)}).catch(r=>{this._loadCount===n&&(this.isLoaded=!0,this._error=r||!0)})):(this.isLoaded=!0,this._error=void 0,this._content=e);for(const r of this._subscribers)r.onChange(this.getData())}}class FS{constructor(e){var t;this.protocol=e.protocol||"resource://",this._context={device:e.device,gl:(t=e.device)==null?void 0:t.gl,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(e){return e.startsWith(this.protocol)?!0:e in this._resources}add({resourceId:e,data:t,forceUpdate:n=!1,persistent:s=!0}){let r=this._resources[e];r?r.setData(t,n):(r=new $S(e,t,this._context),this._resources[e]=r),r.persistent=s}remove(e){const t=this._resources[e];t&&(t.delete(),delete this._resources[e])}unsubscribe({consumerId:e}){const t=this._consumers[e];if(t){for(const n in t){const s=t[n],r=this._resources[s.resourceId];r&&r.unsubscribe(s)}delete this._consumers[e],this.prune()}}subscribe({resourceId:e,onChange:t,consumerId:n,requestId:s="default"}){const{_resources:r,protocol:o}=this;e.startsWith(o)&&(e=e.replace(o,""),r[e]||this.add({resourceId:e,data:null,persistent:!1}));const a=r[e];if(this._track(n,s,a,t),a)return a.getData()}prune(){this._pruneRequest||(this._pruneRequest=setTimeout(()=>this._prune(),0))}finalize(){for(const e in this._resources)this._resources[e].delete()}_track(e,t,n,s){const r=this._consumers,o=r[e]=r[e]||{};let a=o[t];const c=a&&a.resourceId&&this._resources[a.resourceId];c&&(c.unsubscribe(a),this.prune()),n&&(a?(a.onChange=s,a.resourceId=n.id):a={onChange:s,resourceId:n.id},o[t]=a,n.subscribe(a))}_prune(){this._pruneRequest=null;for(const e of Object.keys(this._resources)){const t=this._resources[e];!t.persistent&&!t.inUse()&&(t.delete(),delete this._resources[e])}}}const NS="layerManager.setLayers",US="layerManager.activateViewport";class zS{constructor(e,t){var a;this._lastRenderedLayers=[],this._needsRedraw=!1,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=c=>{pe(US,this,c),c&&(this.context.viewport=c)};const{deck:n,stats:s,viewport:r,timeline:o}=t||{};this.layers=[],this.resourceManager=new FS({device:e,protocol:"deck://"}),this.context={mousePosition:null,userData:{},layerManager:this,device:e,gl:e==null?void 0:e.gl,deck:n,shaderAssembler:gE(((a=e==null?void 0:e.info)==null?void 0:a.shadingLanguage)||"glsl"),defaultShaderModules:[e2],renderPass:void 0,stats:s||new xr({id:"deck.gl"}),viewport:r||new Bi({id:"DEFAULT-INITIAL-VIEWPORT"}),timeline:o||new fg,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){this.resourceManager.finalize();for(const e of this.layers)this._finalizeLayer(e)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);for(const n of this.layers){const s=n.getNeedsRedraw(e);t=t||s}return t}needsUpdate(){return this._nextLayers&&this._nextLayers!==this._lastRenderedLayers?"layers changed":this._defaultShaderModulesChanged?"shader modules changed":this._needsUpdate}setNeedsRedraw(e){this._needsRedraw=this._needsRedraw||e}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e}getLayers({layerIds:e}={}){return e?this.layers.filter(t=>e.find(n=>t.id.indexOf(n)===0)):this.layers}setProps(e){"debug"in e&&(this._debug=e.debug),"userData"in e&&(this.context.userData=e.userData),"layers"in e&&(this._nextLayers=e.layers),"onError"in e&&(this.context.onError=e.onError)}setLayers(e,t){pe(NS,this,t,e),this._lastRenderedLayers=e;const n=Si(e,Boolean);for(const s of n)s.context=this.context;this._updateLayers(this.layers,n)}updateLayers(){const e=this.needsUpdate();e&&(this.setNeedsRedraw(`updating layers: ${e}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,e)),this._nextLayers=null}addDefaultShaderModule(e){const{defaultShaderModules:t}=this.context;t.find(n=>n.name===e.name)||(t.push(e),this._defaultShaderModulesChanged=!0)}removeDefaultShaderModule(e){const{defaultShaderModules:t}=this.context,n=t.findIndex(s=>s.name===e.name);n>=0&&(t.splice(n,1),this._defaultShaderModulesChanged=!0)}_handleError(e,t,n){n.raiseError(t,`${e} of ${n}`)}_updateLayers(e,t){const n={};for(const o of e)n[o.id]?q.warn(`Multiple old layers with same id ${o.id}`)():n[o.id]=o;if(this._defaultShaderModulesChanged){for(const o of e)o.setNeedsUpdate(),o.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}const s=[];this._updateSublayersRecursively(t,n,s),this._finalizeOldLayers(n);let r=!1;for(const o of s)if(o.hasUniformTransition()){r=`Uniform transition in ${o}`;break}this._needsUpdate=r,this.layers=s}_updateSublayersRecursively(e,t,n){for(const s of e){s.context=this.context;const r=t[s.id];r===null&&q.warn(`Multiple new layers with same id ${s.id}`)(),t[s.id]=null;let o=null;try{this._debug&&r!==s&&s.validateProps(),r?(this._transferLayerState(r,s),this._updateLayer(s)):this._initializeLayer(s),n.push(s),o=s.isComposite?s.getSubLayers():null}catch(a){this._handleError("matching",a,s)}o&&this._updateSublayersRecursively(o,t,n)}}_finalizeOldLayers(e){for(const t in e){const n=e[t];n&&this._finalizeLayer(n)}}_initializeLayer(e){try{e._initialize(),e.lifecycle=si.INITIALIZED}catch(t){this._handleError("initialization",t,e)}}_transferLayerState(e,t){t._transferState(e),t.lifecycle=si.MATCHED,t!==e&&(e.lifecycle=si.AWAITING_GC)}_updateLayer(e){try{e._update()}catch(t){this._handleError("update",t,e)}}_finalizeLayer(e){this._needsRedraw=this._needsRedraw||`finalized ${e}`,e.lifecycle=si.AWAITING_FINALIZATION;try{e._finalize(),e.lifecycle=si.FINALIZED}catch(t){this._handleError("finalization",t,e)}}}function ve(i,e,t){if(i===e)return!0;if(!t||!i||!e)return!1;if(Array.isArray(i)){if(!Array.isArray(e)||i.length!==e.length)return!1;for(let n=0;n<i.length;n++)if(!ve(i[n],e[n],t-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof i=="object"&&typeof e=="object"){const n=Object.keys(i),s=Object.keys(e);if(n.length!==s.length)return!1;for(const r of n)if(!e.hasOwnProperty(r)||!ve(i[r],e[r],t-1))return!1;return!0}return!1}const bi="default-canvas";class GS{constructor(e){this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=e.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw="First render",this._needsUpdate="Initialize",this._eventManager=e.eventManager,this._eventManagers=e.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:e.onViewStateChange,onInteractionStateChange:e.onInteractionStateChange},this._pickPosition=e.pickPosition,this._getCanvasContext=e.getCanvasContext,Object.seal(this),this.setProps(e)}finalize(){for(const e in this.controllers){const t=this.controllers[e];t&&t.finalize()}this.controllers={}}needsRedraw(e={clearRedrawFlags:!1}){const t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e,this._needsRedraw=this._needsRedraw||e}updateViewStates(){for(const e in this.controllers){const t=this.controllers[e];t&&t.updateTransition()}}getViewports(e){return e?this._viewports.filter(t=>{const n=!e.canvasId||this.getCanvasId(t.id)===e.canvasId,s=!("x"in e)||t.containsPixel(e);return n&&s}):this._viewports}getViews(){const e={};return this.views.forEach(t=>{e[t.id]=t}),e}getView(e){return this.views.find(t=>t.id===e)}getViewState(e){const t=typeof e=="string"?this.getView(e):e,n=t&&this.viewState[t.getViewStateId()]||this.viewState;return t?t.filterViewState(n):n}getViewport(e){return this._viewportMap[e]}getCanvasId(e){var n;const t=typeof e=="string"?this.getView(e):e;return t?((n=this._viewEventManagers[t.id])==null?void 0:n.canvasId)||this._getCanvasIdFromView(t):void 0}unproject(e,t){const n=this.getViewports(),s={x:e[0],y:e[1]};for(let r=n.length-1;r>=0;--r){const o=n[r];if(o.containsPixel(s)){const a=e.slice();return a[0]-=o.x,a[1]-=o.y,o.unproject(a,t)}}return null}setProps(e){e.views&&this._setViews(e.views),e.viewState&&this._setViewState(e.viewState),("width"in e||"height"in e)&&this._setSize(e.width,e.height),"pickPosition"in e&&(this._pickPosition=e.pickPosition),"eventManagers"in e&&this._setEventManagers(e.eventManagers||{}),this._isUpdating||this._update()}_update(){this._isUpdating=!0;try{this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports()),this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports())}finally{this._isUpdating=!1}}_hasViewState(e){const t=e.props.viewState;if(t&&typeof t=="object"&&!t.id||this.viewState[e.getViewStateId()])return!0;const n=Object.values(this.viewState);return n.length===0||n.some(s=>!s||typeof s!="object"||Array.isArray(s))}_setSize(e,t){(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.setNeedsUpdate("Size changed"))}_setViews(e){if(e=Si(e,Boolean),this._diffViews(e,this.views)){const n=new Set;for(const s of e)n.has(s.id)&&q.warn(`Multiple views with same id ${s.id}`)(),n.add(s.id);this.setNeedsUpdate("views changed")}this.views=e}_setViewState(e){e?(!ve(e,this.viewState,3)&&this.setNeedsUpdate("viewState changed"),this.viewState=e):q.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(e){this._eventManagers!==e&&(this._eventManagers=e,this.setNeedsUpdate("eventManagers changed"))}_getCanvasIdFromView(e){var t,n;return e.props.canvasId||((n=(t=this._getCanvasContext)==null?void 0:t.call(this,e.id))==null?void 0:n.id)||bi}_getCanvasDimensions(e){var r;const t=(r=this._getCanvasContext)==null?void 0:r.call(this,e.id),[n,s]=(t==null?void 0:t.getCSSSize())||[this.width,this.height];return{width:n,height:s}}_getViewEventManager(e){const t=this.getCanvasId(e)||bi;return{canvasId:t,eventManager:this._eventManagers[t]||this._eventManager}}_startViewportRebuild(){const e=this.controllers,t=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:e,oldViewEventManagers:t}}_getReusableController(e,t,n){return e&&((t==null?void 0:t.canvasId)!==n.canvasId||(t==null?void 0:t.eventManager)!==n.eventManager)?(e.finalize(),null):e}_createController(e,t){const n=t.type;return new n({timeline:this.timeline,eventManager:this._getViewEventManager(e).eventManager,onViewStateChange:this._eventCallbacks.onViewStateChange,onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:r=>{var o;return(o=this.getView(e.id))==null?void 0:o.makeViewport({viewState:r,...this._getCanvasDimensions(e)})},pickPosition:(r,o)=>{var a;return(a=this._pickPosition)==null?void 0:a.call(this,r,o,e.id)}})}_updateController(e,t,n,s){const r=e.controller;if(r&&n){const o={...t,...r,id:e.id,x:n.x,y:n.y,width:n.width,height:n.height};return(!s||s.constructor!==r.type)&&(s=this._createController(e,o)),s&&s.setProps(o),s}return null}_rebuildViewports(){const{views:e}=this,{oldControllers:t,oldViewEventManagers:n}=this._startViewportRebuild(),s=new Map;e.forEach((o,a)=>{s.has(o.id)||s.set(o.id,a)});let r=!1;for(let o=e.length;o--;){const a=e[o],{width:c,height:l}=this._getCanvasDimensions(a),u=this.getViewState(a),f=a.makeViewport({viewState:u,width:c,height:l});if(s.get(a.id)!==o){f&&this._viewports.unshift(f);continue}const d=this._getViewEventManager(a);this._viewEventManagers[a.id]=d;let g=this._getReusableController(t[a.id],n[a.id],d),p=!!a.controller;p&&!this._hasViewState(a)&&(p=!1),p&&!g&&(r=!0),(r||!p)&&g&&(g.finalize(),g=null),this.controllers[a.id]=p?this._updateController(a,u,f,g):null,f&&this._viewports.unshift(f)}for(const o in t){const a=t[o];a&&!this.controllers[o]&&a.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach(e=>{e.id&&(this._viewportMap[e.id]=this._viewportMap[e.id]||e)})}_diffViews(e,t){return e.length!==t.length?!0:e.some((n,s)=>!e[s].equals(t[s]))}}const jS=/^(?:\d+\.?\d*|\.\d+)$/;function Te(i){switch(typeof i){case"number":if(!Number.isFinite(i))throw new Error(`Could not parse position string ${i}`);return{type:"literal",value:i};case"string":try{const e=VS(i);return new WS(e).parseExpression()}catch(e){const t=e instanceof Error?e.message:String(e);throw new Error(`Could not parse position string ${i}: ${t}`)}default:throw new Error(`Could not parse position string ${i}`)}}function Ha(i,e){switch(i.type){case"literal":return i.value;case"percentage":return Math.round(i.value*e);case"binary":const t=Ha(i.left,e),n=Ha(i.right,e);return i.operator==="+"?t+n:t-n;default:throw new Error("Unknown layout expression type")}}function Le(i,e){return Ha(i,e)}function VS(i){const e=[];let t=0;for(;t<i.length;){const n=i[t];if(/\s/.test(n)){t++;continue}if(n==="+"||n==="-"||n==="("||n===")"||n==="%"){e.push({type:"symbol",value:n}),t++;continue}if(cf(n)||n==="."){const s=t;let r=n===".";for(t++;t<i.length;){const a=i[t];if(cf(a)){t++;continue}if(a==="."&&!r){r=!0,t++;continue}break}const o=i.slice(s,t);if(!jS.test(o))throw new Error("Invalid number token");e.push({type:"number",value:parseFloat(o)});continue}if(lf(n)){const s=t;for(;t<i.length&&lf(i[t]);)t++;const r=i.slice(s,t).toLowerCase();e.push({type:"word",value:r});continue}throw new Error("Invalid token in position string")}return e}class WS{constructor(e){this.index=0,this.tokens=e}parseExpression(){const e=this.parseBinaryExpression();if(this.index<this.tokens.length)throw new Error("Unexpected token at end of expression");return e}parseBinaryExpression(){let e=this.parseFactor(),t=this.peek();for(;HS(t);){this.index++;const n=this.parseFactor();e={type:"binary",operator:t.value,left:e,right:n},t=this.peek()}return e}parseFactor(){const e=this.peek();if(!e)throw new Error("Unexpected end of expression");if(e.type==="symbol"&&e.value==="+")return this.index++,this.parseFactor();if(e.type==="symbol"&&e.value==="-"){this.index++;const t=this.parseFactor();return{type:"binary",operator:"-",left:{type:"literal",value:0},right:t}}if(e.type==="symbol"&&e.value==="("){this.index++;const t=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw new Error("Missing closing parenthesis");return t}if(e.type==="word"&&e.value==="calc"){if(this.index++,!this.consumeSymbol("("))throw new Error("Missing opening parenthesis after calc");const t=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw new Error("Missing closing parenthesis");return t}if(e.type==="number"){this.index++;const t=e.value,n=this.peek();return n&&n.type==="symbol"&&n.value==="%"?(this.index++,{type:"percentage",value:t/100}):n&&n.type==="word"&&n.value==="px"?(this.index++,{type:"literal",value:t}):{type:"literal",value:t}}throw new Error("Unexpected token in expression")}consumeSymbol(e){const t=this.peek();return t&&t.type==="symbol"&&t.value===e?(this.index++,!0):!1}peek(){return this.tokens[this.index]||null}}function cf(i){return i>="0"&&i<="9"}function lf(i){return i>="a"&&i<="z"||i>="A"&&i<="Z"}function HS(i){return!!(i&&i.type==="symbol"&&(i.value==="+"||i.value==="-"))}function yg(i,...e){const t=Object.assign(Object.create({id:i}),...e);return t.id===void 0&&delete t.id,t}function qS(i,e){const t={...i};for(const n in e)n!=="id"&&(Array.isArray(t[n])&&Array.isArray(e[n])?t[n]=YS(t[n],e[n]):t[n]=e[n]);return t}function YS(i,e){i=i.slice();for(let t=0;t<e.length;t++){const n=e[t];Number.isFinite(n)&&(i[t]=n)}return i}class _g{constructor(e){const{id:t,x:n=0,y:s=0,width:r="100%",height:o="100%",padding:a=null}=e;this.id=t||this.constructor.displayName||"view";const c=Object.prototype.hasOwnProperty.call(e,"id")?e.id:void 0;this.props=yg(this.id,e,{id:c||void 0}),this._x=Te(n),this._y=Te(s),this._width=Te(r),this._height=Te(o),this._padding=a&&{left:Te(a.left||0),right:Te(a.right||0),top:Te(a.top||0),bottom:Te(a.bottom||0)},this.equals=this.equals.bind(this),Object.seal(this)}equals(e){return this===e?!0:this.constructor===e.constructor&&ve({...this.props,id:this.id},{...e.props,id:e.id},2)}clone(e){const t=this.constructor;return new t({...this.props,...e})}makeViewport({width:e,height:t,viewState:n}){n=this.filterViewState(n);const s=this.getDimensions({width:e,height:t});if(!s.height||!s.width)return null;const r=this.getViewportType(n);return new r({...n,...this.props,id:this.id,...s})}getViewStateId(){const{viewState:e}=this.props;return typeof e=="string"?e:(e==null?void 0:e.id)||this.id}filterViewState(e){return this.props.viewState&&typeof this.props.viewState=="object"?this.props.viewState.id?qS(e,this.props.viewState):this.props.viewState:e}getDimensions({width:e,height:t}){const n={x:Le(this._x,e),y:Le(this._y,t),width:Le(this._width,e),height:Le(this._height,t)};return this._padding&&(n.padding={left:Le(this._padding.left,e),top:Le(this._padding.top,t),right:Le(this._padding.right,e),bottom:Le(this._padding.bottom,t)}),n}get controller(){const e=this.props.controller;return e?e===!0?{type:this.ControllerType}:typeof e=="function"?{type:e}:{type:this.ControllerType,...e}:null}}class kr{constructor(e){this._inProgress=!1,this._handle=null,this.time=0,this.settings={duration:0},this._timeline=e}get inProgress(){return this._inProgress}start(e){var t,n;this.cancel(),this.settings=e,this._inProgress=!0,(n=(t=this.settings).onStart)==null||n.call(t,this)}end(){var e,t;this._inProgress&&(this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1,(t=(e=this.settings).onEnd)==null||t.call(e,this))}cancel(){var e,t;this._inProgress&&((t=(e=this.settings).onInterrupt)==null||t.call(e,this),this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1)}update(){var e,t;if(!this._inProgress)return!1;if(this._handle===null){const{_timeline:n,settings:s}=this;this._handle=n.addChannel({delay:n.getTime(),duration:s.duration})}return this.time=this._timeline.getTime(this._handle),this._onUpdate(),(t=(e=this.settings).onUpdate)==null||t.call(e,this),this._timeline.isFinished(this._handle)&&this.end(),!0}_onUpdate(){}}const uf=()=>{},ff={mode:"preserve"},XS={mode:"hard"},qa={BREAK:1,SNAP_TO_END:2,IGNORE:3},ZS=i=>i,KS=qa.BREAK;class QS{constructor(e){this._onTransitionUpdate=t=>{const{time:n,settings:{interpolator:s,startProps:r,endProps:o,duration:a,easing:c}}=t,l=c(n/a),u=s.interpolateProps(r,o,l);this.propsInTransition=this.getControllerState({...this.props,...u},ff).getViewportProps(),this.onViewStateChange({viewState:this.propsInTransition,oldViewState:this.props})},this.getControllerState=e.getControllerState,this.propsInTransition=null,this.transition=new kr(e.timeline),this.onViewStateChange=e.onViewStateChange||uf,this.onStateChange=e.onStateChange||uf}finalize(){this.transition.cancel()}getViewportInTransition(){return this.propsInTransition}processViewStateChange(e){let t=!1;const n=this.props;if(this.props=e,!n||this._shouldIgnoreViewportChange(n,e))return!1;if(this._isTransitionEnabled(e)){let s=n;if(this.transition.inProgress){const{interruption:r,endProps:o}=this.transition.settings;s={...n,...r===qa.SNAP_TO_END?o:this.propsInTransition||n}}this._triggerTransition(s,e),t=!0}else this.transition.cancel();return t}updateTransition(){this.transition.update()}_isTransitionEnabled(e){const{transitionDuration:t,transitionInterpolator:n}=e;return(t>0||t==="auto")&&!!n}_isUpdateDueToCurrentTransition(e){return this.transition.inProgress&&this.propsInTransition?this.transition.settings.interpolator.arePropsEqual(e,this.propsInTransition):!1}_shouldIgnoreViewportChange(e,t){return this.transition.inProgress?this.transition.settings.interruption===qa.IGNORE||this._isUpdateDueToCurrentTransition(t):this._isTransitionEnabled(t)?t.transitionInterpolator.arePropsEqual(e,t):!0}_triggerTransition(e,t){const n=this.getControllerState(e,ff),s=this.getControllerState(t,XS).shortestPathFrom(n),r=t.transitionInterpolator,o=r.getDuration?r.getDuration(e,t):t.transitionDuration;if(o===0)return;const a=r.initializeProps(e,s);this.propsInTransition={};const c={duration:o,easing:t.transitionEasing||ZS,interpolator:r,interruption:t.transitionInterruption||KS,startProps:a.start,endProps:a.end,onStart:t.onTransitionStart,onUpdate:this._onTransitionUpdate,onInterrupt:this._onTransitionEnd(t.onTransitionInterrupt),onEnd:this._onTransitionEnd(t.onTransitionEnd)};this.transition.start(c),this.onStateChange({inTransition:!0}),this.updateTransition()}_onTransitionEnd(e){return t=>{this.propsInTransition=null,this.onStateChange({inTransition:!1,isZooming:!1,isPanning:!1,isRotating:!1}),e==null||e(t)}}}function Y(i,e){if(!i)throw new Error(e||"deck.gl: assertion failed.")}class vg{constructor(e){const{compare:t,extract:n,required:s}=e;this._propsToCompare=t,this._propsToExtract=n||t,this._requiredProps=s}arePropsEqual(e,t){for(const n of this._propsToCompare)if(!(n in e)||!(n in t)||!gi(e[n],t[n]))return!1;return!0}initializeProps(e,t){const n={},s={};for(const r of this._propsToExtract)(r in e||r in t)&&(n[r]=e[r],s[r]=t[r]);return this._checkRequiredProps(n),this._checkRequiredProps(s),{start:n,end:s}}getDuration(e,t){return t.transitionDuration}_checkRequiredProps(e){this._requiredProps&&this._requiredProps.forEach(t=>{const n=e[t];Y(Number.isFinite(n)||Array.isArray(n),`${t} is required for transition`)})}}const JS=["longitude","latitude","zoom","bearing","pitch"],e1=["longitude","latitude","zoom"];class Jc extends vg{constructor(e={}){const t=Array.isArray(e)?e:e.transitionProps,n=Array.isArray(e)?{}:e;n.transitionProps=Array.isArray(t)?{compare:t,required:t}:t||{compare:JS,required:e1},super(n.transitionProps),this.opts=n}initializeProps(e,t){const n=super.initializeProps(e,t),{makeViewport:s,around:r}=this.opts;if(s&&r){const o=s(e),a=s(t),c=o.unproject(r);n.start.around=r,Object.assign(n.end,{around:a.project(c),aroundPosition:c,width:t.width,height:t.height})}return n}interpolateProps(e,t,n){const s={};for(const r of this._propsToExtract)s[r]=js(e[r]||0,t[r]||0,n);if(t.aroundPosition&&this.opts.makeViewport){const r=this.opts.makeViewport({...t,...s});Object.assign(s,r.panByPosition(t.aroundPosition,js(e.around,t.around,n)))}return s}}const Ge={transitionDuration:0},t1=300,i1=300,Po=i=>1-(1-i)*(1-i),n1=i=>i===1?1:1-Math.pow(2,-10*i),Pt={WHEEL:["wheel"],PAN:["panstart","panmove","panend"],PINCH:["pinchstart","pinchmove","pinchend"],MULTI_PAN:["multipanstart","multipanmove","multipanend"],DOUBLE_CLICK:["dblclick"],DOUBLE_CLICK_DRAG:["dblclickdragstart","dblclickdragmove","dblclickdragend","dblclickdragcancel"],KEYBOARD:["keydown"]},Et={};class wg{constructor(e){this.state={},this._events={},this._interactionState={isDragging:!1},this._customEvents=[],this._eventStartBlocked=null,this._panMove=!1,this._multiPanMode=null,this._multiPanStartCenter=null,this._doubleClickDragAnchor=null,this._suppressDoubleClickUntil=0,this.invertPan=!1,this.dragMode="rotate",this.inertia=0,this.scrollZoom=!0,this.dragPan=!0,this.dragRotate=!0,this.doubleClickZoom=!0,this.doubleClickDragZoom=!0,this.touchZoom=!0,this.touchRotate=!1,this.multiTouchDrag=null,this.trackpadGesture=!1,this.zoomAround="pointer",this.keyboard=!0,this.transitionManager=new QS({...e,getControllerState:(t,n)=>new this.ControllerState({...t,constraintContext:n,makeViewport:e.makeViewport}),onViewStateChange:this._onTransition.bind(this),onStateChange:this._setInteractionState.bind(this)}),this.handleEvent=this.handleEvent.bind(this),this.eventManager=e.eventManager,this.onViewStateChange=e.onViewStateChange||(()=>{}),this.onStateChange=e.onStateChange||(()=>{}),this.makeViewport=e.makeViewport,this.pickPosition=e.pickPosition}set events(e){this.toggleEvents(this._customEvents,!1),this.toggleEvents(e,!0),this._customEvents=e,this.props&&this.setProps(this.props)}finalize(){var e;for(const t in this._events)this._events[t]&&((e=this.eventManager)==null||e.off(t,this.handleEvent));this.transitionManager.finalize()}handleEvent(e){this._controllerState=void 0;const t=this._eventStartBlocked;switch(e.type){case"panstart":return t?!1:this._onPanStart(e);case"panmove":return this._onPan(e);case"panend":return this._onPanEnd(e);case"pinchstart":return t||!this._isTrackpadGestureAllowed(e)?!1:this._onPinchStart(e);case"pinchmove":return this._isTrackpadGestureAllowed(e)?this._onPinch(e):!1;case"pinchend":return this._isTrackpadGestureAllowed(e)?this._onPinchEnd(e):!1;case"multipanstart":return t?!1:this._onMultiPanStart(e);case"multipanmove":return this._onMultiPan(e);case"multipanend":return this._onMultiPanEnd(e);case"dblclick":return this._onDoubleClick(e);case"dblclickdragstart":return t?!1:this._onDoubleClickDragStart(e);case"dblclickdragmove":return this._onDoubleClickDrag(e);case"dblclickdragend":case"dblclickdragcancel":return this._onDoubleClickDragEnd(e);case"wheel":return this._onWheel(e);case"keydown":return this._onKeyDown(e);default:return!1}}get controllerState(){return this._controllerState=this._controllerState||new this.ControllerState({makeViewport:this.makeViewport,...this.props,...this.state}),this._controllerState}getCenter(e){const{x:t,y:n}=this.props,{offsetCenter:s}=e;return[s.x-t,s.y-n]}getZoomPosition(e){if(this.zoomAround==="pointer")return e;const t=this.makeViewport(this.controllerState.getViewportProps()),[n,s]=Yc(t.center,t.pixelProjectionMatrix);return[n,s]}isPointInBounds(e,t){const{width:n,height:s}=this.props;if(t&&t.handled)return!1;const r=e[0]>=0&&e[0]<=n&&e[1]>=0&&e[1]<=s;return r&&t&&t.stopPropagation(),r}isFunctionKeyPressed(e){const{srcEvent:t}=e;return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}isDragging(){return this._interactionState.isDragging||!1}blockEvents(e){const t=setTimeout(()=>{this._eventStartBlocked===t&&(this._eventStartBlocked=null)},e);this._eventStartBlocked=t}setProps(e){e.maxBoundsPadding===void 0&&(e.maxBoundsPadding=null),e.dragMode&&(this.dragMode=e.dragMode);const t=this.props;this.props=e,"transitionInterpolator"in e||(e.transitionInterpolator=this._getTransitionProps().transitionInterpolator),this.transitionManager.processViewStateChange(e);const{inertia:n}=e;this.inertia=Number.isFinite(n)?n:n===!0?t1:0;const{scrollZoom:s=!0,dragPan:r=!0,dragRotate:o=!0,doubleClickZoom:a=!0,doubleClickDragZoom:c=!1,touchZoom:l=!0,touchRotate:u=!1,multiTouchDrag:f=u?"rotate":null,trackpadGesture:d=!1,zoomAround:g="pointer",keyboard:p=!0}=e,m=!!this.onViewStateChange;if(this.toggleEvents(Pt.WHEEL,m&&s),this.toggleEvents(Pt.PAN,m),this.toggleEvents(Pt.PINCH,m&&(l||f==="rotate")),this.toggleEvents(Pt.MULTI_PAN,m&&!!f),this.toggleEvents(Pt.DOUBLE_CLICK,m&&a),this.toggleEvents(Pt.DOUBLE_CLICK_DRAG,m&&c),this.toggleEvents(Pt.KEYBOARD,m&&p),this.scrollZoom=s,this.dragPan=r,this.dragRotate=o,this.doubleClickZoom=a,this.doubleClickDragZoom=c,this.touchZoom=l,this.touchRotate=f==="rotate",this.multiTouchDrag=f,this.trackpadGesture=d,this.zoomAround=g,this.keyboard=p,(!t||t.height!==e.height||t.width!==e.width||t.maxBounds!==e.maxBounds||t.maxBoundsPadding!==e.maxBoundsPadding)&&e.maxBounds){const v=new this.ControllerState({...e,makeViewport:this.makeViewport}),_=v.getViewportProps();Object.keys(_).some(w=>!ve(_[w],e[w],1))&&this.updateViewport(v)}}updateTransition(){this.transitionManager.updateTransition()}toggleEvents(e,t){this.eventManager&&e.forEach(n=>{this._events[n]!==t&&(this._events[n]=t,t?this.eventManager.on(n,this.handleEvent):this.eventManager.off(n,this.handleEvent))})}updateViewport(e,t=null,n={}){const s={...e.getViewportProps(),...t},r=this.controllerState!==e;if(this.state=e.getState(),this._setInteractionState(n),r){const o=this.controllerState&&this.controllerState.getViewportProps();this.onViewStateChange&&this.onViewStateChange({viewState:s,interactionState:this._interactionState,oldViewState:o,viewId:this.props.id})}}_onTransition(e){this.onViewStateChange({...e,interactionState:this._interactionState,viewId:this.props.id})}_setInteractionState(e){Object.assign(this._interactionState,e),this.onStateChange(this._interactionState)}_getConstraintContext(e,t){return this.props.rubberBand?{mode:t==="update"?"elastic":t==="end"?"rebound":"hard"}:{mode:"hard"}}_getReboundTransition(e,t){if(e.mode!=="rebound")return null;const n=t.getViewportProps();return Object.keys(n).some(r=>!ve(this.props[r],n[r],1))?{...this._getTransitionProps(),transitionDuration:i1,transitionEasing:n1}:null}_onPanStart(e){const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let n=this.isFunctionKeyPressed(e)||e.rightButton||!1;(this.invertPan||this.dragMode==="pan")&&(n=!n);const s=n?"pan":"rotate",r=this._getConstraintContext(s,"start"),o=n?this.controllerState.panStart({pos:t},r):this.controllerState.rotateStart({pos:t},r);return this._panMove=n,this.updateViewport(o,Ge,{isDragging:!0}),!0}_onPan(e){return this.isDragging()?this._panMove?this._onPanMove(e):this._onPanRotate(e):!1}_onPanEnd(e){return this.isDragging()?this._panMove?this._onPanMoveEnd(e):this._onPanRotateEnd(e):!1}_onPanMove(e){if(!this.dragPan)return!1;const t=this.getCenter(e),n=this.controllerState.pan({pos:t},this._getConstraintContext("pan","update"));return this.updateViewport(n,Ge,{isDragging:!0,isPanning:!0}),!0}_onPanMoveEnd(e){const{inertia:t}=this;if(this.dragPan&&t&&e.velocity){const n=this.getCenter(e),s=[n[0]+e.velocityX*t/2,n[1]+e.velocityY*t/2],r=this.controllerState.pan({pos:s}).panEnd();this.updateViewport(r,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Po},{isDragging:!1,isPanning:!0})}else{const n=this.controllerState,s=this._getConstraintContext("pan","end"),r=n.panEnd(s),o=this._getReboundTransition(s,r);this.updateViewport(r,o,{isDragging:!1,isPanning:!!o})}return!0}_onPanRotate(e){if(!this.dragRotate)return!1;const t=this.getCenter(e),n=this.controllerState.rotate({pos:t},this._getConstraintContext("rotate","update"));return this.updateViewport(n,Ge,{isDragging:!0,isRotating:!0}),!0}_onPanRotateEnd(e){const{inertia:t}=this;if(this.dragRotate&&t&&e.velocity){const n=this.getCenter(e),s=[n[0]+e.velocityX*t/2,n[1]+e.velocityY*t/2],r=this.controllerState.rotate({pos:s}).rotateEnd();this.updateViewport(r,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Po},{isDragging:!1,isRotating:!0})}else{const n=this.controllerState,s=this._getConstraintContext("rotate","end"),r=n.rotateEnd(s),o=this._getReboundTransition(s,r);this.updateViewport(r,o,{isDragging:!1,isRotating:!!o})}return!0}_onWheel(e){if(!this.scrollZoom||this.trackpadGesture&&e.device!=="mouse")return!1;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;e.srcEvent.preventDefault();const{speed:n=.01,smooth:s=!1}=this.scrollZoom===!0?{}:this.scrollZoom,{delta:r}=e;let o=2/(1+Math.exp(-Math.abs(r*n)));r<0&&o!==0&&(o=1/o);const a=this.getZoomPosition(t),c=s?{...this._getTransitionProps({around:a}),transitionDuration:250}:Ge,l=this.controllerState.zoom({pos:a,scale:o});return this.updateViewport(l,c,{isZooming:!0,isPanning:!0}),s||this._setInteractionState({isZooming:!1,isPanning:!1}),!0}_onMultiPanStart(e){const{multiTouchDrag:t}=this;if(!t||!this._isMultiPanEventAllowed(e,t))return!1;const n=e.offsetCenter;if(!this.isPointInBounds(this.getCenter(e),e))return!1;const s=e.pointerType==="trackpad",r={x:n.x-(s?0:e.deltaX),y:n.y-(s?0:e.deltaY)},o={...e,offsetCenter:r},a=this.getCenter(o),c=t==="pan"?this.controllerState.panStart({pos:a},this._getConstraintContext("pan","start")):this.controllerState.rotateStart({pos:a},this._getConstraintContext("rotate","start"));return this._multiPanMode=t,this._multiPanStartCenter=r,this.updateViewport(c,Ge,{isDragging:!0}),!0}_onMultiPan(e){const{mode:t,event:n}=this._getMultiPanEvent(e);return!t||!n||!this.isDragging()?!1:t==="pan"?this._onPanMove(n):this._onPanRotate(n)}_onMultiPanEnd(e){const{mode:t,event:n}=this._getMultiPanEvent(e);if(!t||!n||!this.isDragging())return this._resetMultiPan(),!1;const s=t==="pan"?this._onPanMoveEnd(n):this._onPanRotateEnd(n);return this._resetMultiPan(),s}_isTrackpadGestureAllowed(e){return e.pointerType!=="trackpad"||this.trackpadGesture}_isMultiPanEventAllowed(e,t){return e.pointerType==="trackpad"?this.trackpadGesture&&(t==="pan"?this.dragPan:this.dragRotate):e.pointerType==="touch"&&(t==="pan"?this.dragPan:this.dragRotate)}_getMultiPanEvent(e){const t=this._multiPanMode,n=this._multiPanStartCenter;return!t||!n?{mode:null,event:null}:{mode:t,event:{...e,offsetCenter:{x:n.x+e.deltaX,y:n.y+e.deltaY}}}}_resetMultiPan(){this._multiPanMode=null,this._multiPanStartCenter=null}_onPinchStart(e){this._doubleClickDragAnchor=null;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;const n=this.controllerState.zoomStart({pos:this.getZoomPosition(t)},this._getConstraintContext("zoom","start")).rotateStart({pos:t},this._getConstraintContext("rotate","start"));return Et._startPinchRotation=e.rotation,Et._lastPinchEvent=e,this.updateViewport(n,Ge,{isDragging:!0}),!0}_onPinch(e){if(!this.touchZoom&&!this.touchRotate||!this.isDragging())return!1;let t=this.controllerState;if(this.touchZoom){const{scale:n}=e,s=this.getCenter(e);t=t.zoom({pos:this.getZoomPosition(s),scale:n},this._getConstraintContext("zoom","update"))}if(this.touchRotate){const{rotation:n}=e;t=t.rotate({deltaAngleX:Et._startPinchRotation-n},this._getConstraintContext("rotate","update"))}return this.updateViewport(t,Ge,{isDragging:!0,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:this.touchRotate}),Et._lastPinchEvent=e,!0}_onPinchEnd(e){if(!this.isDragging())return!1;const{inertia:t}=this,{_lastPinchEvent:n}=Et;if(this.touchZoom&&t&&n&&e.scale!==n.scale){const s=this.getCenter(e),r=this.getZoomPosition(s);let o=this.controllerState.rotateEnd();const a=Math.log2(e.scale),c=(a-Math.log2(n.scale))/(e.deltaTime-n.deltaTime),l=Math.pow(2,a+c*t/2);o=o.zoom({pos:r,scale:l}).zoomEnd(),this.updateViewport(o,{...this._getTransitionProps({around:r}),transitionDuration:t,transitionEasing:Po},{isDragging:!1,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:!1}),this.blockEvents(t)}else{const s=this.controllerState,r=this._getConstraintContext("zoom","end"),o=this._getConstraintContext("rotate","end"),a=s.zoomEnd(r).rotateEnd(o),c=this._getReboundTransition(this.touchZoom?r:o,a);this.updateViewport(a,c,{isDragging:!1,isPanning:!!c&&this.touchZoom,isZooming:!!c&&this.touchZoom,isRotating:!!c&&this.touchRotate})}return Et._startPinchRotation=null,Et._lastPinchEvent=null,!0}_onDoubleClick(e){if(!this.doubleClickZoom||Date.now()<this._suppressDoubleClickUntil)return!1;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;const n=this.isFunctionKeyPressed(e),s=this.getZoomPosition(t),r=this.controllerState.zoom({pos:s,scale:n?.5:2});return this.updateViewport(r,this._getTransitionProps({around:s}),{isZooming:!0,isPanning:!0}),this.blockEvents(100),!0}_onDoubleClickDragStart(e){if(!this.doubleClickDragZoom)return this._doubleClickDragAnchor=null,!1;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return this._doubleClickDragAnchor=null,!1;this._doubleClickDragAnchor=this.getZoomPosition(t);let n=this.controllerState.zoomStart({pos:this._doubleClickDragAnchor},this._getConstraintContext("zoom","start"));return e.scale!==1&&(n=n.zoom({pos:this._doubleClickDragAnchor,scale:e.scale},this._getConstraintContext("zoom","update"))),this.updateViewport(n,Ge,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDrag(e){const t=this._doubleClickDragAnchor;if(!t)return!1;const n=this.controllerState.zoom({pos:t,scale:e.scale},this._getConstraintContext("zoom","update"));return this.updateViewport(n,Ge,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDragEnd(e){if(!this._doubleClickDragAnchor)return!1;this._doubleClickDragAnchor=null;const n=this.controllerState,s=this._getConstraintContext("zoom","end"),r=n.zoomEnd(s),o=this._getReboundTransition(s,r);return this.updateViewport(r,o,{isDragging:!1,isPanning:!!o,isZooming:!!o}),this._suppressDoubleClickUntil=Date.now()+100,this.blockEvents(100),!0}_onKeyDown(e){if(!this.keyboard)return!1;const t=this.isFunctionKeyPressed(e),{zoomSpeed:n,moveSpeed:s,rotateSpeedX:r,rotateSpeedY:o}=this.keyboard===!0?{}:this.keyboard,{controllerState:a}=this;let c;const l={};switch(e.srcEvent.code){case"Minus":c=t?a.zoomOut(n).zoomOut(n):a.zoomOut(n),l.isZooming=!0;break;case"Equal":c=t?a.zoomIn(n).zoomIn(n):a.zoomIn(n),l.isZooming=!0;break;case"ArrowLeft":t?(c=a.rotateLeft(r),l.isRotating=!0):(c=a.moveLeft(s),l.isPanning=!0);break;case"ArrowRight":t?(c=a.rotateRight(r),l.isRotating=!0):(c=a.moveRight(s),l.isPanning=!0);break;case"ArrowUp":t?(c=a.rotateUp(o),l.isRotating=!0):(c=a.moveUp(s),l.isPanning=!0);break;case"ArrowDown":t?(c=a.rotateDown(o),l.isRotating=!0):(c=a.moveDown(s),l.isPanning=!0);break;default:return!1}return this.updateViewport(c,this._getTransitionProps(),l),!0}_getTransitionProps(e){const{transition:t}=this;return!t||!t.transitionInterpolator?Ge:e?{...t,transitionInterpolator:new Jc({...e,...t.transitionInterpolator.opts,makeViewport:this.controllerState.makeViewport})}:t}}const Lt=Symbol("constraintAround");class s1{constructor(e,t,n,s){this.makeViewport=n,this._viewportProps=this.applyConstraints(e,s),this._state=t}getViewportProps(){return this._viewportProps}getState(){return this._state}}function Eo(i,e,t){const n=i-e;return n&&Number.isFinite(n)?e+n*t/(t+Math.abs(n)):e}function Js(i,e,t){const n=Le(Te((t==null?void 0:t.left)??0),i),s=Le(Te((t==null?void 0:t.right)??0),i),r=Le(Te((t==null?void 0:t.top)??0),e),o=Le(Te((t==null?void 0:t.bottom)??0),e);return{x:n,y:r,width:i-n-s,height:e-r-o}}function xg(i,e,t){let[n,s]=i.project(e);return n=Number.isFinite(n)?n:i.width/2,s=Number.isFinite(s)?s:i.height/2,{left:n-t.x,right:t.x+t.width-n,top:s-t.y,bottom:t.y+t.height-s}}const df=5,r1=1.2,hf=512,Pg=[[-1/0,-90],[1/0,90]],o1=1;function Wi([i,e]){if(Math.abs(e)>90&&(e=Math.sign(e)*90),Number.isFinite(i)){const[n,s]=Nt([i,e]);return[n,te(s,0,hf)]}const[,t]=Nt([0,e]);return[i,te(t,0,hf)]}class Eg extends s1{constructor(e){const{width:t,height:n,latitude:s,longitude:r,zoom:o,bearing:a=0,pitch:c=0,altitude:l=1.5,position:u=[0,0,0],maxZoom:f=20,minZoom:d=0,maxPitch:g=60,minPitch:p=0,startPanLngLat:m,startZoomLngLat:b,startRotatePos:v,startRotateLngLat:_,startBearing:y,startPitch:w,startZoom:x,normalize:P=!0,rubberBand:L=!1}=e,{[Lt]:C}=e;Y(Number.isFinite(r)),Y(Number.isFinite(s)),Y(Number.isFinite(o));const O=e.maxBounds||(P?Pg:null),M=e.maxBoundsPadding||null;super({width:t,height:n,latitude:s,longitude:r,zoom:o,bearing:a,pitch:c,altitude:l,maxZoom:f,minZoom:d,maxPitch:g,minPitch:p,normalize:P,position:u,maxBounds:O,maxBoundsPadding:M,rubberBand:L,[Lt]:C},{startPanLngLat:m,startZoomLngLat:b,startRotatePos:v,startRotateLngLat:_,startBearing:y,startPitch:w,startZoom:x},e.makeViewport,e.constraintContext),this.getAltitude=e.getAltitude}panStart({pos:e},t){return this._getUpdatedState({startPanLngLat:this._unproject(e)},t)}pan({pos:e,startPos:t},n){const s=this.getState().startPanLngLat||this._unproject(t);if(!s)return this;const o=this.makeViewport(this.getViewportProps()).panByPosition(s,e);return this._getUpdatedState(o,n)}panEnd(e){return this._getUpdatedState({startPanLngLat:null},e)}rotateStart({pos:e}){var n;const t=(n=this.getAltitude)==null?void 0:n.call(this,e);return this._getUpdatedState({startRotatePos:e,startRotateLngLat:t!==void 0?this._unproject3D(e,t):void 0,startBearing:this.getViewportProps().bearing,startPitch:this.getViewportProps().pitch})}rotate({pos:e,deltaAngleX:t=0,deltaAngleY:n=0}){const{startRotatePos:s,startRotateLngLat:r,startBearing:o,startPitch:a}=this.getState();if(!s||o===void 0||a===void 0)return this;let c;if(e?c=this._getNewRotation(e,s,a,o):c={bearing:o+t,pitch:a+n},r){const l=this.makeViewport({...this.getViewportProps(),...c}),u="panByPosition3D"in l?"panByPosition3D":"panByPosition";return this._getUpdatedState({...c,...l[u](r,s)})}return this._getUpdatedState(c)}rotateEnd(){return this._getUpdatedState({startRotatePos:null,startRotateLngLat:null,startBearing:null,startPitch:null})}zoomStart({pos:e},t){return this._getUpdatedState({startZoomLngLat:this._unproject(e),startZoom:this.getViewportProps().zoom},t)}zoom({pos:e,startPos:t,scale:n},s){let{startZoom:r,startZoomLngLat:o}=this.getState();return o||(r=this.getViewportProps().zoom,o=this._unproject(t)||this._unproject(e)),o?this._getUpdatedState({zoom:r+Math.log2(n),[Lt]:{position:o,screenPosition:e}},s):this}zoomEnd(e){return this._getUpdatedState({startZoomLngLat:null,startZoom:null},e)}zoomIn(e=2,t){return this._zoomFromCenter(e,t)}zoomOut(e=2,t){return this._zoomFromCenter(1/e,t)}moveLeft(e=100,t){return this._panFromCenter([e,0],t)}moveRight(e=100,t){return this._panFromCenter([-e,0],t)}moveUp(e=100,t){return this._panFromCenter([0,e],t)}moveDown(e=100,t){return this._panFromCenter([0,-e],t)}rotateLeft(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing-e})}rotateRight(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing+e})}rotateUp(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch+e})}rotateDown(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch-e})}shortestPathFrom(e){const t=e.getViewportProps(),n={...this.getViewportProps()},{bearing:s,longitude:r}=n;return Math.abs(s-t.bearing)>180&&(n.bearing=s<0?s+360:s-360),Math.abs(r-t.longitude)>180&&(n.longitude=r<0?r+360:r-360),n}applyConstraints(e,t){const n=e,s=n[Lt];delete n[Lt];const{maxPitch:r,minPitch:o,pitch:a,bearing:c,normalize:l,maxBounds:u,rubberBand:f}=e;l&&(c<-180||c>180)&&(e.bearing=In(c+180,360)-180),e.pitch=te(a,o,r);const d=this._constrainZoom(e.zoom,e),g=f&&(t==null?void 0:t.mode)==="elastic";if(e.zoom=(t==null?void 0:t.mode)==="preserve"?e.zoom:g?Eo(e.zoom,d,o1):d,s){const p=this.makeViewport(e);Object.assign(e,p.panByPosition(s.position,s.screenPosition))}if(l&&(e.longitude<-180||e.longitude>180)&&(e.longitude=In(e.longitude+180,360)-180),u){const p=Js(e.width,e.height,e.maxBoundsPadding),m=this.makeViewport({...e,bearing:0,pitch:0}),b=xg(m,[e.longitude,e.latitude],p),v=Wi(u[0]),_=Wi(u[1]),y=2**e.zoom,w=[v[0]+b.left/y,v[1]+b.bottom/y],x=[_[0]-b.right/y,_[1]-b.top/y],P=Wi([e.longitude,e.latitude]),L=[te(P[0],w[0],x[0]),te(P[1],w[1],x[1])],C=P.slice();if(p.width>=0&&(C[0]=(t==null?void 0:t.mode)==="preserve"?P[0]:g?Eo(P[0],L[0],p.width/2/y):L[0]),p.height>=0&&(C[1]=(t==null?void 0:t.mode)==="preserve"?P[1]:g?Eo(P[1],L[1],p.height/2/y):L[1]),C[0]!==P[0]||C[1]!==P[1]){const[O,M]=Gn(C);C[0]!==P[0]&&(e.longitude=O),C[1]!==P[1]&&(e.latitude=M)}}return e}_constrainZoom(e,t){t||(t=this.getViewportProps());const{maxZoom:n,maxBounds:s}=t,r=s!==null&&t.width>0&&t.height>0;let{minZoom:o}=t;if(r){const a=Js(t.width,t.height,t.maxBoundsPadding),c=Wi(s[0]),l=Wi(s[1]),u=l[0]-c[0],f=l[1]-c[1];a.width>0&&Number.isFinite(u)&&u>0&&(o=Math.max(o,Math.log2(a.width/u))),a.height>0&&Number.isFinite(f)&&f>0&&(o=Math.max(o,Math.log2(a.height/f))),o>n&&(o=n)}return te(e,o,n)}_zoomFromCenter(e,t){const{width:n,height:s}=this.getViewportProps();return this.zoom({pos:[n/2,s/2],scale:e},t)}_panFromCenter(e,t){const{width:n,height:s}=this.getViewportProps();return this.pan({startPos:[n/2,s/2],pos:[n/2+e[0],s/2+e[1]]},t)}_getUpdatedState(e,t){return new this.constructor({makeViewport:this.makeViewport,...this.getViewportProps(),...this.getState(),...e,constraintContext:t})}_unproject(e){const t=this.makeViewport(this.getViewportProps());return e&&t.unproject(e)}_unproject3D(e,t){return this.makeViewport(this.getViewportProps()).unproject(e,{targetZ:t})}_getNewRotation(e,t,n,s){const r=e[0]-t[0],o=e[1]-t[1],a=e[1],c=t[1],{width:l,height:u}=this.getViewportProps(),f=r/l;let d=0;o>0?Math.abs(u-c)>df&&(d=o/(c-u)*r1):o<0&&c>df&&(d=1-a/c),d=te(d,-1,1);const{minPitch:g,maxPitch:p}=this.getViewportProps(),m=s+180*f;let b=n;return d>0?b=n+d*(p-n):d<0&&(b=n-d*(g-n)),{pitch:b,bearing:m}}}class a1 extends wg{constructor(){super(...arguments),this.ControllerState=Eg,this.transition={transitionDuration:300,transitionInterpolator:new Jc({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch","position"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this.rotationPivot="center",this._getAltitude=e=>{if(this.rotationPivot==="2d")return 0;if(this.rotationPivot==="3d"&&this.pickPosition){const{x:t,y:n}=this.props,s=this.pickPosition(t+e[0],n+e[1]);if(s&&s.coordinate&&s.coordinate.length>=3)return s.coordinate[2]}}}setProps(e){"rotationPivot"in e&&(this.rotationPivot=e.rotationPivot||"center"),e.getAltitude=this._getAltitude,e.position=e.position||[0,0,0],e.maxBounds=e.maxBounds||(e.normalize===!1?null:Pg),super.setProps(e)}updateViewport(e,t=null,n={}){const s=e.getState();n.isDragging&&s.startRotateLngLat?n={...n,rotationPivotPosition:s.startRotateLngLat}:n.isDragging===!1&&(n={...n,rotationPivotPosition:void 0}),super.updateViewport(e,t,n)}}class el extends _g{constructor(e={}){super(e)}getViewportType(){return nt}get ControllerType(){return a1}}el.displayName="MapView";const c1=new ug;function l1(i,e){const t=i.order??1/0,n=e.order??1/0;return t-n}class u1{constructor(e){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=e,this._needsRedraw="Initial render",this._setEffects([])}addDefaultEffect(e){const t=this._defaultEffects;if(!t.find(n=>n.id===e.id)){const n=t.findIndex(s=>l1(s,e)>0);n<0?t.push(e):t.splice(n,0,e),e.setup(this._context),this._setEffects(this.effects)}}setProps(e){"effects"in e&&(ve(e.effects,this.effects,1)||this._setEffects(e.effects))}needsRedraw(e={clearRedrawFlags:!1}){const t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}getEffects(){return this._resolvedEffects}_setEffects(e){const t={};for(const s of this.effects)t[s.id]=s;const n=[];for(const s of e){const r=t[s.id];let o=s;r&&r!==s?r.setProps?(r.setProps(s.props),o=r):r.cleanup(this._context):r||s.setup(this._context),n.push(o),delete t[s.id]}for(const s in t)t[s].cleanup(this._context);this.effects=n,this._resolvedEffects=n.concat(this._defaultEffects),e.some(s=>s instanceof ug)||this._resolvedEffects.push(c1),this._needsRedraw="effects changed"}finalize(){for(const e of this._resolvedEffects)e.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}}class f1 extends Xc{shouldDrawLayer(e){const{operation:t}=e.props;return t.includes("draw")||t.includes("terrain")}render(e){return this._render(e)}}const d1="deckRenderer.renderLayers";class h1{constructor(e,t={}){this.device=e,this.stats=t.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new f1(e),this.pickLayersPass=new mg(e),this.renderCount=0,this._needsRedraw="Initial render",this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(e){this.layerFilter!==e.layerFilter&&(this.layerFilter=e.layerFilter,this._needsRedraw="layerFilter changed"),this.drawPickingColors!==e.drawPickingColors&&(this.drawPickingColors=e.drawPickingColors,this._needsRedraw="drawPickingColors changed")}renderLayers(e){const t=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,n={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,...e};if(!e.viewports.length){const a=t.render(n),c="stats"in a?a.stats:a;this._updateStats(c);return}n.effects&&this._preRender(n.effects,n);const s=this.lastPostProcessEffect?this.renderBuffers[0]:n.target;this.lastPostProcessEffect&&(n.clearColor=[0,0,0,0],n.clearCanvas=!0);const r=t.render({...n,target:s}),o="stats"in r?r.stats:r;n.effects&&(this.lastPostProcessEffect&&(n.clearCanvas=e.clearCanvas===void 0?!0:e.clearCanvas),this._postRender(n.effects,n)),this.renderCount++,pe(d1,this,o,e),this._updateStats(o)}needsRedraw(e={clearRedrawFlags:!1}){const t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}finalize(){const{renderBuffers:e}=this;for(const t of e)t.delete();e.length=0}_updateStats(e){if(!this.stats)return;let t=0;for(const{visibleCount:n}of e)t+=n;this.stats.get("Layers rendered").addCount(t)}_preRender(e,t){this.lastPostProcessEffect=null,t.preRenderStats=t.preRenderStats||{};for(const n of e)t.preRenderStats[n.id]=n.preRender(t),n.postRender&&(this.lastPostProcessEffect=n.id);this.lastPostProcessEffect&&this._resizeRenderBuffers(t.canvasContext)}_resizeRenderBuffers(e=this.device.canvasContext){const{renderBuffers:t}=this,n=e.getDrawingBufferSize(),[s,r]=n;t.length===0&&[0,1].map(o=>{const a=this.device.createTexture({sampler:{minFilter:"linear",magFilter:"linear"},width:s,height:r});t.push(this.device.createFramebuffer({id:`deck-renderbuffer-${o}`,colorAttachments:[a]}))});for(const o of t)o.resize(n)}_postRender(e,t){var o;const{renderBuffers:n}=this,s=t.target??((o=t.canvasContext)==null?void 0:o.getCurrentFramebuffer())??t.target,r={...t,inputBuffer:n[0],swapBuffer:n[1]};for(const a of e)if(a.postRender){r.target=a.id===this.lastPostProcessEffect?s:void 0;const c=a.postRender(r);r.inputBuffer=c,r.swapBuffer=c===n[0]?n[1]:n[0]}}}const g1={pickedColor:null,pickedObjectIndex:-1};function gf({pickedColors:i,decodePickingColor:e,deviceX:t,deviceY:n,deviceRadius:s,deviceRect:r}){const{x:o,y:a,width:c,height:l}=r;let u=s*s,f=-1,d=0;for(let g=0;g<l;g++){const p=g+a-n,m=p*p;if(m>u)d+=4*c;else for(let b=0;b<c;b++){if(i[d+3]-1>=0){const _=b+o-t,y=_*_+m;y<=u&&(u=y,f=d)}d+=4}}if(f>=0){const g=i.slice(f,f+4),p=e(g);if(p){const m=Math.floor(f/4/c),b=f/4-m*c;return{...p,pickedColor:g,pickedX:o+b,pickedY:a+m}}q.error("Picked non-existent layer. Is picking buffer corrupt?")()}return g1}function pf({pickedColors:i,decodePickingColor:e}){const t=new Map;if(i){for(let n=0;n<i.length;n+=4)if(i[n+3]-1>=0){const r=i.slice(n,n+4),o=r.join(",");if(!t.has(o)){const a=e(r);a?t.set(o,{...a,color:r}):q.error("Picked non-existent layer. Is picking buffer corrupt?")()}}}return Array.from(t.values())}function Ya({pickInfo:i,viewports:e,pixelRatio:t,x:n,y:s,z:r}){let o=e[0];e.length>1&&(o=p1((i==null?void 0:i.pickedViewports)||e,{x:n,y:s}));let a;if(o){const c=[n-o.x,s-o.y];r!==void 0&&(c[2]=r),a=o.unproject(c)}return{color:null,layer:null,viewport:o,index:-1,picked:!1,x:n,y:s,pixel:[n,s],coordinate:a,devicePixel:i&&"pickedX"in i?[i.pickedX,i.pickedY]:void 0,pixelRatio:t}}function mf(i){const{pickInfo:e,lastPickedInfo:t,mode:n,layers:s}=i,{pickedColor:r,pickedLayer:o,pickedObjectIndex:a}=e,c=o?[o]:[];if(n==="hover"){const f=t.index,d=t.layerId,g=o?o.props.id:null;if(g!==d||a!==f){if(g!==d){const p=s.find(m=>m.props.id===d);p&&c.unshift(p)}t.layerId=g,t.index=a,t.info=null}}const l=Ya(i),u=new Map;return u.set(null,l),c.forEach(f=>{let d={...l};f===o&&(d.color=r,d.index=a,d.picked=!0),d=Xa({layer:f,info:d,mode:n});const g=d.layer;f===o&&n==="hover"&&(t.info=d),u.set(g.id,d),n==="hover"&&g.updateAutoHighlight(d)}),u}function Xa({layer:i,info:e,mode:t}){for(;i&&e;){const n=e.layer||null;e.sourceLayer=n,e.layer=i,e=i.getPickingInfo({info:e,mode:t,sourceLayer:n}),i=i.parent}return e}function p1(i,e){for(let t=i.length-1;t>=0;t--){const n=i[t];if(n.containsPixel(e))return n}return i[0]}class m1{constructor(e,t={}){this._pickable=!0,this.device=e,this.stats=t.stats,this.pickLayersPass=new mg(e),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(e){"layerFilter"in e&&(this.layerFilter=e.layerFilter),"_pickable"in e&&(this._pickable=e._pickable)}finalize(){this.pickingFBO&&this.pickingFBO.destroy(),this.depthFBO&&this.depthFBO.destroy()}pickObjectAsync(e){return this._pickClosestObjectAsync(e)}pickObjectsAsync(e){return this._pickVisibleObjectsAsync(e)}pickObject(e){return this._pickClosestObject(e)}pickObjects(e){return this._pickVisibleObjects(e)}getLastPickedObject({x:e,y:t,layers:n,viewports:s},r=this.lastPickedInfo.info){const o=r&&r.layer&&r.layer.id,a=r&&r.viewport&&r.viewport.id,c=o?n.find(d=>d.id===o):null,l=a&&s.find(d=>d.id===a)||s[0],u=l&&l.unproject([e-l.x,t-l.y]);return{...r,...{x:e,y:t,viewport:l,coordinate:u,layer:c}}}_resizeBuffer(e=this.device.getDefaultCanvasContext()){var s,r;if(!this.pickingFBO){const o=this.device.createTexture({format:"rgba8unorm",width:1,height:1,usage:ue.RENDER_ATTACHMENT|ue.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[o],depthStencilAttachment:"depth16unorm"}),this.device.isTextureFormatRenderable("rgba32float")){const a=this.device.createTexture({format:"rgba32float",width:1,height:1,usage:ue.RENDER_ATTACHMENT|ue.COPY_SRC}),c=this.device.createFramebuffer({colorAttachments:[a],depthStencilAttachment:"depth16unorm"});this.depthFBO=c}}const[t,n]=e.getDrawingBufferSize();(s=this.pickingFBO)==null||s.resize({width:t,height:n}),(r=this.depthFBO)==null||r.resize({width:t,height:n})}_getPickable(e){if(this._pickable===!1)return null;const t=e.filter(n=>this.pickLayersPass.shouldDrawLayer(n)&&!n.isComposite);return t.length?t:null}async _pickClosestObjectAsync({layers:e,views:t,viewports:n,x:s,y:r,radius:o=0,depth:a=1,mode:c="query",unproject3D:l,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=u.cssToDeviceRatio(),p=this._getPickable(e);if(!p||n.length===0)return{result:[],emptyInfo:Ya({viewports:n,x:s,y:r,pixelRatio:g})};this._resizeBuffer(u);const m=u.cssToDevicePixels([s,r],!0),b=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],v=Math.round(o*g),{width:_,height:y}=this.pickingFBO,w=this._getPickingRect({deviceX:b[0],deviceY:b[1],deviceRadius:v,deviceWidth:_,deviceHeight:y}),x={x:s-o,y:r-o,width:o*2+1,height:o*2+1};let P;const L=[],C=new Set;for(let O=0;O<a;O++){let M;if(w){const B=await this._drawAndSampleAsync({layers:p,views:t,viewports:n,onViewportActive:f,deviceRect:w,cullRect:x,effects:d,pass:`picking:${c}`,canvasContext:u});M=gf({...B,deviceX:b[0],deviceY:b[1],deviceRadius:v,deviceRect:w})}else M={pickedColor:null,pickedObjectIndex:-1};let k;const A=this._getDepthLayers(M,p,l);if(A.length>0){const{pickedColors:B}=await this._drawAndSampleAsync({layers:A,views:t,viewports:n,onViewportActive:f,deviceRect:{x:M.pickedX??b[0],y:M.pickedY??b[1],width:1,height:1},cullRect:x,effects:d,pass:`picking:${c}:z`,canvasContext:u},!0);B[3]&&(k=B[0])}M.pickedLayer&&O+1<a&&(C.add(M.pickedLayer),M.pickedLayer.disablePickingIndex(M.pickedObjectIndex)),P=mf({pickInfo:M,lastPickedInfo:this.lastPickedInfo,mode:c,layers:p,viewports:n,x:s,y:r,z:k,pixelRatio:g});for(const B of P.values())B.layer&&L.push(B);if(!M.pickedColor)break}for(const O of C)O.restorePickingColors();return{result:L,emptyInfo:P.get(null)}}_pickClosestObject({layers:e,views:t,viewports:n,x:s,y:r,radius:o=0,depth:a=1,mode:c="query",unproject3D:l,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=u.cssToDeviceRatio(),p=this._getPickable(e);if(!p||n.length===0)return{result:[],emptyInfo:Ya({viewports:n,x:s,y:r,pixelRatio:g})};this._resizeBuffer(u);const m=u.cssToDevicePixels([s,r],!0),b=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],v=Math.round(o*g),{width:_,height:y}=this.pickingFBO,w=this._getPickingRect({deviceX:b[0],deviceY:b[1],deviceRadius:v,deviceWidth:_,deviceHeight:y}),x={x:s-o,y:r-o,width:o*2+1,height:o*2+1};let P;const L=[],C=new Set;for(let O=0;O<a;O++){let M;if(w){const B=this._drawAndSample({layers:p,views:t,viewports:n,onViewportActive:f,deviceRect:w,cullRect:x,effects:d,pass:`picking:${c}`,canvasContext:u});M=gf({...B,deviceX:b[0],deviceY:b[1],deviceRadius:v,deviceRect:w})}else M={pickedColor:null,pickedObjectIndex:-1};let k;const A=this._getDepthLayers(M,p,l);if(A.length>0){const{pickedColors:B}=this._drawAndSample({layers:A,views:t,viewports:n,onViewportActive:f,deviceRect:{x:M.pickedX??b[0],y:M.pickedY??b[1],width:1,height:1},cullRect:x,effects:d,pass:`picking:${c}:z`,canvasContext:u},!0);B[3]&&(k=B[0])}M.pickedLayer&&O+1<a&&(C.add(M.pickedLayer),M.pickedLayer.disablePickingIndex(M.pickedObjectIndex)),P=mf({pickInfo:M,lastPickedInfo:this.lastPickedInfo,mode:c,layers:p,viewports:n,x:s,y:r,z:k,pixelRatio:g});for(const B of P.values())B.layer&&L.push(B);if(!M.pickedColor)break}for(const O of C)O.restorePickingColors();return{result:L,emptyInfo:P.get(null)}}async _pickVisibleObjectsAsync({layers:e,views:t,viewports:n,x:s,y:r,width:o=1,height:a=1,mode:c="query",maxObjects:l=null,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=this._getPickable(e);if(!g||n.length===0)return[];this._resizeBuffer(u);const p=u.cssToDeviceRatio(),m=u.cssToDevicePixels([s,r],!0),b=m.x,v=m.y+m.height,_=u.cssToDevicePixels([s+o,r+a],!0),y=_.x+_.width,w=_.y,x={x:b,y:w,width:y-b,height:v-w},P=await this._drawAndSampleAsync({layers:g,views:t,viewports:n,onViewportActive:f,deviceRect:x,cullRect:{x:s,y:r,width:o,height:a},effects:d,pass:`picking:${c}`,canvasContext:u}),L=pf(P),C=new Map,O=[],M=Number.isFinite(l);for(let k=0;k<L.length&&!(M&&O.length>=l);k++){const A=L[k];let B={color:A.pickedColor,layer:null,index:A.pickedObjectIndex,picked:!0,x:s,y:r,pixelRatio:p};B=Xa({layer:A.pickedLayer,info:B,mode:c});const D=B.layer.id;C.has(D)||C.set(D,new Set);const ee=C.get(D),re=B.object??B.index;ee.has(re)||(ee.add(re),O.push(B))}return O}_pickVisibleObjects({layers:e,views:t,viewports:n,x:s,y:r,width:o=1,height:a=1,mode:c="query",maxObjects:l=null,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=this._getPickable(e);if(!g||n.length===0)return[];this._resizeBuffer(u);const p=u.cssToDeviceRatio(),m=u.cssToDevicePixels([s,r],!0),b=m.x,v=m.y+m.height,_=u.cssToDevicePixels([s+o,r+a],!0),y=_.x+_.width,w=_.y,x={x:b,y:w,width:y-b,height:v-w},P=this._drawAndSample({layers:g,views:t,viewports:n,onViewportActive:f,deviceRect:x,cullRect:{x:s,y:r,width:o,height:a},effects:d,pass:`picking:${c}`,canvasContext:u}),L=pf(P),C=new Map,O=[],M=Number.isFinite(l);for(let k=0;k<L.length&&!(M&&O.length>=l);k++){const A=L[k];let B={color:A.pickedColor,layer:null,index:A.pickedObjectIndex,picked:!0,x:s,y:r,pixelRatio:p};B=Xa({layer:A.pickedLayer,info:B,mode:c});const D=B.layer.id;C.has(D)||C.set(D,new Set);const ee=C.get(D),re=B.object??B.index;ee.has(re)||(ee.add(re),O.push(B))}return O}async _drawAndSampleAsync({layers:e,views:t,viewports:n,onViewportActive:s,deviceRect:r,cullRect:o,effects:a,pass:c,canvasContext:l},u=!1){var x;const f=u?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:n,onViewportActive:s,pickingFBO:f,deviceRect:r,cullRect:o,effects:a,pass:c,canvasContext:l,pickZ:u,preRenderStats:{},isPicking:!0};for(const P of a)P.useInPicking&&(d.preRenderStats[P.id]=P.preRender(d));const{decodePickingColor:g,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);const{x:m,y:b,width:v,height:_}=r,y=(x=f.colorAttachments[0])==null?void 0:x.texture;if(!y)throw new Error("Picking framebuffer color attachment is missing");const w=await this._readTextureDataAsync(y,{x:m,y:b,width:v,height:_},u?Float32Array:Uint8Array);if(!u){let P=!1;for(let L=3;L<w.length;L+=4)if(w[L]!==0){P=!0;break}!P&&w.length>0&&q.warn("Async pick readback returned only zero alpha values",{deviceRect:r,bytes:Array.from(w.subarray(0,Math.min(w.length,16)))})()}return{pickedColors:w,decodePickingColor:g}}async _readTextureDataAsync(e,t,n){const{width:s,height:r}=t,o=e.computeMemoryLayout(t),a=this.device.createBuffer({byteLength:o.byteLength,usage:U.COPY_DST|U.MAP_READ});try{e.readBuffer(t,a);const c=await a.readAsync(0,o.byteLength),l=n.BYTES_PER_ELEMENT;if(o.bytesPerRow%l!==0)throw new Error(`Texture readback row stride ${o.bytesPerRow} is not aligned to ${l}-byte elements.`);const u=new n(c.buffer,c.byteOffset,o.byteLength/l),f=s*4,d=o.bytesPerRow/l;if(d<f)throw new Error(`Texture readback row stride ${d} is smaller than packed row length ${f}.`);const g=new n(s*r*4);for(let p=0;p<r;p++){const m=p*d;g.set(u.subarray(m,m+f),p*f)}return g}finally{a.destroy()}}_drawAndSample({layers:e,views:t,viewports:n,onViewportActive:s,deviceRect:r,cullRect:o,effects:a,pass:c,canvasContext:l},u=!1){const f=u?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:n,onViewportActive:s,pickingFBO:f,deviceRect:r,cullRect:o,effects:a,pass:c,canvasContext:l,pickZ:u,preRenderStats:{},isPicking:!0};for(const w of a)w.useInPicking&&(d.preRenderStats[w.id]=w.preRender(d));const{decodePickingColor:g,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);const{x:m,y:b,width:v,height:_}=r,y=new(u?Float32Array:Uint8Array)(v*_*4);return this.device.readPixelsToArrayWebGL(f,{sourceX:m,sourceY:b,sourceWidth:v,sourceHeight:_,target:y}),{pickedColors:y,decodePickingColor:g}}_updateStats(e){if(!this.stats)return;let t=0;for(const{visibleCount:n}of e)t+=n;this.stats.get("Layers picked").addCount(t)}_getDepthLayers(e,t,n){var o;if(!n||!this.depthFBO)return[];const{pickedLayer:s}=e,r=((o=s==null?void 0:s.state)==null?void 0:o.terrainDrawMode)==="drape";return s&&!r?[s]:t.filter(a=>a.props.operation.includes("terrain"))}_getPickingRect({deviceX:e,deviceY:t,deviceRadius:n,deviceWidth:s,deviceHeight:r}){const o=Math.max(0,e-n),a=Math.max(0,t-n),c=Math.min(s,e+n+1)-o,l=Math.min(r,t+n+1)-a;return c<=0||l<=0?null:{x:o,y:a,width:c,height:l}}}const b1={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},y1="top-left",bf="root";class _1{constructor({deck:e,parentElement:t}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=e,t==null||t.classList.add("deck-widget-container"),this.parentElement=t}getWidgets(){return this.resolvedWidgets}setProps(e){if(e.widgets&&!ve(e.widgets,this.widgets,1)){const t=e.widgets.filter(Boolean);this._setWidgets(t)}}finalize(){for(const e of this.getWidgets())this._removeWidget(e);this.defaultWidgets.length=0,this.resolvedWidgets.length=0;for(const e in this.containers)this.containers[e].remove()}addDefault(e){this.defaultWidgets.find(t=>t.id===e.id)||(this._addWidget(e),this.defaultWidgets.push(e),this._setWidgets(this.widgets))}onRedraw({viewports:e,layers:t}){var s,r;const n=e.reduce((o,a)=>(o[a.id]=a,o),{});for(const o of this.getWidgets()){const{viewId:a}=o;if(a){const c=n[a];c&&(o.onViewportChange&&o.onViewportChange(c),(s=o.onRedraw)==null||s.call(o,{viewports:[c],layers:t}))}else{if(o.onViewportChange)for(const c of e)o.onViewportChange(c);(r=o.onRedraw)==null||r.call(o,{viewports:e,layers:t})}}this.lastViewports=n,this._updateContainers()}onHover(e,t){var n,s;for(const r of this.getWidgets()){const{viewId:o}=r;(!o||o===((n=e.viewport)==null?void 0:n.id))&&((s=r.onHover)==null||s.call(r,e,t))}}getCanvasBounds(e){var o,a,c,l,u,f,d;const t=(a=(o=this.deck)==null?void 0:o.getCanvas)==null?void 0:a.call(o),n=t==null?void 0:t.getBoundingClientRect(),s=(c=this.parentElement)==null?void 0:c.getBoundingClientRect(),r=(u=(l=this.deck)==null?void 0:l.getCanvasContext)==null?void 0:u.call(l,e==null?void 0:e.id);if(r&&s){r.updatePosition();const[g,p]=r.getPosition(),[m,b]=r.getCSSSize();return{x:g-s.left,y:p-s.top,width:m,height:b}}return{x:n&&s?n.left-s.left:0,y:n&&s?n.top-s.top:0,width:(n==null?void 0:n.width)||((f=this.deck)==null?void 0:f.width)||0,height:(n==null?void 0:n.height)||((d=this.deck)==null?void 0:d.height)||0}}onEvent(e,t){var s,r;const n=ys[t.type];if(n)for(const o of this.getWidgets()){const{viewId:a}=o;(!a||a===((s=e.viewport)==null?void 0:s.id))&&((r=o[n])==null||r.call(o,e,t))}}_setWidgets(e){const t={};for(const n of this.resolvedWidgets)t[n.id]=n;this.resolvedWidgets.length=0;for(const n of this.defaultWidgets)t[n.id]=null,this.resolvedWidgets.push(n);for(let n of e){const s=t[n.id];if(s===null){q.warn(`Multiple widgets with same id ${n.id}`)();continue}s?yf(s)!==yf(n)||s.viewId!==n.viewId||s.placement!==n.placement?(this._removeWidget(s),this._addWidget(n)):n!==s&&(s.setProps(n.props),n=s):this._addWidget(n),t[n.id]=null,this.resolvedWidgets.push(n)}for(const n in t){const s=t[n];s&&this._removeWidget(s)}this.widgets=e}_addWidget(e){const{viewId:t=null,placement:n=y1}=e,s=e.props._container??t;e.widgetManager=this,e.deck=this.deck,e.rootElement=e._onAdd({deck:this.deck,viewId:t}),e.rootElement&&this._getContainer(s,n).append(e.rootElement),e.updateHTML()}_removeWidget(e){var t;(t=e.onRemove)==null||t.call(e),e.rootElement&&e.rootElement.remove(),e.rootElement=void 0,e.deck=void 0,e.widgetManager=void 0}_getContainer(e,t){var o;if(e&&typeof e!="string")return e;const n=e||bf;let s=this.containers[n];s||(s=document.createElement("div"),s.style.pointerEvents="none",s.style.position="absolute",s.style.overflow="hidden",(o=this.parentElement)==null||o.append(s),this.containers[n]=s);let r=s.querySelector(`.${t}`);return r||(r=globalThis.document.createElement("div"),r.className=t,r.style.position="absolute",r.style.zIndex="2",Object.assign(r.style,b1[t]),s.append(r)),r}_updateContainers(){for(const e in this.containers){const t=this.lastViewports[e]||null,n=e===bf||t,s=this.containers[e];if(n){const r=this._getContainerBounds(t);s.style.display="block",s.style.left=`${r.x}px`,s.style.top=`${r.y}px`,s.style.width=`${r.width}px`,s.style.height=`${r.height}px`}else s.style.display="none"}}_getContainerBounds(e){var n,s;if(!e)return{x:0,y:0,width:((n=this.parentElement)==null?void 0:n.clientWidth)||this.deck.width,height:((s=this.parentElement)==null?void 0:s.clientHeight)||this.deck.height};const t=this.getCanvasBounds(e);return{x:t.x+e.x,y:t.y+e.y,width:e.width,height:e.height}}}function yf(i){var e;return(e=i.constructor.defaultProps)==null?void 0:e.id}function _f(i,e){e&&Object.entries(e).map(([t,n])=>{t.startsWith("--")?i.style.setProperty(t,n):i.style[t]=n})}function v1(i,e){e&&Object.keys(e).map(t=>{t.startsWith("--")?i.style.removeProperty(t):i.style[t]=""})}class tl{constructor(e){this.viewId=null;const{id:t,...n}=this.constructor.defaultProps;this.props=yg(t,n,e),this.id=this.props.id}setProps(e){const t=this.props,n=this.rootElement;n&&t.className!==e.className&&(t.className&&n.classList.remove(t.className),e.className&&n.classList.add(e.className)),n&&!ve(t.style,e.style,1)&&(v1(n,t.style),_f(n,e.style)),Object.assign(this.props,e),this.props.id===void 0&&delete this.props.id,this.updateHTML()}updateHTML(){this.rootElement&&this.onRenderHTML(this.rootElement)}get viewIds(){var e;return this.viewId?[this.viewId]:((e=this.deck)==null?void 0:e.getViews().map(t=>t.id))??[]}getViewState(e){var t,n;return((n=(t=this.deck)==null?void 0:t.viewManager)==null?void 0:n.getViewState(e))||{}}setViewState(e,t){var n;(n=this.deck)==null||n._onViewStateChange({viewId:e,viewState:t,interactionState:{}})}onCreateRootElement(){const e=["deck-widget",this.className,this.props.className],t=document.createElement("div");return e.filter(n=>typeof n=="string"&&n.length>0).forEach(n=>t.classList.add(n)),_f(t,this.props.style),t}_onAdd(e){return this.onAdd(e)??this.onCreateRootElement()}onAdd(e){}onRemove(){}onViewportChange(e){}onRedraw(e){}onHover(e,t){}onClick(e,t){}onDrag(e,t){}onDragStart(e,t){}onDragEnd(e,t){}}tl.defaultProps={id:"widget",style:{},_container:null,className:""};const w1={zIndex:"1",position:"absolute",pointerEvents:"none",color:"#a0a7b4",backgroundColor:"#29323c",padding:"10px",top:"0",left:"0",display:"none"};class Sg extends tl{constructor(e={}){super(e),this.placement="fill",this.className="deck-tooltip",this.isVisible=!1,this.setProps(e)}onCreateRootElement(){const e=document.createElement("div");return e.className=this.className,Object.assign(e.style,w1),e}onRenderHTML(e){}onViewportChange(e){var t;this.isVisible&&e.id===((t=this.lastViewport)==null?void 0:t.id)&&!e.equals(this.lastViewport)&&this.setTooltip(null),this.lastViewport=e}onHover(e){var c;const{deck:t}=this,n=t&&t.props.getTooltip;if(!n)return;const s=n(e),r=(c=this.widgetManager)==null?void 0:c.getCanvasBounds(e.viewport),o=e.x+((r==null?void 0:r.x)||0),a=e.y+((r==null?void 0:r.y)||0);this.setTooltip(s,o,a)}setTooltip(e,t,n){const s=this.rootElement;if(s){if(typeof e=="string")s.innerText=e;else if(e)e.text&&(s.innerText=e.text),e.html&&(s.innerHTML=e.html),e.className&&(s.className=e.className);else{this.isVisible=!1,s.style.display="none";return}this.isVisible=!0,s.style.display="block",s.style.transform=`translate(${t}px, ${n}px)`,e&&typeof e=="object"&&"style"in e&&Object.assign(s.style,e.style)}}}Sg.defaultProps={...tl.defaultProps,id:"default-tooltip"};class x1{constructor(e){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=e.createEventManager,this._getEventRoot=e.getEventRoot}finalize(){for(const e of Object.values(this.targets))e.eventManager.destroy(),e.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(e){const t=this._normalizeCanvasList(e.canvases),n={},s=[],r=new Map;for(const{canvas:a}of t){const c=this._getEventRoot(a);r.set(c,(r.get(c)||0)+1)}for(const{id:a,canvas:c}of t){const l=this._getEventRoot(c),u=r.get(l)===1?l:c;let f=this.targets[a];if(!f||f.device!==e.device||f.canvas!==c||f.eventRoot!==u){f==null||f.eventManager.destroy(),f==null||f.presentationContext.destroy();const d=e.device.createPresentationContext({id:a,canvas:c,useDevicePixels:e.useDevicePixels,autoResize:!0});f={id:a,device:e.device,canvas:c,eventRoot:u,presentationContext:d,eventManager:this._createEventManager(u)}}this._eventRootToCanvasId.set(u,a),this._eventRootToCanvasId.set(c,a),n[a]=f,s.push(a)}for(const[a,c]of Object.entries(this.targets))n[a]||(c.eventManager.destroy(),c.presentationContext.destroy());this.targets=n,this.order=s;const o=Object.fromEntries(Object.entries(n).map(([a,c])=>[a,c.eventManager]));this._haveSameEventManagers(o)||(this.eventManagers=o)}getCanvasIdFromEvent(e){return e?this._eventRootToCanvasId.get(e):void 0}getTarget(e){return this.targets[e||this.order[0]||bi]||null}_normalizeCanvasList(e=[]){const t=new Set;return e.map((n,s)=>{let r,o;return typeof n=="string"?(r=document.getElementById(n),Y(r,`Canvas with id ${n} not found`),o=n):(r=n,o=r.id||`deckgl-canvas-${s}`),Y(!t.has(o),`Duplicate canvas id ${o}`),t.add(o),{id:o,canvas:r}})}_haveSameEventManagers(e){const t=Object.keys(e),n=Object.keys(this.eventManagers);return t.length===n.length&&t.every(s=>e[s]===this.eventManagers[s])}}const P1="modulepreload",E1=function(i,e){return new URL(i,e).href},vf={},er=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=o(t.map(u=>{if(u=E1(u,n),u in vf)return;vf[u]=!0;const f=u.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!n)for(let m=a.length-1;m>=0;m--){const b=a[m];if(b.href===u&&(!f||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":P1,f||(p.as="script"),p.crossOrigin="",p.href=u,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((m,b)=>{p.addEventListener("load",m),p.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},S1={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},T1=i=>({drawBuffersWEBGL(e){return i.drawBuffers(e)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),L1=i=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return i.createVertexArray()},deleteVertexArrayOES(e){return i.deleteVertexArray(e)},isVertexArrayOES(e){return i.isVertexArray(e)},bindVertexArrayOES(e){return i.bindVertexArray(e)}}),A1=i=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...e){return i.drawArraysInstanced(...e)},drawElementsInstancedANGLE(...e){return i.drawElementsInstanced(...e)},vertexAttribDivisorANGLE(...e){return i.vertexAttribDivisor(...e)}});function C1(i=!0){const e=HTMLCanvasElement.prototype;if(!i&&e.originalGetContext){e.getContext=e.originalGetContext,e.originalGetContext=void 0;return}e.originalGetContext=e.getContext,e.getContext=function(t,n){if(t==="webgl"||t==="experimental-webgl"){const s=this.originalGetContext("webgl2",n);return s instanceof HTMLElement&&M1(s),s}return this.originalGetContext(t,n)}}function M1(i){i.getExtension("EXT_color_buffer_float");const e={...S1,WEBGL_disjoint_timer_query:i.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:T1(i),OES_vertex_array_object:L1(i),ANGLE_instanced_arrays:A1(i)},t=i.getExtension.bind(i);i.getExtension=function(s){const r=t(s);return r||(s in e?e[s]:null)};const n=i.getSupportedExtensions;i.getSupportedExtensions=function(){const s=n.apply(i)||[];return s==null?void 0:s.concat(Object.keys(e))}}let wf=!1;async function I1(){{il();return}}function R1(i,e){return il(),i}async function B1(i){{il();return}}function O1(i){return null}function il(){wf||(wf=!0,E.warn("Import @luma.gl/webgl/debug before enabling WebGL debugging.")())}const Hi=1;class k1 extends Qy{constructor(){super(...arguments);h(this,"type","webgl")}enforceWebGL2(t){C1(t)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(t){return typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext&&E.warn("WebGL1 is not supported",t)(),!1)}async attach(t,n={}){const{WebGLDevice:s}=await er(async()=>{const{WebGLDevice:a}=await Promise.resolve().then(()=>Ff);return{WebGLDevice:a}},void 0,import.meta.url);if(t instanceof s)return t;const r=s.getDeviceFromContext(t);if(r)return r;if(!D1(t))throw new Error("Invalid WebGL2RenderingContext");n=xf(n),await Pf(n);const o=n.createCanvasContext===!0?{}:n.createCanvasContext;return new s({...n,_handle:t,createCanvasContext:{canvas:t.canvas,autoResize:!1,...o}})}async create(t={}){const{WebGLDevice:n}=await er(async()=>{const{WebGLDevice:s}=await Promise.resolve().then(()=>Ff);return{WebGLDevice:s}},void 0,import.meta.url);t=xf(t),await Pf(t);try{const s=new n(t);E.groupCollapsed(Hi,`WebGLDevice ${s.id} created`)();const r=`${s._reused?"Reusing":"Created"} device with WebGL2 ${s.props.debug?"debug ":""}context: ${s.info.vendor}, ${s.info.renderer} for canvas: ${s.canvasContext.id}`;return E.probe(Hi,r)(),E.table(Hi,s.info)(),s}finally{E.groupEnd(Hi)(),E.info(Hi,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}}function D1(i){return typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext?!0:!!(i&&typeof i.createVertexArray=="function")}const So=new k1;function xf(i){return{...i,debug:i.debug??_i.defaultProps.debug,debugWebGL:i.debugWebGL??_i.defaultProps.debugWebGL,debugSpectorJS:i.debugSpectorJS??!!E.get("debug-spectorjs")}}async function Pf(i){const e=[];(i.debugWebGL||i.debug)&&e.push(I1()),i.debugSpectorJS&&e.push(B1());const t=await Promise.allSettled(e);for(const n of t)n.status==="rejected"&&E.error(`Failed to initialize debug libraries ${n.reason}`)()}const nl={3042:!1,32773:new Float32Array([0,0,0,0]),32777:32774,34877:32774,32969:1,32968:0,32971:1,32970:0,3106:new Float32Array([0,0,0,0]),3107:[!0,!0,!0,!0],2884:!1,2885:1029,2929:!1,2931:1,2932:513,2928:new Float32Array([0,1]),2930:!0,3024:!0,35725:null,36006:null,36007:null,34229:null,34964:null,2886:2305,33170:4352,2849:1,32823:!1,32824:0,10752:0,32926:!1,32928:!1,32938:1,32939:!1,3089:!1,3088:new Int32Array([0,0,1024,1024]),2960:!1,2961:0,2968:4294967295,36005:4294967295,2962:519,2967:0,2963:4294967295,34816:519,36003:0,36004:4294967295,2964:7680,2965:7680,2966:7680,34817:7680,34818:7680,34819:7680,2978:[0,0,1024,1024],36389:null,36662:null,36663:null,35053:null,35055:null,35723:4352,36010:null,35977:!1,3333:4,3317:4,37440:!1,37441:!1,37443:37444,3330:0,3332:0,3331:0,3314:0,32878:0,3316:0,3315:0,32877:0},se=(i,e,t)=>e?i.enable(t):i.disable(t),Ef=(i,e,t)=>i.hint(t,e),Pe=(i,e,t)=>i.pixelStorei(t,e),Sf=(i,e,t)=>{const n=t===36006?36009:36008;return i.bindFramebuffer(n,e)},qi=(i,e,t)=>{const s={34964:34962,36662:36662,36663:36663,35053:35051,35055:35052}[t];i.bindBuffer(s,e)};function To(i){return Array.isArray(i)||ArrayBuffer.isView(i)&&!(i instanceof DataView)}const $1={3042:se,32773:(i,e)=>i.blendColor(...e),32777:"blendEquation",34877:"blendEquation",32969:"blendFunc",32968:"blendFunc",32971:"blendFunc",32970:"blendFunc",3106:(i,e)=>i.clearColor(...e),3107:(i,e)=>i.colorMask(...e),2884:se,2885:(i,e)=>i.cullFace(e),2929:se,2931:(i,e)=>i.clearDepth(e),2932:(i,e)=>i.depthFunc(e),2928:(i,e)=>i.depthRange(...e),2930:(i,e)=>i.depthMask(e),3024:se,35723:Ef,35725:(i,e)=>i.useProgram(e),36007:(i,e)=>i.bindRenderbuffer(36161,e),36389:(i,e)=>{var t;return(t=i.bindTransformFeedback)==null?void 0:t.call(i,36386,e)},34229:(i,e)=>i.bindVertexArray(e),36006:Sf,36010:Sf,34964:qi,36662:qi,36663:qi,35053:qi,35055:qi,2886:(i,e)=>i.frontFace(e),33170:Ef,2849:(i,e)=>i.lineWidth(e),32823:se,32824:"polygonOffset",10752:"polygonOffset",35977:se,32926:se,32928:se,32938:"sampleCoverage",32939:"sampleCoverage",3089:se,3088:(i,e)=>i.scissor(...e),2960:se,2961:(i,e)=>i.clearStencil(e),2968:(i,e)=>i.stencilMaskSeparate(1028,e),36005:(i,e)=>i.stencilMaskSeparate(1029,e),2962:"stencilFuncFront",2967:"stencilFuncFront",2963:"stencilFuncFront",34816:"stencilFuncBack",36003:"stencilFuncBack",36004:"stencilFuncBack",2964:"stencilOpFront",2965:"stencilOpFront",2966:"stencilOpFront",34817:"stencilOpBack",34818:"stencilOpBack",34819:"stencilOpBack",2978:(i,e)=>i.viewport(...e),34383:se,10754:se,12288:se,12289:se,12290:se,12291:se,12292:se,12293:se,12294:se,12295:se,3333:Pe,3317:Pe,37440:Pe,37441:Pe,37443:Pe,3330:Pe,3332:Pe,3331:Pe,3314:Pe,32878:Pe,3316:Pe,3315:Pe,32877:Pe,framebuffer:(i,e)=>{const t=e&&"handle"in e?e.handle:e;return i.bindFramebuffer(36160,t)},blend:(i,e)=>e?i.enable(3042):i.disable(3042),blendColor:(i,e)=>i.blendColor(...e),blendEquation:(i,e)=>{const t=typeof e=="number"?[e,e]:e;i.blendEquationSeparate(...t)},blendFunc:(i,e)=>{const t=(e==null?void 0:e.length)===2?[...e,...e]:e;i.blendFuncSeparate(...t)},clearColor:(i,e)=>i.clearColor(...e),clearDepth:(i,e)=>i.clearDepth(e),clearStencil:(i,e)=>i.clearStencil(e),colorMask:(i,e)=>i.colorMask(...e),cull:(i,e)=>e?i.enable(2884):i.disable(2884),cullFace:(i,e)=>i.cullFace(e),depthTest:(i,e)=>e?i.enable(2929):i.disable(2929),depthFunc:(i,e)=>i.depthFunc(e),depthMask:(i,e)=>i.depthMask(e),depthRange:(i,e)=>i.depthRange(...e),dither:(i,e)=>e?i.enable(3024):i.disable(3024),derivativeHint:(i,e)=>{i.hint(35723,e)},frontFace:(i,e)=>i.frontFace(e),mipmapHint:(i,e)=>i.hint(33170,e),lineWidth:(i,e)=>i.lineWidth(e),polygonOffsetFill:(i,e)=>e?i.enable(32823):i.disable(32823),polygonOffset:(i,e)=>i.polygonOffset(...e),sampleCoverage:(i,e)=>i.sampleCoverage(e[0],e[1]||!1),scissorTest:(i,e)=>e?i.enable(3089):i.disable(3089),scissor:(i,e)=>i.scissor(...e),stencilTest:(i,e)=>e?i.enable(2960):i.disable(2960),stencilMask:(i,e)=>{e=To(e)?e:[e,e];const[t,n]=e;i.stencilMaskSeparate(1028,t),i.stencilMaskSeparate(1029,n)},stencilFunc:(i,e)=>{e=To(e)&&e.length===3?[...e,...e]:e;const[t,n,s,r,o,a]=e;i.stencilFuncSeparate(1028,t,n,s),i.stencilFuncSeparate(1029,r,o,a)},stencilOp:(i,e)=>{e=To(e)&&e.length===3?[...e,...e]:e;const[t,n,s,r,o,a]=e;i.stencilOpSeparate(1028,t,n,s),i.stencilOpSeparate(1029,r,o,a)},viewport:(i,e)=>i.viewport(...e)};function ie(i,e,t){return e[i]!==void 0?e[i]:t[i]}const F1={blendEquation:(i,e,t)=>i.blendEquationSeparate(ie(32777,e,t),ie(34877,e,t)),blendFunc:(i,e,t)=>i.blendFuncSeparate(ie(32969,e,t),ie(32968,e,t),ie(32971,e,t),ie(32970,e,t)),polygonOffset:(i,e,t)=>i.polygonOffset(ie(32824,e,t),ie(10752,e,t)),sampleCoverage:(i,e,t)=>i.sampleCoverage(ie(32938,e,t),ie(32939,e,t)),stencilFuncFront:(i,e,t)=>i.stencilFuncSeparate(1028,ie(2962,e,t),ie(2967,e,t),ie(2963,e,t)),stencilFuncBack:(i,e,t)=>i.stencilFuncSeparate(1029,ie(34816,e,t),ie(36003,e,t),ie(36004,e,t)),stencilOpFront:(i,e,t)=>i.stencilOpSeparate(1028,ie(2964,e,t),ie(2965,e,t),ie(2966,e,t)),stencilOpBack:(i,e,t)=>i.stencilOpSeparate(1029,ie(34817,e,t),ie(34818,e,t),ie(34819,e,t))},Tf={enable:(i,e)=>i({[e]:!0}),disable:(i,e)=>i({[e]:!1}),pixelStorei:(i,e,t)=>i({[e]:t}),hint:(i,e,t)=>i({[e]:t}),useProgram:(i,e)=>i({35725:e}),bindRenderbuffer:(i,e,t)=>i({36007:t}),bindTransformFeedback:(i,e,t)=>i({36389:t}),bindVertexArray:(i,e)=>i({34229:e}),bindFramebuffer:(i,e,t)=>{switch(e){case 36160:return i({36006:t,36010:t});case 36009:return i({36006:t});case 36008:return i({36010:t});default:return null}},bindBuffer:(i,e,t)=>{const n={34962:[34964],36662:[36662],36663:[36663],35051:[35053],35052:[35055]}[e];return n?i({[n]:t}):{valueChanged:!0}},blendColor:(i,e,t,n,s)=>i({32773:new Float32Array([e,t,n,s])}),blendEquation:(i,e)=>i({32777:e,34877:e}),blendEquationSeparate:(i,e,t)=>i({32777:e,34877:t}),blendFunc:(i,e,t)=>i({32969:e,32968:t,32971:e,32970:t}),blendFuncSeparate:(i,e,t,n,s)=>i({32969:e,32968:t,32971:n,32970:s}),clearColor:(i,e,t,n,s)=>i({3106:new Float32Array([e,t,n,s])}),clearDepth:(i,e)=>i({2931:e}),clearStencil:(i,e)=>i({2961:e}),colorMask:(i,e,t,n,s)=>i({3107:[e,t,n,s]}),cullFace:(i,e)=>i({2885:e}),depthFunc:(i,e)=>i({2932:e}),depthRange:(i,e,t)=>i({2928:new Float32Array([e,t])}),depthMask:(i,e)=>i({2930:e}),frontFace:(i,e)=>i({2886:e}),lineWidth:(i,e)=>i({2849:e}),polygonOffset:(i,e,t)=>i({32824:e,10752:t}),sampleCoverage:(i,e,t)=>i({32938:e,32939:t}),scissor:(i,e,t,n,s)=>i({3088:new Int32Array([e,t,n,s])}),stencilMask:(i,e)=>i({2968:e,36005:e}),stencilMaskSeparate:(i,e,t)=>i({[e===1028?2968:36005]:t}),stencilFunc:(i,e,t,n)=>i({2962:e,2967:t,2963:n,34816:e,36003:t,36004:n}),stencilFuncSeparate:(i,e,t,n,s)=>i({[e===1028?2962:34816]:t,[e===1028?2967:36003]:n,[e===1028?2963:36004]:s}),stencilOp:(i,e,t,n)=>i({2964:e,2965:t,2966:n,34817:e,34818:t,34819:n}),stencilOpSeparate:(i,e,t,n,s)=>i({[e===1028?2964:34817]:t,[e===1028?2965:34818]:n,[e===1028?2966:34819]:s}),viewport:(i,e,t,n,s)=>i({2978:[e,t,n,s]})},je=(i,e)=>i.isEnabled(e),Lf={3042:je,2884:je,2929:je,3024:je,32823:je,32926:je,32928:je,3089:je,2960:je,35977:je},N1=new Set([34016,36388,36387,35983,35368,34965,35739,35738,3074,34853,34854,34855,34856,34857,34858,34859,34860,34861,34862,34863,34864,34865,34866,34867,34868,35097,32873,35869,32874,34068]);function ki(i,e){var s;if(z1(e))return;const t={};for(const r in e){const o=Number(r),a=$1[r];a&&(typeof a=="string"?t[a]=!0:a(i,e[r],o))}const n=(s=i.lumaState)==null?void 0:s.cache;if(n)for(const r in t){const o=F1[r];o(i,e,n)}}function Tg(i,e=nl){if(typeof e=="number"){const s=e,r=Lf[s];return r?r(i,s):i.getParameter(s)}const t=Array.isArray(e)?e:Object.keys(e),n={};for(const s of t){const r=Lf[s];n[s]=r?r(i,Number(s)):i.getParameter(Number(s))}return n}function U1(i){ki(i,nl)}function z1(i){for(const e in i)return!1;return!0}function G1(i,e){if(i===e)return!0;if(Af(i)&&Af(e)&&i.length===e.length){for(let t=0;t<i.length;++t)if(i[t]!==e[t])return!1;return!0}return!1}function Af(i){return Array.isArray(i)||ArrayBuffer.isView(i)}class Bt{constructor(e,t){h(this,"gl");h(this,"program",null);h(this,"stateStack",[]);h(this,"enable",!0);h(this,"cache",null);h(this,"log");h(this,"initialized",!1);this.gl=e,this.log=(t==null?void 0:t.log)||(()=>{}),this._updateCache=this._updateCache.bind(this),Object.seal(this)}static get(e){return e.lumaState}push(e={}){this.stateStack.push({})}pop(){const e=this.stateStack[this.stateStack.length-1];ki(this.gl,e),this.stateStack.pop()}trackState(e,t){if(this.cache=t!=null&&t.copyState?Tg(e):Object.assign({},nl),this.initialized)throw new Error("WebGLStateTracker");this.initialized=!0,this.gl.lumaState=this,V1(e);for(const n in Tf){const s=Tf[n];j1(e,n,s)}Cf(e,"getParameter"),Cf(e,"isEnabled")}_updateCache(e){let t=!1,n;const s=this.stateStack.length>0?this.stateStack[this.stateStack.length-1]:null;for(const r in e){const o=e[r],a=this.cache[r];G1(o,a)||(t=!0,n=a,s&&!(r in s)&&(s[r]=a),this.cache[r]=o)}return{valueChanged:t,oldValue:n}}}function Cf(i,e){const t=i[e].bind(i);i[e]=function(s){if(s===void 0||N1.has(s))return t(s);const r=Bt.get(i);return s in r.cache||(r.cache[s]=t(s)),r.enable?r.cache[s]:t(s)},Object.defineProperty(i[e],"name",{value:`${e}-from-cache`,configurable:!1})}function j1(i,e,t){if(!i[e])return;const n=i[e].bind(i);i[e]=function(...r){const o=Bt.get(i),{valueChanged:a,oldValue:c}=t(o._updateCache,...r);return a&&n(...r),c},Object.defineProperty(i[e],"name",{value:`${e}-to-cache`,configurable:!1})}function V1(i){const e=i.useProgram.bind(i);i.useProgram=function(n){const s=Bt.get(i);s.program!==n&&(e(n),s.program=n)}}function Za(i){const e=i.luma||{_polyfilled:!1,extensions:{},softwareRenderer:!1};return e._polyfilled??(e._polyfilled=!1),e.extensions||(e.extensions={}),i.luma=e,e}function W1(i,e,t){let n="";const s=c=>{const l=c.statusMessage;l&&(n||(n=l))};i.addEventListener("webglcontextcreationerror",s,!1);const r=t.failIfMajorPerformanceCaveat!==!0,o={preserveDrawingBuffer:!0,...t,failIfMajorPerformanceCaveat:!0};let a=null;try{a||(a=i.getContext("webgl2",o)),!a&&o.failIfMajorPerformanceCaveat&&(n||(n="Only software GPU is available. Set `failIfMajorPerformanceCaveat: false` to allow."));let c=!1;if(!a&&r&&(o.failIfMajorPerformanceCaveat=!1,a=i.getContext("webgl2",o),c=!0),a||(a=i.getContext("webgl",{}),a&&(a=null,n||(n="Your browser only supports WebGL1"))),!a)throw n||(n="Your browser does not support WebGL"),new Error(`Failed to create WebGL context: ${n}`);const l=Za(a);l.softwareRenderer=c;const{onContextLost:u,onContextRestored:f}=e;return i.addEventListener("webglcontextlost",d=>u(d),!1),i.addEventListener("webglcontextrestored",d=>f(d),!1),a}finally{i.removeEventListener("webglcontextcreationerror",s,!1)}}function zt(i,e,t){return t[e]===void 0&&(t[e]=i.getExtension(e)||null),t[e]}function H1(i,e){const t=i.getParameter(7936),n=i.getParameter(7937);zt(i,"WEBGL_debug_renderer_info",e);const s=e.WEBGL_debug_renderer_info,r=i.getParameter(s?s.UNMASKED_VENDOR_WEBGL:7936),o=i.getParameter(s?s.UNMASKED_RENDERER_WEBGL:7937),a=r||t,c=o||n,l=i.getParameter(7938),u=Lg(a,c),f=q1(a,c),d=Y1(a,c);return{type:"webgl",gpu:u,gpuType:d,gpuBackend:f,vendor:a,renderer:c,version:l,shadingLanguage:"glsl",shadingLanguageVersion:300}}function Lg(i,e){return/NVIDIA/i.exec(i)||/NVIDIA/i.exec(e)?"nvidia":/INTEL/i.exec(i)||/INTEL/i.exec(e)?"intel":/Apple/i.exec(i)||/Apple/i.exec(e)?"apple":/AMD/i.exec(i)||/AMD/i.exec(e)||/ATI/i.exec(i)||/ATI/i.exec(e)?"amd":/SwiftShader/i.exec(i)||/SwiftShader/i.exec(e)?"software":"unknown"}function q1(i,e){return/Metal/i.exec(i)||/Metal/i.exec(e)?"metal":/ANGLE/i.exec(i)||/ANGLE/i.exec(e)?"opengl":"unknown"}function Y1(i,e){if(/SwiftShader/i.exec(i)||/SwiftShader/i.exec(e))return"cpu";switch(Lg(i,e)){case"apple":return X1(i,e)?"integrated":"unknown";case"intel":return"integrated";case"software":return"cpu";case"unknown":return"unknown";default:return"discrete"}}function X1(i,e){return/Apple (M\d|A\d|GPU)/i.test(`${i} ${e}`)}function Ag(i){switch(i){case"uint8":return 5121;case"sint8":return 5120;case"unorm8":return 5121;case"snorm8":return 5120;case"uint16":return 5123;case"sint16":return 5122;case"unorm16":return 5123;case"snorm16":return 5122;case"uint32":return 5125;case"sint32":return 5124;case"float16":return 5131;case"float32":return 5126}throw new Error(String(i))}const sn="WEBGL_compressed_texture_s3tc",rn="WEBGL_compressed_texture_s3tc_srgb",oi="EXT_texture_compression_rgtc",ai="EXT_texture_compression_bptc",Z1="WEBGL_compressed_texture_etc",K1="WEBGL_compressed_texture_astc",Q1="WEBGL_compressed_texture_etc1",J1="WEBGL_compressed_texture_pvrtc",e3="WEBGL_compressed_texture_atc",t3="EXT_texture_norm16",Mf="EXT_render_snorm",Cg="EXT_color_buffer_float",Lo="snorm8-renderable-webgl",Ao="norm16-renderable-webgl",Co="snorm16-renderable-webgl",Mo="float16-renderable-webgl",os="float32-renderable-webgl",i3="rgb9e5ufloat-renderable-webgl",sl={"float32-renderable-webgl":{extensions:[Cg]},"float16-renderable-webgl":{extensions:["EXT_color_buffer_half_float"]},"rgb9e5ufloat-renderable-webgl":{extensions:["WEBGL_render_shared_exponent"]},"snorm8-renderable-webgl":{extensions:[Mf]},"norm16-webgl":{extensions:[t3]},"norm16-renderable-webgl":{features:["norm16-webgl"]},"snorm16-renderable-webgl":{features:["norm16-webgl"],extensions:[Mf]},"float32-filterable":{extensions:["OES_texture_float_linear"]},"float16-filterable-webgl":{extensions:["OES_texture_half_float_linear"]},"texture-filterable-anisotropic-webgl":{extensions:["EXT_texture_filter_anisotropic"]},"texture-blend-float-webgl":{extensions:["EXT_float_blend"]},"texture-compression-bc":{extensions:[sn,rn,oi,ai]},"texture-compression-bc5-webgl":{extensions:[oi]},"texture-compression-bc7-webgl":{extensions:[ai]},"texture-compression-etc2":{extensions:[Z1]},"texture-compression-astc":{extensions:[K1]},"texture-compression-etc1-webgl":{extensions:[Q1]},"texture-compression-pvrtc-webgl":{extensions:[J1]},"texture-compression-atc-webgl":{extensions:[e3]}};function n3(i){return i in sl}function Mg(i,e,t){return Ig(i,e,t,new Set)}function Ig(i,e,t,n){const s=sl[e];if(!s||n.has(e))return!1;n.add(e);const r=(s.features||[]).every(o=>Ig(i,o,t,n));return n.delete(e),r?(s.extensions||[]).every(o=>!!zt(i,o,t)):!1}const Dr={r8unorm:{gl:33321,rb:!0},r8snorm:{gl:36756,r:Lo},r8uint:{gl:33330,rb:!0},r8sint:{gl:33329,rb:!0},rg8unorm:{gl:33323,rb:!0},rg8snorm:{gl:36757,r:Lo},rg8uint:{gl:33336,rb:!0},rg8sint:{gl:33335,rb:!0},r16uint:{gl:33332,rb:!0},r16sint:{gl:33331,rb:!0},r16float:{gl:33325,rb:!0,r:Mo},r16unorm:{gl:33322,rb:!0,r:Ao},r16snorm:{gl:36760,r:Co},"rgba4unorm-webgl":{gl:32854,rb:!0},"rgb565unorm-webgl":{gl:36194,rb:!0},"rgb5a1unorm-webgl":{gl:32855,rb:!0},"rgb8unorm-webgl":{gl:32849},"rgb8snorm-webgl":{gl:36758},rgba8unorm:{gl:32856},"rgba8unorm-srgb":{gl:35907},rgba8snorm:{gl:36759,r:Lo},rgba8uint:{gl:36220},rgba8sint:{gl:36238},bgra8unorm:{},"bgra8unorm-srgb":{},rg16uint:{gl:33338},rg16sint:{gl:33337},rg16float:{gl:33327,rb:!0,r:Mo},rg16unorm:{gl:33324,r:Ao},rg16snorm:{gl:36761,r:Co},r32uint:{gl:33334,rb:!0},r32sint:{gl:33333,rb:!0},r32float:{gl:33326,r:os},rgb9e5ufloat:{gl:35901,r:i3},rg11b10ufloat:{gl:35898,rb:!0},rgb10a2unorm:{gl:32857,rb:!0},rgb10a2uint:{gl:36975,rb:!0},"rgb16unorm-webgl":{gl:32852,r:!1},"rgb16snorm-webgl":{gl:36762,r:!1},rg32uint:{gl:33340,rb:!0},rg32sint:{gl:33339,rb:!0},rg32float:{gl:33328,rb:!0,r:os},rgba16uint:{gl:36214,rb:!0},rgba16sint:{gl:36232,rb:!0},rgba16float:{gl:34842,r:Mo},rgba16unorm:{gl:32859,rb:!0,r:Ao},rgba16snorm:{gl:36763,r:Co},"rgb32float-webgl":{gl:34837,x:Cg,r:os,dataFormat:6407,types:[5126]},rgba32uint:{gl:36208,rb:!0},rgba32sint:{gl:36226,rb:!0},rgba32float:{gl:34836,rb:!0,r:os},stencil8:{gl:36168,rb:!0},depth16unorm:{gl:33189,dataFormat:6402,types:[5123],rb:!0},depth24plus:{gl:33190,dataFormat:6402,types:[5125]},depth32float:{gl:36012,dataFormat:6402,types:[5126],rb:!0},"depth24plus-stencil8":{gl:35056,rb:!0,depthTexture:!0,dataFormat:34041,types:[34042]},"depth32float-stencil8":{gl:36013,dataFormat:34041,types:[36269],rb:!0},"bc1-rgb-unorm-webgl":{gl:33776,x:sn},"bc1-rgb-unorm-srgb-webgl":{gl:35916,x:rn},"bc1-rgba-unorm":{gl:33777,x:sn},"bc1-rgba-unorm-srgb":{gl:35916,x:rn},"bc2-rgba-unorm":{gl:33778,x:sn},"bc2-rgba-unorm-srgb":{gl:35918,x:rn},"bc3-rgba-unorm":{gl:33779,x:sn},"bc3-rgba-unorm-srgb":{gl:35919,x:rn},"bc4-r-unorm":{gl:36283,x:oi},"bc4-r-snorm":{gl:36284,x:oi},"bc5-rg-unorm":{gl:36285,x:oi},"bc5-rg-snorm":{gl:36286,x:oi},"bc6h-rgb-ufloat":{gl:36495,x:ai},"bc6h-rgb-float":{gl:36494,x:ai},"bc7-rgba-unorm":{gl:36492,x:ai},"bc7-rgba-unorm-srgb":{gl:36493,x:ai},"etc2-rgb8unorm":{gl:37492},"etc2-rgb8unorm-srgb":{gl:37494},"etc2-rgb8a1unorm":{gl:37496},"etc2-rgb8a1unorm-srgb":{gl:37497},"etc2-rgba8unorm":{gl:37493},"etc2-rgba8unorm-srgb":{gl:37495},"eac-r11unorm":{gl:37488},"eac-r11snorm":{gl:37489},"eac-rg11unorm":{gl:37490},"eac-rg11snorm":{gl:37491},"astc-4x4-unorm":{gl:37808},"astc-4x4-unorm-srgb":{gl:37840},"astc-5x4-unorm":{gl:37809},"astc-5x4-unorm-srgb":{gl:37841},"astc-5x5-unorm":{gl:37810},"astc-5x5-unorm-srgb":{gl:37842},"astc-6x5-unorm":{gl:37811},"astc-6x5-unorm-srgb":{gl:37843},"astc-6x6-unorm":{gl:37812},"astc-6x6-unorm-srgb":{gl:37844},"astc-8x5-unorm":{gl:37813},"astc-8x5-unorm-srgb":{gl:37845},"astc-8x6-unorm":{gl:37814},"astc-8x6-unorm-srgb":{gl:37846},"astc-8x8-unorm":{gl:37815},"astc-8x8-unorm-srgb":{gl:37847},"astc-10x5-unorm":{gl:37816},"astc-10x5-unorm-srgb":{gl:37848},"astc-10x6-unorm":{gl:37817},"astc-10x6-unorm-srgb":{gl:37849},"astc-10x8-unorm":{gl:37818},"astc-10x8-unorm-srgb":{gl:37850},"astc-10x10-unorm":{gl:37819},"astc-10x10-unorm-srgb":{gl:37851},"astc-12x10-unorm":{gl:37820},"astc-12x10-unorm-srgb":{gl:37852},"astc-12x12-unorm":{gl:37821},"astc-12x12-unorm-srgb":{gl:37853},"pvrtc-rgb4unorm-webgl":{gl:35840},"pvrtc-rgba4unorm-webgl":{gl:35842},"pvrtc-rgb2unorm-webgl":{gl:35841},"pvrtc-rgba2unorm-webgl":{gl:35843},"etc1-rbg-unorm-webgl":{gl:36196},"atc-rgb-unorm-webgl":{gl:35986},"atc-rgba-unorm-webgl":{gl:35986},"atc-rgbai-unorm-webgl":{gl:34798}};function s3(i,e,t){let n=e.create;const s=Dr[e.format];(s==null?void 0:s.gl)===void 0&&(n=!1),s!=null&&s.x&&(n=n&&!!zt(i,s.x,t)),e.format==="stencil8"&&(n=!1);const r=(s==null?void 0:s.r)===!1?!1:(s==null?void 0:s.r)===void 0||Mg(i,s.r,t),o=n&&e.render&&r&&r3(i,e.format,t);return{format:e.format,create:n&&e.create,render:o,filter:n&&e.filter,blend:n&&e.blend,store:n&&e.store}}function r3(i,e,t){const n=Dr[e],s=n==null?void 0:n.gl;if(s===void 0||n!=null&&n.x&&!zt(i,n.x,t))return!1;const r=i.getParameter(32873),o=i.getParameter(36006),a=i.createTexture(),c=i.createFramebuffer();if(!a||!c)return!1;const l=0;let u=Number(i.getError());for(;u!==l;)u=i.getError();let f=!1;try{if(i.bindTexture(3553,a),i.texStorage2D(3553,1,s,1,1),Number(i.getError())!==l)return!1;i.bindFramebuffer(36160,c),i.framebufferTexture2D(36160,36064,3553,a,0),f=Number(i.checkFramebufferStatus(36160))===36053&&Number(i.getError())===l}finally{i.bindFramebuffer(36160,o),i.deleteFramebuffer(c),i.bindTexture(3553,r),i.deleteTexture(a)}return f}function Rg(i){var s;const e=Dr[i],t=c3(i),n=Be.getInfo(i);return n.compressed&&(e.dataFormat=t),{internalFormat:t,format:(e==null?void 0:e.dataFormat)||a3(n.channels,n.integer,n.normalized,t),type:n.dataType?Ag(n.dataType):((s=e==null?void 0:e.types)==null?void 0:s[0])||5121,compressed:n.compressed||!1}}function o3(i){switch(Be.getInfo(i).attachment){case"depth":return 36096;case"stencil":return 36128;case"depth-stencil":return 33306;default:throw new Error(`Not a depth stencil format: ${i}`)}}function a3(i,e,t,n){if(n===6408||n===6407)return n;switch(i){case"r":return e&&!t?36244:6403;case"rg":return e&&!t?33320:33319;case"rgb":return e&&!t?36248:6407;case"rgba":return e&&!t?36249:6408;case"bgra":throw new Error("bgra pixels not supported by WebGL");default:return 6408}}function c3(i){const e=Dr[i],t=e==null?void 0:e.gl;if(t===void 0)throw new Error(`Unsupported texture format ${i}`);return t}const If={"depth-clip-control":"EXT_depth_clamp","timestamp-query":"EXT_disjoint_timer_query_webgl2","compilation-status-async-webgl":"KHR_parallel_shader_compile","html-in-canvas":i=>Y_()&&typeof i.texElementImage2D=="function","polygon-mode-webgl":"WEBGL_polygon_mode","provoking-vertex-webgl":"WEBGL_provoking_vertex","shader-clip-cull-distance-webgl":"WEBGL_clip_cull_distance","shader-noperspective-interpolation-webgl":"NV_shader_noperspective_interpolation","shader-conservative-depth-webgl":"EXT_conservative_depth"};class l3 extends q_{constructor(t,n,s){super([],s);h(this,"gl");h(this,"extensions");h(this,"testedFeatures",new Set);this.gl=t,this.extensions=n,zt(t,"EXT_color_buffer_float",n)}*[Symbol.iterator](){const t=this.getFeatures();for(const n of t)this.has(n)&&(yield n);return[]}has(t){var n;return(n=this.disabledFeatures)!=null&&n[t]?!1:(this.testedFeatures.has(t)||(this.testedFeatures.add(t),n3(t)&&Mg(this.gl,t,this.extensions)&&this.features.add(t),this.getWebGLFeature(t)&&this.features.add(t)),this.features.has(t))}initializeFeatures(){const t=this.getFeatures().filter(n=>n!=="polygon-mode-webgl");for(const n of t)this.has(n)}getFeatures(){return[...Object.keys(If),...Object.keys(sl)]}getWebGLFeature(t){const n=If[t];return typeof n=="string"?!!zt(this.gl,n,this.extensions):typeof n=="function"?n(this.gl):!!n}}class u3 extends G_{constructor(t){super();h(this,"gl");h(this,"limits",{});this.gl=t}get maxTextureDimension1D(){return 0}get maxTextureDimension2D(){return this.getParameter(3379)}get maxTextureDimension3D(){return this.getParameter(32883)}get maxTextureArrayLayers(){return this.getParameter(35071)}get maxBindGroups(){return 0}get maxBindGroupsPlusVertexBuffers(){return 0}get maxBindingsPerBindGroup(){return 0}get maxDynamicUniformBuffersPerPipelineLayout(){return 0}get maxDynamicStorageBuffersPerPipelineLayout(){return 0}get maxSampledTexturesPerShaderStage(){return this.getParameter(35660)}get maxSamplersPerShaderStage(){return this.getParameter(35661)}get maxStorageBuffersPerShaderStage(){return 0}get maxStorageBuffersInVertexStage(){return 0}get maxStorageBuffersInFragmentStage(){return 0}get maxStorageTexturesPerShaderStage(){return 0}get maxStorageTexturesInVertexStage(){return 0}get maxStorageTexturesInFragmentStage(){return 0}get maxUniformBuffersPerShaderStage(){return this.getParameter(35375)}get maxUniformBufferBindingSize(){return this.getParameter(35376)}get maxStorageBufferBindingSize(){return 0}get maxBufferSize(){return Number.MAX_SAFE_INTEGER}get minUniformBufferOffsetAlignment(){return this.getParameter(35380)}get minStorageBufferOffsetAlignment(){return 0}get maxVertexBuffers(){return 16}get maxVertexAttributes(){return this.getParameter(34921)}get maxVertexBufferArrayStride(){return 2048}get maxInterStageShaderVariables(){return this.getParameter(35659)}get maxColorAttachments(){return this.getParameter(36063)}get maxColorAttachmentBytesPerSample(){return 0}get maxComputeWorkgroupStorageSize(){return 0}get maxComputeInvocationsPerWorkgroup(){return 0}get maxComputeWorkgroupSizeX(){return 0}get maxComputeWorkgroupSizeY(){return 0}get maxComputeWorkgroupSizeZ(){return 0}get maxComputeWorkgroupsPerDimension(){return 0}getParameter(t){return this.limits[t]===void 0&&(this.limits[t]=this.gl.getParameter(t)),this.limits[t]||0}}class hn extends Fs{constructor(t,n){super(t,n);h(this,"device");h(this,"gl");h(this,"handle");h(this,"colorAttachments",[]);h(this,"depthStencilAttachment",null);const s=n.handle,r=s===null;this.device=t,this.gl=t.gl,this.handle=s||r?s:this.gl.createFramebuffer(),r||(t._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),n.handle||(this.autoCreateAttachmentTextures(),this.updateAttachments()))}destroy(){super.destroy(),!this.destroyed&&this.handle!==null&&!this.props.handle&&this.gl.deleteFramebuffer(this.handle)}updateAttachments(){const t=this.gl.bindFramebuffer(36160,this.handle);for(let n=0;n<this.colorAttachments.length;++n){const s=this.colorAttachments[n];if(s){const r=36064+n;this._attachTextureView(r,s)}}if(this.depthStencilAttachment){const n=o3(this.depthStencilAttachment.props.format);this._attachTextureView(n,this.depthStencilAttachment)}if(this.device.props.debug){const n=this.gl.checkFramebufferStatus(36160);if(n!==36053)throw new Error(`Framebuffer ${d3(n)}`)}this.gl.bindFramebuffer(36160,t)}_attachTextureView(t,n){const{gl:s}=this.device,{texture:r}=n,o=n.props.baseMipLevel,a=n.props.baseArrayLayer;switch(s.bindTexture(r.glTarget,r.handle),r.glTarget){case 35866:case 32879:s.framebufferTextureLayer(36160,t,r.handle,o,a);break;case 34067:const c=f3(a);s.framebufferTexture2D(36160,t,c,r.handle,o);break;case 3553:s.framebufferTexture2D(36160,t,3553,r.handle,o);break;default:throw new Error("Illegal texture type")}s.bindTexture(r.glTarget,null)}resizeAttachments(t,n){if(this.handle===null){this.width=t,this.height=n;return}super.resizeAttachments(t,n)}}function f3(i){return i<34069?i+34069:i}function d3(i){switch(i){case 36053:return"success";case 36054:return"Mismatched attachments";case 36055:return"No attachments";case 36057:return"Height/width mismatch";case 36061:return"Unsupported or split attachments";case 36182:return"Samples mismatch";default:return`${i}`}}class h3 extends ph{constructor(t,n){super(n);h(this,"device");h(this,"handle",null);h(this,"_framebuffer",null);this.device=t,this._setAutoCreatedCanvasId(`${this.device.id}-canvas`),this._configureDevice()}get[Symbol.toStringTag](){return"WebGLCanvasContext"}_configureDevice(){var n,s,r;(this.drawingBufferWidth!==((n=this._framebuffer)==null?void 0:n.width)||this.drawingBufferHeight!==((s=this._framebuffer)==null?void 0:s.height))&&((r=this._framebuffer)==null||r.resize([this.drawingBufferWidth,this.drawingBufferHeight]))}_getCurrentFramebuffer(){return this._framebuffer||(this._framebuffer=new hn(this.device,{id:"canvas-context-framebuffer",handle:null,width:this.drawingBufferWidth,height:this.drawingBufferHeight})),this._framebuffer}}class g3 extends tv{constructor(t,n={}){super(n);h(this,"device");h(this,"handle",null);h(this,"context2d");this.device=t;const s=`${this[Symbol.toStringTag]}(${this.id})`;if(!this.device.getDefaultCanvasContext().offscreenCanvas)throw new Error(`${s}: WebGL PresentationContext requires the default CanvasContext canvas to be an OffscreenCanvas`);const o=this.canvas.getContext("2d");if(!o)throw new Error(`${s}: Failed to create 2d presentation context`);this.context2d=o,this._setAutoCreatedCanvasId(`${this.device.id}-presentation-canvas`),this._configureDevice(),this._startObservers()}get[Symbol.toStringTag](){return"WebGLPresentationContext"}present(){this._resizeDrawingBufferIfNeeded(),this.device.submit();const t=this.device.getDefaultCanvasContext(),[n,s]=t.getDrawingBufferSize();if(!(this.drawingBufferWidth===0||this.drawingBufferHeight===0||n===0||s===0||t.canvas.width===0||t.canvas.height===0)){if(n!==this.drawingBufferWidth||s!==this.drawingBufferHeight||t.canvas.width!==this.drawingBufferWidth||t.canvas.height!==this.drawingBufferHeight)throw new Error(`${this[Symbol.toStringTag]}(${this.id}): Default canvas context size ${n}x${s} does not match presentation size ${this.drawingBufferWidth}x${this.drawingBufferHeight}`);this.context2d.clearRect(0,0,this.drawingBufferWidth,this.drawingBufferHeight),this.context2d.drawImage(t.canvas,0,0)}}_configureDevice(){}_getCurrentFramebuffer(t){const n=this.device.getDefaultCanvasContext();return n.setDrawingBufferSize(this.drawingBufferWidth,this.drawingBufferHeight),n.getCurrentFramebuffer(t)}}const Io={};function p3(i="id"){Io[i]=Io[i]||1;const e=Io[i]++;return`${i}-${e}`}class gn extends U{constructor(t,n={}){super(t,n);h(this,"device");h(this,"gl");h(this,"handle");h(this,"glTarget");h(this,"glUsage");h(this,"glIndexType",5123);h(this,"byteLength",0);h(this,"bytesUsed",0);this.device=t,this.gl=this.device.gl;const s=typeof n=="object"?n.handle:void 0;this.handle=s||this.gl.createBuffer(),t._setWebGLDebugMetadata(this.handle,this,{spector:{...this.props,data:typeof this.props.data}}),this.glTarget=m3(this.props.usage),this.glUsage=b3(this.props.usage),this.glIndexType=this.props.indexType==="uint32"?5125:5123,n.data?this._initWithData(n.data,n.byteOffset,n.byteLength):this._initWithByteLength(n.byteLength||0)}destroy(){!this.destroyed&&this.handle&&(this.removeStats(),this.props.handle?this.trackDeallocatedReferencedMemory("Buffer"):(this.trackDeallocatedMemory(),this.gl.deleteBuffer(this.handle)),this.destroyed=!0,this.handle=null)}_initWithData(t,n=0,s=t.byteLength+n){const r=this.glTarget;this.gl.bindBuffer(r,this.handle),this.gl.bufferData(r,s,this.glUsage),this.gl.bufferSubData(r,n,t),this.gl.bindBuffer(r,null),this.bytesUsed=s,this.byteLength=s,this._setDebugData(t,n,s),this.props.handle?this.trackReferencedMemory(s,"Buffer"):this.trackAllocatedMemory(s)}_initWithByteLength(t){let n=t;t===0&&(n=new Float32Array(0));const s=this.glTarget;return this.gl.bindBuffer(s,this.handle),this.gl.bufferData(s,n,this.glUsage),this.gl.bindBuffer(s,null),this.bytesUsed=t,this.byteLength=t,this._setDebugData(null,0,t),this.props.handle?this.trackReferencedMemory(t,"Buffer"):this.trackAllocatedMemory(t),this}write(t,n=0){const s=ArrayBuffer.isView(t)?t:new Uint8Array(t),r=36663;this.gl.bindBuffer(r,this.handle),this.gl.bufferSubData(r,n,s),this.gl.bindBuffer(r,null),this._setDebugData(t,n,t.byteLength)}async mapAndWriteAsync(t,n=0,s=this.byteLength-n){const r=new ArrayBuffer(s);await t(r,"copied"),this.write(r,n)}async readAsync(t=0,n){return this.readSyncWebGL(t,n)}async mapAndReadAsync(t,n=0,s){const r=await this.readAsync(n,s);return await t(r.buffer,"copied")}readSyncWebGL(t=0,n){n=n??this.byteLength-t;const s=new Uint8Array(n),r=0;return this.gl.bindBuffer(36662,this.handle),this.gl.getBufferSubData(36662,t,s,r,n),this.gl.bindBuffer(36662,null),this._setDebugData(s,t,n),s}}function m3(i){return i&U.INDEX?34963:i&U.VERTEX?34962:i&U.UNIFORM?35345:34962}function b3(i){return i&U.INDEX||i&U.VERTEX?35044:i&U.UNIFORM?35048:35044}function y3(i){var n;const e=i.split(/\r?\n/),t=[];for(const s of e){if(s.length<=1)continue;const r=s.trim(),o=s.split(":"),a=(n=o[0])==null?void 0:n.trim();if(o.length===2){const[p,m]=o;if(!p||!m){t.push({message:r,type:as(a||"info"),lineNum:0,linePos:0});continue}t.push({message:m.trim(),type:as(p),lineNum:0,linePos:0});continue}const[c,l,u,...f]=o;if(!c||!l||!u){t.push({message:o.slice(1).join(":").trim()||r,type:as(a||"info"),lineNum:0,linePos:0});continue}let d=parseInt(u,10);Number.isNaN(d)&&(d=0);let g=parseInt(l,10);Number.isNaN(g)&&(g=0),t.push({message:f.join(":").trim(),type:as(c),lineNum:d,linePos:g})}return t}function as(i){const e=["warning","error","info"],t=i.toLowerCase();return e.includes(t)?t:"info"}class _3 extends $s{constructor(t,n){super(t,n);h(this,"device");h(this,"handle");h(this,"_compilationInfoLog","");this.device=t;const s=this.props.handle;switch(this.props.stage){case"vertex":this.handle=s||this.device.gl.createShader(35633);break;case"fragment":this.handle=s||this.device.gl.createShader(35632);break;default:throw new Error(this.props.stage)}t._setWebGLDebugMetadata(this.handle,this,{spector:this.props});const r=this._compile(this.source);r&&typeof r.catch=="function"&&r.catch(()=>{this.compilationStatus="error"})}destroy(){this.handle&&(this.removeStats(),this.device.gl.deleteShader(this.handle),this.destroyed=!0,this.handle.destroyed=!0)}get asyncCompilationStatus(){return this._waitForCompilationComplete().then(()=>(this._getCompilationStatus(),this.compilationStatus))}async getCompilationInfo(){return await this._waitForCompilationComplete(),this.getCompilationInfoSync()}getCompilationInfoSync(){const t=this._getCompilationInfoLog();return t?y3(t):[]}getTranslatedSource(){const n=this.device.getExtension("WEBGL_debug_shaders").WEBGL_debug_shaders;return(n==null?void 0:n.getTranslatedShaderSource(this.handle))||null}_compile(t){t=t.startsWith("#version ")?t:`#version 300 es
${t}`;const{gl:n}=this.device;if(n.shaderSource(this.handle,t),n.compileShader(this.handle),!this.device.props.debug){this.compilationStatus="pending";return}if(!this.device.features.has("compilation-status-async-webgl")){if(this._getCompilationStatus(),this.debugShader(),this.compilationStatus==="error")throw new Error(this._getCompilationErrorMessage(t));return}return E.once(1,"Shader compilation is asynchronous")(),this._waitForCompilationComplete().then(()=>{E.info(2,`Shader ${this.id} - async compilation complete: ${this.compilationStatus}`)(),this._getCompilationStatus(),this.debugShader()})}async _waitForCompilationComplete(){const t=async r=>await new Promise(o=>setTimeout(o,r));if(!this.device.features.has("compilation-status-async-webgl")){await t(10);return}const{gl:s}=this.device;for(;;){if(s.getShaderParameter(this.handle,37297))return;await t(10)}}_getCompilationStatus(){this.compilationStatus=this.device.gl.getShaderParameter(this.handle,35713)?"success":"error",this.compilationStatus==="error"&&this._getCompilationInfoLog()}_getCompilationErrorMessage(t){var f;const n=`${this.props.stage} shader ${this.props.id}`,s=v3(this._getCompilationInfoLog()),r=this.getCompilationInfoSync(),o=r.find(d=>d.type==="error"&&d.message.trim())||r.find(d=>d.message.trim())||r.find(d=>d.type==="error")||r[0];if(!o)return s?`GLSL compilation errors in ${n}: ${s}`:`GLSL compilation errors in ${n}: WebGL did not provide a shader compiler log`;const a=o.lineNum?(f=t.split(/\r?\n/)[o.lineNum-1])==null?void 0:f.trim():void 0,c=o.lineNum?` line ${o.lineNum}`:"",l=a?`
Source: ${a}`:"",u=o.message.trim()||s||"WebGL did not provide a shader compiler log";return`GLSL compilation errors in ${n}:${c}: ${u}${l}`}_getCompilationInfoLog(){var n;const t=(n=this.device.gl.getShaderInfoLog(this.handle))==null?void 0:n.trim();return t&&(this._compilationInfoLog=t),this._compilationInfoLog}}function v3(i){var e;return(e=i.split(/\r?\n/).find(t=>t.trim()))==null?void 0:e.trim()}function w3(i,e,t,n){if(S3(e))return n(i);const s=i;s.pushState();try{return x3(i,e),ki(s.gl,t),n(i)}finally{s.popState()}}function x3(i,e){const t=i,{gl:n}=t;if(e.cullMode)switch(e.cullMode){case"none":n.disable(2884);break;case"front":n.enable(2884),n.cullFace(1028);break;case"back":n.enable(2884),n.cullFace(1029);break}if(e.frontFace&&n.frontFace(Ot("frontFace",e.frontFace,{ccw:2305,cw:2304})),e.unclippedDepth&&i.features.has("depth-clip-control")&&n.enable(34383),e.depthBias!==void 0&&(n.enable(32823),n.polygonOffset(e.depthBias,e.depthBiasSlopeScale||0)),e.provokingVertex&&i.features.has("provoking-vertex-webgl")){const r=t.getExtension("WEBGL_provoking_vertex").WEBGL_provoking_vertex,o=Ot("provokingVertex",e.provokingVertex,{first:36429,last:36430});r==null||r.provokingVertexWEBGL(o)}if((e.polygonMode||e.polygonOffsetLine)&&i.features.has("polygon-mode-webgl")){if(e.polygonMode){const r=t.getExtension("WEBGL_polygon_mode").WEBGL_polygon_mode,o=Ot("polygonMode",e.polygonMode,{fill:6914,line:6913});r==null||r.polygonModeWEBGL(1028,o),r==null||r.polygonModeWEBGL(1029,o)}e.polygonOffsetLine&&n.enable(10754)}if(i.features.has("shader-clip-cull-distance-webgl")&&(e.clipDistance0&&n.enable(12288),e.clipDistance1&&n.enable(12289),e.clipDistance2&&n.enable(12290),e.clipDistance3&&n.enable(12291),e.clipDistance4&&n.enable(12292),e.clipDistance5&&n.enable(12293),e.clipDistance6&&n.enable(12294),e.clipDistance7&&n.enable(12295)),e.depthWriteEnabled!==void 0&&n.depthMask(E3("depthWriteEnabled",e.depthWriteEnabled)),e.depthCompare&&(e.depthCompare!=="always"?n.enable(2929):n.disable(2929),n.depthFunc(Ka("depthCompare",e.depthCompare))),e.clearDepth!==void 0&&n.clearDepth(e.clearDepth),e.stencilWriteMask){const s=e.stencilWriteMask;n.stencilMaskSeparate(1028,s),n.stencilMaskSeparate(1029,s)}if(e.stencilReadMask&&E.warn("stencilReadMask not supported under WebGL"),e.stencilCompare){const s=e.stencilReadMask||4294967295,r=Ka("depthCompare",e.stencilCompare);e.stencilCompare!=="always"?n.enable(2960):n.disable(2960),n.stencilFuncSeparate(1028,r,0,s),n.stencilFuncSeparate(1029,r,0,s)}if(e.stencilPassOperation&&e.stencilFailOperation&&e.stencilDepthFailOperation){const s=Ro("stencilPassOperation",e.stencilPassOperation),r=Ro("stencilFailOperation",e.stencilFailOperation),o=Ro("stencilDepthFailOperation",e.stencilDepthFailOperation);n.stencilOpSeparate(1028,r,o,s),n.stencilOpSeparate(1029,r,o,s)}switch(e.blend){case!0:n.enable(3042);break;case!1:n.disable(3042);break}if(e.blendColorOperation||e.blendAlphaOperation){const s=Rf("blendColorOperation",e.blendColorOperation||"add"),r=Rf("blendAlphaOperation",e.blendAlphaOperation||"add");n.blendEquationSeparate(s,r);const o=cs("blendColorSrcFactor",e.blendColorSrcFactor||"one"),a=cs("blendColorDstFactor",e.blendColorDstFactor||"zero"),c=cs("blendAlphaSrcFactor",e.blendAlphaSrcFactor||"one"),l=cs("blendAlphaDstFactor",e.blendAlphaDstFactor||"zero");n.blendFuncSeparate(o,a,c,l)}}function Ka(i,e){return Ot(i,e,{never:512,less:513,equal:514,"less-equal":515,greater:516,"not-equal":517,"greater-equal":518,always:519})}function Ro(i,e){return Ot(i,e,{keep:7680,zero:0,replace:7681,invert:5386,"increment-clamp":7682,"decrement-clamp":7683,"increment-wrap":34055,"decrement-wrap":34056})}function Rf(i,e){return Ot(i,e,{add:32774,subtract:32778,"reverse-subtract":32779,min:32775,max:32776})}function cs(i,e,t="color"){return Ot(i,e,{one:1,zero:0,src:768,"one-minus-src":769,dst:774,"one-minus-dst":775,"src-alpha":770,"one-minus-src-alpha":771,"dst-alpha":772,"one-minus-dst-alpha":773,"src-alpha-saturated":776,constant:t==="color"?32769:32771,"one-minus-constant":t==="color"?32770:32772,src1:768,"one-minus-src1":769,"src1-alpha":770,"one-minus-src1-alpha":771})}function P3(i,e){return`Illegal parameter ${e} for ${i}`}function Ot(i,e,t){if(!(e in t))throw new Error(P3(i,e));return t[e]}function E3(i,e){return e}function S3(i){let e=!0;for(const t in i){e=!1;break}return e}function Bg(i){const e={};return i.addressModeU&&(e[10242]=Bo(i.addressModeU)),i.addressModeV&&(e[10243]=Bo(i.addressModeV)),i.addressModeW&&(e[32882]=Bo(i.addressModeW)),i.magFilter&&(e[10240]=Qa(i.magFilter)),(i.minFilter||i.mipmapFilter)&&(e[10241]=T3(i.minFilter||"linear",i.mipmapFilter)),i.lodMinClamp!==void 0&&(e[33082]=i.lodMinClamp),i.lodMaxClamp!==void 0&&(e[33083]=i.lodMaxClamp),i.type==="comparison-sampler"&&(e[34892]=34894),i.compare&&(e[34893]=Ka("compare",i.compare)),i.maxAnisotropy&&(e[34046]=i.maxAnisotropy),e}function Bo(i){switch(i){case"clamp-to-edge":return 33071;case"repeat":return 10497;case"mirror-repeat":return 33648}}function Qa(i){switch(i){case"nearest":return 9728;case"linear":return 9729}}function T3(i,e="none"){if(!e)return Qa(i);switch(e){case"none":return Qa(i);case"nearest":switch(i){case"nearest":return 9984;case"linear":return 9985}break;case"linear":switch(i){case"nearest":return 9986;case"linear":return 9987}}}class L3 extends ks{constructor(t,n){super(t,n);h(this,"device");h(this,"handle");h(this,"parameters");this.device=t,this.parameters=Bg(n),this.handle=n.handle||this.device.gl.createSampler(),this._setSamplerParameters(this.parameters)}destroy(){this.handle&&(this.device.gl.deleteSampler(this.handle),this.handle=void 0)}toString(){return`Sampler(${this.id},${JSON.stringify(this.props)})`}_setSamplerParameters(t){for(const[n,s]of Object.entries(t)){const r=Number(n);switch(r){case 33082:case 33083:this.device.gl.samplerParameterf(this.handle,r,s);break;default:this.device.gl.samplerParameteri(this.handle,r,s);break}}}}function lt(i,e,t){if(A3(e))return t(i);const{nocatch:n=!0}=e,s=Bt.get(i);s.push(),ki(i,e);let r;if(n)r=t(i),s.pop();else try{r=t(i)}finally{s.pop()}return r}function A3(i){for(const e in i)return!1;return!0}class ci extends Ds{constructor(t,n){super(t,{...ue.defaultProps,...n});h(this,"device");h(this,"gl");h(this,"handle");h(this,"texture");this.device=t,this.gl=this.device.gl,this.handle=null,this.texture=n.texture}}function Og(i){return C3[i]}const C3={5124:"sint32",5125:"uint32",5122:"sint16",5123:"uint16",5120:"sint8",5121:"uint8",5126:"float32",5131:"float16",33635:"uint16",32819:"uint16",32820:"uint16",33640:"uint32",35899:"uint32",35902:"uint32",34042:"uint32",36269:"uint32"};class pn extends ue{constructor(t,n){super(t,n,{byteAlignment:1});h(this,"device");h(this,"gl");h(this,"handle");h(this,"sampler");h(this,"view");h(this,"glTarget");h(this,"glFormat");h(this,"glType");h(this,"glInternalFormat");h(this,"compressed");h(this,"_textureUnit",0);h(this,"_framebuffer",null);h(this,"_framebufferAttachmentKey",null);this.device=t,this.gl=this.device.gl;const s=Rg(this.props.format);if(this.glTarget=R3(this.props.dimension),this.glInternalFormat=s.internalFormat,this.glFormat=s.format,this.glType=s.type,this.compressed=s.compressed,this.isHandleBorrowed&&this.props.handle===void 0)throw new Error("Borrowed WebGL textures require a texture handle");if(this.handle=this.props.handle||this.gl.createTexture(),this.device._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),!this.isHandleBorrowed){this.gl.bindTexture(this.glTarget,this.handle);const{dimension:r,width:o,height:a,depth:c,mipLevels:l,glTarget:u,glInternalFormat:f}=this;if(!this.compressed)switch(r){case"2d":case"cube":this.gl.texStorage2D(u,l,f,o,a);break;case"2d-array":case"3d":this.gl.texStorage3D(u,l,f,o,a,c);break;default:throw new Error(r)}this.gl.bindTexture(this.glTarget,null),this._initializeData(n.data)}this.ownsHandle?this.trackAllocatedMemory(this.getAllocatedByteLength(),"Texture"):this.trackReferencedMemory(this.getAllocatedByteLength(),"Texture"),this.isHandleBorrowed||this.setSampler(this.props.sampler),this.view=new ci(this.device,{...this.props,texture:this}),Object.seal(this)}destroy(){var t;this.handle&&((t=this._framebuffer)==null||t.destroy(),this._framebuffer=null,this._framebufferAttachmentKey=null,this.removeStats(),this.ownsHandle?(this.gl.deleteTexture(this.handle),this.trackDeallocatedMemory("Texture")):this.trackDeallocatedReferencedMemory("Texture"),this.destroyed=!0)}createView(t){return new ci(this.device,{...t,texture:this})}clone(t){if(this.isHandleBorrowed&&t&&(t.width!==this.width||t.height!==this.height))throw new Error(`Cannot resize borrowed read-only ${this}`);return super.clone(t)}setSampler(t={}){this._assertWritable("set sampler parameters on"),super.setSampler(t);const n=Bg(this.sampler.props);this._setSamplerParameters(n)}copyExternalImage(t){this._assertWritable("copy external image data into");const n=this._normalizeCopyExternalImageOptions(t);if(n.sourceX||n.sourceY)throw new Error("WebGL does not support sourceX/sourceY)");const{glFormat:s,glType:r}=this,{image:o,depth:a,mipLevel:c,x:l,y:u,z:f,width:d,height:g}=n,p=Yi(this.glTarget,this.dimension,f),m=n.flipY?{37440:!0}:{};return this.gl.bindTexture(this.glTarget,this.handle),lt(this.gl,m,()=>{switch(this.dimension){case"2d":case"cube":this.gl.texSubImage2D(p,c,l,u,d,g,s,r,o);break;case"2d-array":case"3d":this.gl.texSubImage3D(p,c,l,u,f,d,g,a,s,r,o);break;default:}}),this.gl.bindTexture(this.glTarget,null),{width:n.width,height:n.height}}copyElementImage(t){this._assertWritable("copy element image data into");const n=this._normalizeCopyElementImageOptions(t),{glFormat:s}=this,{element:r,depth:o,mipLevel:a,sourceX:c,sourceY:l,sourceWidth:u,sourceHeight:f,x:d,y:g,z:p,width:m,height:b}=n,v=Yi(this.glTarget,this.dimension,p),_=n.flipY?{37440:!0}:{},y=this.gl;if(o!==1||this.dimension!=="2d"&&this.dimension!=="cube")throw new Error(`${this} copyElementImage only supports 2d and cube textures on WebGL`);if(a!==0||d!==0||g!==0)throw new Error(`${this} copyElementImage only supports full base-level uploads on WebGL`);if(typeof y.texElementImage2D!="function")throw new Error(`${this} copyElementImage is not supported by this WebGL implementation`);return this.gl.bindTexture(this.glTarget,this.handle),lt(this.gl,_,()=>{var w;(w=y.texElementImage2D)==null||w.call(y,v,s,r,{sx:c,sy:l,swidth:u??m,sheight:f??b,width:m,height:b})}),this.gl.bindTexture(this.glTarget,null),{width:n.width,height:n.height}}copyImageData(t){super.copyImageData(t)}readBuffer(t={},n){if(!n)throw new Error(`${this} readBuffer requires a destination buffer`);const s=this._getSupportedColorReadOptions(t),r=t.byteOffset??0,o=this.computeMemoryLayout(s);if(n.byteLength<r+o.byteLength)throw new Error(`${this} readBuffer target is too small (${n.byteLength} < ${r+o.byteLength})`);const a=n;this.gl.bindBuffer(35051,a.handle);try{this._readColorTextureLayers(s,o,c=>{this.gl.readPixels(s.x,s.y,s.width,s.height,this.glFormat,this.glType,r+c)})}finally{this.gl.bindBuffer(35051,null)}return n}async readDataAsync(t={}){throw new Error(`${this} readDataAsync is deprecated; use readBuffer() with an explicit destination buffer or DynamicTexture.readAsync()`)}writeBuffer(t,n={}){this._assertWritable("write buffer data into");const s=this._normalizeTextureWriteOptions(n),{width:r,height:o,depthOrArrayLayers:a,mipLevel:c,byteOffset:l,x:u,y:f,z:d}=s,{glFormat:g,glType:p,compressed:m}=this,b=Yi(this.glTarget,this.dimension,d);if(m)throw new Error("writeBuffer for compressed textures is not implemented in WebGL");const{bytesPerPixel:v}=this.device.getTextureFormatInfo(this.format),_=v?s.bytesPerRow/v:void 0,y={3317:this.byteAlignment,..._!==void 0?{3314:_}:{},32878:s.rowsPerImage};this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,t.handle),lt(this.gl,y,()=>{switch(this.dimension){case"2d":case"cube":this.gl.texSubImage2D(b,c,u,f,r,o,g,p,l);break;case"2d-array":case"3d":this.gl.texSubImage3D(b,c,u,f,d,r,o,a,g,p,l);break;default:}}),this.gl.bindBuffer(35052,null),this.gl.bindTexture(this.glTarget,null)}writeData(t,n={}){this._assertWritable("write data into");const s=this._normalizeTextureWriteOptions(n),r=ArrayBuffer.isView(t)?t:new Uint8Array(t),{width:o,height:a,depthOrArrayLayers:c,mipLevel:l,x:u,y:f,z:d,byteOffset:g}=s,{glFormat:p,glType:m,compressed:b}=this,v=Yi(this.glTarget,this.dimension,d);let _;if(!b){const{bytesPerPixel:C}=this.device.getTextureFormatInfo(this.format);C&&(_=s.bytesPerRow/C)}const y=this.compressed?{}:{3317:this.byteAlignment,..._!==void 0?{3314:_}:{},32878:s.rowsPerImage},w=I3(r,g),x=b?M3(r,g):r,P=this._getMipLevelSize(l),L=u===0&&f===0&&d===0&&o===P.width&&a===P.height&&c===P.depthOrArrayLayers;this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,null),lt(this.gl,y,()=>{switch(this.dimension){case"2d":case"cube":b?L?this.gl.compressedTexImage2D(v,l,p,o,a,0,x):this.gl.compressedTexSubImage2D(v,l,u,f,o,a,p,x):this.gl.texSubImage2D(v,l,u,f,o,a,p,m,r,w);break;case"2d-array":case"3d":b?L?this.gl.compressedTexImage3D(v,l,p,o,a,c,0,x):this.gl.compressedTexSubImage3D(v,l,u,f,d,o,a,c,p,x):this.gl.texSubImage3D(v,l,u,f,d,o,a,c,p,m,r,w);break;default:}}),this.gl.bindTexture(this.glTarget,null)}_getRowByteAlignment(t,n){return 1}_getFramebuffer(){return this._framebuffer||(this._framebuffer=this.device.createFramebuffer({id:`framebuffer-for-${this.id}`,width:this.width,height:this.height,colorAttachments:[this]})),this._framebuffer}readDataSyncWebGL(t={}){const n=this._getSupportedColorReadOptions(t),s=this.computeMemoryLayout(n),r=Og(this.glType),o=wc(r),a=new o(s.byteLength/o.BYTES_PER_ELEMENT);return this._readColorTextureLayers(n,s,c=>{const l=new o(a.buffer,a.byteOffset+c,s.bytesPerImage/o.BYTES_PER_ELEMENT);this.gl.readPixels(n.x,n.y,n.width,n.height,this.glFormat,this.glType,l)}),a.buffer}_readColorTextureLayers(t,n,s){const r=this._getFramebuffer(),o=n.bytesPerRow/n.bytesPerPixel,a={3333:this.byteAlignment,...o!==t.width?{3330:o}:{}},c=this.gl.getParameter(3074),l=this.gl.bindFramebuffer(36160,r.handle);try{this.gl.readBuffer(36064),lt(this.gl,a,()=>{for(let u=0;u<t.depthOrArrayLayers;u++)this._attachReadSubresource(r,t.mipLevel,t.z+u),s(u*n.bytesPerImage)})}finally{this.gl.bindFramebuffer(36160,l||null),this.gl.readBuffer(c)}}_attachReadSubresource(t,n,s){const r=`${n}:${s}`;if(this._framebufferAttachmentKey!==r){switch(this.dimension){case"2d":this.gl.framebufferTexture2D(36160,36064,3553,this.handle,n);break;case"cube":this.gl.framebufferTexture2D(36160,36064,Yi(this.glTarget,this.dimension,s),this.handle,n);break;case"2d-array":case"3d":this.gl.framebufferTextureLayer(36160,36064,this.handle,n,s);break;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}if(this.device.props.debug){const o=Number(this.gl.checkFramebufferStatus(36160));if(o!==36053)throw new Error(`${t} incomplete for ${this} readback (${o})`)}this._framebufferAttachmentKey=r}}generateMipmapsWebGL(t){if(this._assertWritable("generate mipmaps for"),!(!(this.device.isTextureFormatRenderable(this.props.format)&&this.device.isTextureFormatFilterable(this.props.format))&&(E.warn(`${this} is not renderable or filterable, may not be able to generate mipmaps`)(),!(t!=null&&t.force))))try{this.gl.bindTexture(this.glTarget,this.handle),this.gl.generateMipmap(this.glTarget)}catch(s){E.warn(`Error generating mipmap for ${this}: ${s.message}`)()}finally{this.gl.bindTexture(this.glTarget,null)}}_setSamplerParameters(t){E.level>=2&&E.log(2,`${this.id} sampler parameters`,this.device.getGLKeys(t))(),this.gl.bindTexture(this.glTarget,this.handle);for(const[n,s]of Object.entries(t)){const r=Number(n),o=s;switch(r){case 33082:case 33083:this.gl.texParameterf(this.glTarget,r,o);break;case 10240:case 10241:this.gl.texParameteri(this.glTarget,r,o);break;case 10242:case 10243:case 32882:this.gl.texParameteri(this.glTarget,r,o);break;case 34046:this.device.features.has("texture-filterable-anisotropic-webgl")&&this.gl.texParameteri(this.glTarget,r,o);break;case 34892:case 34893:this.gl.texParameteri(this.glTarget,r,o);break}}this.gl.bindTexture(this.glTarget,null)}_getActiveUnit(){return this.gl.getParameter(34016)-33984}_bind(t){const{gl:n}=this;return t!==void 0&&(this._textureUnit=t,n.activeTexture(33984+t)),n.bindTexture(this.glTarget,this.handle),t}_unbind(t){const{gl:n}=this;return t!==void 0&&(this._textureUnit=t,n.activeTexture(33984+t)),n.bindTexture(this.glTarget,null),t}_assertWritable(t){if(this.isHandleBorrowed)throw new Error(`Cannot ${t} borrowed read-only ${this}`)}}function M3(i,e=0){return e?new i.constructor(i.buffer,i.byteOffset+e,(i.byteLength-e)/i.BYTES_PER_ELEMENT):i}function I3(i,e){if(e%i.BYTES_PER_ELEMENT!==0)throw new Error(`Texture byteOffset ${e} must align to typed array element size ${i.BYTES_PER_ELEMENT}`);return e/i.BYTES_PER_ELEMENT}function R3(i){switch(i){case"1d":break;case"2d":return 3553;case"3d":return 32879;case"cube":return 34067;case"2d-array":return 35866}throw new Error(i)}function Yi(i,e,t){return e==="cube"?34069+t:i}function B3(i,e,t,n){const s=i;let r=n;r===!0&&(r=1),r===!1&&(r=0);const o=typeof r=="number"?[r]:r;switch(t){case 35678:case 35680:case 35679:case 35682:case 36289:case 36292:case 36293:case 36298:case 36299:case 36300:case 36303:case 36306:case 36307:case 36308:case 36311:if(typeof n!="number")throw new Error("samplers must be set to integers");return i.uniform1i(e,n);case 5126:return i.uniform1fv(e,o);case 35664:return i.uniform2fv(e,o);case 35665:return i.uniform3fv(e,o);case 35666:return i.uniform4fv(e,o);case 5124:return i.uniform1iv(e,o);case 35667:return i.uniform2iv(e,o);case 35668:return i.uniform3iv(e,o);case 35669:return i.uniform4iv(e,o);case 35670:return i.uniform1iv(e,o);case 35671:return i.uniform2iv(e,o);case 35672:return i.uniform3iv(e,o);case 35673:return i.uniform4iv(e,o);case 5125:return s.uniform1uiv(e,o,1);case 36294:return s.uniform2uiv(e,o,2);case 36295:return s.uniform3uiv(e,o,3);case 36296:return s.uniform4uiv(e,o,4);case 35674:return i.uniformMatrix2fv(e,!1,o);case 35675:return i.uniformMatrix3fv(e,!1,o);case 35676:return i.uniformMatrix4fv(e,!1,o);case 35685:return s.uniformMatrix2x3fv(e,!1,o);case 35686:return s.uniformMatrix2x4fv(e,!1,o);case 35687:return s.uniformMatrix3x2fv(e,!1,o);case 35688:return s.uniformMatrix3x4fv(e,!1,o);case 35689:return s.uniformMatrix4x2fv(e,!1,o);case 35690:return s.uniformMatrix4x3fv(e,!1,o)}throw new Error("Illegal uniform")}function O3(i){return $3[i]}function rl(i){return D3[i]}function kg(i){return!!Dg[i]}function k3(i){return Dg[i]}const D3={5126:"f32",35664:"vec2<f32>",35665:"vec3<f32>",35666:"vec4<f32>",5124:"i32",35667:"vec2<i32>",35668:"vec3<i32>",35669:"vec4<i32>",5125:"u32",36294:"vec2<u32>",36295:"vec3<u32>",36296:"vec4<u32>",35670:"f32",35671:"vec2<f32>",35672:"vec3<f32>",35673:"vec4<f32>",35674:"mat2x2<f32>",35685:"mat2x3<f32>",35686:"mat2x4<f32>",35687:"mat3x2<f32>",35675:"mat3x3<f32>",35688:"mat3x4<f32>",35689:"mat4x2<f32>",35690:"mat4x3<f32>",35676:"mat4x4<f32>"},Dg={35678:{viewDimension:"2d",sampleType:"float"},35680:{viewDimension:"cube",sampleType:"float"},35679:{viewDimension:"3d",sampleType:"float"},35682:{viewDimension:"3d",sampleType:"depth"},36289:{viewDimension:"2d-array",sampleType:"float"},36292:{viewDimension:"2d-array",sampleType:"depth"},36293:{viewDimension:"cube",sampleType:"float"},36298:{viewDimension:"2d",sampleType:"sint"},36299:{viewDimension:"3d",sampleType:"sint"},36300:{viewDimension:"cube",sampleType:"sint"},36303:{viewDimension:"2d-array",sampleType:"uint"},36306:{viewDimension:"2d",sampleType:"uint"},36307:{viewDimension:"3d",sampleType:"uint"},36308:{viewDimension:"cube",sampleType:"uint"},36311:{viewDimension:"2d-array",sampleType:"uint"}},$3={uint8:5121,sint8:5120,unorm8:5121,snorm8:5120,uint16:5123,sint16:5122,unorm16:5123,snorm16:5122,uint32:5125,sint32:5124,float16:5131,float32:5126};function F3(i,e,t={}){const n={attributes:[],bindings:[]};n.attributes=N3(i,e);const s=G3(i,e,t);for(const c of s){const l=c.uniforms.map(u=>({name:u.name,format:u.format,byteOffset:u.byteOffset,byteStride:u.byteStride,arrayLength:u.arrayLength}));n.bindings.push({type:"uniform",name:c.name,group:0,location:c.location,visibility:(c.vertex?1:0)|(c.fragment?2:0),minBindingSize:c.byteLength,uniforms:l})}const r=z3(i,e);let o=0;for(const c of r)if(kg(c.type)){const{viewDimension:l,sampleType:u}=k3(c.type);n.bindings.push({type:"texture",name:c.name,group:0,location:o,viewDimension:l,sampleType:u}),c.textureUnit=o,o+=1}r.length&&(n.uniforms=r);const a=U3(i,e);return a!=null&&a.length&&(n.varyings=a),n}function N3(i,e){const t=[],n=i.getProgramParameter(e,35721);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s);if(!r)throw new Error("activeInfo");const{name:o,type:a}=r,c=i.getAttribLocation(e,o);if(c>=0){const l=rl(a),u=/instance/i.test(o)?"instance":"vertex";t.push({name:o,location:c,stepMode:u,type:l})}}return t.sort((s,r)=>s.location-r.location),t}function U3(i,e){const t=[],n=i.getProgramParameter(e,35971);for(let s=0;s<n;s++){const r=i.getTransformFeedbackVarying(e,s);if(!r)throw new Error("activeInfo");const{name:o,type:a,size:c}=r,l=rl(a),{type:u,components:f}=Lc(l);t.push({location:s,name:o,type:u,size:c*f})}return t.sort((s,r)=>s.location-r.location),t}function z3(i,e){const t=[],n=i.getProgramParameter(e,35718);for(let s=0;s<n;s++){const r=i.getActiveUniform(e,s);if(!r)throw new Error("activeInfo");const{name:o,size:a,type:c}=r,{name:l,isArray:u}=X3(o);let f=i.getUniformLocation(e,l);const d={location:f,name:l,size:a,type:c,isArray:u};if(t.push(d),d.size>1)for(let g=0;g<d.size;g++){const p=`${l}[${g}]`;f=i.getUniformLocation(e,p);const m={...d,name:p,location:f};t.push(m)}}return t}function G3(i,e,t){const n=[],s=V3(i,e,t);for(const[o,a]of s){n.push(a);try{const c=Bf(i,e,o,a.name);j3(c,a)}catch(c){const l=c instanceof Error?c.message:String(c);E.once(0,`WebGL uniform block reflection failed for "${a.name}"; using supplied std140 metadata. ${l}`)()}}const r=i.getProgramParameter(e,35382);if(!Number.isInteger(r)||r<0)throw new Error(`Failed to reflect WebGL uniform blocks: ACTIVE_UNIFORM_BLOCKS returned ${String(r)}`);for(let o=0;o<r;o++)s.has(o)||n.push(Bf(i,e,o));return n.sort((o,a)=>o.location-a.location),n}function j3(i,e){for(const t of i.uniforms){const n=e.uniforms.find(s=>t.name===s.name||t.name.endsWith(`.${s.name}`));if(!n)throw new Error(`Failed to validate WebGL uniform block "${e.name}": reflected unexpected member "${t.name}"`);if(t.format!==n.format||t.arrayLength!==n.arrayLength||t.byteOffset!==n.byteOffset||t.byteStride!==n.byteStride)throw new Error(`Failed to validate WebGL uniform block "${e.name}": reflected layout for "${t.name}" does not match supplied std140 metadata`)}}function V3(i,e,t){var r;const n=new Map;for(const o of t.uniformBlockLayouts||[])n.set(o.name,H3(o));for(const o of((r=t.shaderLayout)==null?void 0:r.bindings)||[])Y3(o)&&n.set(o.name,o);const s=new Map;for(const o of n.values()){const a=W3(i,e,o.name);if(!a)continue;const{blockIndex:c,blockName:l}=a;if(s.has(c))throw new Error(`Multiple supplied uniform block layouts resolve to active WebGL block "${l}"`);s.set(c,{name:l,location:c,byteLength:o.minBindingSize,vertex:!!(o.visibility&&o.visibility&1),fragment:!!(o.visibility&&o.visibility&2),uniformCount:o.uniforms.length,uniforms:o.uniforms.map(u=>({...u}))})}return s}function W3(i,e,t){const n=t.endsWith("Uniforms")?[t,t.slice(0,-8)]:[t,`${t}Uniforms`];for(const s of n){const r=i.getUniformBlockIndex(e,s);if(r!==4294967295){if(!Number.isInteger(r)||r<0)throw new Error(`Failed to resolve WebGL uniform block "${s}": getUniformBlockIndex returned ${String(r)}`);return{blockIndex:r,blockName:s}}}return null}function Bf(i,e,t,n){const s=n||i.getActiveUniformBlockName(e,t);if(!s)throw new Error(`Failed to reflect WebGL uniform block at index ${t}: missing block name`);const r=(y,w)=>{const x=i.getActiveUniformBlockParameter(e,t,y);if(x==null)throw new Error(`Failed to reflect WebGL uniform block "${s}": ${w} returned null`);return x},o=St(r(35391,"UNIFORM_BLOCK_BINDING"),s,"UNIFORM_BLOCK_BINDING",0),a=St(r(35392,"UNIFORM_BLOCK_DATA_SIZE"),s,"UNIFORM_BLOCK_DATA_SIZE",0),c=St(r(35394,"UNIFORM_BLOCK_ACTIVE_UNIFORMS"),s,"UNIFORM_BLOCK_ACTIVE_UNIFORMS",0),l=$g(r(35395,"UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES"),s,"UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES",c),u=Xi(i,e,l,35383,"UNIFORM_TYPE",s,c),f=Xi(i,e,l,35384,"UNIFORM_SIZE",s,c),d=Xi(i,e,l,35386,"UNIFORM_BLOCK_INDEX",s,c),g=Xi(i,e,l,35387,"UNIFORM_OFFSET",s,c),p=Xi(i,e,l,35388,"UNIFORM_ARRAY_STRIDE",s,c),m=[];for(let y=0;y<c;y++){if(d[y]!==t)throw new Error(`Failed to reflect WebGL uniform block "${s}": active uniform index ${l[y]} belongs to block ${d[y]}, expected ${t}`);const w=l[y],x=i.getActiveUniform(e,w);if(!x)throw new Error(`Failed to reflect WebGL uniform block "${s}": getActiveUniform(${w}) returned null`);const P=St(u[y],s,`UNIFORM_TYPE[${y}]`,1),L=St(f[y],s,`UNIFORM_SIZE[${y}]`,1),C=St(g[y],s,`UNIFORM_OFFSET[${y}]`,0),O=St(p[y],s,`UNIFORM_ARRAY_STRIDE[${y}]`,0);if(x.type!==P||x.size!==L)throw new Error(`Failed to reflect WebGL uniform block "${s}": getActiveUniform(${w}) disagrees with getActiveUniforms`);m.push({name:x.name,format:rl(P),arrayLength:L,byteOffset:C,byteStride:O})}const b={name:s,location:o,byteLength:a,vertex:!!r(35396,"UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER"),fragment:!!r(35398,"UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER"),uniformCount:c,uniforms:m},v=new Set(b.uniforms.map(y=>y.name.split(".")[0]).filter(y=>!!y)),_=b.name.replace(/Uniforms$/,"");if(v.size===1&&!v.has(b.name)&&!v.has(_)){const[y]=v;E.warn(`Uniform block "${b.name}" uses GLSL instance "${y}". luma.gl binds uniform buffers by block name ("${b.name}") and alias ("${_}"). Prefer matching the instance name to one of those to avoid confusing silent mismatches.`)()}return b}function Xi(i,e,t,n,s,r,o){const a=i.getActiveUniforms(e,t,n);if(a===null)throw new Error(`Failed to reflect WebGL uniform block "${r}": ${s} returned null`);return $g(a,r,s,o)}function $g(i,e,t,n){if(!Array.isArray(i)&&!ArrayBuffer.isView(i))throw new Error(`Failed to reflect WebGL uniform block "${e}": ${t} returned a non-array value`);const s=Array.from(i);if(s.length!==n||s.some(r=>!Number.isInteger(r)))throw new Error(`Failed to reflect WebGL uniform block "${e}": ${t} returned ${s.length} invalid values, expected ${n}`);return s}function St(i,e,t,n){if(!Number.isInteger(i)||i<n)throw new Error(`Failed to reflect WebGL uniform block "${e}": ${t} returned ${String(i)}`);return i}function H3(i){const e=Cc(i.uniformTypes,{layout:"std140"}),t=q3(i.uniformTypes,e.fields);return{type:"uniform",name:i.name,group:0,location:0,minBindingSize:e.byteLength,uniforms:t}}function q3(i,e){const t=[],n=(r,o)=>{if(typeof o=="string"){const a=e[r];if(!a)throw new Error(`Missing std140 layout field ${r}`);t.push({name:r,format:a.shaderType,arrayLength:1,byteOffset:a.offset*4,byteStride:0});return}if(Array.isArray(o)){s(r,o[0],o[1]);return}for(const[a,c]of Object.entries(o))n(`${r}.${a}`,c)},s=(r,o,a)=>{if(typeof o=="string"){const c=e[`${r}[0]`],l=a>1?e[`${r}[1]`]:void 0;if(!c)throw new Error(`Missing std140 array layout field ${r}[0]`);t.push({name:`${r}[0]`,format:c.shaderType,arrayLength:a,byteOffset:c.offset*4,byteStride:l?(l.offset-c.offset)*4:0});return}if(Array.isArray(o))throw new Error(`Nested uniform arrays are not supported for ${r}`);for(const[c,l]of Object.entries(o)){if(typeof l!="string")throw new Error(`Composite uniform array members are not supported for ${r}`);const u=`${r}[0].${c}`,f=`${r}[1].${c}`,d=e[u],g=a>1?e[f]:void 0;if(!d)throw new Error(`Missing std140 array layout field ${u}`);t.push({name:u,format:d.shaderType,arrayLength:a,byteOffset:d.offset*4,byteStride:g?(g.offset-d.offset)*4:0})}};for(const[r,o]of Object.entries(i))n(r,o);return t}function Y3(i){return i.type==="uniform"&&Number.isInteger(i.minBindingSize)&&i.minBindingSize>=0&&Array.isArray(i.uniforms)&&i.uniforms.every(e=>typeof e.name=="string"&&typeof e.format=="string"&&Number.isInteger(e.arrayLength)&&e.arrayLength>0&&Number.isInteger(e.byteOffset)&&e.byteOffset>=0&&Number.isInteger(e.byteStride)&&e.byteStride>=0)}function X3(i){if(i[i.length-1]!=="]")return{name:i,length:1,isArray:!1};const t=/([^[]*)(\[[0-9]+\])?/.exec(i);return{name:Os(t==null?void 0:t[1],`Failed to parse GLSL uniform name ${i}`),length:t!=null&&t[2]?1:0,isArray:!!(t!=null&&t[2])}}class Z3 extends dt{constructor(t,n){super(t,n);h(this,"device");h(this,"handle");h(this,"vs");h(this,"fs");h(this,"introspectedLayout");h(this,"bindings",{});h(this,"uniforms",{});h(this,"varyings",null);h(this,"_uniformCount",0);h(this,"_uniformSetters",{});this.device=t;const s=this.sharedRenderPipeline||this.device._createSharedRenderPipelineWebGL(n);this.sharedRenderPipeline=s,this.handle=s.handle,this.vs=s.vs,this.fs=s.fs,this.linkStatus=s.linkStatus,this.introspectedLayout=F3(this.device.gl,this.handle,{uniformBlockLayouts:n._uniformBlockLayouts,shaderLayout:n.shaderLayout}),this.device._setWebGLDebugMetadata(this.handle,this,{spector:{id:this.props.id}}),this.shaderLayout=n.shaderLayout?K3(this.introspectedLayout,n.shaderLayout):this.introspectedLayout}get[Symbol.toStringTag](){return"WEBGLRenderPipeline"}destroy(){this.destroyed||(this.sharedRenderPipeline&&!this.props._sharedRenderPipeline&&this.sharedRenderPipeline.destroy(),this.destroyResource())}setBindings(t,n){const s=_a(Tc(this.shaderLayout,t));for(const[r,o]of Object.entries(s)){const a=Fg(this.shaderLayout,r);if(a){switch(o||E.warn(`Unsetting binding "${r}" in render pipeline "${this.id}"`)(),a.type){case"uniform":if(!(o instanceof gn)&&!(o.buffer instanceof gn))throw new Error("buffer value");break;case"texture":if(!(o instanceof ci||o instanceof pn||o instanceof hn))throw new Error(`${this} Bad texture binding for ${r}`);break;case"sampler":E.warn(`Ignoring sampler ${r}`)();break;default:throw new Error(a.type)}this.bindings[r]=o}else{const c=this.shaderLayout.bindings.map(l=>`"${l.name}"`).join(", ");n!=null&&n.disableWarnings||E.warn(`No binding "${r}" in render pipeline "${this.id}", expected one of ${c}`,o)()}}}draw(t){const n=t.renderPass,s=t.bindGroups?_a(t.bindGroups):t.bindings||this.bindings;return n.setPipeline(this),n.setBindings(s),n.setVertexArray(t.vertexArray),n.draw({parameters:t.parameters,topology:t.topology,isInstanced:t.isInstanced,vertexCount:t.vertexCount,indexCount:t.indexCount,instanceCount:t.instanceCount,firstVertex:t.firstVertex,firstIndex:t.firstIndex,firstInstance:t.firstInstance,baseVertex:t.baseVertex,transformFeedback:t.transformFeedback,uniforms:t.uniforms})}_areTexturesRenderable(t){let n=!0;for(const s of this.shaderLayout.bindings)Of(t,s.name)||(E.warn(`Binding ${s.name} not found in ${this.id}`)(),n=!1);return n}_applyBindings(t,n){if(this._syncLinkStatus(),this.linkStatus!=="success")return;const{gl:s}=this.device;s.useProgram(this.handle);let r=0,o=0;for(const a of this.shaderLayout.bindings){const c=Of(t,a.name);if(!c)throw new Error(`No value for binding ${a.name} in ${this.id}`);switch(a.type){case"uniform":const{name:l}=a,u=s.getUniformBlockIndex(this.handle,l);if(u===4294967295)throw new Error(`Invalid uniform block name ${l}`);if(s.uniformBlockBinding(this.handle,u,o),c instanceof gn)s.bindBufferBase(35345,o,c.handle);else{const d=c;s.bindBufferRange(35345,o,d.buffer.handle,d.offset||0,d.size||d.buffer.byteLength-(d.offset||0))}o+=1;break;case"texture":if(!(c instanceof ci||c instanceof pn||c instanceof hn))throw new Error("texture");let f;if(c instanceof ci)f=c.texture;else if(c instanceof pn)f=c;else if(c instanceof hn&&c.colorAttachments[0]instanceof ci)E.warn("Passing framebuffer in texture binding may be deprecated. Use fbo.colorAttachments[0] instead")(),f=c.colorAttachments[0].texture;else throw new Error("No texture");s.activeTexture(33984+r),s.bindTexture(f.glTarget,f.handle),r+=1;break;case"sampler":break;case"storage":case"read-only-storage":throw new Error(`binding type '${a.type}' not supported in WebGL`)}}}_applyUniforms(t){for(const n of this.shaderLayout.uniforms||[]){const{name:s,location:r,type:o,textureUnit:a}=n,c=t[s]??a;c!==void 0&&B3(this.device.gl,r,o,c)}}_syncLinkStatus(){this.linkStatus=this.sharedRenderPipeline.linkStatus}}function K3(i,e){const t={...i,attributes:i.attributes.map(n=>({...n})),bindings:i.bindings.map(n=>({...n}))};for(const n of(e==null?void 0:e.attributes)||[]){const s=t.attributes.find(r=>r.name===n.name);s?(s.type=n.type||s.type,s.stepMode=n.stepMode||s.stepMode):E.warn(`shader layout attribute ${n.name} not present in shader`)}for(const n of(e==null?void 0:e.bindings)||[]){const s=Fg(t,n.name);if(!s){E.warn(`shader layout binding ${n.name} not present in shader`);continue}Object.assign(s,n)}return t}function Fg(i,e){return i.bindings.find(t=>t.name===e||t.name===`${e}Uniforms`||`${t.name}Uniforms`===e)}function Of(i,e){return i[e]||i[`${e}Uniforms`]||i[e.replace(/Uniforms$/,"")]}const kf=4;class Q3 extends lv{constructor(t,n){super(t,n);h(this,"device");h(this,"handle");h(this,"vs");h(this,"fs");h(this,"linkStatus","pending");this.device=t,this.handle=n.handle||this.device.gl.createProgram(),this.vs=n.vs,this.fs=n.fs,n.varyings&&n.varyings.length>0&&this.device.gl.transformFeedbackVaryings(this.handle,n.varyings,n.bufferMode||35981),this._linkShaders()}destroy(){this.destroyed||(this.device.gl.useProgram(null),this.device.gl.deleteProgram(this.handle),this.handle.destroyed=!0,this.destroyResource())}async _linkShaders(){const{gl:t}=this.device;if(t.attachShader(this.handle,this.vs.handle),t.attachShader(this.handle,this.fs.handle),E.time(kf,`linkProgram for ${this.id}`)(),t.linkProgram(this.handle),E.timeEnd(kf,`linkProgram for ${this.id}`)(),!this.device.features.has("compilation-status-async-webgl")){const s=this._getLinkStatus();this._reportLinkStatus(s);return}E.once(1,"RenderPipeline linking is asynchronous")(),await this._waitForLinkComplete(),E.info(2,`RenderPipeline ${this.id} - async linking complete: ${this.linkStatus}`)();const n=this._getLinkStatus();this._reportLinkStatus(n)}async _reportLinkStatus(t){var n;switch(t){case"success":return;default:const s=t==="link-error"?"Link error":"Validation error";switch(this.vs.compilationStatus){case"error":throw this.vs.debugShader(),new Error(`${this} ${s} during compilation of ${this.vs}`);case"pending":await this.vs.asyncCompilationStatus,this.vs.debugShader();break}switch((n=this.fs)==null?void 0:n.compilationStatus){case"error":throw this.fs.debugShader(),new Error(`${this} ${s} during compilation of ${this.fs}`);case"pending":await this.fs.asyncCompilationStatus,this.fs.debugShader();break}const r=this.device.gl.getProgramInfoLog(this.handle);this.device.reportError(new Error(`${s} during ${t}: ${r}`),this)(),this.device.debug()}}_getLinkStatus(){const{gl:t}=this.device;return t.getProgramParameter(this.handle,35714)?(this._initializeSamplerUniforms(),t.validateProgram(this.handle),t.getProgramParameter(this.handle,35715)?(this.linkStatus="success","success"):(this.linkStatus="error","validation-error")):(this.linkStatus="error","link-error")}_initializeSamplerUniforms(){const{gl:t}=this.device;t.useProgram(this.handle);let n=0;const s=t.getProgramParameter(this.handle,35718);for(let r=0;r<s;r++){const o=t.getActiveUniform(this.handle,r);if(o&&kg(o.type)){const a=o.name.endsWith("[0]"),c=a?o.name.slice(0,-3):o.name,l=t.getUniformLocation(this.handle,c);l!==null&&(n=this._assignSamplerUniform(l,o,a,n))}}}_assignSamplerUniform(t,n,s,r){const{gl:o}=this.device;if(s&&n.size>1){const a=Int32Array.from({length:n.size},(c,l)=>r+l);return o.uniform1iv(t,a),r+n.size}return o.uniform1i(t,r),r+1}async _waitForLinkComplete(){const t=async r=>await new Promise(o=>setTimeout(o,r));if(!this.device.features.has("compilation-status-async-webgl")){await t(10);return}const{gl:s}=this.device;for(;;){if(s.getProgramParameter(this.handle,37297))return;await t(10)}}}class J3 extends xa{constructor(t,n={}){super(t,n);h(this,"device");h(this,"handle",null);h(this,"commands",[]);this.device=t}_executeCommands(t=this.commands){for(const n of t)switch(n.name){case"copy-buffer-to-buffer":eT(this.device,n.options);break;case"copy-buffer-to-texture":tT(this.device,n.options);break;case"copy-texture-to-buffer":iT(this.device,n.options);break;case"copy-texture-to-texture":nT(this.device,n.options);break;default:throw new Error(n.name)}}}function eT(i,e){const t=e.sourceBuffer,n=e.destinationBuffer;i.gl.bindBuffer(36662,t.handle),i.gl.bindBuffer(36663,n.handle),i.gl.copyBufferSubData(36662,36663,e.sourceOffset??0,e.destinationOffset??0,e.size),i.gl.bindBuffer(36662,null),i.gl.bindBuffer(36663,null)}function tT(i,e){const{sourceBuffer:t,byteOffset:n=0,destinationTexture:s,mipLevel:r=0,origin:o=[0,0,0],aspect:a="all",bytesPerRow:c,rowsPerImage:l,size:u}=e;if(a!=="all")throw new Error("copyBufferToTexture aspect is not supported in WebGL");s.writeBuffer(t,{byteOffset:n,bytesPerRow:c,rowsPerImage:l,mipLevel:r,x:o[0]??0,y:o[1]??0,z:o[2]??0,width:u[0],height:u[1],depthOrArrayLayers:u[2]})}function iT(i,e){const{sourceTexture:t,mipLevel:n=0,aspect:s="all",width:r=e.sourceTexture.width,height:o=e.sourceTexture.height,depthOrArrayLayers:a,origin:c=[0,0,0],destinationBuffer:l,byteOffset:u=0,bytesPerRow:f,rowsPerImage:d}=e;if(t instanceof ue){t.readBuffer({x:c[0]??0,y:c[1]??0,z:c[2]??0,width:r,height:o,depthOrArrayLayers:a,mipLevel:n,aspect:s,byteOffset:u},l);return}if(s!=="all")throw new Error("aspect not supported in WebGL");if(n!==0||a!==void 0||f||d)throw new Error("not implemented");const{framebuffer:g,destroyFramebuffer:p}=Ng(t);let m;try{const b=l,v=r||g.width,_=o||g.height,y=Os(g.colorAttachments[0]),w=Rg(y.texture.props.format),x=w.format,P=w.type;i.gl.bindBuffer(35051,b.handle),m=i.gl.bindFramebuffer(36160,g.handle),i.gl.readPixels(c[0],c[1],v,_,x,P,u)}finally{i.gl.bindBuffer(35051,null),m!==void 0&&i.gl.bindFramebuffer(36160,m),p&&g.destroy()}}function nT(i,e){const{sourceTexture:t,destinationMipLevel:n=0,origin:s=[0,0],destinationOrigin:r=[0,0,0],destinationTexture:o}=e;let{width:a=e.destinationTexture.width,height:c=e.destinationTexture.height}=e;const{framebuffer:l,destroyFramebuffer:u}=Ng(t),[f=0,d=0]=s,[g,p,m]=r,b=i.gl.bindFramebuffer(36160,l.handle);let v,_;if(o instanceof pn)v=o,a=Number.isFinite(a)?a:v.width,c=Number.isFinite(c)?c:v.height,v._bind(0),_=v.glTarget;else throw new Error("invalid destination");switch(_){case 3553:case 34067:i.gl.copyTexSubImage2D(_,n,g,p,f,d,a,c);break;case 35866:case 32879:i.gl.copyTexSubImage3D(_,n,g,p,m,f,d,a,c);break}v&&v._unbind(),i.gl.bindFramebuffer(36160,b),u&&l.destroy()}function Ng(i){if(i instanceof ue){const{width:e,height:t,id:n}=i;return{framebuffer:i.device.createFramebuffer({id:`framebuffer-for-${n}`,width:e,height:t,colorAttachments:[i]}),destroyFramebuffer:!0}}return{framebuffer:i,destroyFramebuffer:!1}}function sT(i){switch(i){case"point-list":return 0;case"line-list":return 1;case"line-strip":return 3;case"triangle-list":return 4;case"triangle-strip":return 5;default:throw new Error(i)}}function rT(i){switch(i){case"point-list":return 0;case"line-list":return 1;case"line-strip":return 1;case"triangle-list":return 4;case"triangle-strip":return 4;default:throw new Error(i)}}const oT=[1,2,4,8];class aT extends va{constructor(t,n){var a;super(t,n);h(this,"device");h(this,"handle",null);h(this,"glParameters",{});h(this,"pipeline",null);h(this,"bindings",{});h(this,"bindingsPipeline",null);h(this,"vertexArray",null);this.device=t;const s=this.props.framebuffer,r=!s||s.handle===null;r&&t.getDefaultCanvasContext()._resizeDrawingBufferIfNeeded();let o;if(!((a=n==null?void 0:n.parameters)!=null&&a.viewport))if(!r&&s){const{width:c,height:l}=s;o=[0,0,c,l]}else{const[c,l]=t.getDefaultCanvasContext().getDrawingBufferSize();o=[0,0,c,l]}if(this.device.pushState(),this.setParameters({viewport:o,...this.props.parameters}),!r&&(s!=null&&s.colorAttachments.length)){const c=s.colorAttachments.map((l,u)=>36064+u);this.device.gl.drawBuffers(c)}else r&&this.device.gl.drawBuffers([1029]);this.clear(),this.props.timestampQuerySet&&this.props.beginTimestampIndex!==void 0&&this.props.timestampQuerySet.writeTimestamp(this.props.beginTimestampIndex)}end(){this.destroyed||(this.props.timestampQuerySet&&this.props.endTimestampIndex!==void 0&&this.props.timestampQuerySet.writeTimestamp(this.props.endTimestampIndex),this.device.popState(),this.destroy())}pushDebugGroup(t){}popDebugGroup(){}insertDebugMarker(t){}executeBundles(t){throw new Error("Render bundles are only supported in WebGPU")}setParameters(t={}){const n={...this.glParameters};n.framebuffer=this.props.framebuffer||null,this.props.depthReadOnly&&(n.depthMask=!this.props.depthReadOnly),n.stencilMask=this.props.stencilReadOnly?0:1,n[35977]=this.props.discard,t.viewport&&(t.viewport.length>=6?(n.viewport=t.viewport.slice(0,4),n.depthRange=[t.viewport[4],t.viewport[5]]):n.viewport=t.viewport),t.scissorRect&&(n.scissorTest=!0,n.scissor=t.scissorRect),t.blendConstant&&(n.blendColor=t.blendConstant),t.stencilReference!==void 0&&(n[2967]=t.stencilReference,n[36003]=t.stencilReference),"colorMask"in t&&(n.colorMask=oT.map(s=>!!(s&t.colorMask))),this.glParameters=n,ki(this.device.gl,n)}setPipeline(t){this.pipeline=t}setBindings(t,n){if(!this.pipeline)throw new Error("RenderPass.setPipeline() must be called before setBindings()");this.bindings=_a(Tc(this.pipeline.shaderLayout,t)),this.bindingsPipeline=this.pipeline}setVertexArray(t){this.vertexArray=t}draw(t){var y;const n=this.pipeline,s=this.vertexArray;if(!n)throw new Error("RenderPass.setPipeline() must be called before draw()");if(!s)throw new Error("RenderPass.setVertexArray() must be called before draw()");if(n.shaderLayout.bindings.length>0&&this.bindingsPipeline!==n)throw new Error("RenderPass.setBindings() must be called after setPipeline() before draw()");n._syncLinkStatus();const{parameters:r=n.props.parameters,topology:o=n.props.topology,vertexCount:a,indexCount:c,instanceCount:l,isInstanced:u=!1,firstVertex:f=0,transformFeedback:d,uniforms:g=n.uniforms}=t,p=sT(o),m=!!s.indexBuffer,b=(y=s.indexBuffer)==null?void 0:y.glIndexType,v=c??a??0;if(n.linkStatus!=="success")return E.info(2,`RenderPipeline:${n.id}.draw() aborted - waiting for shader linking`)(),!1;if(!n._areTexturesRenderable(this.bindings))return E.info(2,`RenderPipeline:${n.id}.draw() aborted - textures not yet loaded`)(),!1;this.device.gl.useProgram(n.handle),s.bindBeforeRender(this);const _=d;return _&&_.begin(n.props.topology),n._applyBindings(this.bindings,{disableWarnings:n.props.disableWarnings}),n._applyUniforms(g),w3(this.device,r,this.glParameters,()=>{m&&u?this.device.gl.drawElementsInstanced(p,v,b,f,l||0):m?this.device.gl.drawElements(p,v,b,f):u?this.device.gl.drawArraysInstanced(p,f,a||0,l||0):this.device.gl.drawArrays(p,f,a||0),_&&_.end()}),s.unbindAfterRender(this),!0}drawIndirect(t,n=0){throw new Error("Indirect drawing is only supported in WebGPU")}drawIndexedIndirect(t,n=0){throw new Error("Indirect drawing is only supported in WebGPU")}beginOcclusionQuery(t){const n=this.props.occlusionQuerySet;n==null||n.beginOcclusionQuery()}endOcclusionQuery(){const t=this.props.occlusionQuerySet;t==null||t.endOcclusionQuery()}clear(){const t={...this.glParameters};let n=0;this.props.clearColors&&this.props.clearColors.forEach((s,r)=>{s&&this.clearColorBuffer(r,s)}),this.props.clearColor!==!1&&this.props.clearColors===void 0&&(n|=16384,t.clearColor=this.props.clearColor),this.props.clearDepth!==!1&&(n|=256,t.clearDepth=this.props.clearDepth),this.props.clearStencil!==!1&&(n|=1024,t.clearStencil=this.props.clearStencil),n!==0&&lt(this.device.gl,t,()=>{this.device.gl.clear(n)})}clearColorBuffer(t=0,n=[0,0,0,0]){lt(this.device.gl,{framebuffer:this.props.framebuffer},()=>{switch(n.constructor){case Int8Array:case Int16Array:case Int32Array:this.device.gl.clearBufferiv(6144,t,n);break;case Uint8Array:case Uint8ClampedArray:case Uint16Array:case Uint32Array:this.device.gl.clearBufferuiv(6144,t,n);break;case Float32Array:this.device.gl.clearBufferfv(6144,t,n);break;default:throw new Error("clearColorBuffer: color must be typed array")}})}}class Df extends wa{constructor(t,n){super(t,n);h(this,"device");h(this,"handle",null);h(this,"commandBuffer");this.device=t,this.commandBuffer=new J3(t,{id:this.id,userData:this.userData})}destroy(){this.destroyResource()}finish(){return this.destroy(),this.commandBuffer}beginRenderPass(t={}){return new aT(this.device,this._applyTimeProfilingToPassProps(t))}beginComputePass(t={}){throw new Error("ComputePass not supported in WebGL")}copyBufferToBuffer(t){this.commandBuffer.commands.push({name:"copy-buffer-to-buffer",options:t})}copyBufferToTexture(t){this.commandBuffer.commands.push({name:"copy-buffer-to-texture",options:t})}copyTextureToBuffer(t){this.commandBuffer.commands.push({name:"copy-texture-to-buffer",options:t})}copyTextureToTexture(t){this.commandBuffer.commands.push({name:"copy-texture-to-texture",options:t})}pushDebugGroup(t){}popDebugGroup(){}insertDebugMarker(t){}resolveQuerySet(t,n,s){throw new Error("resolveQuerySet is not supported in WebGL")}writeTimestamp(t,n){t.writeTimestamp(n)}}function cT(i){const{target:e,source:t,start:n=0,count:s=1}=i,r=t.length,o=s*r;let a=0;for(let c=n;a<r;a++)e[c++]=t[a]??0;for(;a<o;)a<o-a?(e.copyWithin(n+a,n,n+a),a*=2):(e.copyWithin(n+a,n,n+o-a),a=o);return i.target}class ol extends Pa{constructor(t,n){super(t,n);h(this,"device");h(this,"handle");h(this,"attributeInfosByLocation");h(this,"buffer",null);h(this,"bufferValue",null);this.device=t,this.handle=this.device.gl.createVertexArray(),this.attributeInfosByLocation=new Array(this.maxVertexAttributes).fill(null);for(const s of Object.values(Sh(n.shaderLayout,n.bufferLayout)))this.attributeInfosByLocation[s.location]=s}get[Symbol.toStringTag](){return"VertexArray"}static isConstantAttributeZeroSupported(t){return Wp()==="Chrome"}destroy(){var t;super.destroy(),this.buffer&&((t=this.buffer)==null||t.destroy()),this.handle&&(this.device.gl.deleteVertexArray(this.handle),this.handle=void 0)}setIndexBuffer(t){const n=t;if(n&&n.glTarget!==34963)throw new Error("Use .setBuffer()");this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34963,n?n.handle:null),this.indexBuffer=n,this.device.gl.bindVertexArray(null)}setBuffer(t,n){const s=n;if(s.glTarget===34963)throw new Error("Use .setIndexBuffer()");const{size:r,type:o,stride:a,offset:c,normalized:l,integer:u,divisor:f}=this._getAccessor(t);this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34962,s.handle),u?this.device.gl.vertexAttribIPointer(t,r,o,a,c):this.device.gl.vertexAttribPointer(t,r,o,l,a,c),this.device.gl.bindBuffer(34962,null),this.device.gl.enableVertexAttribArray(t),this.device.gl.vertexAttribDivisor(t,f||0),this.attributes[t]=s,this.device.gl.bindVertexArray(null)}setConstantWebGL(t,n){this._enable(t,!1),this.attributes[t]=n}bindBeforeRender(){this.device.gl.bindVertexArray(this.handle),this._applyConstantAttributes()}unbindAfterRender(){this.device.gl.bindVertexArray(null)}_applyConstantAttributes(){for(let t=0;t<this.maxVertexAttributes;++t){const n=this.attributes[t];ArrayBuffer.isView(n)&&this.device.setConstantAttributeWebGL(t,n)}}_getAccessor(t){const n=this.attributeInfosByLocation[t];if(!n)throw new Error(`Unknown attribute location ${t}`);const s=Ag(n.bufferDataType);return{size:n.bufferComponents,type:s,stride:n.byteStride,offset:n.byteOffset,normalized:n.normalized,integer:n.integer,divisor:n.stepMode==="instance"?1:0}}_enable(t,n=!0){const r=ol.isConstantAttributeZeroSupported(this.device)||t!==0;(n||r)&&(t=Number(t),this.device.gl.bindVertexArray(this.handle),n?this.device.gl.enableVertexAttribArray(t):this.device.gl.disableVertexAttribArray(t),this.device.gl.bindVertexArray(null))}getConstantBuffer(t,n){const s=lT(n),r=s.byteLength*t,o=s.length*t;if(this.buffer&&r!==this.buffer.byteLength)throw new Error(`Buffer size is immutable, byte length ${r} !== ${this.buffer.byteLength}.`);let a=!this.buffer;if(this.buffer=this.buffer||this.device.createBuffer({byteLength:r}),a||(a=!uT(s,this.bufferValue)),a){const c=xv(n.constructor,o);cT({target:c,source:s,start:0,count:o}),this.buffer.write(c),this.bufferValue=n}return this.buffer}}function lT(i){return Array.isArray(i)?new Float32Array(i):i}function uT(i,e){if(!i||!e||i.length!==e.length||i.constructor!==e.constructor)return!1;for(let t=0;t<i.length;++t)if(i[t]!==e[t])return!1;return!0}class fT extends Ea{constructor(t,n){super(t,n);h(this,"device");h(this,"gl");h(this,"handle");h(this,"layout");h(this,"buffers",{});h(this,"unusedBuffers",{});h(this,"bindOnUse",!0);h(this,"_bound",!1);this.device=t,this.gl=t.gl,this.handle=this.props.handle||this.gl.createTransformFeedback(),this.layout=this.props.layout,n.buffers&&this.setBuffers(n.buffers),Object.seal(this)}destroy(){this.gl.deleteTransformFeedback(this.handle),super.destroy()}begin(t="point-list"){this.gl.bindTransformFeedback(36386,this.handle),this.bindOnUse&&this._bindBuffers(),this.gl.beginTransformFeedback(rT(t))}end(){this.gl.endTransformFeedback(),this.bindOnUse&&this._unbindBuffers(),this.gl.bindTransformFeedback(36386,null)}setBuffers(t){this.buffers={},this.unusedBuffers={},this.bind(()=>{for(const[n,s]of Object.entries(t))this.setBuffer(n,s)})}setBuffer(t,n){const s=this._getVaryingIndex(t),{buffer:r,byteLength:o,byteOffset:a}=this._getBufferRange(n);if(s<0){this.unusedBuffers[t]=r,E.warn(`${this.id} unusedBuffers varying buffer ${t}`)();return}this.buffers[s]={buffer:r,byteLength:o,byteOffset:a},this.bindOnUse||this._bindBuffer(s,r,a,o)}getBuffer(t){if($f(t))return this.buffers[t]||null;const n=this._getVaryingIndex(t);return this.buffers[n]??null}bind(t=this.handle){if(typeof t!="function")return this.gl.bindTransformFeedback(36386,t),this;let n;return this._bound?n=t():(this.gl.bindTransformFeedback(36386,this.handle),this._bound=!0,n=t(),this._bound=!1,this.gl.bindTransformFeedback(36386,null)),n}unbind(){this.bind(null)}_getBufferRange(t){if(t instanceof gn)return{buffer:t,byteOffset:0,byteLength:t.byteLength};const{buffer:n,byteOffset:s=0,byteLength:r=t.buffer.byteLength}=t;return{buffer:n,byteOffset:s,byteLength:r}}_getVaryingIndex(t){if($f(t))return Number(t);for(const n of this.layout.varyings||[])if(t===n.name)return n.location;return-1}_bindBuffers(){for(const[t,n]of Object.entries(this.buffers)){const{buffer:s,byteLength:r,byteOffset:o}=this._getBufferRange(n);this._bindBuffer(Number(t),s,o,r)}}_unbindBuffers(){for(const t in this.buffers)this.gl.bindBufferBase(35982,Number(t),null)}_bindBuffer(t,n,s=0,r){const o=n&&n.handle;!o||r===void 0?this.gl.bindBufferBase(35982,t,o):this.gl.bindBufferRange(35982,t,o,s,r)}}function $f(i){return typeof i=="number"?Number.isInteger(i):/^\d+$/.test(i)}class dT extends Sa{constructor(t,n){super(t,n);h(this,"device");h(this,"handle");h(this,"_timestampPairs",[]);h(this,"_pendingReads",new Set);h(this,"_occlusionQuery",null);h(this,"_occlusionActive",!1);if(this.device=t,n.type==="timestamp"){if(n.count<2)throw new Error("Timestamp QuerySet requires at least two query slots");this._timestampPairs=new Array(Math.ceil(n.count/2)).fill(null).map(()=>({activeQuery:null,completedQueries:[]})),this.handle=null}else{if(n.count>1)throw new Error("WebGL occlusion QuerySet can only have one value");const s=this.device.gl.createQuery();if(!s)throw new Error("WebGL query not supported");this.handle=s}Object.seal(this)}get[Symbol.toStringTag](){return"QuerySet"}destroy(){if(!this.destroyed){this.handle&&this.device.gl.deleteQuery(this.handle);for(const t of this._timestampPairs){t.activeQuery&&(this._cancelPendingQuery(t.activeQuery),this.device.gl.deleteQuery(t.activeQuery.handle));for(const n of t.completedQueries)this._cancelPendingQuery(n),this.device.gl.deleteQuery(n.handle)}this._occlusionQuery&&(this._cancelPendingQuery(this._occlusionQuery),this.device.gl.deleteQuery(this._occlusionQuery.handle));for(const t of Array.from(this._pendingReads))this._cancelPendingQuery(t);this.destroyResource()}}isResultAvailable(t){return this.props.type==="timestamp"?t===void 0?this._timestampPairs.some((n,s)=>this._isTimestampPairAvailable(s)):this._isTimestampPairAvailable(this._getTimestampPairIndex(t)):this._occlusionQuery?this._pollQueryAvailability(this._occlusionQuery):!1}async readResults(t){const n=(t==null?void 0:t.firstQuery)||0,s=(t==null?void 0:t.queryCount)||this.props.count-n;if(this._validateRange(n,s),this.props.type==="timestamp"){const r=new Array(s).fill(0n),o=Math.floor(n/2),a=Math.floor((n+s-1)/2);for(let c=o;c<=a;c++){const l=await this._consumeTimestampPairResult(c),u=c*2,f=u+1;u>=n&&u<n+s&&(r[u-n]=0n),f>=n&&f<n+s&&(r[f-n]=l)}return r}if(!this._occlusionQuery)throw new Error("Occlusion query has not been started");return[await this._consumeQueryResult(this._occlusionQuery)]}async readTimestampDuration(t,n){if(this.props.type!=="timestamp")throw new Error("Timestamp durations require a timestamp QuerySet");if(t<0||n>=this.props.count||n<=t)throw new Error("Timestamp duration range is out of bounds");if(t%2!==0||n!==t+1)throw new Error("WebGL timestamp durations require adjacent even/odd query indices");const s=await this._consumeTimestampPairResult(this._getTimestampPairIndex(t));return Number(s)/1e6}beginOcclusionQuery(){if(this.props.type!=="occlusion")throw new Error("Occlusion queries require an occlusion QuerySet");if(!this.handle)throw new Error("WebGL occlusion query is not available");if(this._occlusionActive)throw new Error("Occlusion query is already active");this.device.gl.beginQuery(35887,this.handle),this._occlusionQuery={handle:this.handle,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null},this._occlusionActive=!0}endOcclusionQuery(){if(!this._occlusionActive)throw new Error("Occlusion query is not active");this.device.gl.endQuery(35887),this._occlusionActive=!1}writeTimestamp(t){if(this.props.type!=="timestamp")throw new Error("Timestamp writes require a timestamp QuerySet");const n=this._getTimestampPairIndex(t),s=this._timestampPairs[n];if(t%2===0){if(s.activeQuery)throw new Error("Timestamp query pair is already active");const r=this.device.gl.createQuery();if(!r)throw new Error("WebGL query not supported");const o={handle:r,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null};this.device.gl.beginQuery(35007,r),s.activeQuery=o;return}if(!s.activeQuery)throw new Error("Timestamp query pair was ended before it was started");this.device.gl.endQuery(35007),s.completedQueries.push(s.activeQuery),s.activeQuery=null}_validateRange(t,n){if(t<0||n<0||t+n>this.props.count)throw new Error("Query read range is out of bounds")}_getTimestampPairIndex(t){if(t<0||t>=this.props.count)throw new Error("Query index is out of bounds");return Math.floor(t/2)}_isTimestampPairAvailable(t){const n=this._timestampPairs[t];return!n||n.completedQueries.length===0?!1:this._pollQueryAvailability(n.completedQueries[0])}_pollQueryAvailability(t){if(t.cancelled||this.destroyed)return t.result=0n,!0;if(t.result!==null||t.disjoint)return!0;if(!this.device.gl.getQueryParameter(t.handle,34919))return!1;const s=!!this.device.gl.getParameter(36795);return t.disjoint=s,t.result=s?0n:BigInt(this.device.gl.getQueryParameter(t.handle,34918)),!0}async _consumeTimestampPairResult(t){const n=this._timestampPairs[t];if(!n||n.completedQueries.length===0)throw new Error("Timestamp query pair has no completed result");const s=n.completedQueries.shift();try{return await this._consumeQueryResult(s)}finally{this.device.gl.deleteQuery(s.handle)}}_consumeQueryResult(t){return t.promise||(this._pendingReads.add(t),t.promise=new Promise((n,s)=>{t.resolve=n,t.reject=s;const r=()=>{if(t.pollRequestId=null,t.cancelled||this.destroyed){this._pendingReads.delete(t),t.promise=null,t.resolve=null,t.reject=null,n(0n);return}if(!this._pollQueryAvailability(t)){t.pollRequestId=this._requestAnimationFrame(r);return}this._pendingReads.delete(t),t.promise=null,t.resolve=null,t.reject=null,t.disjoint?s(new Error("GPU timestamp query was invalidated by a disjoint event")):n(t.result||0n)};r()})),t.promise}_cancelPendingQuery(t){if(this._pendingReads.delete(t),t.cancelled=!0,t.pollRequestId!==null&&(this._cancelAnimationFrame(t.pollRequestId),t.pollRequestId=null),t.resolve){const n=t.resolve;t.promise=null,t.resolve=null,t.reject=null,n(0n)}}_requestAnimationFrame(t){return requestAnimationFrame(t)}_cancelAnimationFrame(t){cancelAnimationFrame(t)}}class hT extends Ta{constructor(t,n={}){super(t,{});h(this,"device");h(this,"gl");h(this,"handle");h(this,"signaled");h(this,"_signaled",!1);this.device=t,this.gl=t.gl;const s=this.props.handle||this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!s)throw new Error("Failed to create WebGL fence");this.handle=s,this.signaled=new Promise(r=>{const o=()=>{const a=this.gl.clientWaitSync(this.handle,0,0);a===this.gl.ALREADY_SIGNALED||a===this.gl.CONDITION_SATISFIED?(this._signaled=!0,r()):setTimeout(o,1)};o()})}isSignaled(){if(this._signaled)return!0;const t=this.gl.getSyncParameter(this.handle,this.gl.SYNC_STATUS);return this._signaled=t===this.gl.SIGNALED,this._signaled}destroy(){this.destroyed||this.gl.deleteSync(this.handle)}}function Ug(i){switch(i){case 6406:case 33326:case 6403:case 36244:return 1;case 33339:case 33340:case 33328:case 33320:case 33319:return 2;case 6407:case 36248:case 34837:return 3;case 6408:case 36249:case 34836:return 4;default:return 0}}function gT(i){switch(i){case 5121:return 1;case 33635:case 32819:case 32820:return 2;case 5126:return 4;default:return 0}}function pT(i,e){var _;const{sourceX:t=0,sourceY:n=0,sourceAttachment:s=0}=e||{};let{target:r=null,sourceWidth:o,sourceHeight:a,sourceDepth:c,sourceFormat:l,sourceType:u}=e||{};const{framebuffer:f,deleteFramebuffer:d}=zg(i),{gl:g,handle:p}=f;o||(o=f.width),a||(a=f.height);const m=(_=f.colorAttachments[s])==null?void 0:_.texture;if(!m)throw new Error(`Invalid framebuffer attachment ${s}`);c=(m==null?void 0:m.depth)||1,l||(l=(m==null?void 0:m.glFormat)||6408),u||(u=(m==null?void 0:m.glType)||5121),r=yT(r,u,l,o,a);const b=Ke.getDataType(r);u=u||O3(b);const v=g.bindFramebuffer(36160,p);return g.readBuffer(36064+s),g.readPixels(t,n,o,a,l,u,r),g.readBuffer(36064),g.bindFramebuffer(36160,v||null),d&&f.destroy(),r}function mT(i,e){const{target:t,sourceX:n=0,sourceY:s=0,sourceFormat:r=6408,targetByteOffset:o=0}=e||{};let{sourceWidth:a,sourceHeight:c,sourceType:l}=e||{};const{framebuffer:u,deleteFramebuffer:f}=zg(i);a=a||u.width,c=c||u.height;const d=u;l=l||5121;let g=t;if(!g){const m=Ug(r),b=gT(l),v=o+a*c*m*b;g=d.device.createBuffer({byteLength:v})}const p=i.device.createCommandEncoder();return p.copyTextureToBuffer({sourceTexture:i,width:a,height:c,origin:[n,s],destinationBuffer:g,byteOffset:o}),p.destroy(),f&&u.destroy(),g}function zg(i){return i instanceof Fs?{framebuffer:i,deleteFramebuffer:!1}:{framebuffer:bT(i),deleteFramebuffer:!0}}function bT(i,e){const{device:t,width:n,height:s,id:r}=i;return t.createFramebuffer({...e,id:`framebuffer-for-${r}`,width:n,height:s,colorAttachments:[i]})}function yT(i,e,t,n,s,r){if(i)return i;e||(e=5121);const o=Og(e),a=Ke.getTypedArrayConstructor(o),c=Ug(t);return new a(n*s*c)}function _T(i){const e=new Map;for(const t in i){const n=i[t];if(t<"a"){const s=e.get(n);e.set(n,s?`${s}, GL.${t}`:`GL.${t}`)}}return e}class kt extends _i{constructor(t){var f;super({...t,id:t.id||p3("webgl-device")});h(this,"type","webgl");h(this,"handle");h(this,"features");h(this,"limits");h(this,"info");h(this,"canvasContext");h(this,"preferredColorFormat","rgba8unorm");h(this,"preferredDepthFormat","depth24plus");h(this,"commandEncoder");h(this,"lost");h(this,"_resolveContextLost");h(this,"_isLost",!1);h(this,"gl");h(this,"_glKeyByValue",null);h(this,"_constants");h(this,"extensions");h(this,"_polyfilled",!1);h(this,"spectorJS");const n=_i._getCanvasContextProps(t);if(!n)throw new Error("WebGLDevice requires props.createCanvasContext to be set");const s=((f=n.canvas)==null?void 0:f.gl)??null;let r=kt.getDeviceFromContext(s);if(r)throw new Error(`WebGL context already attached to device ${r.id}`);this.canvasContext=new h3(this,n),this.lost=new Promise(d=>{this._resolveContextLost=d});const o={...t.webgl};n.alphaMode==="premultiplied"&&(o.premultipliedAlpha=!0),t.powerPreference!==void 0&&(o.powerPreference=t.powerPreference),t.failIfMajorPerformanceCaveat!==void 0&&(o.failIfMajorPerformanceCaveat=t.failIfMajorPerformanceCaveat);const c=this.props._handle||W1(this.canvasContext.canvas,{onContextLost:d=>{var g;return(g=this._resolveContextLost)==null?void 0:g.call(this,{reason:"destroyed",message:"Entered sleep mode, or too many apps or browser tabs are using the GPU."})},onContextRestored:d=>{console.log("WebGL context restored")}},o);if(!c)throw new Error("WebGL context creation failed");if(r=kt.getDeviceFromContext(c),r){if(t._reuseDevices)return E.log(1,`Not creating a new Device, instead returning a reference to Device ${r.id} already attached to WebGL context`,r)(),this.canvasContext.destroy(),r._reused=!0,r;throw new Error(`WebGL context already attached to device ${r.id}`)}this.handle=c,this.gl=c,this.spectorJS=O1({...this.props,gl:this.handle});const l=Za(this.handle);l.device=this,l.extensions||(l.extensions={}),this.extensions=l.extensions,this.info=H1(this.gl,this.extensions),this.limits=new u3(this.gl),this.features=new l3(this.gl,this.extensions,this.props._disabledFeatures),this.props._initializeFeatures&&this.features.initializeFeatures(),new Bt(this.gl,{log:(...d)=>E.log(1,...d)()}).trackState(this.gl,{copyState:!1}),(t.debug||t.debugWebGL)&&(this.gl=R1(this.gl,{traceWebGL:t.debugWebGL}),E.warn("WebGL debug mode activated. Performance reduced.")()),t.debugWebGL&&(E.level=Math.max(E.level,1)),this.commandEncoder=new Df(this,{id:`${this}-command-encoder`}),this.canvasContext._startObservers()}static getDeviceFromContext(t){var n;return t?((n=t.luma)==null?void 0:n.device)??null:null}get[Symbol.toStringTag](){return"WebGLDevice"}toString(){return`${this[Symbol.toStringTag]}(${this.id})`}isVertexFormatSupported(t){switch(t){case"unorm8x4-bgra":return!1;default:return!0}}destroy(){var t;if(!this.props._reuseDevices&&!this._reused){this._isLost=!0,(t=this.commandEncoder)==null||t.destroy();const n=Za(this.handle);n.device=null}}get isLost(){return this._isLost||this.gl.isContextLost()}createCanvasContext(t){throw new Error("WebGL only supports a single canvas")}createPresentationContext(t){return new g3(this,t||{})}createBuffer(t){const n=this._normalizeBufferProps(t);return new gn(this,n)}createTexture(t){return new pn(this,t)}createExternalTexture(t){throw new Error("ExternalTexture is not available on WebGL")}createSampler(t){return new L3(this,t)}createShader(t){return new _3(this,t)}createFramebuffer(t){return new hn(this,t)}createVertexArray(t){return new ol(this,t)}createTransformFeedback(t){return new fT(this,t)}createQuerySet(t){return new dT(this,t)}createFence(){return new hT(this)}createRenderPipeline(t){return new Z3(this,t)}_createSharedRenderPipelineWebGL(t){return new Q3(this,t)}createComputePipeline(t){throw new Error("ComputePipeline not supported in WebGL")}createRenderBundleEncoder(t){throw new Error("Render bundles are only supported in WebGPU")}createCommandEncoder(t={}){return new Df(this,t)}submit(t){let n=null;t||({submittedCommandEncoder:n,commandBuffer:t}=this._finalizeDefaultCommandEncoderForSubmit());try{t._executeCommands(),n&&n.resolveTimeProfilingQuerySet().then(()=>{this.commandEncoder._gpuTimeMs=n._gpuTimeMs}).catch(()=>{})}finally{t.destroy()}}writeBufferViaCommandEncoder(t,n,s,r=0){n.write(s,r)}_finalizeDefaultCommandEncoderForSubmit(){const t=this.commandEncoder,n=t.finish();return this.commandEncoder.destroy(),this.commandEncoder=this.createCommandEncoder({id:t.props.id,timeProfilingQuerySet:t.getTimeProfilingQuerySet()}),{submittedCommandEncoder:t,commandBuffer:n}}readPixelsToArrayWebGL(t,n){return pT(t,n)}readPixelsToBufferWebGL(t,n){return mT(t,n)}setParametersWebGL(t){ki(this.gl,t)}getParametersWebGL(t){return Tg(this.gl,t)}withParametersWebGL(t,n){return lt(this.gl,t,n)}resetWebGL(){E.warn("WebGLDevice.resetWebGL is deprecated, use only for debugging")(),U1(this.gl)}_getDeviceSpecificTextureFormatCapabilities(t){return s3(this.gl,t,this.extensions)}loseDevice(){var r;let t=!1;const s=this.getExtension("WEBGL_lose_context").WEBGL_lose_context;return s&&(t=!0,s.loseContext()),(r=this._resolveContextLost)==null||r.call(this,{reason:"destroyed",message:"Application triggered context loss"}),t}pushState(){Bt.get(this.gl).push()}popState(){Bt.get(this.gl).pop()}getGLKey(t,n){const s=this._getGLKeyByValue().get(Number(t));return s||(n!=null&&n.emptyIfUnknown?"":String(t))}getGLKeys(t){const n={emptyIfUnknown:!0};return Object.entries(t).reduce((s,[r,o])=>(s[`${r}:${this.getGLKey(r,n)}`]=`${o}:${this.getGLKey(o,n)}`,s),{})}_getGLKeyByValue(){return this._glKeyByValue??(this._glKeyByValue=_T(this.gl)),this._glKeyByValue}setConstantAttributeWebGL(t,n){const s=this.limits.maxVertexAttributes;this._constants=this._constants||new Array(s).fill(null);const r=this._constants[t];switch(r&&PT(r,n)&&E.info(1,`setConstantAttributeWebGL(${t}) could have been skipped, value unchanged`)(),this._constants[t]=n,n.constructor){case Float32Array:vT(this,t,n);break;case Int32Array:wT(this,t,n);break;case Uint32Array:xT(this,t,n);break;default:throw new Error("constant")}}getExtension(t){return zt(this.gl,t,this.extensions),this.extensions}_setWebGLDebugMetadata(t,n,s){t.luma=n;const r={props:s.spector,id:s.spector.id};t.__SPECTOR_Metadata=r}}function vT(i,e,t){switch(t.length){case 1:i.gl.vertexAttrib1fv(e,t);break;case 2:i.gl.vertexAttrib2fv(e,t);break;case 3:i.gl.vertexAttrib3fv(e,t);break;case 4:i.gl.vertexAttrib4fv(e,t);break}}function wT(i,e,t){i.gl.vertexAttribI4iv(e,t)}function xT(i,e,t){i.gl.vertexAttribI4uiv(e,t)}function PT(i,e){if(!i||!e||i.length!==e.length||i.constructor!==e.constructor)return!1;for(let t=0;t<i.length;++t)if(i[t]!==e[t])return!1;return!0}const Ff=Object.freeze(Object.defineProperty({__proto__:null,WebGLDevice:kt},Symbol.toStringTag,{value:"Module"}));function Je(){}const ET=({isDragging:i})=>i?"grabbing":"grab";function Nf(i){var e;return((e=i.deviceProps)==null?void 0:e.debug)??i.debug}const Gg={id:"",width:"100%",height:"100%",style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:"auto",layerFilter:null,parameters:{},parent:null,device:null,deviceProps:{},gl:null,canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:"none",eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:Je,onWebGLInitialized:Je,onResize:Je,onViewStateChange:Je,onInteractionStateChange:Je,onBeforeRender:Je,onAfterRender:Je,onLoad:Je,onError:i=>q.error(i.message,i.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:ET,getTooltip:null,debug:!1,drawPickingColors:!1};class tr{constructor(e){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new xr({id:"deck.gl"}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw="Initial render",this._canvasManager=new x1({createEventManager:s=>this._createEventManager(s),getEventRoot:s=>this._getEventRoot(s)}),this._ownedCanvas=null,this._pickRequest={mode:"hover",x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=s=>{const{_pickRequest:r}=this,o=this._getCanvasIdFromEvent(s);if(s.type==="pointerleave")r.x=-1,r.y=-1,r.radius=0,r.canvasId=o;else{if(s.leftButton||s.rightButton)return;{const a=s.offsetCenter;if(!a)return;r.x=a.x,r.y=a.y,r.radius=this.props.pickingRadius,r.canvasId=o}}this.layerManager&&(this.layerManager.context.mousePosition={x:r.x,y:r.y}),r.event=s},this._onEvent=s=>{const r=ys[s.type],o=s.offsetCenter,a=this._getCanvasIdFromEvent(s);if(!r||!o||!this.layerManager)return;const c=this.layerManager.getLayers(),l=this._getInternalPickingMode();if(!l)return;if(l==="sync"){const f=s.type==="click"&&this._shouldUnproject3D(c)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(o.x,o.y,{unproject3D:!0,canvasId:a},c))):this._getLastPointerDownPickingInfo(o.x,o.y,a,c);this._dispatchPickingEvent(f,s);return}(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(o.x,o.y,a,c))).then(f=>{this._dispatchPickingEvent(f,s)}).catch(f=>{var d,g;return(g=(d=this.props).onError)==null?void 0:g.call(d,f)})},this._onPointerDown=s=>{var f;const r=s.offsetCenter,o=this._getCanvasIdFromEvent(s);if(!r)return;const a=this._getInternalPickingMode();if(!a)return;const c=((f=this.layerManager)==null?void 0:f.getLayers())||[],l=++this._pointerDownPickSequence;if(a==="sync"){const d=this._pickPointSync({x:r.x,y:r.y,canvasId:o,radius:this.props.pickingRadius}),g=this._getFirstPickedInfo(d);this._lastPointerDownInfo=g,this._lastPointerDownInfoPromise=Promise.resolve(g);return}const u=this._pickPointAsync(this._getPointPickOptions(r.x,r.y,{canvasId:o},c)).then(d=>this._getFirstPickedInfo(d)).then(d=>(l===this._pointerDownPickSequence&&(this._lastPointerDownInfo=d),d)).catch(d=>{var p,m;(m=(p=this.props).onError)==null||m.call(p,d);const g=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(r.x,r.y,o,c):{};return l===this._pointerDownPickSequence&&(this._lastPointerDownInfo=g),g});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=u};const t=e;this.props={...Gg,...e},e=this.props,this._validateCanvasConfiguration(e),e.viewState&&e.initialViewState&&q.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")(),this.viewState=this.props.initialViewState,e.device&&(this.device=e.device,this._setDeviceCanvasContext(e.device));let n=this.device;!n&&e.gl&&(e.gl instanceof WebGLRenderingContext&&q.error("WebGL1 context not supported.")(),n=So.attach(e.gl,{_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:Nf(e)})),n||(n=this._createDevice(e)),this.animationLoop=this._createAnimationLoop(n,e),this.setProps(t),e._typedArrayManagerProps&&Ei.setOptions(e._typedArrayManagerProps),this.animationLoop.start()}finalize(){var e,t,n,s,r,o,a,c,l,u;this._restoreDeviceResizeHandler(),(e=this.animationLoop)==null||e.stop(),(t=this.animationLoop)==null||t.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,(n=this.layerManager)==null||n.finalize(),this.layerManager=null,(s=this.viewManager)==null||s.finalize(),this.viewManager=null,(r=this.effectManager)==null||r.finalize(),this.effectManager=null,(o=this.deckRenderer)==null||o.finalize(),this.deckRenderer=null,(a=this.deckPicker)==null||a.finalize(),this.deckPicker=null,Object.keys(this._canvasManager.targets).length||(c=this.eventManager)==null||c.destroy(),this.eventManager=null,this.eventManagers={},(l=this.widgetManager)==null||l.finalize(),this.widgetManager=null,this._canvasManager.finalize(),this._isMultiCanvasMode()?this.canvas=null:this.canvas&&this.canvas===this._ownedCanvas&&((u=this.canvas.parentElement)==null||u.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null),this._canvasContext=null}setProps(e){var n,s,r,o,a,c;this.stats.get("setProps Time").timeStart(),"onLayerHover"in e&&q.removed("onLayerHover","onHover")(),"onLayerClick"in e&&q.removed("onLayerClick","onClick")(),e.initialViewState&&!ve(this.props.initialViewState,e.initialViewState,3)&&(this.viewState=e.initialViewState),Y(!("_canvases"in e)||Array.isArray(e._canvases)===this._isMultiCanvasMode()),Object.assign(this.props,e),this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode()&&this._syncCanvasTargets(),this._setCanvasSize(this.props);const t=Object.create(this.props);if(Object.assign(t,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),e.device&&e.device.id!==((n=this.device)==null?void 0:n.id)){const l=e.device.getDefaultCanvasContext();(s=this.animationLoop)==null||s.stop(),!this._isMultiCanvasMode()&&this.canvas!==l.canvas&&((r=this.canvas)==null||r.remove(),(o=this.eventManager)==null||o.destroy(),this.canvas=null),this._setDeviceCanvasContext(e.device),q.log(`recreating animation loop for new device! id=${e.device.id}`)(),this.animationLoop=this._createAnimationLoop(e.device,e),this.animationLoop.start()}if((a=this.animationLoop)==null||a.setProps(t),e.useDevicePixels!==void 0&&((c=this._canvasContext)!=null&&c.setProps)){this._canvasContext.setProps({useDevicePixels:e.useDevicePixels});for(const l of Object.values(this._canvasManager.targets))l.presentationContext.setProps({useDevicePixels:e.useDevicePixels})}this.layerManager&&(this.viewManager.setProps(t),this.layerManager.activateViewport(this.getViewports()[0]),this.layerManager.setProps(t),this.effectManager.setProps(t),this.deckRenderer.setProps(t),this.deckPicker.setProps(t),this.widgetManager.setProps(t)),this.stats.get("setProps Time").timeEnd()}needsRedraw(e={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return"Deck._animate";let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);const n=this.viewManager.needsRedraw(e),s=this.layerManager.needsRedraw(e),r=this.effectManager.needsRedraw(e),o=this.deckRenderer.needsRedraw(e);return t=t||n||s||r||o,t}redraw(e){if(!this.layerManager)return;let t=this.needsRedraw({clearRedrawFlags:!0});t=e||t,t&&(this.stats.get("Redraw Count").incrementCount(),this.props._customRender?this.props._customRender(t):this._drawLayers(t))}get isInitialized(){return this.viewManager!==null}getViews(){return Y(this.viewManager),this.viewManager.views}getView(e){return Y(this.viewManager),this.viewManager.getView(e)}getViewports(e){return Y(this.viewManager),this.viewManager.getViewports(e)}getCanvas(){return this.canvas}getCanvasContext(e){var n,s;const t=e?(s=(n=this.viewManager)==null?void 0:n.getView(e))==null?void 0:s.props.canvasId:void 0;return this._getCanvasContext(t)}getEventManager(e){if(!e||!this.viewManager)return this.eventManager;const t=this.viewManager.getCanvasId(e)||bi;return this.eventManagers[t]||this.eventManager}async pickObjectAsync(e){const t=(await this._pickAsync("pickObjectAsync","pickObject Time",e)).result;return t.length?t[0]:null}async pickObjectsAsync(e){return await this._pickAsync("pickObjectsAsync","pickObjects Time",e)}pickObject(e){const t=this._pick("pickObject","pickObject Time",e).result;return t.length?t[0]:null}pickMultipleObjects(e){return e.depth=e.depth||10,this._pick("pickObject","pickMultipleObjects Time",e).result}pickObjects(e){return this._pick("pickObjects","pickObjects Time",e)}_pickPositionForController(e,t,n){var r;return this._getInternalPickingMode()!=="sync"?null:this.pickObject({x:e,y:t,radius:0,unproject3D:!0,canvasId:n?(r=this.viewManager)==null?void 0:r.getCanvasId(n):void 0})}_addResources(e,t=!1){for(const n in e)this.layerManager.resourceManager.add({resourceId:n,data:e[n],forceUpdate:t})}_removeResources(e){for(const t of e)this.layerManager.resourceManager.remove(t)}_addDefaultEffect(e){this.effectManager.addDefaultEffect(e)}_addDefaultShaderModule(e){this.layerManager.addDefaultShaderModule(e)}_removeDefaultShaderModule(e){var t;(t=this.layerManager)==null||t.removeDefaultShaderModule(e)}_resolveInternalPickingMode(){var n,s;const{pickAsync:e}=this.props,t=((n=this.device)==null?void 0:n.type)||((s=this.props.deviceProps)==null?void 0:s.type);if(e==="auto")return t==="webgpu"?"async":"sync";if(e==="sync"&&t==="webgpu")throw new Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return e}_getInternalPickingMode(){var e,t;try{return this._resolveInternalPickingMode()}catch(n){return(t=(e=this.props).onError)==null||t.call(e,n),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:e,emptyInfo:t}){return e[0]||t}_shouldUnproject3D(e=(t=>(t=this.layerManager)==null?void 0:t.getLayers())()||[]){return e.some(n=>n.props.pickable==="3d")}_getPointPickOptions(e,t,n={},s=(r=>(r=this.layerManager)==null?void 0:r.getLayers())()||[]){return{x:e,y:t,canvasId:n.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(s),...n}}_pickPointSync(e){return this._pick("pickObject","pickObject Time",e)}_pickPointAsync(e){return this._pickAsync("pickObjectAsync","pickObject Time",e)}_getLastPointerDownPickingInfo(e,t,n,s=(r=>(r=this.layerManager)==null?void 0:r.getLayers())()||[]){return this.deckPicker.getLastPickedObject({x:e,y:t,layers:s,viewports:this.getViewports({x:e,y:t,canvasId:n})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:e,emptyInfo:t},n){var o,a,c;if(!this.widgetManager)return;this.cursorState.isHovering=e.length>0;let s=t,r=!1;for(const l of e)s=l,r=((o=l.layer)==null?void 0:o.onHover(l,n))||r;r||((c=(a=this.props).onHover)==null||c.call(a,s,n),this.widgetManager.onHover(s,n))}_dispatchPickingEvent(e,t){if(!this.layerManager||!this.widgetManager)return;const n=ys[t.type];if(!n)return;const{layer:s}=e,r=s&&(s[n]||s.props[n]),o=this.props[n];let a=!1;r&&(a=r.call(s,e,t)),a||(o==null||o(e,t),this.widgetManager.onEvent(e,t))}_pickAsync(e,t,n){Y(this.deckPicker);const{stats:s}=this,r=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,o=this._getCanvasContext(r)||void 0;s.get("Pick Count").incrementCount(),s.get(t).timeStart(),this._resizeForCanvasTarget(r);const a=this.deckPicker[e]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:r,canvasContext:o});return s.get(t).timeEnd(),a}_pick(e,t,n){Y(this.deckPicker);const{stats:s}=this,r=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,o=this._getCanvasContext(r)||void 0;s.get("Pick Count").incrementCount(),s.get(t).timeStart(),this._resizeForCanvasTarget(r);const a=this.deckPicker[e]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:r,canvasContext:o});return s.get(t).timeEnd(),a}_createCanvas(e){let t=e.canvas;return typeof t=="string"&&(t=document.getElementById(t),Y(t)),t?this._ownedCanvas=null:(t=document.createElement("canvas"),t.id=e.id||"deckgl-overlay",e.width&&typeof e.width=="number"&&(t.width=e.width),e.height&&typeof e.height=="number"&&(t.height=e.height),(e.parent||document.body).appendChild(t),this._ownedCanvas=t),Object.assign(t.style,e.style),t}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||bi}_validateCanvasConfiguration(e){var t;Array.isArray(e._canvases)&&(Y(!e.canvas),Y(!e.gl),Y(!((t=e.device)!=null&&t.canvasContext)||e.device.getDefaultCanvasContext().offscreenCanvas))}_createEventManager(e){const t=new pP(e,{touchAction:this.props.touchAction,recognizers:Object.keys(Gu).map(n=>{var u;const[s,r,o,a]=Gu[n],c=(u=this.props.eventRecognizerOptions)==null?void 0:u[n],l={...r,...c,event:n};return{recognizer:new s(l),recognizeWith:o,requireFailure:a}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(const n in ys)n==="dblclick"?t.watch(n,this._onEvent):t.on(n,this._onEvent);return t}_getEventRoot(e){var t;return e.closest(".deck-events-root")||((t=this.props.parent)==null?void 0:t.querySelector(".deck-events-root"))||e}_syncCanvasTargets(){var t;if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;const e=this._getDefaultCanvasId();this.eventManager=this.eventManagers[e]||null,this.canvas=((t=this._canvasManager.targets[e])==null?void 0:t.canvas)||null}_setCanvasContext(e){this._canvasContext=e,"style"in e.canvas&&(this.canvas=e.canvas)}_setDeviceCanvasContext(e,t={}){const n=e.getDefaultCanvasContext();this._setCanvasContext(n),this._setDeviceResizeHandler(e,t)}_setDeviceResizeHandler(e,t={}){var r;const n=!!t.syncDrawingBuffer;if(((r=this._deviceResizeHandler)==null?void 0:r.device)===e){this._deviceResizeHandler.syncDrawingBuffer=n;return}this._restoreDeviceResizeHandler();const s=o=>{var a;this._isMultiCanvasMode()?this._updateMultiCanvasDimensions():o===this._canvasContext&&this._canvasContext&&this._onCanvasContextResize(this._canvasContext,{syncDrawingBuffer:(a=this._deviceResizeHandler)==null?void 0:a.syncDrawingBuffer})};e.props.onResize=s,this._deviceResizeHandler={device:e,onResize:s,syncDrawingBuffer:n}}_restoreDeviceResizeHandler(){var t;const e=this._deviceResizeHandler;e&&((t=e.device.props)==null?void 0:t.onResize)===e.onResize&&(e.device.props.onResize=Je),this._deviceResizeHandler=null}_setCanvasSize(e){var s;if(this._isMultiCanvasMode()||!this.canvas)return;const{width:t,height:n}=e;if(t||t===0){const r=Number.isFinite(t)?`${t}px`:t;this.canvas.style.width=r}if(n||n===0){const r=Number.isFinite(n)?`${n}px`:n;this.canvas.style.position=((s=e.style)==null?void 0:s.position)||"absolute",this.canvas.style.height=r}}_getCanvasIdFromEvent(e){return this._canvasManager.getCanvasIdFromEvent(e==null?void 0:e.rootElement)}_getCanvasContext(e){var t;return((t=this._canvasManager.getTarget(e))==null?void 0:t.presentationContext)||this._canvasContext}_resizeForCanvasTarget(e){var r;const t=this._canvasManager.getTarget(e);if(!t||!((r=this.device)!=null&&r.canvasContext))return;const[n,s]=t.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(n,s)}_createDeviceCanvas(e){if(this._isMultiCanvasMode()){const t=globalThis.OffscreenCanvas;if(!t)throw new Error("`_canvases` requires OffscreenCanvas support.");const n=typeof e.width=="number"&&Number.isFinite(e.width)?e.width:1,s=typeof e.height=="number"&&Number.isFinite(e.height)?e.height:1;return new t(n,s)}return this._createCanvas(e)}_updateCanvasSize(e=this._canvasContext){var r,o;if(this._isMultiCanvasMode()){this._updateMultiCanvasDimensions();return}const{canvas:t}=this,[n,s]=e?e.getCSSSize():[(t==null?void 0:t.clientWidth)??(t==null?void 0:t.width)??0,(t==null?void 0:t.clientHeight)??(t==null?void 0:t.height)??0];(n!==this.width||s!==this.height)&&(this.width=n,this.height=s,(r=this.viewManager)==null||r.setProps({width:n,height:s}),(o=this.layerManager)==null||o.activateViewport(this.getViewports()[0]),this.props.onResize({width:n,height:s},e||void 0))}_onCanvasContextResize(e,t={}){if(t.syncDrawingBuffer){const{width:n,height:s}=e.canvas;e.setDrawingBufferSize(n,s)}this._needsRedraw="Canvas resized",this._updateCanvasSize(e)}_updateMultiCanvasDimensions(){var n,s,r;const[e,t]=((n=this._getCanvasContext())==null?void 0:n.getCSSSize())||[0,0];(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.props.onResize({width:e,height:t})),this._needsRedraw="Canvas resized",(s=this.viewManager)==null||s.setNeedsUpdate("Canvas resized"),(r=this.viewManager)==null||r.setProps({width:this.width,height:this.height})}_createAnimationLoop(e,t){const{gl:n,onError:s}=t;return new za({device:e,autoResizeDrawingBuffer:!n&&!Array.isArray(t._canvases),autoResizeViewport:!1,onInitialize:r=>this._setDevice(r.device),onRender:this._onRenderFrame.bind(this),onError:s})}_createDevice(e){var o,a;const t=(o=this.props.deviceProps)==null?void 0:o.createCanvasContext,n=typeof t=="object"?t:void 0,s={adapters:[],_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:Nf(e)};s.adapters.includes(So)||s.adapters.push(So);const r={alphaMode:((a=this.props.deviceProps)==null?void 0:a.type)==="webgpu"?"premultiplied":void 0};return ga.createDevice({_reuseDevices:!0,type:"webgl",...s,createCanvasContext:{...r,...n,canvas:this._createDeviceCanvas(e),useDevicePixels:this.props.useDevicePixels,autoResize:!0}})}_getViewState(){return this.props.viewState||this.viewState}_getViews(){const{views:e}=this.props,t=Array.isArray(e)?e:e?[e]:[new el({id:"default-view"})];return t.length&&this.props.controller&&(t[0]=t[0].clone({controller:this.props.controller})),t}_onContextLost(){const{onError:e}=this.props;this.animationLoop&&e&&e(new Error("WebGL context is lost"))}_pickAndCallback(){var t;const{_pickRequest:e}=this;if(e.event){const n=e.event,s=((t=this.layerManager)==null?void 0:t.getLayers())||[],r=this._getPointPickOptions(e.x,e.y,{canvasId:e.canvasId,radius:e.radius,mode:e.mode},s),o=this._getInternalPickingMode(),a=++this._hoverPickSequence;if(e.event=null,e.canvasId=void 0,!o)return;if(o==="sync"){this._applyHoverCallbacks(this._pickPointSync(r),n);return}this._pickPointAsync(r).then(({result:c,emptyInfo:l})=>{a===this._hoverPickSequence&&this._applyHoverCallbacks({result:c,emptyInfo:l},n)}).catch(c=>{var l,u;return(u=(l=this.props).onError)==null?void 0:u.call(l,c)})}}_updateCursor(){const e=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(const n of Object.values(this._canvasManager.targets))n.canvas.style.cursor=e;return}const t=this.props.parent||this.canvas;t&&(t.style.cursor=e)}_setDevice(e){var r,o,a;if(this.device=e,this._validateInternalPickingMode(),!this.animationLoop)return;this._setDeviceCanvasContext(e,{syncDrawingBuffer:!!(this.props.gl&&this.props.device!==e)}),this._isMultiCanvasMode()?this._syncCanvasTargets():this.canvas&&!this.canvas.isConnected&&this.props.parent&&this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild),this.device.type==="webgl"&&this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515}),this.props.onDeviceInitialized(this.device),this.device.type==="webgl"&&this.props.onWebGLInitialized(this.device.gl);const t=new fg;if(t.play(),this.animationLoop.attachTimeline(t),!this._isMultiCanvasMode()){const c=this.canvas&&this._getEventRoot(this.canvas);Y(c),this.eventManager=this._createEventManager(c),this.eventManagers={[bi]:this.eventManager}}this.viewManager=new GS({timeline:t,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});const n=this.viewManager.getViewports()[0];this.layerManager=new zS(this.device,{deck:this,stats:this.stats,viewport:n,timeline:t}),this.effectManager=new u1({deck:this,device:this.device}),this.deckRenderer=new h1(this.device,{stats:this.stats}),this.deckPicker=new m1(this.device,{stats:this.stats});const s=((r=this.props.parent)==null?void 0:r.querySelector(".deck-widgets-root"))||(this._isMultiCanvasMode()?this.props.parent||((o=this.canvas)==null?void 0:o.parentElement):null)||((a=this.canvas)==null?void 0:a.parentElement);this.widgetManager=new _1({deck:this,parentElement:s}),this.widgetManager.addDefault(new Sg),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(e,t){var o,a,c;const{device:n,gl:s}=this.layerManager.context;this.props.onBeforeRender({device:n,gl:s});const r={target:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:"screen",effects:this.effectManager.getEffects(),...t};if(this._isMultiCanvasMode()&&r.pass==="screen"&&!r.target&&this._canvasManager.order.length)for(const l of this._canvasManager.order){const u=r.viewports.filter(g=>this.viewManager.getCanvasId(g.id)===l);if(!u.length){const g=this._canvasManager.targets[l];this._resizeForCanvasTarget(l),(o=this.deckRenderer)==null||o.renderLayers({...r,canvasContext:g.presentationContext,target:g.presentationContext.getCurrentFramebuffer(),viewports:[],clearCanvas:!0}),g.presentationContext.present();continue}const f=this._canvasManager.targets[l];this._resizeForCanvasTarget(l);const d=f.presentationContext.getCurrentFramebuffer();(a=this.deckRenderer)==null||a.renderLayers({...r,canvasContext:f.presentationContext,target:d,viewports:u}),f.presentationContext.present()}else(c=this.deckRenderer)==null||c.renderLayers(r);r.pass==="screen"&&this.widgetManager.onRedraw({viewports:r.viewports,layers:r.layers}),this.props.onAfterRender({device:n,gl:s})}_onRenderFrame(){this._getFrameStats(),this._metricsCounter++%60===0&&(this._getMetrics(),this.stats.reset(),q.table(4,this.metrics)(),this.props._onMetrics&&this.props._onMetrics(this.metrics)),this._updateCursor(),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager&&this.viewManager.updateViewStates()}_onViewStateChange(e){const t=this.props.onViewStateChange(e)||e.viewState;this.viewState&&(this.viewState={...this.viewState,[e.viewId]:t},this.props.viewState||this.viewManager&&this.viewManager.setProps({viewState:this.viewState}))}_onInteractionStateChange(e){this.cursorState.isDragging=e.isDragging||!1,this.props.onInteractionStateChange(e)}_getFrameStats(){const{stats:e}=this;e.get("frameRate").timeEnd(),e.get("frameRate").timeStart();const t=this.animationLoop.stats;e.get("GPU Time").addTime(t.get("GPU Time").lastTiming),e.get("CPU Time").addTime(t.get("CPU Time").lastTiming)}_getMetrics(){var s;const{metrics:e,stats:t}=this;e.fps=t.get("frameRate").getHz(),e.setPropsTime=t.get("setProps Time").time,e.updateAttributesTime=t.get("Update Attributes").time,e.framesRedrawn=t.get("Redraw Count").count,e.pickTime=t.get("pickObject Time").time+t.get("pickMultipleObjects Time").time+t.get("pickObjects Time").time,e.pickCount=t.get("Pick Count").count,e.layersCount=((s=this.layerManager)==null?void 0:s.layers.length)??0,e.drawLayersCount=t.get("Layers rendered").lastSampleCount,e.pickLayersCount=t.get("Layers picked").lastSampleCount,e.updateLayersCount=t.get("Layer updates").count,e.updateAttributesCount=t.get("Attributes updated").count,e.gpuTime=t.get("GPU Time").time,e.cpuTime=t.get("CPU Time").time,e.gpuTimePerFrame=t.get("GPU Time").getAverageTime(),e.cpuTimePerFrame=t.get("CPU Time").getAverageTime();const n=ga.stats.get("GPU Time and Memory");e.bufferMemory=n.get("Buffer Memory").count,e.textureMemory=n.get("Texture Memory").count,e.renderbufferMemory=n.get("Renderbuffer Memory").count,e.gpuMemory=n.get("GPU Memory").count}}tr.defaultProps=Gg;tr.VERSION=py;function ST(i){switch(i){case"float64":return Float64Array;case"uint8":case"unorm8":return Uint8ClampedArray;default:return wc(i)}}const TT=Ke.getDataType.bind(Ke);function ls(i,e,t){if(e.size>4)return null;const n=t==="webgpu"&&e.type==="uint8"?"unorm8":e.type,s=e.size,r=!!(t!=="webgpu"&&s===3&&n&&["uint8","sint8","unorm8","snorm8","uint16","sint16","unorm16","snorm16"].includes(n));return{attribute:i,format:s>1?`${n}x${s}${r?"-webgl":""}`:e.type,byteOffset:e.offset||0}}function Xe(i){return i.stride||i.size*i.bytesPerElement}function LT(i,e){return i.type===e.type&&i.size===e.size&&Xe(i)===Xe(e)&&(i.offset||0)===(e.offset||0)}function Ja(i,e){e.offset&&q.removed("shaderAttribute.offset","vertexOffset, elementOffset")();const t=Xe(i),n=e.vertexOffset!==void 0?e.vertexOffset:i.vertexOffset||0,s=e.elementOffset||0,r=n*t+s*i.bytesPerElement+(i.offset||0);return{...e,offset:r,stride:t}}function AT(i,e){const t=Ja(i,e);return{high:t,low:{...t,offset:t.offset+i.size*4}}}class CT{constructor(e,t,n){this._buffer=null,this.device=e,this.id=t.id||"",this.size=t.size||1;const s=t.logicalType||t.type,r=s==="float64";let{defaultValue:o}=t;o=Number.isFinite(o)?[o]:o||new Array(this.size).fill(0);let a;r?a="float32":!s&&t.isIndexed?a="uint32":a=s||"float32";let c=ST(s||a);this.doublePrecision=r,r&&t.fp64===!1&&(c=Float32Array),this.value=null,this.settings={...t,defaultType:c,defaultValue:o,logicalType:s,type:a,normalized:a.includes("norm"),size:this.size,bytesPerElement:c.BYTES_PER_ELEMENT},this.state={...n,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){const e=this.getAccessor();return e.vertexOffset?e.vertexOffset*Xe(e):0}get numInstances(){return this.state.numInstances}set numInstances(e){this.state.numInstances=e}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}delete(){this._buffer&&(this._buffer.delete(),this._buffer=null),Ei.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){return this.state.constant&&this.device.type!=="webgpu"?null:this.state.externalBuffer||this._buffer}getValue(e=this.id,t=null){const n={};if(this.state.constant){const s=this.value;if(this.device.type==="webgpu"&&this._buffer)n[e]=this._buffer;else if(t){const r=Ja(this.getAccessor(),t),o=r.offset/s.BYTES_PER_ELEMENT,a=r.size||this.size;n[e]=s.subarray(o,o+a)}else n[e]=s}else n[e]=this.getBuffer();return this.doublePrecision&&(this.isDoublePrecisionBuffer?n[`${e}64Low`]=n[e]:n[`${e}64Low`]=new Float32Array(this.size)),n}_getBufferLayout(e=this.id,t=null){const n=this.getAccessor(),s=[],r={name:this.id,byteStride:this.device.type==="webgpu"&&this.state.constant?0:Xe(n)};if(this.doublePrecision){const o=AT(n,t||{});s.push(ls(e,{...n,...o.high},this.device.type),ls(`${e}64Low`,{...n,...o.low},this.device.type))}else if(t){const o=Ja(n,t);s.push(ls(e,{...n,...o},this.device.type))}else s.push(ls(e,n,this.device.type));return r.attributes=s.filter(Boolean),r}setAccessor(e){this.state.bufferAccessor=e}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let e=null;if(this.state.constant&&this.value){const t=Array.from(this.value);e=[t,t]}else{const{value:t,numInstances:n,size:s}=this,r=n*s;if(t&&r&&t.length>=r){const o=new Array(s).fill(1/0),a=new Array(s).fill(-1/0);for(let c=0;c<r;)for(let l=0;l<s;l++){const u=t[c++];u<o[l]&&(o[l]=u),u>a[l]&&(a[l]=u)}e=[o,a]}}return this.state.bounds=e,e}setData(e){const{state:t}=this;let n;ArrayBuffer.isView(e)?n={value:e}:e instanceof U?n={buffer:e}:n=e;const s={...this.settings,...n};if(ArrayBuffer.isView(n.value)){if(!n.type)if(this.doublePrecision&&n.value instanceof Float64Array)s.type="float32";else{const o=TT(n.value);s.type=s.normalized?o.replace("int","norm"):o}s.bytesPerElement=n.value.BYTES_PER_ELEMENT,s.stride=Xe(s)}if(t.bounds=null,n.constant){let r=n.value;if(r=this._normalizeValue(r,[],0),this.settings.normalized&&(r=this.normalizeConstant(r)),!(!t.constant||!this._areValuesEqual(r,this.value)))return!1;t.externalBuffer=null,t.constant=!0,this.value=ArrayBuffer.isView(r)?r:new Float32Array(r)}else if(n.buffer){const r=n.buffer;t.externalBuffer=r,t.constant=!1,this.value=n.value||null}else if(n.value){this._checkExternalBuffer(n);const r=n.value;let o=r;t.externalBuffer=null,t.constant=!1,this.value=r,this._shouldSplitDoublePrecisionValue(o)&&(o=vs(o,s),r instanceof Float32Array&&(s.stride=s.size*2*Float32Array.BYTES_PER_ELEMENT));let{buffer:a}=this;const c=Xe(s),l=(s.vertexOffset||0)*c;if(this.settings.isIndexed){const f=this.settings.defaultType;o.constructor!==f&&(o=new f(o))}const u=o.byteLength+l+c*2;(!a||a.byteLength<u)&&(a=this._createBuffer(u)),a.write(o,l)}return this.setAccessor(s),!0}updateSubBuffer(e={}){this.state.bounds=null;const t=this.value,{startOffset:n=0,endOffset:s}=e,r=this._shouldSplitDoublePrecisionValue(t);this.buffer.write(r?vs(t,{size:this.size,startIndex:n,endIndex:s}):t.subarray(n,s),n*(r?8:t.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(e,t=!1){const{state:n}=this,s=n.allocatedValue,r=Ei.allocate(s,e+1,{size:this.size,type:this.settings.defaultType,copy:t});this.value=r;const o=this._shouldSplitDoublePrecisionValue(r),a=o&&r instanceof Float32Array?{...this.settings,stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(a);const{byteOffset:c}=this;let{buffer:l}=this;const u=r.byteLength*(o&&r instanceof Float32Array?2:1);return(!l||l.byteLength<u+c)&&(l=this._createBuffer(u+c),t&&s&&l.write(this._shouldSplitDoublePrecisionValue(s)?vs(s,this):s,c)),n.allocatedValue=r,n.constant=!1,n.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(e){return!!(this.doublePrecision&&(e instanceof Float64Array||this.device.type==="webgpu"&&e instanceof Float32Array))}_checkExternalBuffer(e){const{value:t}=e;if(!ArrayBuffer.isView(t))throw new Error(`Attribute ${this.id} value is not TypedArray`);const n=this.settings.defaultType;let s=!1;if(this.doublePrecision&&(s=t.BYTES_PER_ELEMENT<4),s)throw new Error(`Attribute ${this.id} does not support ${t.constructor.name}`);!(t instanceof n)&&this.settings.normalized&&!("normalized"in e)&&q.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(e){switch(this.settings.type){case"snorm8":return new Float32Array(e).map(t=>(t+128)/255*2-1);case"snorm16":return new Float32Array(e).map(t=>(t+32768)/65535*2-1);case"unorm8":return new Float32Array(e).map(t=>t/255);case"unorm16":return new Float32Array(e).map(t=>t/65535);default:return e}}_normalizeValue(e,t,n){const{defaultValue:s,size:r}=this.settings;if(Number.isFinite(e))return t[n]=e,t;if(!e){let o=r;for(;--o>=0;)t[n+o]=s[o];return t}switch(r){case 4:t[n+3]=Number.isFinite(e[3])?e[3]:s[3];case 3:t[n+2]=Number.isFinite(e[2])?e[2]:s[2];case 2:t[n+1]=Number.isFinite(e[1])?e[1]:s[1];case 1:t[n+0]=Number.isFinite(e[0])?e[0]:s[0];break;default:let o=r;for(;--o>=0;)t[n+o]=Number.isFinite(e[o])?e[o]:s[o]}return t}_areValuesEqual(e,t){if(!e||!t)return!1;const{size:n}=this;for(let s=0;s<n;s++)if(e[s]!==t[s])return!1;return!0}_createBuffer(e){var r;this._buffer&&this._buffer.destroy();const{isIndexed:t,type:n}=this.settings,s=this.device.type==="webgpu"&&!t?U.VERTEX|U.STORAGE|U.COPY_DST|U.COPY_SRC:(t?U.INDEX:U.VERTEX)|U.COPY_DST;return this._buffer=this.device.createBuffer({...(r=this._buffer)==null?void 0:r.props,id:this.id,usage:s,indexType:t?n:void 0,byteLength:e}),this._buffer}}const Uf=[],zf=[];function al(i,e=0,t=1/0){let n=Uf;const s={index:-1,data:i,target:[]};return i?typeof i[Symbol.iterator]=="function"?n=i:i.length>0&&(zf.length=i.length,n=zf):n=Uf,(e>0||Number.isFinite(t))&&(n=(Array.isArray(n)?n:Array.from(n)).slice(e,t),s.index=e-1),{iterable:n,objectInfo:s}}function jg(i){return i&&i[Symbol.asyncIterator]}function Vg(i,e){const{size:t,stride:n,offset:s,startIndices:r,nested:o}=e,a=i.BYTES_PER_ELEMENT,c=n?n/a:t,l=s?s/a:0,u=Math.floor((i.length-l)/c);return(f,{index:d,target:g})=>{if(!r){const v=d*c+l;for(let _=0;_<t;_++)g[_]=i[v+_];return g}const p=r[d],m=r[d+1]||u;let b;if(o){b=new Array(m-p);for(let v=p;v<m;v++){const _=v*c+l;g=new Array(t);for(let y=0;y<t;y++)g[y]=i[_+y];b[v-p]=g}}else if(c===t)b=i.subarray(p*t+l,m*t+l);else{b=new i.constructor((m-p)*t);let v=0;for(let _=p;_<m;_++){const y=_*c+l;for(let w=0;w<t;w++)b[v++]=i[y+w]}}return b}}const MT=[],xs=[[0,1/0]];function IT(i,e){if(i===xs||(e[0]<0&&(e[0]=0),e[0]>=e[1]))return i;const t=[],n=i.length;let s=0;for(let r=0;r<n;r++){const o=i[r];o[1]<e[0]?(t.push(o),s=r+1):o[0]>e[1]?t.push(o):e=[Math.min(o[0],e[0]),Math.max(o[1],e[1])]}return t.splice(s,0,e),t}const RT={interpolation:{duration:0,easing:i=>i},spring:{stiffness:.05,damping:.5}};function Wg(i,e){if(!i)return null;Number.isFinite(i)&&(i={type:"interpolation",duration:i});const t=i.type||"interpolation";return{...RT[t],...e,...i,type:t}}class Hg extends CT{constructor(e,t){super(e,t,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:xs}),this.constant=!1,this.settings.update=t.update||(t.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(e){this.state.startIndices=e}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:e=!1}={}){const t=this.state.needsRedraw;return this.state.needsRedraw=t&&!e,t}layoutChanged(){return this.state.layoutChanged}setAccessor(e){var t;(t=this.state).layoutChanged||(t.layoutChanged=!LT(e,this.getAccessor())),super.setAccessor(e)}getUpdateTriggers(){const{accessor:e}=this.settings;return[this.id].concat(typeof e!="function"&&e||[])}supportsTransition(){return!!this.settings.transition}getTransitionSetting(e){if(!e||!this.supportsTransition())return null;const{accessor:t}=this.settings,n=this.settings.transition,s=Array.isArray(t)?e[t.find(r=>e[r])]:e[t];return Wg(s,n)}setNeedsUpdate(e=this.id,t){if(this.state.needsUpdate=this.state.needsUpdate||e,this.setNeedsRedraw(e),t){const{startRow:n=0,endRow:s=1/0}=t;this.state.updateRanges=IT(this.state.updateRanges,[n,s])}else this.state.updateRanges=xs}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=MT}setNeedsRedraw(e=this.id){this.state.needsRedraw=this.state.needsRedraw||e}allocate(e){const{state:t,settings:n}=this;if(n.noAlloc)return!1;if(n.update){const s=this.isConstant;return super.allocate(e,t.updateRanges!==xs),t.layoutChanged||(t.layoutChanged=s&&this.device.type==="webgpu"),!0}return!1}updateBuffer({numInstances:e,data:t,props:n,context:s}){if(!this.needsUpdate())return!1;const{state:{updateRanges:r},settings:{update:o,noAlloc:a}}=this;let c=!0;if(o){for(const[l,u]of r)o.call(s,this,{data:t,startRow:l,endRow:u,props:n,numInstances:e});if(this.value)if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){const l=this.value;this.value=null,this.setConstantValue(s,l)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(const[l,u]of r){const f=Number.isFinite(l)?this.getVertexOffset(l):0,d=Number.isFinite(u)?this.getVertexOffset(u):a||!Number.isFinite(e)?this.value.length:e*this.size;super.updateSubBuffer({startOffset:f,endOffset:d})}this._checkAttributeArray()}else c=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),c}setConstantValue(e,t){var n;if(t===void 0||typeof t=="function")return!1;const s=this.isConstant,r=this.settings.transform&&e?this.settings.transform.call(e,t):t,o=this.settings.defaultType;this.state.constantValue=this._normalizeValue(r,new o(this.size),0);const a=this.setData({constant:!0,value:r});if(this.device.type==="webgpu"){let c=this.state.constantValue;this.doublePrecision&&(c instanceof Float32Array||c instanceof Float64Array)&&(c=vs(c,{size:this.size}),this.setAccessor({...this.getAccessor(),stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}));let l=this._buffer;(!l||l.byteLength<c.byteLength)&&(l=this._createBuffer(c.byteLength)),l.write(c),(n=this.state).layoutChanged||(n.layoutChanged=!s),this.constant=!1}return a&&this.setNeedsRedraw(),this.clearNeedsUpdate(),!0}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(e){const{state:t}=this;return e?(this.clearNeedsUpdate(),t.lastExternalBuffer===e||(t.lastExternalBuffer=e,this.setNeedsRedraw(),this.setData(e)),!0):(t.lastExternalBuffer=null,!1)}setBinaryValue(e,t=null){const{state:n,settings:s}=this;if(!e)return n.binaryValue=null,n.binaryAccessor=null,!1;if(s.noAlloc)return!1;if(n.binaryValue===e)return this.clearNeedsUpdate(),!0;if(n.binaryValue=e,this.setNeedsRedraw(),s.transform||t!==this.startIndices){ArrayBuffer.isView(e)&&(e={value:e});const o=e;Y(ArrayBuffer.isView(o.value),`invalid ${s.accessor}`);const a=!!o.size&&o.size!==this.size;return n.binaryAccessor=Vg(o.value,{size:o.size||this.size,stride:o.stride,offset:o.offset,startIndices:t,nested:a}),!1}return this.clearNeedsUpdate(),this.setData(e),!0}getVertexOffset(e){const{startIndices:t}=this;return(t?e<t.length?t[e]:this.numInstances:e)*this.size}getValue(){const e=this.settings.shaderAttributes,t=super.getValue();if(!e)return t;for(const n in e)Object.assign(t,super.getValue(n,e[n]));return t}getBufferLayout(e){this.state.layoutChanged=!1;const t=this.settings.shaderAttributes,n=super._getBufferLayout(),{stepMode:s}=this.settings;if(s==="dynamic"?n.stepMode=e?e.isInstanced?"instance":"vertex":"instance":n.stepMode=s??"vertex",!t)return n;for(const r in t){const o=super._getBufferLayout(r,t[r]);n.attributes.push(...o.attributes)}return n}_autoUpdater(e,{data:t,startRow:n,endRow:s,props:r,numInstances:o}){const{settings:a,state:c,value:l,size:u,startIndices:f}=e,{accessor:d,transform:g}=a,p=c.binaryAccessor||(typeof d=="function"?d:r[d]);Y(typeof p=="function",`accessor "${d}" is not a function`);let m=e.getVertexOffset(n);const{iterable:b,objectInfo:v}=al(t,n,s);for(const _ of b){v.index++;let y=p(_,v);if(g&&(y=g.call(this,y)),f){const w=(v.index<f.length-1?f[v.index+1]:o)-f[v.index];if(y&&Array.isArray(y[0])){let x=m;for(const P of y)e._normalizeValue(P,l,x),x+=u}else y&&y.length>u?l.set(y,m):(e._normalizeValue(y,v.target,0),DS({target:l,source:v.target,start:m,count:w}));m+=w*u}else e._normalizeValue(y,l,m),m+=u}}_validateAttributeUpdaters(){const{settings:e}=this;if(!(e.noAlloc||typeof e.update=="function"))throw new Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){const{value:e}=this,t=Math.min(4,this.size);if(e&&e.length>=t){let n=!0;switch(t){case 4:n=n&&Number.isFinite(e[3]);case 3:n=n&&Number.isFinite(e[2]);case 2:n=n&&Number.isFinite(e[1]);case 1:n=n&&Number.isFinite(e[0]);break;default:n=!1}if(!n)throw new Error(`Illegal attribute generated for ${this.id}`)}}}const qg=/^vertex-list<([^<>]+)>$/,Yg=/^value-list<([^<>]+)>$/;function Xg(i){return qg.test(i)}function Zg(i){return Yg.test(i)}function BT(i){const e=qg.exec(i),t=Yg.exec(i),n=(e==null?void 0:e[1])??(t==null?void 0:t[1])??i;try{me.getVertexFormatInfo(n)}catch{throw new Error(`Unsupported GPUVector format ${i}`)}return n}function jn(i){const e=BT(i),t=Xg(i),n=Zg(i),s=me.getVertexFormatInfo(e),r=s.type,o=s.normalized,a=OT(r,o);return{format:i,elementFormat:e,vertexList:t,valueList:n,type:r,signedDataType:kT(e,r),primitiveType:a,components:s.components,byteLength:s.byteLength,integer:s.integer,signed:s.signed,normalized:o,...s.webglOnly?{webglOnly:!0}:{}}}function OT(i,e){if(e)return"f32";switch(i){case"float32":return"f32";case"float16":return"f16";case"uint8":case"uint16":case"uint32":return"u32";case"sint8":case"sint16":case"sint32":return"i32";default:throw new Error(`Unsupported GPUVector component type ${i}`)}}function kT(i,e){if(i==="unorm10-10-10-2")return"uint32";switch(e){case"unorm8":return"uint8";case"snorm8":return"sint8";case"unorm16":return"uint16";case"snorm16":return"sint16";default:return e}}class ir{constructor(e){h(this,"buffer");h(this,"format");h(this,"length");h(this,"byteOffset");h(this,"byteStride");const t=me.getVertexFormatInfo(e.format).byteLength,n=e.byteOffset??0,s=e.byteStride??t;if(Oo(e.length,"GPUDataView length"),Oo(n,"GPUDataView byteOffset"),Oo(s,"GPUDataView byteStride"),s<t)throw new Error(`GPUDataView byteStride ${s} is smaller than ${e.format} byte length ${t}`);const r=e.length===0?0:(e.length-1)*s+t,o=n+r;if(!Number.isSafeInteger(r)||!Number.isSafeInteger(o))throw new Error("GPUDataView byte range must use safe integers");if(o>e.buffer.byteLength)throw new Error("GPUDataView exceeds its backing buffer byte length");this.buffer=e.buffer,this.format=e.format,this.length=e.length,this.byteOffset=n,this.byteStride=s}get elementByteLength(){return me.getVertexFormatInfo(this.format).byteLength}get byteLength(){return this.length===0?0:(this.length-1)*this.byteStride+this.elementByteLength}}function Oo(i,e){if(!Number.isSafeInteger(i)||i<0)throw new Error(`${e} must be a non-negative safe integer`)}function ko(i){return!!(i&&typeof i=="object"&&i.type==="struct")}function DT(i,e){const t=Object.entries(i);if(t.length===0)throw new Error("GPUData struct format must declare at least one field");return e==="packed"?$T(t):FT(t)}function $T(i){const e=[];let t=0,n=0;for(const[s,r]of i){const o=me.getVertexFormatInfo(r);if(o.webglOnly)throw new Error(`Packed GPUData struct field "${s}" uses WebGL-only format ${r}`);t=Gf(t,Math.min(4,o.byteLength)),e.push([s,Object.freeze({format:r,byteOffset:t,byteLength:o.byteLength})]),t+=o.byteLength,n+=o.components}return Object.freeze({type:"struct",layout:"packed",fields:Object.freeze(Object.fromEntries(e)),components:n,byteStride:Gf(t,4),rowByteLength:t})}function FT(i){const e=Object.fromEntries(i.map(([o,a])=>[o,NT(a)])),t=Cc(e,{layout:"wgsl-storage"}),n=[];let s=0,r=0;for(const[o,a]of i){const c=me.getVertexFormatInfo(a),l=t.fields[o].offset*4;n.push([o,Object.freeze({format:a,byteOffset:l,byteLength:c.byteLength})]),s=Math.max(s,l+c.byteLength),r+=c.components}return Object.freeze({type:"struct",layout:"wgsl-storage",fields:Object.freeze(Object.fromEntries(n)),components:r,byteStride:t.byteLength,rowByteLength:s})}function NT(i){const e=me.getVertexFormatInfo(i);switch(e.type){case"float32":return us("f32",e.components);case"sint32":return us("i32",e.components);case"uint32":return us("u32",e.components);default:{const t=Math.ceil(e.byteLength/4);return us("u32",t)}}}function us(i,e){return e===1?i:`vec${e}<${i}>`}function Gf(i,e){return Math.ceil(i/e)*e}class UT{constructor(e,t){h(this,"buffer");h(this,"ownsDataBuffer");this.buffer=e,this.ownsDataBuffer=t}get ownsBuffer(){return this.ownsDataBuffer}transferBufferOwnership(e){if(e.buffer!==this.buffer)throw new Error("GPUData ownership can only be transferred to the same buffer");e.ownsDataBuffer=this.ownsDataBuffer,this.ownsDataBuffer=!1}destroy(){this.ownsDataBuffer&&(this.buffer.destroy(),this.ownsDataBuffer=!1)}}class zT extends UT{constructor(t){const{buffer:n,format:s,length:r,valueLength:o,stride:a,byteOffset:c=0,byteStride:l,rowByteLength:u,ownsBuffer:f=!1,readbackMetadata:d,valueOffsets:g,nullBitmap:p,valueByteLength:m,dataType:b}=t;super(n,f);h(this,"dataType");h(this,"format");h(this,"length");h(this,"valueLength");h(this,"stride");h(this,"byteOffset");h(this,"byteStride");h(this,"rowByteLength");h(this,"readbackMetadata");h(this,"valueOffsets");h(this,"nullBitmap");h(this,"valueByteLength");let v;s?typeof s=="string"?v=s:v=DT(s,t.layout??"wgsl-storage"):v=void 0;const _=ko(v)?v:void 0,y=typeof v=="string"?jn(v):void 0;if(this.dataType=b,this.format=v,this.length=r,this.valueLength=o??r,this.stride=a??(y==null?void 0:y.components)??(_==null?void 0:_.components)??l??u??1,this.byteOffset=c,this.rowByteLength=u??(_==null?void 0:_.rowByteLength)??(y==null?void 0:y.byteLength)??l??this.stride,this.byteStride=l??(_==null?void 0:_.byteStride)??this.rowByteLength,_){if(this.rowByteLength<_.rowByteLength)throw new Error(`GPUData rowByteLength ${this.rowByteLength} is smaller than struct format row byte length ${_.rowByteLength}`);if(this.byteStride<Math.max(_.byteStride,this.rowByteLength))throw new Error(`GPUData byteStride ${this.byteStride} is smaller than its struct row layout`)}this.readbackMetadata=d,this.valueOffsets=g,this.nullBitmap=p,this.valueByteLength=m}getChild(t){if(!ko(this.format))return null;const n=this.format.fields[t];return n?new ir({buffer:this.buffer,format:n.format,length:this.length,byteOffset:this.byteOffset+n.byteOffset,byteStride:this.byteStride}):null}getChildAt(t){if(!ko(this.format))return null;const n=Object.values(this.format.fields)[t];return n?new ir({buffer:this.buffer,format:n.format,length:this.length,byteOffset:this.byteOffset+n.byteOffset,byteStride:this.byteStride}):null}}const ec=zT;class mn{constructor(e){h(this,"name");h(this,"dataType");h(this,"format");h(this,"length");h(this,"valueLength");h(this,"stride");h(this,"byteOffset");h(this,"byteStride");h(this,"rowByteLength");h(this,"bufferLayout");h(this,"data",[]);h(this,"device");h(this,"bufferProps");h(this,"isAppendable",!1);h(this,"ownsDataChunks",!0);h(this,"ownedVectors",[]);h(this,"appendableByteLength",0);var t,n,s;switch(e.type){case"buffer":{const{name:r,buffer:o,format:a,length:c,valueLength:l=c,byteOffset:u=0,ownsBuffer:f=!1}=e,{stride:d,byteStride:g,rowByteLength:p}=jf(e);this.name=r,this.dataType=e.dataType,this.format=a,this.length=c,this.valueLength=l,this.stride=d,this.byteOffset=u,this.byteStride=g,this.rowByteLength=p,this.data.push(new ec({buffer:o,format:a,length:c,valueLength:l,stride:d,byteOffset:u,byteStride:g,rowByteLength:p,ownsBuffer:f,dataType:e.dataType}));return}case"interleaved":{const{name:r,buffer:o,format:a,length:c,valueLength:l=c,byteOffset:u=0,byteStride:f,attributes:d,ownsBuffer:g=!1}=e;this.name=r,this.dataType=e.dataType,this.format=a,this.length=c,this.valueLength=l,this.stride=f,this.byteOffset=u,this.byteStride=f,this.rowByteLength=f,this.bufferLayout={name:r,byteStride:f,attributes:d},this.data.push(new ec({buffer:o,format:a,length:c,valueLength:l,stride:f,byteOffset:u,byteStride:f,rowByteLength:f,ownsBuffer:g,dataType:e.dataType}));return}case"data":{const r=e.format??GT(e.data),o=r?jn(r):void 0,{name:a,data:c,stride:l=((t=c[0])==null?void 0:t.stride)??(o==null?void 0:o.components)??1,valueLength:u=c.reduce((m,b)=>m+b.valueLength,0),byteStride:f=((n=c[0])==null?void 0:n.byteStride)??(o==null?void 0:o.byteLength),rowByteLength:d=((s=c[0])==null?void 0:s.rowByteLength)??(o==null?void 0:o.byteLength),bufferLayout:g,ownsData:p=!1}=e;if(f===void 0||d===void 0)throw new Error("GPUVector requires format or explicit byte layout metadata");r&&jT(c,r),this.name=a,this.dataType=e.dataType,this.format=r,this.length=c.reduce((m,b)=>m+b.length,0),this.valueLength=u,this.stride=l,this.byteOffset=c.length===1?c[0].byteOffset:0,this.byteStride=f,this.rowByteLength=d,this.bufferLayout=g,this.ownsDataChunks=p,this.data.push(...c);return}case"appendable":{const{name:r,device:o,format:a,valueLength:c=0,bufferProps:l}=e,{stride:u,byteStride:f,rowByteLength:d}=jf(e);this.name=r,this.dataType=e.dataType,this.format=a,this.length=0,this.valueLength=c,this.stride=u,this.byteOffset=0,this.byteStride=f,this.rowByteLength=d,this.device=o,this.bufferProps=l,this.isAppendable=!0;return}}}get ownsBuffer(){return this.ownsDataChunks&&this.data.some(e=>e.ownsBuffer)||this.ownedVectors.some(e=>e.ownsBuffer)}get capacityRows(){return this.isAppendable?this.length:void 0}get appendedByteLength(){return this.appendableByteLength}addData(e){if(this.format&&e.format!==this.format)throw new Error("GPUVector.addData() requires matching formats");if(e.byteStride!==this.byteStride)throw new Error("GPUVector.addData() requires matching byteStride");if(e.rowByteLength!==this.rowByteLength)throw new Error("GPUVector.addData() requires matching rowByteLength");return this.data.push(e),this.length+=e.length,this.valueLength+=e.valueLength,this}appendDataChunk(e,t=this.appendableByteLength+e.buffer.byteLength){if(!this.isAppendable)throw new Error("GPUVector.appendDataChunk() requires appendable vector storage");if(this.format&&e.format!==this.format)throw new Error("GPUVector.appendDataChunk() requires matching formats");if(e.byteStride!==this.byteStride||e.rowByteLength!==this.rowByteLength)throw new Error("GPUVector.appendDataChunk() requires matching byte layout metadata");return this.data.push(e),this.length+=e.length,this.valueLength+=e.valueLength,this.appendableByteLength=t,this}resetLastBatch(){if(!this.isAppendable)throw new Error("GPUVector.resetLastBatch() requires appendable vector storage");for(const e of this.data.splice(0))e.destroy();return this.length=0,this.valueLength=0,this.appendableByteLength=0,this}retainOwnedVectors(e){return this.ownedVectors.push(...e),this}transferBufferOwnership(e){const t=this.data[0],n=e.data[0];if(!t||!n||t.buffer!==n.buffer)throw new Error("GPUVector ownership can only be transferred to the same buffer");t.transferBufferOwnership(n)}destroy(){if(this.ownsDataChunks)for(const e of this.data)e.destroy();for(const e of this.ownedVectors.splice(0))e.destroy()}}function jf(i){const e=i.format?jn(i.format):void 0,t=i.rowByteLength??i.byteStride??(e==null?void 0:e.byteLength);if(t===void 0)throw new Error("GPUVector requires format or explicit rowByteLength");return{stride:i.stride??(e==null?void 0:e.components)??1,byteStride:i.byteStride??t,rowByteLength:t}}function GT(i){var e;return(e=i[0])==null?void 0:e.format}function jT(i,e){if(i.find(n=>n.format!==e))throw new Error("GPUVector data chunks must share the declared format")}class VT{constructor(){h(this,"poolSize",20);h(this,"bufferPools");this.bufferPools=new Map}createOrReuse(e,t){if(t>e.limits.maxBufferSize)throw new Error(`Buffer pool cannot allocate ${t} bytes: device.limits.maxBufferSize is ${e.limits.maxBufferSize}`);const n=this.bufferPools.get(e),s=n?n.findIndex(o=>o.byteLength>=t):-1;if(s<0)return e.createBuffer({usage:U.VERTEX|U.STORAGE|U.COPY_DST|U.COPY_SRC,byteLength:t});const[r]=n.splice(s,1);return r}recycle(e){const t=e.device;this.bufferPools.has(t)||this.bufferPools.set(t,[]);const n=this.bufferPools.get(t),s=n.findIndex(r=>r.byteLength>e.byteLength);s<0?n.push(e):n.splice(s,0,e),this.purge()}purge(){for(const[e,t]of this.bufferPools){const n=e.isLost?0:this.poolSize;for(;t.length>n;)t.shift().destroy();t.length===0&&this.bufferPools.delete(e)}}}const Zi=new VT;class Q{constructor(e){h(this,"type");h(this,"size");h(this,"normalized");h(this,"isConstant");h(this,"length");h(this,"ValueType");h(this,"source",null);h(this,"format");h(this,"_id");h(this,"_destroyed",!1);h(this,"_value");h(this,"_offset");h(this,"_stride");h(this,"_byteLength");h(this,"_gpuVector");h(this,"_bufferOwnership","owned");h(this,"_targetBuffer");const{id:t,value:n,buffer:s,gpuData:r,format:o,source:a=null,isConstant:c=!1}=e;if(!a&&!n&&!s&&!r)throw new Error("GPUDataEvaluator must have a value source");let{type:l,size:u,offset:f,stride:d,normalized:g,length:p}=e;if(a instanceof Q?(l=l??a.type,u=u??a.size,f=f??a.offset,d=d??a.stride,g=g??a.normalized,p=p??a.length):(u=u??1,f=f??0,g=g??!1,p=c?1:p),!l)throw new Error("GPUDataEvaluator: type not defined");if(this._id=t,this.type=l,this.size=u,this.ValueType=cn(this.type),this._offset=f,this._stride=d||this.ValueType.BYTES_PER_ELEMENT*u,this.normalized=g,this.source=a,this.format=o,p===void 0)if(c)p=1;else{if(!n)throw new Error("GPUDataEvaluator: length not defined");p=Math.ceil(n.byteLength/this.stride)}this.isConstant=c,this.length=p;const m=this.ValueType.BYTES_PER_ELEMENT*this.size;this._byteLength=p===0?0:(p-1)*this.stride+m,this._value=n,this._bufferOwnership=a instanceof Q||s||r?"borrowed":"owned",r?this._gpuVector=new mn({type:"data",name:this._id??"data",format:r.format,data:[r],stride:r.stride,byteStride:r.byteStride,rowByteLength:r.rowByteLength}):s&&(this._gpuVector=this.createGPUVectorView({buffer:s,name:this._id,format:this.format}))}static get bufferPoolSize(){return Zi.poolSize}static set bufferPoolSize(e){if(!Number.isSafeInteger(e)||e<0)throw new Error("GPUDataEvaluator.bufferPoolSize must be a non-negative safe integer");Zi.poolSize=e,Zi.purge()}get offset(){return this._offset}get stride(){return this._stride}get byteLength(){return this._byteLength}static fromArray(e,{type:t,size:n=1,offset:s=0,stride:r=0,normalized:o=!1}){let a=t,c;if(Array.isArray(e)){a=a||"float32";const u=cn(a);c=new u(e)}else e instanceof Float64Array?(a="uint32",n*=2,s*=2,r*=2,c=new Uint32Array(e.buffer,e.byteOffset,e.byteLength/4)):(a=a||fh(e),c=e);const l=`<${a} * ${n}>`;return new Q({id:l,type:a,size:n,offset:s,stride:r,normalized:o,value:c})}static fromConstant(e,t="float32"){const n=cn(t);let s;return Array.isArray(e)?s=`[${e.join(",")}]`:(s=String(e),e=[e]),new Q({id:s,isConstant:!0,type:t,size:e.length,value:new n(e)})}static fromGPUData(e,t={}){HT(e);const n=new ir({buffer:e.buffer,format:e.format,length:e.length,byteOffset:e.byteOffset,byteStride:e.byteStride});return new Q({...Wf(n),id:t.id,gpuData:e})}static fromGPUDataView(e,t={}){return new Q({...Wf(e),id:t.id,buffer:e.buffer})}get value(){return this._value||(this.source instanceof Q?this.source.value:void 0)}get evaluated(){return!!this._gpuVector}get id(){return this._id}get gpuVector(){if(!this._gpuVector)throw new Error(`${this} not evaluated`);return this._gpuVector}get buffer(){return fs(this.gpuVector)}setTargetBuffer({buffer:e,byteOffset:t=0,byteStride:n=this.stride}){if(this._destroyed)throw new Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)throw new Error(`GPUDataEvaluator ${this} already evaluated`);if(!this.source||this.source instanceof Q)throw new Error("GPUDataEvaluator target buffers require a deferred operation source");this._targetBuffer={buffer:e,byteOffset:t,byteStride:n}}async evaluate(e,t={}){if(this._destroyed)throw new Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let n;if(this.source instanceof Q){const s=await this.source.evaluate(e);return this._gpuVector=this.createGPUVectorView({...t,buffer:fs(s)}),this._gpuVector}if(n=this._getEvaluationBuffer(e),this._value)n.write(this._value);else{const s=await this.source.execute(e,n);if(!s.success)throw s.error||new Error(`${this.source} evaluation failed`);s.value&&(this._value=s.value)}return this._gpuVector=this.createGPUVectorView({...t,buffer:n}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw new Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let n;if(this.source instanceof Q){const s=this.source.evaluateSync(e);return this._gpuVector=this.createGPUVectorView({...t,buffer:fs(s)}),this._gpuVector}if(n=this._getEvaluationBuffer(e),this._value)n.write(this._value);else{const s=this.source.executeSync(e,n);if(!s.success)throw s.error||new Error(`${this.source} evaluation failed`);s.value&&(this._value=s.value)}return this._gpuVector=this.createGPUVectorView({...t,buffer:n}),this._gpuVector}createGPUVectorView(e){const t=e.name??this._id??"vector",n=e.format??this.format??XT(this.type,this.size,this.normalized);if(e.interleaved){const s=typeof e.interleaved=="object"&&e.interleaved.attributes?e.interleaved.attributes:YT(this);return new mn({type:"interleaved",name:t,buffer:e.buffer,format:e.format??this.format,length:this.length,byteOffset:this.offset,byteStride:this.stride,attributes:s,ownsBuffer:!1})}return new mn({type:"buffer",name:t,buffer:e.buffer,format:n,length:this.length,stride:this.size,byteOffset:this.offset,byteStride:this.stride,rowByteLength:this.ValueType.BYTES_PER_ELEMENT*this.size,ownsBuffer:!1})}_getEvaluationBuffer(e){const t=this._targetBuffer;if(!t)return Zi.createOrReuse(e,this.byteLength);if(t.buffer.device!==e)throw new Error("GPUDataEvaluator target buffer belongs to a different device");const n=this.ValueType.BYTES_PER_ELEMENT*this.size,s=this.length===0?0:(this.length-1)*t.byteStride+n;if(t.byteOffset+s>t.buffer.byteLength)throw new Error("GPUDataEvaluator target buffer is too small for the output layout");return this._offset=t.byteOffset,this._stride=t.byteStride,this._byteLength=s,this._bufferOwnership="borrowed",this._targetBuffer=void 0,t.buffer}async readValue(e=0,t){const{ValueType:n}=this,{size:s,offset:r,stride:o,length:a}=this,c=n.BYTES_PER_ELEMENT*s;if(t=t??a,e=Math.max(0,Math.min(a,e)),t=Math.max(e,Math.min(a,t)),this._value)return WT(this,this._value,e,t);const l=t-e;if(l===0)return new n(0);const u=r+e*o,f=o===c?l*c:(l-1)*o+c,d=await this.buffer.readAsync(u,f),g=new n(d.buffer,d.byteOffset,d.byteLength/n.BYTES_PER_ELEMENT);if(o===c)return g;const p=new Uint8Array(c*l);for(let m=0;m<l;m++){const b=m*o;p.set(d.subarray(b,b+c),m*c)}return new n(p.buffer)}async ensureCPUValue(){const e=this.value;if(e)return e;const t=await this.buffer.readAsync(0,this.offset+this.byteLength);if(t.byteLength%this.ValueType.BYTES_PER_ELEMENT!==0)throw new Error(`${this} backing buffer byte length is not aligned to its scalar type`);const n=t.slice();return this._value=new this.ValueType(n.buffer,n.byteOffset,n.byteLength/this.ValueType.BYTES_PER_ELEMENT),this._value}ensureCPUValueSync(){const e=this.value;if(e)return e;throw new Error(`${this} CPU value is not available for synchronous evaluation`)}toString(){var e;return this._id??((e=this.source)==null?void 0:e.toString())??this.constructor.name}destroy(){this._gpuVector&&(this._bufferOwnership==="owned"&&Zi.recycle(fs(this._gpuVector)),this._gpuVector=void 0),this._targetBuffer=void 0,this._destroyed=!0}}function WT(i,e,t,n){const{ValueType:s,size:r,offset:o,stride:a}=i,c=a/s.BYTES_PER_ELEMENT,l=o/s.BYTES_PER_ELEMENT,u=n-t;if(c===r){const d=l+t*c;return e.subarray(d,d+u*r)}const f=new s(u*r);for(let d=0;d<u;d++){const g=l+(t+d)*c;f.set(e.subarray(g,g+r),d*r)}return f}function Vf(i){if(i instanceof Q)return i;if(typeof i=="number"||Array.isArray(i))return Q.fromConstant(i);if(i instanceof ec)return Q.fromGPUData(i);if(i instanceof ir)return Q.fromGPUDataView(i);throw new Error("getGPUDataEvaluator() requires GPUDataEvaluator, GPUData, GPUDataView, number, or number[]")}function HT(i){if(!i.format)throw new Error("GPUDataEvaluator.fromGPUData() requires GPUData format metadata");if(Xg(i.format)||Zg(i.format))throw new Error("GPUDataEvaluator.fromGPUData() does not support variable-length input");const t=jn(i.format).byteLength;if(i.rowByteLength!==t)throw new Error(`GPUDataEvaluator.fromGPUData() requires rowByteLength ${t} for GPUData`)}function Wf(i){const e=jn(i.format),t=cn(e.signedDataType),n=t.BYTES_PER_ELEMENT*e.components;if(e.byteLength!==n)throw new Error(`GPUDataEvaluator does not support packed vertex format ${i.format}: ${e.byteLength} physical bytes cannot expose ${e.components} ${e.signedDataType} components`);if(i.byteOffset%t.BYTES_PER_ELEMENT!==0||i.byteStride%t.BYTES_PER_ELEMENT!==0)throw new Error(`GPUDataEvaluator requires ${i.format} offset and stride aligned to ${t.BYTES_PER_ELEMENT} bytes`);return{type:e.signedDataType,size:e.components,offset:i.byteOffset,stride:i.byteStride,normalized:e.normalized,length:i.length,format:i.format}}function fs(i){const e=qT(i).buffer;return e instanceof Ve?e.buffer:e}function qT(i){const[e,...t]=i.data;if(!e||t.length>0)throw new Error(`GPUDataEvaluator requires exactly one GPUData chunk for "${i.name}"`);return e}function YT(i){const e=[];return Kg(i,e,{byteOffset:0}),e}function Kg(i,e,t){const n=i.source;if(n&&!(n instanceof Q)&&n.name==="interleave"){for(const s of Object.values(n.inputs))s instanceof Q&&Kg(s,e,t);return}e.push({attribute:i.id??i.toString(),format:Qg(i.type,i.size,i.normalized),byteOffset:t.byteOffset}),t.byteOffset+=i.ValueType.BYTES_PER_ELEMENT*i.size}function Qg(i,e,t=!1){if(e<1||e>4)throw new Error(`Cannot synthesize a GPUVector vertex format with ${e} components`);let n=i;if(t)switch(i){case"uint8":n="unorm8";break;case"sint8":n="snorm8";break;case"uint16":n="unorm16";break;case"sint16":n="snorm16";break;case"float32":n="float32";break;default:throw new Error(`Unsupported normalized vertex format for ${i}`)}return(n==="uint8"||n==="sint8"||n==="uint16"||n==="sint16"||n==="unorm8"||n==="snorm8"||n==="unorm16"||n==="snorm16")&&e===3?`${n}x3-webgl`:`${n}${e===1?"":`x${e}`}`}function XT(i,e,t=!1){return e>=1&&e<=4?Qg(i,e,t):void 0}class yi{constructor({id:e,gpuDataEvaluators:t,gpuVector:n,format:s}){h(this,"gpuDataEvaluators");h(this,"format");h(this,"length");h(this,"id");h(this,"_gpuVector");h(this,"_ownsGPUDataEvaluators");h(this,"_destroyed",!1);if(t.length===0)throw new Error("GPUVectorEvaluator requires at least one GPUData evaluator");ZT(t),this.id=e,this.gpuDataEvaluators=t,this.format=s??t[0].format,this.length=t.reduce((r,o)=>r+o.length,0),this._gpuVector=n,this._ownsGPUDataEvaluators=!n}static fromGPUVector(e){if(e.bufferLayout)throw new Error(`GPUVectorEvaluator.fromGPUVector() does not accept interleaved vector "${e.name}"`);if(e.data.length===0)throw new Error(`GPUVectorEvaluator.fromGPUVector() requires GPUData for "${e.name}"`);return new yi({id:e.name,gpuDataEvaluators:e.data.map(t=>Q.fromGPUData(t,{id:e.name})),gpuVector:e,format:e.format})}static fromGPUDataEvaluators(e,t={}){return new yi({id:t.id,gpuDataEvaluators:e,format:t.format})}get evaluated(){return!!this._gpuVector}get gpuVector(){if(!this._gpuVector)throw new Error(`${this} not evaluated`);return this._gpuVector}mapGPUData(e){return yi.fromGPUDataEvaluators(this.gpuDataEvaluators.map((t,n)=>e(t,n)),{id:this.id})}async evaluate(e,t={}){if(this._destroyed)throw new Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;const n=await Promise.all(this.gpuDataEvaluators.map(a=>a.evaluate(e,t))),s=n[0],r=n.map(Hf),o=t.format??this.format??s.format;return this._gpuVector=new mn({type:"data",name:t.name??this.id??"vector",format:o,data:r,stride:s.stride,byteStride:s.byteStride,rowByteLength:s.rowByteLength,bufferLayout:s.bufferLayout}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw new Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;const n=this.gpuDataEvaluators.map(a=>a.evaluateSync(e,t)),s=n[0],r=n.map(Hf),o=t.format??this.format??s.format;return this._gpuVector=new mn({type:"data",name:t.name??this.id??"vector",format:o,data:r,stride:s.stride,byteStride:s.byteStride,rowByteLength:s.rowByteLength,bufferLayout:s.bufferLayout}),this._gpuVector}destroy(){if(this._ownsGPUDataEvaluators)for(const e of this.gpuDataEvaluators)e.destroy();this._gpuVector=void 0,this._destroyed=!0}toString(){return this.id??this.constructor.name}}function ZT(i){const e=i[0];for(const t of i.slice(1))if(t.type!==e.type||t.size!==e.size||t.normalized!==e.normalized||t.format!==e.format)throw new Error("GPUVectorEvaluator requires matching GPUData evaluator layouts")}function Hf(i){const[e,...t]=i.data;if(!e||t.length>0)throw new Error(`GPUVectorEvaluator requires one GPUData chunk for "${i.name}"`);return e}const KT={add:{arity:2,symbol:"arithmetic_add"},subtract:{arity:2,symbol:"arithmetic_subtract"},multiply:{arity:2,symbol:"arithmetic_multiply"},divide:{arity:2,symbol:"arithmetic_divide"},pow:{arity:2,symbol:"pow"},sqrt:{arity:1,symbol:"sqrt"},abs:{arity:1,symbol:"abs"},sin:{arity:1,symbol:"sin"},cos:{arity:1,symbol:"cos"},tan:{arity:1,symbol:"arithmetic_tan"},exp:{arity:1,symbol:"exp"},log:{arity:1,symbol:"log"}};function cl({elementWise:i,func:e,inputs:t,output:n,outputBuffer:s}){const r=Array.isArray(t)?t:Object.values(t);for(const p of r)if(!p.value)throw new Error(`${p} does not have CPU value`);const o=n.length,a=n.size,c=new n.ValueType(o*a);for(let p=0;p<o;p++){const m=r.map(b=>xe(b,p));if(i)for(let b=0;b<a;b++)c[p*a+b]=e.apply(null,m.map(v=>v[b]));else e.call(null,c.subarray(p*a,p*a+a),...m)}const l=n.ValueType.BYTES_PER_ELEMENT,u=n.offset/l,f=n.stride/l,d=a;let g=c;if(u!==0||f!==d){g=new n.ValueType(u+n.byteLength/l);for(let p=0;p<o;p++){const m=p*d,b=u+p*f,v=c.subarray(m,m+a);g.set(v,b),s.write(v,b*l)}}else s.write(c);return{success:!0,value:g}}function xe(i,e){const t=i.value,n=i.size,s=i.offset/i.ValueType.BYTES_PER_ELEMENT,r=i.stride/i.ValueType.BYTES_PER_ELEMENT,o=i.isConstant?0:e,a=s+o*r,c=t.slice(a,a+n);if(!i.normalized)return c;const l=new Float32Array(n);for(let u=0;u<n;u++)l[u]=QT(c[u],i.type);return l}function QT(i,e){switch(e){case"uint8":return i/255;case"uint16":return i/65535;case"uint32":return i/4294967295;case"sint8":return Math.max(i/127,-1);case"sint16":return Math.max(i/32767,-1);case"sint32":return Math.max(i/2147483647,-1);case"float32":return i;default:throw new Error(`Unsupported normalized source type ${e}`)}}const JT=({inputs:i,output:e,target:t})=>{for(const s of Object.values(i.namedInputs))if(!s.value)throw new Error(`${s} does not have CPU value`);const n=new e.ValueType(e.length*e.size);for(let s=0;s<e.length;s++){const r=Object.fromEntries(Object.entries(i.namedInputs).map(([o,a])=>[o,xe(a,s)]));for(let o=0;o<e.size;o++)n[s*e.size+o]=Jg(i.expression,r,o)}return t.write(n),{success:!0,value:n}};function Jg(i,e,t){switch(i.kind){case"input":{const n=e[i.name];return t<n.length?n[t]:n.length===1?n[0]:0}case"literal":return Array.isArray(i.value)?i.value[t]??0:i.value;case"call":{eL(i.op,i.args.length);const n=i.args.map(s=>Jg(s,e,t));switch(i.op){case"add":return n[0]+n[1];case"subtract":return n[0]-n[1];case"multiply":return n[0]*n[1];case"divide":return n[0]/n[1];case"pow":return Math.pow(n[0],n[1]);case"sqrt":return Math.sqrt(n[0]);case"abs":return Math.abs(n[0]);case"sin":return Math.sin(n[0]);case"cos":return Math.cos(n[0]);case"tan":return Math.tan(n[0]);case"exp":return Math.exp(n[0]);case"log":return Math.log(n[0]);default:{const s=i.op;throw new Error(`Unsupported arithmetic op ${s}`)}}}default:{const n=i;throw new Error(`Unsupported expression node ${n.kind}`)}}}function eL(i,e){const t=KT[i].arity;if(e!==t)throw new Error(`Arithmetic op '${i}' expects ${t} args, got ${e}`)}const tL=({inputs:i,output:e,target:t})=>{const{sourceValues:n}=i;if(!n.value)throw new Error(`${n} does not have CPU value`);const r=new e.ValueType(e.length*e.size);if(n.length===0)return{success:!1,error:new Error(`${n} is empty`)};for(let o=0;o<n.size;o++){const a=xe(n,0)[o],c=o*e.size,l=c+1;r[c]=a,r[l]=a;for(let u=1;u<n.length;u++){const f=xe(n,u)[o];f<r[c]&&(r[c]=f),f>r[l]&&(r[l]=f)}}return t.write(r),{success:!0,value:r}},iL=({inputs:i,output:e,target:t})=>cl({func:(n,s)=>{const r=n.length/2,o=new Float64Array(s.buffer);for(let a=0;a<r;a++){const c=o[a];n[a]=Math.fround(c),n[a+r]=c-n[a]}return n},inputs:i,output:e,outputBuffer:t}),nL=async({inputs:i,output:e,target:t})=>{const{ids:n,sourceValues:s}=i,r=n.value,o=s.value;if(!r)throw new Error(`${n} does not have CPU value`);if(!o)throw new Error(`${s} does not have CPU value`);const a=new e.ValueType(e.length*e.size),c=new Array(e.size).fill(0);for(let l=0;l<e.length;l++){const u=xe(n,l),f=Number(u[0]),d=sL(f,s.length)?xe(s,f):c;a.set(d,l*e.size)}return t.write(a),{success:!0,value:a}};function sL(i,e){return Number.isInteger(i)&&i>=0&&i<e}const rL=({inputs:i,output:e,target:t})=>cl({func:(n,...s)=>{let r=0;for(const o of s)n.set(o,r),r+=o.length},inputs:i,output:e,outputBuffer:t}),oL=({inputs:i,output:e,target:t})=>{const{x:n,y:s}=i,r=new e.ValueType(e.length);for(let o=0;o<e.length;o++){const a=xe(n,o),c=xe(s,o);let l=0;for(let u=0;u<n.size;u++)l+=a[u]*c[u];r[o]=l}return t.write(r),{success:!0,value:r}},aL=({inputs:i,output:e,target:t})=>{const{x:n,y:s}=i,r=new e.ValueType(e.length);for(let o=0;o<e.length;o++){const a=xe(n,o),c=xe(s,o);let l=1;for(let u=0;u<n.size;u++)if(a[u]!==c[u]){l=0;break}r[o]=l}return t.write(r),{success:!0,value:r}},cL=({inputs:i,output:e,target:t})=>{const{x:n}=i,s=new e.ValueType(e.length);for(let r=0;r<e.length;r++){const o=xe(n,r);let a=0;for(let c=0;c<n.size;c++)a+=o[c]*o[c];s[r]=Math.sqrt(a)}return t.write(s),{success:!0,value:s}},lL=async({inputs:i,output:e,target:t})=>{const{segments:n,vertexCount:s}=i,r=n.value;if(!r)throw new Error(`${n} does not have CPU value`);uL(r,n,s);const o=new e.ValueType(e.length*e.size);let a=0;for(let c=0;c<s;c++){for(;a+1<n.length&&r[tc(n,a+1)]<=c;)a++;const l=r[tc(n,a)],u=c*e.size;o[u]=a,o[u+1]=c-l}return t.write(o),{success:!0,value:o}};function uL(i,e,t){if(e.length<1)throw new Error("segmentedMap segments must contain at least one segment start");let n=0;for(let s=0;s<e.length;s++){const r=i[tc(e,s)];if(s===0&&r!==0)throw new Error(`segmentedMap segments must start at 0, got ${r}`);if(s>0&&r<n)throw new Error(`segmentedMap segments must be non-decreasing, got ${r} after ${n}`);n=r}if(n>t)throw new Error(`segmentedMap last segment start must be <= vertexCount, got ${n} > ${t}`)}function tc(i,e){return i.offset/i.ValueType.BYTES_PER_ELEMENT+e*(i.stride/i.ValueType.BYTES_PER_ELEMENT)}const fL=async({inputs:i,output:e,target:t})=>{const{condition:n,whenTrue:s,whenFalse:r}=i,o=new e.ValueType(e.length*e.size);for(let a=0;a<e.length;a++){const c=xe(n,a),l=xe(s,a),u=xe(r,a);for(let f=0;f<e.size;f++){const d=Do(c,n.size,f);o[a*e.size+f]=d!==0?Do(l,s.size,f):Do(u,r.size,f)}}return t.write(o),{success:!0,value:o}};function Do(i,e,t){return t<e?i[t]:e===1?i[0]:0}const dL=({inputs:i,output:e,target:t})=>{const n=new e.ValueType(e.length);for(let s=0;s<e.length;s++)n[s]=i.start+s*i.step;return t.write(n),{success:!0,value:n}},hL=({inputs:i,output:e,target:t})=>{const{columns:n}=i;return cl({func:(s,r)=>{for(let o=0;o<n.length;o++)s[o]=r[n[o]]},inputs:{x:i.x},output:e,outputBuffer:t})},gL=Object.freeze(Object.defineProperty({__proto__:null,arithmetic:JT,dot:oL,equalAll:aL,extent:tL,fround:iL,gather:nL,interleave:rL,length:cL,segmentedMap:lL,select:fL,sequence:dL,swizzle:hL},Symbol.toStringTag,{value:"Module"}));class pL{constructor(){h(this,"_modules",{cpu:gL})}add(e,t){const n=this._modules[e];if(typeof t.then=="function"){const r=Promise.all([Promise.resolve(n||{}),t]).then(([o,a])=>({...o,...a}));return this._modules[e]=r,r.then(o=>{this._modules[e]=o}).catch(o=>{E.error(`Failed to register ${e} backend: ${o}`)()}),r}if(n&&typeof n.then=="function"){const r=Promise.resolve(n).then(o=>({...o,...t})).then(o=>(this._modules[e]=o,o)).catch(o=>{throw E.error(`Failed to register ${e} backend: ${o}`)(),o});return this._modules[e]=r,r}const s={...n||{},...t};return this._modules[e]=s,Promise.resolve(s)}async get(e,t){let n=this._modules[e];if(!n)if(e==="webgl")n=this.add("webgl",er(()=>import("./webgl-DmsBBxC_.js"),__vite__mapDeps([0,1,2,3]),import.meta.url));else if(e==="webgpu")n=this.add("webgpu",er(()=>import("./webgpu-BzWlB_8U.js"),__vite__mapDeps([4,1,2,3]),import.meta.url));else throw new Error(`${e} backend not registered`);const r=(await n)[t];if(typeof r!="function")throw new Error(`${e} backend does not implement ${t}`);return r}getSync(e,t){const n=this._modules[e];if(!n)throw new Error(`${e} backend not registered`);if(typeof n.then=="function")throw new Error(`${e} backend is not loaded yet`);const r=n[t];if(typeof r!="function")throw new Error(`${e} backend does not implement ${t}`);return r}clear(){this._modules={}}}const ic=new pL;class mL{constructor(e){h(this,"inputs");h(this,"dependencies");this.inputs=e,this.dependencies=Array.from(e instanceof Array?e:Object.values(e)).filter(t=>t instanceof Q)}async execute(e,t){return await this._resolveDependencies(e),await this._executeWithHandler(await ic.get(this._getHandlerRegistry(e),this.name),t)}executeSync(e,t){this._resolveDependenciesSync(e);const n=this._executeWithHandler(ic.getSync(this._getHandlerRegistry(e),this.name),t);if(bL(n))throw new Error(`${this.name} returned a Promise in executeSync()`);return n}shouldExecuteOnCPU(){return this.output.length<=1&&Array.from(this.dependencies).every(e=>!!e.value)}_getHandlerRegistry(e){return this.shouldExecuteOnCPU()?"cpu":e.type}async _resolveDependencies(e){for(const n of this.dependencies)await n.evaluate(e);if(this._getHandlerRegistry(e)==="cpu"||e.type==="null")for(const n of this.dependencies)await n.ensureCPUValue()}_resolveDependenciesSync(e){for(const n of this.dependencies)n.evaluateSync(e);if(this._getHandlerRegistry(e)==="cpu"||e.type==="null")for(const n of this.dependencies)n.ensureCPUValueSync()}_executeWithHandler(e,t){return e({device:t.device,inputs:this.inputs,output:this.output,target:t})}}function bL(i){return typeof(i==null?void 0:i.then)=="function"}function yL(...i){let e=_L(i.map(t=>t.type));return e[0]!=="f"&&i.some(t=>t.normalized)&&(e="float32"),{isConstant:i.every(t=>t.isConstant),type:e,size:i.reduce((t,n)=>Math.max(t,n.size),0),length:i.reduce((t,n)=>Math.max(t,n.length),0)}}function _L(i){let e=0,t=0;for(const n of i){if(n[0]==="f")return"float32";const s=n.endsWith("8")?8:n.endsWith("6")?16:32;n[0]==="u"?e=Math.max(e,s):t=Math.max(t,s)}return e&&!t?`uint${e}`:t&&e<32?`sint${Math.max(t,e*2)}`:"float32"}class vL extends mL{constructor(t){super(t);h(this,"name","interleave");h(this,"output");const{isConstant:n,type:s,length:r}=yL(...t);this.output=new Q({isConstant:n,type:s,size:t.reduce((o,a)=>o+a.size,0),length:r,source:this})}toString(){return`_${this.inputs.join("_")}_`}}function wL(...i){if(i.length===0)throw new Error("interleave() requires at least one input");return i.length===1?Vf(i[0]):new vL(i.map(Vf)).output}function xL(i,e){const t=EL(e);for(const n of t)n.evaluateSync(i);return PL(t),e}function PL(i){const e=new Set(i.flatMap(TL)),t=new Set;for(const n of i)Ps(n,t);for(const n of t)n.evaluated&&!e.has(n.buffer)&&n.destroy()}function EL(i){const e=new Set;return nc(i,e,new Set),Array.from(e)}function nc(i,e,t){if(LL(i)){e.add(i);return}if(!(!i||typeof i!="object"||t.has(i))){if(t.add(i),Array.isArray(i)){for(const n of i)nc(n,e,t);return}if(SL(i))for(const n of Object.values(i))nc(n,e,t)}}function SL(i){const e=Object.getPrototypeOf(i);return e===Object.prototype||e===null}function Ps(i,e){if(i instanceof yi){for(const n of i.gpuDataEvaluators)Ps(n,e);return}const t=i.source;if(t){if(t instanceof Q){e.has(t)||(e.add(t),Ps(t,e));return}for(const n of t.dependencies)e.has(n)||(e.add(n),Ps(n,e))}}function TL(i){return i instanceof Q?[i.buffer]:i.gpuVector.data.map(e=>e.buffer instanceof Ve?e.buffer.buffer:e.buffer)}function LL(i){return i instanceof Q||i instanceof yi}const AL=65535;function CL(i,e){const t=RL(e),n=Math.max(1,Math.ceil(i)),s=Math.min(n,t),r=Math.min(Math.ceil(n/s),t),o=Math.ceil(n/s/r);if(o>t)throw new Error(`WebGPU dispatch requires ${n} workgroups, exceeding the 3D dispatch limit of ${t} per dimension`);return{x:s,y:r,z:o}}function ML(i,e="workgroupId"){return`((${e}.z * ${i.y}u + ${e}.y) * ${i.x}u + ${e}.x)`}function IL(i,e,t="workgroupId",n="localId"){return`(${ML(i,t)} * ${e}u + ${n}.x)`}function RL(i){return Number.isFinite(i)&&i>0?Math.floor(i):AL}function sc(i,e){switch(i){case"u32":return`${e}u`;case"f32":return Number.isInteger(e)?`${e}.0`:`${e}`;default:return`${e}`}}function iI(i,e){switch(i){case"uint32":return sc("u32",Math.trunc(e));case"sint32":return`${Math.trunc(e)}`;case"float32":return sc("f32",e);default:throw new Error(`WebGPU operations only support 32-bit output types, got ${i}`)}}function BL(i){switch(i){case"uint32":return"0u";case"sint32":return"0";case"float32":return"0.0";default:throw new Error(`WebGPU operations only support 32-bit output types, got ${i}`)}}function vt(i){switch(i){case"uint32":return"u32";case"sint32":return"i32";case"float32":return"f32";default:throw new Error(`WebGPU operations only support 32-bit storage types, got ${i}`)}}const $o=64,OL="GPGPU Operation Counts",kL="Computation Runs",DL=new xi;function $L({module:i,elementWise:e=!1,expression:t,inputs:n,output:s,operationType:r=s.type,outputBuffer:o}){if(!i.source)throw new Error(`WebGPU computation ${i.name} requires WGSL source`);const a=jL(n),c=a.map(([_,y])=>({name:_,input:y})),l=c.filter(({input:_})=>!_.isConstant).map((_,y)=>({..._,index:y})),u=vt(r),f=vt(s.type),d={TYPE:u,RESULT_LEN:s.size.toString()},g=CL(Math.ceil(s.length/$o),o.device.limits.maxComputeWorkgroupsPerDimension);for(const[_,y]of a)d[`${_.toUpperCase()}_LEN`]=y.size.toString();const p=`
${WL(i.source,d)}
${l.map(({name:_,input:y,index:w})=>FL(_,y,w)).join(`
`)}
${c.map(({name:_,input:y})=>NL(_,y,r)).join(`
`)}
${UL(s,l.length)}
${zL(s)}

@compute @workgroup_size(${$o}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${IL(g,$o)};
  if (rowIndex >= ${s.length}u) {
    return;
  }

${c.map(({name:_})=>`  let ${_} = read_${_}(rowIndex);`).join(`
`)}
  var result: array<${f}, ${s.size}>;
${GL(i.name,a,s,e,t)}
  write_result(rowIndex, result);
}
`,m=new Wa(o.device,{source:p,modules:i.dependencies,shaderAssembler:DL,shaderLayout:{bindings:[...l.map(({name:_},y)=>({name:_,type:"storage",group:0,location:y})),{name:"result",type:"storage",group:0,location:l.length}]}}),b=Object.fromEntries(l.map(({name:_,input:y})=>[_,y.buffer]));b.result=o,m.setBindings(b);const v=o.device.beginComputePass({});o.device.statsManager.getStats(OL).get(kL).incrementCount(),m.dispatch(v,g.x,g.y,g.z),v.end(),o.device.submit(),m.destroy()}function FL(i,e,t){if(e.isConstant)return"";const n=vt(e.type);return`@group(0) @binding(${t}) var<storage, read> ${i}: array<${n}>;`}function NL(i,e,t){const n=vt(t),s=e.type===t?"":n,r=e.stride/e.ValueType.BYTES_PER_ELEMENT,o=e.offset/e.ValueType.BYTES_PER_ELEMENT;return e.isConstant?`fn read_${i}(_rowIndex: u32) -> array<${n}, ${e.size}> {
  return array<${n}, ${e.size}>(${VL(e,s)});
}`:`fn read_${i}(rowIndex: u32) -> array<${n}, ${e.size}> {
  var value: array<${n}, ${e.size}>;
  let rowOffset = ${o}u + rowIndex * ${r}u;
${Array.from({length:e.size},(a,c)=>s?`  value[${c}] = ${s}(${i}[rowOffset + ${c}u]);`:`  value[${c}] = ${i}[rowOffset + ${c}u];`).join(`
`)}
  return value;
}`}function UL(i,e){const t=vt(i.type);return`@group(0) @binding(${e}) var<storage, read_write> result: array<${t}>;`}function zL(i){const e=i.stride/i.ValueType.BYTES_PER_ELEMENT,t=i.offset/i.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${vt(i.type)}, ${i.size}>) {
  let rowOffset = ${t}u + rowIndex * ${e}u;
${Array.from({length:i.size},(s,r)=>`  result[rowOffset + ${r}u] = value[${r}];`).join(`
`)}
}`}function GL(i,e,t,n,s){let r="";if(s)for(let o=0;o<t.size;o++)r+=`  result[${o}] = ${s(o)};
`;else if(n){const o=BL(t.type),a=vt(t.type);for(let c=0;c<t.size;c++){const l=e.map(([u,f])=>c<f.size?vt(f.type)===a?`${u}[${c}]`:`${a}(${u}[${c}])`:o);r+=`  result[${c}] = ${i}(${l.join(", ")});
`}}else r+=`result = ${i}(${e.map(([o])=>o).join(", ")});`;return r.trimEnd()}function jL(i){return Array.isArray(i)?i.map((e,t)=>[`x${t}`,e]):Object.entries(i)}function VL(i,e){const t=i.value;if(!t)throw new Error(`Constant input ${i} is missing CPU values`);return Array.from({length:i.size},(n,s)=>sc(e,t[s]??0)).join(", ")}function WL(i,e){for(const t in e)i=i.replaceAll(`{${t}}`,e[t]);return i}const HL=({inputs:i,output:e,target:t})=>{const n=i.map((c,l)=>[`x${l}`,c]);qL(t.device.limits,n);const s=n.map(([c,l])=>`${c}: array<{TYPE}, ${l.size}>`).join(", ");let r=0;const o=n.map(([c,l])=>{const u=Array.from({length:l.size},(f,d)=>`  out[${r+d}] = ${c}[${d}];`).join(`
`);return r+=l.size,u}).join(`
`),a=`fn interleave(${s}) -> array<{TYPE}, {RESULT_LEN}> {
  var out: array<{TYPE}, {RESULT_LEN}>;
${o}
  return out;
}
`;return $L({module:{name:"interleave",source:a},inputs:i,output:e,outputBuffer:t}),{success:!0}};function qL(i,e){const n=e.filter(([,s])=>!s.isConstant).length+1;if(n>i.maxStorageBuffersPerShaderStage)throw new Error(`interleave() requires ${n} storage buffers, exceeding device limit ${i.maxStorageBuffersPerShaderStage}`);if(n>i.maxBindingsPerBindGroup)throw new Error(`interleave() requires ${n} bindings, exceeding bind group limit ${i.maxBindingsPerBindGroup}`)}class YL{constructor(e,{id:t,isTransitionAttribute:n}){this.packedBuffers={},this.device=e,this.id=t,this.isTransitionAttribute=n,this.device.type==="webgpu"&&ic.add("webgpu",{interleave:HL})}hasGroups(e){return this.device.type==="webgpu"&&Object.values(e).some(t=>!!t.settings.bufferGroup)}finalize(){for(const e of Object.values(this.packedBuffers))e.packed.destroy();this.packedBuffers={}}getBufferLayouts(e,t){const n=this._getPackedGroups(e,t,{requireValues:!1,excludeAttributes:{}});return this._getBufferLayouts(e,n,t)}getBindings(e,t,n,s){const r=this._getPackedGroups(e,n,{requireValues:!0,excludeAttributes:s}),o={},a=new Set;for(const c of r.values()){const l=!this.packedBuffers[c.id]||c.attributes.some(u=>!!t[u.id]);o[c.id]=this._getPackedBuffer(c,l);for(const u of c.attributes)a.add(u.id)}return{bufferLayouts:this._getBufferLayouts(e,r,n).filter(c=>{var l;return!s[c.name]&&!((l=e[c.name])!=null&&l.settings.isIndexed)}),buffers:o,groupedAttributeIds:a}}_getPackedGroups(e,t,{requireValues:n,excludeAttributes:s}){const r=new Map;for(const a of Object.values(e)){const c=a.settings.bufferGroup;if(!c)continue;const l=r.get(c)||[];l.push(a),r.set(c,l)}const o=new Map;for(const[a,c]of r){const l=this._getPackedGroup(a,c,t,n,s);l&&o.set(a,l)}return o}_getPackedGroup(e,t,n,s,r){if(t.length<2)return null;const o=t.map(g=>g.getBufferLayout(n)),a=o[0].stepMode,c=Math.max(1,t[0].numInstances),l=s&&t.every(g=>g.isConstant);for(let g=0;g<t.length;g++){const p=t[g],m=p.getAccessor(),b=m.size*m.bytesPerElement;if(r[p.id]||p.settings.isIndexed||p.settings.noAlloc||p.doublePrecision||this.isTransitionAttribute(p.id)||o[g].stepMode!==a||p.numInstances!==t[0].numInstances||(m.offset||0)!==0||(m.vertexOffset||0)!==0||Xe(m)!==b||s&&(p.isConstant?!p.getConstantValue()||p.getConstantValue().byteLength<b:!ArrayBuffer.isView(p.value)||p.value.byteLength<c*b))return null}const u={},f=[];let d=0;for(let g=0;g<t.length;g++){const p=t[g];d=qf(d),u[p.id]=d;for(const m of o[g].attributes||[])f.push({...m,byteOffset:d+(m.byteOffset||0)});d+=Xe(p.getAccessor())}return d=qf(d),{id:e,attributes:t,byteStride:d,byteOffsets:u,rowCount:c,layout:{name:e,byteStride:l?0:d,stepMode:a,attributes:f}}}_getBufferLayouts(e,t,n){const s=[],r=new Set,o=new Set;for(const a of t.values())for(const c of a.attributes)o.add(c.id);for(const a of Object.values(e)){const c=a.settings.bufferGroup,l=c&&t.get(c);l&&o.has(a.id)?r.has(l.id)||(s.push(l.layout),r.add(l.id)):s.push(a.getBufferLayout(n))}return s}_getPackedBuffer(e,t){const n=JSON.stringify({byteStride:e.layout.byteStride,attributes:e.layout.attributes}),s=this.packedBuffers[e.id];if((!s||s.layoutKey!==n)&&(t=!0),t){s&&(s.packed.destroy(),delete this.packedBuffers[e.id]);const r=this._interleavePackedGroup(e);return this.packedBuffers[e.id]={packed:r,layoutKey:n},r.buffer}if(!s)throw new Error(`Attribute buffer group ${e.id} has no packed buffer`);return s.packed.buffer}_interleavePackedGroup(e){const t=e.attributes.map(s=>this._getInterleaveInput(e,s)),n=wL(...t);return xL(this.device,n),n}_getInterleaveInput(e,t){const n=Xe(t.getAccessor()),s=e.byteOffsets[t.id];if(Ki(`${e.id}.${t.id} rowByteLength`,n),Ki(`${e.id}.${t.id} groupByteOffset`,s),t.isConstant){const c=t.getConstantValue();if(!c)throw new Error(`Attribute group ${e.id} is missing constant value ${t.id}`);return Ki(`${e.id}.${t.id} constant byteOffset`,c.byteOffset),new Q({id:t.id,type:"uint32",size:n/4,isConstant:!0,value:new Uint32Array(c.buffer,c.byteOffset,n/Uint32Array.BYTES_PER_ELEMENT)})}const r=t.getBuffer(),o=t.byteOffset,a=t.getAccessor().stride||n;if(Ki(`${e.id}.${t.id} byteOffset`,o),Ki(`${e.id}.${t.id} stride`,a),!r)throw new Error(`Attribute group ${e.id} cannot interleave missing buffer ${t.id}`);return new Q({id:t.id,type:"uint32",size:n/4,offset:o,stride:a,length:e.rowCount,buffer:r})}}function qf(i){return Math.ceil(i/4)*4}function Ki(i,e){if(e%4!==0)throw new Error(`Attribute buffer groups require 32-bit alignment: ${i}=${e}`)}function Fo(i){const{source:e,target:t,start:n=0,size:s,getData:r}=i,o=i.end||t.length,a=e.length,c=o-n;if(a>c){t.set(e.subarray(0,c),n);return}if(t.set(e,n),!r)return;let l=a;for(;l<c;){const u=r(l,e);for(let f=0;f<s;f++)t[n+l]=u[f]||0,l++}}function XL({source:i,target:e,size:t,getData:n,sourceStartIndices:s,targetStartIndices:r}){if(!s||!r)return Fo({source:i,target:e,size:t,getData:n}),e;let o=0,a=0;const c=n&&((u,f)=>n(u+a,f)),l=Math.min(s.length,r.length);for(let u=1;u<l;u++){const f=s[u]*t,d=r[u]*t;Fo({source:i.subarray(o,f),target:e,start:a,end:d,size:t,getData:c}),o=f,a=d}return a<e.length&&Fo({source:[],target:e,start:a,size:t,getData:c}),e}function ZL(i){const{device:e,settings:t,value:n}=i,s=new Hg(e,t);return s.setData({value:n instanceof Float64Array?new Float64Array(0):new Float32Array(0),normalized:t.normalized}),s}function ep(i){switch(i){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw new Error(`No defined attribute type for size "${i}"`)}}function tp(i){switch(i){case 1:return"float32";case 2:return"float32x2";case 3:return"float32x3";case 4:return"float32x4";default:throw new Error("invalid type size")}}function ip(i){i.push(i.shift())}function KL(i,e){const{settings:t,value:n,size:s}=i,r=i.isDoublePrecisionBuffer?2:1;let o=0;const{shaderAttributes:a}=i.settings;if(a)for(const c of Object.values(a))o=Math.max(o,c.vertexOffset??0);return(t.noAlloc?n.length:(e+o)*s)*r}function np({device:i,source:e,target:t}){return(!t||t.byteLength<e.byteLength)&&(t==null||t.destroy(),t=i.createBuffer({byteLength:e.byteLength,usage:e.usage})),t}function sp({device:i,buffer:e,attribute:t,fromLength:n,toLength:s,fromStartIndices:r,getData:o=a=>a}){const a=t.isDoublePrecisionBuffer?2:1,c=t.size*a,l=t.byteOffset,u=t.settings.bytesPerElement<4?l/t.settings.bytesPerElement*4:l,f=t.startIndices,d=r&&f,g=t.isConstant;if(!d&&e&&n>=s)return e;const p=t.value instanceof Float64Array?Float32Array:t.value.constructor,m=g?t.value:new p(t.getBuffer().readSyncWebGL(l,s*p.BYTES_PER_ELEMENT).buffer);if(t.settings.normalized&&!g){const y=o;o=(w,x)=>t.normalizeConstant(y(w,x))}const b=g?(y,w)=>o(m,w):(y,w)=>o(m.subarray(y,y+c),w),v=e?new Float32Array(e.readSyncWebGL(u,n*4).buffer):new Float32Array(0),_=new Float32Array(s);return XL({source:v,target:_,sourceStartIndices:r,targetStartIndices:f,size:c,getData:b}),(!e||e.byteLength<_.byteLength+u)&&(e==null||e.destroy(),e=i.createBuffer({byteLength:_.byteLength+u,usage:35050})),e.write(_,u),e}class rp{constructor({device:e,attribute:t,timeline:n}){this.buffers=[],this.currentLength=0,this.device=e,this.transition=new kr(n),this.attribute=t,this.attributeInTransition=ZL(t),this.currentStartIndices=t.startIndices}get inProgress(){return this.transition.inProgress}start(e,t,n=1/0){this.settings=e,this.currentStartIndices=this.attribute.startIndices,this.currentLength=KL(this.attribute,t),this.transition.start({...e,duration:n})}update(){const e=this.transition.update();return e&&this.onUpdate(),e}setBuffer(e){const{stride:t}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:e,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:t})}cancel(){this.transition.cancel()}delete(){this.cancel();for(const e of this.buffers)e.destroy();this.buffers.length=0}}class QL extends rp{constructor({device:e,attribute:t,timeline:n}){super({device:e,attribute:t,timeline:n}),this.type="interpolation",this.hasUpdated=!1,this.transform=iA(e,t)}start(e,t){const n=this.currentLength,s=this.currentStartIndices;if(super.start(e,t,e.duration),e.duration<=0){this.transition.cancel();return}const{buffers:r,attribute:o}=this;this.hasUpdated&&ip(r),this.hasUpdated=!1,r[0]=sp({device:this.device,buffer:r[0],attribute:o,fromLength:n,toLength:this.currentLength,fromStartIndices:s,getData:e.enter}),r[1]=np({device:this.device,source:r[0],target:r[1]}),this.setBuffer(r[1]);const{transform:a}=this,c=a.model;let l=Math.floor(this.currentLength/o.size);op(o)&&(l/=2),c.setVertexCount(l),o.isConstant?(c.setAttributes({aFrom:r[0]}),c.setConstantAttributes({aTo:o.value})):c.setAttributes({aFrom:r[0],aTo:o.getBuffer()}),a.transformFeedback.setBuffers({vCurrent:r[1]})}onUpdate(){const{duration:e,easing:t}=this.settings,{time:n}=this.transition;let s=n/e;t&&(s=t(s));const{model:r}=this.transform,o={time:s};r.shaderInputs.setProps({interpolation:o}),this.transform.run({discard:!0}),this.hasUpdated=!0}delete(){super.delete(),this.transform.destroy()}}const JL=`layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,Yf={name:"interpolation",vs:JL,uniformTypes:{time:"f32"}},eA=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,tA=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aFrom64Low;
in ATTRIBUTE_TYPE aTo;
in ATTRIBUTE_TYPE aTo64Low;
out ATTRIBUTE_TYPE vCurrent;
out ATTRIBUTE_TYPE vCurrent64Low;

vec2 mix_fp64(vec2 a, vec2 b, float x) {
  vec2 range = sub_fp64(b, a);
  return sum_fp64(a, mul_fp64(range, vec2(x, 0.0)));
}

void main(void) {
  for (int i=0; i<ATTRIBUTE_SIZE; i++) {
    vec2 value = mix_fp64(vec2(aFrom[i], aFrom64Low[i]), vec2(aTo[i], aTo64Low[i]), interpolation.time);
    vCurrent[i] = value.x;
    vCurrent64Low[i] = value.y;
  }
  gl_Position = vec4(0.0);
}
`;function op(i){return i.isDoublePrecisionBuffer}function iA(i,e){const t=e.size,n=ep(t),s=tp(t),r=e.getBufferLayout();return op(e)?new Bn(i,{vs:tA,bufferLayout:[{name:"aFrom",byteStride:8*t,attributes:[{attribute:"aFrom",format:s,byteOffset:0},{attribute:"aFrom64Low",format:s,byteOffset:4*t}]},{name:"aTo",byteStride:8*t,attributes:[{attribute:"aTo",format:s,byteOffset:0},{attribute:"aTo64Low",format:s,byteOffset:4*t}]}],modules:[Yx,Yf],defines:{ATTRIBUTE_TYPE:n,ATTRIBUTE_SIZE:t},moduleSettings:{},varyings:["vCurrent","vCurrent64Low"],bufferMode:35980,disableWarnings:!0}):new Bn(i,{vs:eA,bufferLayout:[{name:"aFrom",format:s},{name:"aTo",format:r.attributes[0].format}],modules:[Yf],defines:{ATTRIBUTE_TYPE:n},varyings:["vCurrent"],disableWarnings:!0})}class nA extends rp{constructor({device:e,attribute:t,timeline:n}){super({device:e,attribute:t,timeline:n}),this.type="spring",this.texture=lA(e),this.framebuffer=uA(e,this.texture),this.transform=cA(e,t)}start(e,t){const n=this.currentLength,s=this.currentStartIndices;super.start(e,t);const{buffers:r,attribute:o}=this;for(let c=0;c<2;c++)r[c]=sp({device:this.device,buffer:r[c],attribute:o,fromLength:n,toLength:this.currentLength,fromStartIndices:s,getData:e.enter});r[2]=np({device:this.device,source:r[0],target:r[2]}),this.setBuffer(r[1]);const{model:a}=this.transform;a.setVertexCount(Math.floor(this.currentLength/o.size)),o.isConstant?a.setConstantAttributes({aTo:o.value}):a.setAttributes({aTo:o.getBuffer()})}onUpdate(){const{buffers:e,transform:t,framebuffer:n,transition:s}=this,r=this.settings;t.model.setAttributes({aPrev:e[0],aCur:e[1]}),t.transformFeedback.setBuffers({vNext:e[2]});const o={stiffness:r.stiffness,damping:r.damping};t.model.shaderInputs.setProps({spring:o}),t.run({framebuffer:n,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),ip(e),this.setBuffer(e[1]),this.device.readPixelsToArrayWebGL(n)[0]>0||s.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}}const sA=`layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,rA={name:"spring",vs:sA,uniformTypes:{damping:"f32",stiffness:"f32"}},oA=`#version 300 es
#define SHADER_NAME spring-transition-vertex-shader

#define EPSILON 0.00001

in ATTRIBUTE_TYPE aPrev;
in ATTRIBUTE_TYPE aCur;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vNext;
out float vIsTransitioningFlag;

ATTRIBUTE_TYPE getNextValue(ATTRIBUTE_TYPE cur, ATTRIBUTE_TYPE prev, ATTRIBUTE_TYPE dest) {
  ATTRIBUTE_TYPE velocity = cur - prev;
  ATTRIBUTE_TYPE delta = dest - cur;
  ATTRIBUTE_TYPE force = delta * spring.stiffness;
  ATTRIBUTE_TYPE resistance = velocity * spring.damping;
  return force - resistance + velocity + cur;
}

void main(void) {
  bool isTransitioning = length(aCur - aPrev) > EPSILON || length(aTo - aCur) > EPSILON;
  vIsTransitioningFlag = isTransitioning ? 1.0 : 0.0;

  vNext = getNextValue(aCur, aPrev, aTo);
  gl_Position = vec4(0, 0, 0, 1);
  gl_PointSize = 100.0;
}
`,aA=`#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`;function cA(i,e){const t=ep(e.size),n=tp(e.size);return new Bn(i,{vs:oA,fs:aA,bufferLayout:[{name:"aPrev",format:n},{name:"aCur",format:n},{name:"aTo",format:e.getBufferLayout().attributes[0].format}],varyings:["vNext"],modules:[rA],defines:{ATTRIBUTE_TYPE:t},parameters:{depthCompare:"always",blendColorOperation:"max",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})}function lA(i){return i.createTexture({data:new Uint8Array(4),format:"rgba8unorm",width:1,height:1})}function uA(i,e){return i.createFramebuffer({id:"spring-transition-is-transitioning-framebuffer",width:1,height:1,colorAttachments:[e]})}const fA={interpolation:QL,spring:nA};class dA{constructor(e,{id:t,timeline:n}){if(!e)throw new Error("AttributeTransitionManager is constructed without device");this.id=t,this.device=e,this.timeline=n,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(const e in this.transitions)this._removeTransition(e)}update({attributes:e,transitions:t,numInstances:n}){this.numInstances=n||1;for(const s in e){const r=e[s],o=r.getTransitionSetting(t);o&&this._updateAttribute(s,r,o)}for(const s in this.transitions){const r=e[s];(!r||!r.getTransitionSetting(t))&&this._removeTransition(s)}}hasAttribute(e){const t=this.transitions[e];return t&&t.inProgress}getAttributes(){const e={};for(const t in this.transitions){const n=this.transitions[t];n.inProgress&&(e[t]=n.attributeInTransition)}return e}run(){if(this.numInstances===0)return!1;for(const t in this.transitions)this.transitions[t].update()&&(this.needsRedraw=!0);const e=this.needsRedraw;return this.needsRedraw=!1,e}_removeTransition(e){this.transitions[e].delete(),delete this.transitions[e]}_updateAttribute(e,t,n){const s=this.transitions[e];let r=!s||s.type!==n.type;if(r){s&&this._removeTransition(e);const o=fA[n.type];o?this.transitions[e]=new o({attribute:t,timeline:this.timeline,device:this.device}):(q.error(`unsupported transition type '${n.type}'`)(),r=!1)}(r||t.needsRedraw())&&(this.needsRedraw=!0,this.transitions[e].start(n,this.numInstances))}}const Xf="attributeManager.invalidate",hA="attributeManager.updateStart",gA="attributeManager.updateEnd",pA="attribute.updateStart",mA="attribute.allocate",bA="attribute.updateEnd";class ll{constructor(e,{id:t="attribute-manager",stats:n,timeline:s}={}){this.mergeBoundsMemoized=zn(BE),this.id=t,this.device=e,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=n,this.attributeTransitionManager=new dA(e,{id:`${t}-transitions`,timeline:s}),this.attributeBufferGroups=e.type==="webgpu"?new YL(e,{id:t,isTransitionAttribute:r=>this.attributeTransitionManager.hasAttribute(r)}):null,Object.seal(this)}finalize(){var e;(e=this.attributeBufferGroups)==null||e.finalize();for(const t in this.attributes)this.attributes[t].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(e={clearRedrawFlags:!1}){const t=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!e.clearRedrawFlags,t&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(e){this._add(e)}addInstanced(e){this._add(e,{stepMode:"instance"})}remove(e){for(const t of e)this.attributes[t]!==void 0&&(this.attributes[t].delete(),delete this.attributes[t])}invalidate(e,t){const n=this._invalidateTrigger(e,t);pe(Xf,this,e,n)}invalidateAll(e){for(const t in this.attributes)this.attributes[t].setNeedsUpdate(t,e);pe(Xf,this,"all")}update({data:e,numInstances:t,startIndices:n=null,transitions:s,props:r={},buffers:o={},context:a={}}){let c=!1;pe(hA,this),this.stats&&this.stats.get("Update Attributes").timeStart();for(const l in this.attributes){const u=this.attributes[l],f=u.settings.accessor;u.startIndices=n,u.numInstances=t,r[l]&&q.removed(`props.${l}`,`data.attributes.${l}`)(),u.setExternalBuffer(o[l])||u.setBinaryValue(typeof f=="string"?o[f]:void 0,e.startIndices)||typeof f=="string"&&!o[f]&&u.setConstantValue(a,r[f])||u.needsUpdate()&&(c=!0,this._updateAttribute({attribute:u,numInstances:t,data:e,props:r,context:a})),this.needsRedraw=this.needsRedraw||u.needsRedraw()}c&&pe(gA,this,t),this.stats&&(this.stats.get("Update Attributes").timeEnd(),c&&this.stats.get("Attributes updated").incrementCount()),this.attributeTransitionManager.update({attributes:this.attributes,numInstances:t,transitions:s})}updateTransition(){const{attributeTransitionManager:e}=this,t=e.run();return this.needsRedraw=this.needsRedraw||t,t}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getBounds(e){const t=e.map(n=>{var s;return(s=this.attributes[n])==null?void 0:s.getBounds()});return this.mergeBoundsMemoized(t)}getChangedAttributes(e={clearChangedFlags:!1}){const{attributes:t,attributeTransitionManager:n}=this,s={...n.getAttributes()};for(const r in t){const o=t[r];o.needsRedraw(e)&&!n.hasAttribute(r)&&(s[r]=o)}return s}getBufferLayouts(e){return this.hasBufferGroups()?this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),e):Object.values(this.getAttributes()).map(t=>t.getBufferLayout(e))}hasBufferGroups(){var e;return!!((e=this.attributeBufferGroups)!=null&&e.hasGroups(this.attributes))}getBufferGroupBindings(e,t,n={}){return this.attributeBufferGroups?this.attributeBufferGroups.getBindings(this.getAttributes(),e,t,n):{bufferLayouts:this.getBufferLayouts(t),buffers:{},groupedAttributeIds:new Set}}_add(e,t){for(const n in e){const s=e[n],r={...s,id:n,size:s.isIndexed&&1||s.size||1,...t};this.attributes[n]=new Hg(this.device,r)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){const e={};for(const t in this.attributes)this.attributes[t].getUpdateTriggers().forEach(s=>{e[s]||(e[s]=[]),e[s].push(t)});this.updateTriggers=e}_invalidateTrigger(e,t){const{attributes:n,updateTriggers:s}=this,r=s[e];return r&&r.forEach(o=>{const a=n[o];a&&a.setNeedsUpdate(a.id,t)}),r}_updateAttribute(e){const{attribute:t,numInstances:n}=e;if(pe(pA,t),t.constant){t.setConstantValue(e.context,t.value);return}t.allocate(n)&&pe(mA,t,n),t.updateBuffer(e)&&(this.needsRedraw=!0,pe(bA,t,n))}}class yA extends kr{get value(){return this._value}_onUpdate(){const{time:e,settings:{fromValue:t,toValue:n,duration:s,easing:r}}=this,o=r(e/s);this._value=js(t,n,o)}}const Zf=1e-5;function Kf(i,e,t,n,s){const r=e-i,a=(t-e)*s,c=-r*n;return a+c+r+e}function _A(i,e,t,n,s){if(Array.isArray(t)){const r=[];for(let o=0;o<t.length;o++)r[o]=Kf(i[o],e[o],t[o],n,s);return r}return Kf(i,e,t,n,s)}function Qf(i,e){if(Array.isArray(i)){let t=0;for(let n=0;n<i.length;n++){const s=i[n]-e[n];t+=s*s}return Math.sqrt(t)}return Math.abs(i-e)}class vA extends kr{get value(){return this._currValue}_onUpdate(){const{fromValue:e,toValue:t,damping:n,stiffness:s}=this.settings,{_prevValue:r=e,_currValue:o=e}=this;let a=_A(r,o,t,n,s);const c=Qf(a,t),l=Qf(a,o);c<Zf&&l<Zf&&(a=t,this.end()),this._prevValue=o,this._currValue=a}}const wA={interpolation:yA,spring:vA};class xA{constructor(e){this.transitions=new Map,this.timeline=e}get active(){return this.transitions.size>0}add(e,t,n,s){const{transitions:r}=this;if(r.has(e)){const c=r.get(e),{value:l=c.settings.fromValue}=c;t=l,this.remove(e)}if(s=Wg(s),!s)return;const o=wA[s.type];if(!o){q.error(`unsupported transition type '${s.type}'`)();return}const a=new o(this.timeline);a.start({...s,fromValue:t,toValue:n}),r.set(e,a)}remove(e){const{transitions:t}=this;t.has(e)&&(t.get(e).cancel(),t.delete(e))}update(){const e={};for(const[t,n]of this.transitions)n.update(),e[t]=n.value,n.inProgress||this.remove(t);return e}clear(){for(const e of this.transitions.keys())this.remove(e)}}function PA(i){const e=i[pt];for(const t in e){const n=e[t],{validate:s}=n;if(s&&!s(i[t],n))throw new Error(`Invalid prop ${t}: ${i[t]}`)}}function EA(i,e){const t=ul({newProps:i,oldProps:e,propTypes:i[pt],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),n=TA(i,e);let s=!1;return n||(s=LA(i,e)),{dataChanged:n,propsChanged:t,updateTriggersChanged:s,extensionsChanged:AA(i,e),transitionsChanged:SA(i,e)}}function SA(i,e){if(!i.transitions)return!1;const t={},n=i[pt];let s=!1;for(const r in i.transitions){const o=n[r],a=o&&o.type;(a==="number"||a==="color"||a==="array")&&rc(i[r],e[r],o)&&(t[r]=!0,s=!0)}return s?t:!1}function ul({newProps:i,oldProps:e,ignoreProps:t={},propTypes:n={},triggerName:s="props"}){if(e===i)return!1;if(typeof i!="object"||i===null)return`${s} changed shallowly`;if(typeof e!="object"||e===null)return`${s} changed shallowly`;for(const r of Object.keys(i))if(!(r in t)){if(!(r in e))return`${s}.${r} added`;const o=rc(i[r],e[r],n[r]);if(o)return`${s}.${r} ${o}`}for(const r of Object.keys(e))if(!(r in t)){if(!(r in i))return`${s}.${r} dropped`;if(!Object.hasOwnProperty.call(i,r)){const o=rc(i[r],e[r],n[r]);if(o)return`${s}.${r} ${o}`}}return!1}function rc(i,e,t){let n=t&&t.equal;return n&&!n(i,e,t)||!n&&(n=i&&e&&i.equals,n&&!n.call(i,e))?"changed deeply":!n&&e!==i?"changed shallowly":null}function TA(i,e){if(e===null)return"oldProps is null, initial diff";let t=!1;const{dataComparator:n,_dataDiff:s}=i;return n?n(i.data,e.data)||(t="Data comparator detected a change"):i.data!==e.data&&(t="A new data container was supplied"),t&&s&&(t=s(i.data,e.data)||t),t}function LA(i,e){if(e===null)return{all:!0};if("all"in i.updateTriggers&&Jf(i,e,"all"))return{all:!0};const t={};let n=!1;for(const s in i.updateTriggers)s!=="all"&&Jf(i,e,s)&&(t[s]=!0,n=!0);return n?t:!1}function AA(i,e){if(e===null)return!0;const t=e.extensions,{extensions:n}=i;if(n===t)return!1;if(!t||!n||n.length!==t.length)return!0;for(let s=0;s<n.length;s++)if(!n[s].equals(t[s]))return!0;return!1}function Jf(i,e,t){let n=i.updateTriggers[t];n=n??{};let s=e.updateTriggers[t];return s=s??{},ul({oldProps:s,newProps:n,triggerName:t})}const CA="count(): argument not an object",MA="count(): argument not a container";function IA(i){if(!BA(i))throw new Error(CA);if(typeof i.count=="function")return i.count();if(Number.isFinite(i.size))return i.size;if(Number.isFinite(i.length))return i.length;if(RA(i))return Object.keys(i).length;throw new Error(MA)}function RA(i){return i!==null&&typeof i=="object"&&i.constructor===Object}function BA(i){return i!==null&&typeof i=="object"}function ed(i,e){if(!e)return i;const t={...i,...e};if("defines"in e&&(t.defines={...i.defines,...e.defines}),"modules"in e&&(t.modules=(i.modules||[]).concat(e.modules),e.modules.some(n=>n.name==="project64"))){const n=t.modules.findIndex(s=>s.name==="project32");n>=0&&t.modules.splice(n,1)}if("inject"in e)if(!i.inject)t.inject=e.inject;else{const n={...i.inject};for(const s in e.inject)n[s]=(n[s]||"")+e.inject[s];t.inject=n}return t}const OA={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},oc={};function kA(i,e,t,n){if(t instanceof ue)return t;t.constructor&&t.constructor.name!=="Object"&&(t={data:t});let s=null;t.compressed&&(s={minFilter:"linear",mipmapFilter:t.data.length>1?"nearest":"linear"});const{width:r,height:o}=t.data,a=e.createTexture({...t,sampler:{...OA,...s,...n},mipLevels:e.getMipLevelCount(r,o)});return e.type==="webgl"?a.generateMipmapsWebGL():e.type==="webgpu"&&e.generateMipmapsWebGPU(a),oc[a.id]=i,a}function DA(i,e){!e||!(e instanceof ue)||oc[e.id]===i&&(e.delete(),delete oc[e.id])}const $A={boolean:{validate(i,e){return!0},equal(i,e,t){return!!i==!!e}},number:{validate(i,e){return Number.isFinite(i)&&(!("max"in e)||i<=e.max)&&(!("min"in e)||i>=e.min)}},color:{validate(i,e){return e.optional&&!i||ac(i)&&(i.length===3||i.length===4)},equal(i,e,t){return ve(i,e,1)}},accessor:{validate(i,e){const t=nr(i);return t==="function"||t===nr(e.value)},equal(i,e,t){return typeof e=="function"?!0:ve(i,e,1)}},array:{validate(i,e){return e.optional&&!i||ac(i)},equal(i,e,t){const{compare:n}=t,s=Number.isInteger(n)?n:n?1:0;return n?ve(i,e,s):i===e}},object:{equal(i,e,t){if(t.ignore)return!0;const{compare:n}=t,s=Number.isInteger(n)?n:n?1:0;return n?ve(i,e,s):i===e}},function:{validate(i,e){return e.optional&&!i||typeof i=="function"},equal(i,e,t){return!t.compare&&t.ignore!==!1||i===e}},data:{transform:(i,e,t)=>{if(!i)return i;const{dataTransform:n}=t.props;return n?n(i):typeof i.shape=="string"&&i.shape.endsWith("-table")&&Array.isArray(i.data)?i.data:i}},image:{transform:(i,e,t)=>{const n=t.context;return!n||!n.device?null:kA(t.id,n.device,i,{...e.parameters,...t.props.textureParameters})},release:(i,e,t)=>{DA(t.id,i)}}};function FA(i){const e={},t={},n={};for(const[s,r]of Object.entries(i)){const o=r==null?void 0:r.deprecatedFor;if(o)n[s]=Array.isArray(o)?o:[o];else{const a=NA(s,r);e[s]=a,t[s]=a.value}}return{propTypes:e,defaultProps:t,deprecatedProps:n}}function NA(i,e){switch(nr(e)){case"object":return Qi(i,e);case"array":return Qi(i,{type:"array",value:e,compare:!1});case"boolean":return Qi(i,{type:"boolean",value:e});case"number":return Qi(i,{type:"number",value:e});case"function":return Qi(i,{type:"function",value:e,compare:!0});default:return{name:i,type:"unknown",value:e}}}function Qi(i,e){return"type"in e?{name:i,...$A[e.type],...e}:"value"in e?{name:i,type:nr(e.value),...e}:{name:i,type:"object",value:e}}function ac(i){return Array.isArray(i)||ArrayBuffer.isView(i)}function nr(i){return ac(i)?"array":i===null?"null":typeof i}function UA(i,e){let t;for(let r=e.length-1;r>=0;r--){const o=e[r];"extensions"in o&&(t=o.extensions)}const n=cc(i.constructor,t),s=Object.create(n);s[Qs]=i,s[Ut]={},s[ht]={};for(let r=0;r<e.length;++r){const o=e[r];for(const a in o)s[a]=o[a]}return Object.freeze(s),s}const zA="_mergedDefaultProps";function cc(i,e){if(!(i instanceof $r.constructor))return{};let t=zA;if(e)for(const s of e){const r=s.constructor;r&&(t+=`:${r.extensionName||r.name}`)}const n=ap(i,t);return n||(i[t]=GA(i,e||[]))}function GA(i,e){if(!i.prototype)return null;const n=Object.getPrototypeOf(i),s=cc(n),r=ap(i,"defaultProps")||{},o=FA(r),a=Object.assign(Object.create(null),s,o.defaultProps),c=Object.assign(Object.create(null),s==null?void 0:s[pt],o.propTypes),l=Object.assign(Object.create(null),s==null?void 0:s[xo],o.deprecatedProps);for(const u of e){const f=cc(u.constructor);f&&(Object.assign(a,f),Object.assign(c,f[pt]),Object.assign(l,f[xo]))}return jA(a,i),WA(a,c),VA(a,l),a[pt]=c,a[xo]=l,e.length===0&&!fl(i,"_propTypes")&&(i._propTypes=c),a}function jA(i,e){const t=qA(e);Object.defineProperties(i,{id:{writable:!0,value:t}})}function VA(i,e){for(const t in e)Object.defineProperty(i,t,{enumerable:!1,set(n){const s=`${this.id}: ${t}`;for(const r of e[t])fl(this,r)||(this[r]=n);q.deprecated(s,e[t].join("/"))()}})}function WA(i,e){const t={},n={};for(const s in e){const r=e[s],{name:o,value:a}=r;r.async&&(t[o]=a,n[o]=HA(o))}i[mi]=t,i[Ut]={},Object.defineProperties(i,n)}function HA(i){return{enumerable:!0,set(e){typeof e=="string"||e instanceof Promise||jg(e)?this[Ut][i]=e:this[ht][i]=e},get(){if(this[ht]){if(i in this[ht])return this[ht][i]||this[mi][i];if(i in this[Ut]){const e=this[Qs]&&this[Qs].internalState;if(e&&e.hasAsyncProp(i))return e.getAsyncProp(i)||this[mi][i]}}return this[mi][i]}}}function fl(i,e){return Object.prototype.hasOwnProperty.call(i,e)}function ap(i,e){return fl(i,e)&&i[e]}function qA(i){const e=i.componentName;return e||q.warn(`${i.name}.componentName not specified`)(),e||i.name}let YA=0;class $r{constructor(...e){this.props=UA(this,e),this.id=this.props.id,this.count=YA++}clone(e){const{props:t}=this,n={};for(const s in t[mi])s in t[ht]?n[s]=t[ht][s]:s in t[Ut]&&(n[s]=t[Ut][s]);return new this.constructor({...t,...n,...e})}}$r.componentName="Component";$r.defaultProps={};const XA=Object.freeze({});class ZA{constructor(e){this.component=e,this.asyncProps={},this.onAsyncPropUpdated=()=>{},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(const e in this.asyncProps){const t=this.asyncProps[e];t&&t.type&&t.type.release&&t.type.release(t.resolvedValue,t.type,this.component)}this.asyncProps={},this.component=null,this.resetOldProps()}getOldProps(){return this.oldAsyncProps||this.oldProps||XA}resetOldProps(){this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(e){return e in this.asyncProps}getAsyncProp(e){const t=this.asyncProps[e];return t&&t.resolvedValue}isAsyncPropLoading(e){if(e){const t=this.asyncProps[e];return!!(t&&t.pendingLoadCount>0&&t.pendingLoadCount!==t.resolvedLoadCount)}for(const t in this.asyncProps)if(this.isAsyncPropLoading(t))return!0;return!1}reloadAsyncProp(e,t){this._watchPromise(e,Promise.resolve(t))}setAsyncProps(e){this.component=e[Qs]||this.component;const t=e[ht]||{},n=e[Ut]||e,s=e[mi]||{};for(const r in t){const o=t[r];this._createAsyncPropData(r,s[r]),this._updateAsyncProp(r,o),t[r]=this.getAsyncProp(r)}for(const r in n){const o=n[r];this._createAsyncPropData(r,s[r]),this._updateAsyncProp(r,o)}}_fetch(e,t){return null}_onResolve(e,t){}_onError(e,t){}_updateAsyncProp(e,t){if(this._didAsyncInputValueChange(e,t)){if(typeof t=="string"&&(t=this._fetch(e,t)),t instanceof Promise){this._watchPromise(e,t);return}if(jg(t)){this._resolveAsyncIterable(e,t);return}this._setPropValue(e,t)}}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps){this.oldAsyncProps=Object.create(this.oldProps);for(const e in this.asyncProps)Object.defineProperty(this.oldAsyncProps,e,{enumerable:!0,value:this.oldProps[e]})}}_didAsyncInputValueChange(e,t){const n=this.asyncProps[e];return t===n.resolvedValue||t===n.lastValue?!1:(n.lastValue=t,!0)}_setPropValue(e,t){this._freezeAsyncOldProps();const n=this.asyncProps[e];n&&(t=this._postProcessValue(n,t),n.resolvedValue=t,n.pendingLoadCount++,n.resolvedLoadCount=n.pendingLoadCount)}_setAsyncPropValue(e,t,n){const s=this.asyncProps[e];s&&n>=s.resolvedLoadCount&&t!==void 0&&(this._freezeAsyncOldProps(),s.resolvedValue=t,s.resolvedLoadCount=n,this.onAsyncPropUpdated(e,t))}_watchPromise(e,t){const n=this.asyncProps[e];if(n){n.pendingLoadCount++;const s=n.pendingLoadCount;t.then(r=>{this.component&&(s<n.resolvedLoadCount||(r=this._postProcessValue(n,r),this._setAsyncPropValue(e,r,s),this._onResolve(e,r)))}).catch(r=>{this._onError(e,r)})}}async _resolveAsyncIterable(e,t){if(e!=="data"){this._setPropValue(e,t);return}const n=this.asyncProps[e];if(!n)return;n.pendingLoadCount++;const s=n.pendingLoadCount;let r=[],o=0;for await(const a of t){if(!this.component)return;const{dataTransform:c}=this.component.props;c?r=c(a,r):r=r.concat(a),Object.defineProperty(r,"__diff",{enumerable:!1,value:[{startRow:o,endRow:r.length}]}),o=r.length,this._setAsyncPropValue(e,r,s)}this._onResolve(e,r)}_postProcessValue(e,t){const n=e.type;return n&&this.component&&(n.release&&n.release(e.resolvedValue,n,this.component),n.transform)?n.transform(t,n,this.component):t}_createAsyncPropData(e,t){if(!this.asyncProps[e]){const s=this.component&&this.component.props[pt];this.asyncProps[e]={type:s&&s[e],lastValue:null,resolvedValue:t,pendingLoadCount:0,resolvedLoadCount:0}}}}class KA extends ZA{constructor({attributeManager:e,layer:t}){super(t),this.attributeManager=e,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}_fetch(e,t){const n=this.layer,s=n==null?void 0:n.props.fetch;return s?s(t,{propName:e,layer:n}):super._fetch(e,t)}_onResolve(e,t){const n=this.layer;if(n){const s=n.props.onDataLoad;e==="data"&&s&&s(t,{propName:e,layer:n})}}_onError(e,t){const n=this.layer;n&&n.raiseError(t,`loading ${e} of ${this.layer}`)}}const QA="layer.changeFlag",JA="layer.initialize",eC="layer.update",tC="layer.finalize",iC="layer.matched",td=2**24-1,nC=Object.freeze([]),sC=zn(({oldViewport:i,viewport:e})=>i.equals(e));let Se=new Uint8ClampedArray(0);function id(i){return i.rowIndexes||i.pickingColors||i.instancePickingColors}function No(i){return i.rowIndexes}function Uo(i){return i.pickingColors||i.instancePickingColors}const rC={data:{type:"data",value:nC,async:!0},dataComparator:{type:"function",value:null,optional:!0},_dataDiff:{type:"function",value:i=>i&&i.__diff,optional:!0},dataTransform:{type:"function",value:null,optional:!0},onDataLoad:{type:"function",value:null,optional:!0},onError:{type:"function",value:null,optional:!0},fetch:{type:"function",value:(i,{propName:e,layer:t,loaders:n,loadOptions:s,signal:r})=>{var c;const{resourceManager:o}=t.context;s=s||t.getLoadOptions(),n=n||t.props.loaders,r&&(s={...s,core:{...s==null?void 0:s.core,fetch:{...(c=s==null?void 0:s.core)==null?void 0:c.fetch,signal:r}}});let a=o.contains(i);return!a&&!s&&(o.add({resourceId:i,data:ra(i,n),persistent:!1}),a=!0),a?o.subscribe({resourceId:i,onChange:l=>{var u;return(u=t.internalState)==null?void 0:u.reloadAsyncProp(e,l)},consumerId:t.id,requestId:e}):ra(i,n,s)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:"number",min:0,max:1,value:1},operation:"draw",onHover:{type:"function",value:null,optional:!0},onClick:{type:"function",value:null,optional:!0},onDragStart:{type:"function",value:null,optional:!0},onDrag:{type:"function",value:null,optional:!0},onDragEnd:{type:"function",value:null,optional:!0},coordinateSystem:"default",coordinateOrigin:{type:"array",value:[0,0,0],compare:!0},modelMatrix:{type:"array",value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:"XYZ",colorFormat:"RGBA",parameters:{type:"object",value:{},optional:!0,compare:2},loadOptions:{type:"object",value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:"array",value:[],optional:!0,ignore:!0},getPolygonOffset:{type:"function",value:({layerIndex:i})=>[0,-i*100]},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:"accessor",value:[0,0,128,128]}};class Di extends $r{constructor(){super(...arguments),this.internalState=null,this.lifecycle=si.NO_STATE,this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,"layerName")?this.layerName:""}get root(){let e=this;for(;e.parent;)e=e.parent;return e}toString(){return`${this.constructor.layerName||this.constructor.name}({id: '${this.props.id}'})`}project(e){Y(this.internalState);const t=this.internalState.viewport||this.context.viewport,n=Zc(e,{viewport:t,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem}),[s,r,o]=Yc(n,t.pixelProjectionMatrix);return e.length===2?[s,r]:[s,r,o]}unproject(e){return Y(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(e)}projectPosition(e,t){Y(this.internalState);const n=this.internalState.viewport||this.context.viewport;return NE(e,{viewport:n,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem,...t})}get isComposite(){return!1}get isDrawable(){return!0}setState(e){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,e),this.setNeedsRedraw()}setNeedsRedraw(){this.internalState&&(this.internalState.needsRedraw=!0)}setNeedsUpdate(){this.internalState&&(this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0)}get isLoaded(){return this.internalState?!this.internalState.isAsyncPropLoading():!1}get wrapLongitude(){return this.props.wrapLongitude}isPickable(){return this.props.pickable&&this.props.visible}getModels(){const e=this.state;return e&&(e.models||e.model&&[e.model])||[]}setShaderModuleProps(...e){for(const t of this.getModels())t.shaderInputs.setProps(...e)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}getLoadOptions(){return this.props.loadOptions}use64bitPositions(){const{coordinateSystem:e}=this.props;return e==="default"||e==="lnglat"||e==="cartesian"}onHover(e,t){return this.props.onHover&&this.props.onHover(e,t)||!1}onClick(e,t){return this.props.onClick&&this.props.onClick(e,t)||!1}nullPickingColor(){return[0,0,0]}encodePickingColor(e,t=[]){return t[0]=e+1&255,t[1]=e+1>>8&255,t[2]=e+1>>8>>8&255,t}decodePickingColor(e){Y(e instanceof Uint8Array);const[t,n,s]=e;return t+n*256+s*65536-1}getNumInstances(){return Number.isFinite(this.props.numInstances)?this.props.numInstances:this.state&&this.state.numInstances!==void 0?this.state.numInstances:IA(this.props.data)}getStartIndices(){return this.props.startIndices?this.props.startIndices:this.state&&this.state.startIndices?this.state.startIndices:null}getBounds(){var e;return(e=this.getAttributeManager())==null?void 0:e.getBounds(["positions","instancePositions"])}getShaders(e){e=ed(e,{disableWarnings:!0,modules:this.context.defaultShaderModules});for(const t of this.props.extensions)e=ed(e,t.getShaders.call(this,t));return e}shouldUpdateState(e){return e.changeFlags.propsOrDataChanged}updateState(e){const t=this.getAttributeManager(),{dataChanged:n}=e.changeFlags;if(n&&t)if(Array.isArray(n))for(const s of n)t.invalidateAll(s);else t.invalidateAll();if(t){const{props:s}=e,r=this.internalState.hasPickingBuffer,o=Number.isInteger(s.highlightedObjectIndex)||!!s.pickable||s.extensions.some(a=>a.getNeedsPickingBuffer.call(this,a));if(r!==o){this.internalState.hasPickingBuffer=o;const a=id(t.attributes);a&&(o&&a.constant&&(a.constant=!1,t.invalidate(a.id)),!a.value&&!o&&(a.constant=!0,a.value=No(t.attributes)?[Zs]:[0,0,0]))}}}finalizeState(e){for(const n of this.getModels())n.destroy();const t=this.getAttributeManager();t&&t.finalize(),this.context&&this.context.resourceManager.unsubscribe({consumerId:this.id}),this.internalState&&(this.internalState.uniformTransitions.clear(),this.internalState.finalize())}draw(e){for(const t of this.getModels())t.draw(e.renderPass)}getPickingInfo({info:e,mode:t,sourceLayer:n}){const{index:s}=e;return s>=0&&Array.isArray(this.props.data)&&(e.object=this.props.data[s]),e}raiseError(e,t){var n,s,r,o;t&&(e=new Error(`${t}: ${e.message}`,{cause:e})),(s=(n=this.props).onError)!=null&&s.call(n,e)||(o=(r=this.context)==null?void 0:r.onError)==null||o.call(r,e,this)}getNeedsRedraw(e={clearRedrawFlags:!1}){return this._getNeedsRedraw(e)}needsUpdate(){return this.internalState?this.internalState.needsUpdate||this.hasUniformTransition()||this.shouldUpdateState(this._getUpdateParams()):!1}hasUniformTransition(){var e;return((e=this.internalState)==null?void 0:e.uniformTransitions.active)||!1}activateViewport(e){if(!this.internalState)return;const t=this.internalState.viewport;this.internalState.viewport=e,(!t||!sC({oldViewport:t,viewport:e}))&&(this.setChangeFlags({viewportChanged:!0}),this.isComposite?this.needsUpdate()&&this.setNeedsUpdate():this._update())}invalidateAttribute(e="all"){const t=this.getAttributeManager();t&&(e==="all"?t.invalidateAll():t.invalidate(e))}updateAttributes(e){let t=!1;for(const n in e)e[n].layoutChanged()&&(t=!0);for(const n of this.getModels())this._setModelAttributes(n,e,t)}_updateAttributes(){const e=this.getAttributeManager();if(!e)return;const t=this.props,n=this.getNumInstances(),s=this.getStartIndices();e.update({data:t.data,numInstances:n,startIndices:s,props:t,transitions:t.transitions,buffers:t.data.attributes,context:this});const r=e.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(r)}_updateAttributeTransition(){const e=this.getAttributeManager();e&&e.updateTransition()}_updateUniformTransition(){const{uniformTransitions:e}=this.internalState;if(e.active){const t=e.update(),n=Object.create(this.props);for(const s in t)Object.defineProperty(n,s,{value:t[s]});return n}return this.props}calculateInstancePickingColors(e,{numInstances:t}){if(e.constant)return;const n=Math.floor(Se.length/4);this.internalState.usesPickingColorCache=!0;const s=t>0&&Se[0]===0;if(n<t||s){t>td&&q.warn("Layer has too many data objects. Picking might not be able to distinguish all objects.")(),Se=Ei.allocate(Se,t,{size:4,copy:!0,maxCount:Math.max(t,td)});const r=Math.floor(Se.length/4),o=[0,0,0],a=s?0:n;for(let c=a;c<r;c++)this.encodePickingColor(c,o),Se[c*4+0]=o[0],Se[c*4+1]=o[1],Se[c*4+2]=o[2],Se[c*4+3]=0}e.value=Se.subarray(0,t*4)}_setModelAttributes(e,t,n=!1){var c;if(!Object.keys(t).length)return;const s=this.getAttributeManager();if(s!=null&&s.hasBufferGroups()){this._setGroupedModelAttributes(e,s,t);return}if(n){const l=this.getAttributeManager();e.setBufferLayout(l.getBufferLayouts(e)),t=l.getAttributes()}const r=((c=e.userData)==null?void 0:c.excludeAttributes)||{},o={},a={};for(const l in t){if(r[l])continue;const u=t[l].getValue();for(const f in u){const d=u[f];d instanceof U?t[l].settings.isIndexed?e.setIndexBuffer(d):o[f]=d:d&&(a[f]=d)}}e.setAttributes(o),e.setConstantAttributes(a)}_setGroupedModelAttributes(e,t,n){var l;const s=((l=e.userData)==null?void 0:l.excludeAttributes)||{},r=t.getBufferGroupBindings(n,e,s);e.setBufferLayout(r.bufferLayouts);const o={...r.buffers},a={},c=t.getAttributes();for(const u in c){if(s[u]||r.groupedAttributeIds.has(u))continue;const f=c[u],d=f.getValue();for(const g in d){const p=d[g];p instanceof U?f.settings.isIndexed?e.setIndexBuffer(p):o[g]=p:p&&(a[g]=p)}}e.setAttributes(o),e.setConstantAttributes(a)}disablePickingIndex(e){const t=this.props.data;if(!("attributes"in t)){this._disablePickingIndex(e);return}const n=this.getAttributeManager().attributes,s=No(n),r=Uo(n),o=s&&t.attributes&&t.attributes[s.id];if(o&&o.value){const c=o.value;for(let l=0;l<t.length;l++){const u=s.getVertexOffset(l);c[u]===e&&this._disablePickingIndex(l)}return}const a=r&&t.attributes&&t.attributes[r.id];if(a&&a.value){const c=a.value,l=this.encodePickingColor(e);for(let u=0;u<t.length;u++){const f=r.getVertexOffset(u);c[f]===l[0]&&c[f+1]===l[1]&&c[f+2]===l[2]&&this._disablePickingIndex(u)}}else this._disablePickingIndex(e)}_disablePickingIndex(e){const t=this.getAttributeManager().attributes,n=No(t);if(n){const a=n.getVertexOffset(e),c=n.getVertexOffset(e+1),l=new Uint32Array(c-a);l.fill(Zs),n.buffer.write(l,a*l.BYTES_PER_ELEMENT);return}const s=Uo(t);if(!s){this.internalState&&aE(this.internalState.disabledPickingIndices,e);return}const r=s.getVertexOffset(e),o=s.getVertexOffset(e+1);s.buffer.write(new Uint8Array(o-r),r)}restorePickingColors(){const e=this.getAttributeManager().attributes,t=id(e);if(!t){this.internalState&&(this.internalState.disabledPickingIndices.length=0);return}const n=Uo(e);this.internalState.usesPickingColorCache&&n&&n.value.buffer!==Se.buffer&&(n.value=Se.subarray(0,n.value.length)),t.updateSubBuffer({startOffset:0})}_initialize(){Y(!this.internalState),pe(JA,this);const e=this._getAttributeManager();this.internalState=new KA({attributeManager:e,layer:this}),this._clearChangeFlags(),this.state={},Object.defineProperty(this.state,"attributeManager",{get:()=>(q.deprecated("layer.state.attributeManager","layer.getAttributeManager()")(),e)}),this.internalState.uniformTransitions=new xA(this.context.timeline),this.internalState.onAsyncPropUpdated=this._onAsyncPropUpdated.bind(this),this.internalState.setAsyncProps(this.props),this.initializeState(this.context);for(const t of this.props.extensions)t.initializeState.call(this,this.context,t);this.setChangeFlags({dataChanged:"init",propsChanged:"init",viewportChanged:!0,extensionsChanged:!0}),this._update()}_transferState(e){pe(iC,this,this===e);const{state:t,internalState:n}=e;this!==e&&(this.internalState=n,this.state=t,this.internalState.setAsyncProps(this.props),this._diffProps(this.props,this.internalState.getOldProps()))}_update(){const e=this.needsUpdate();if(pe(eC,this,e),!e)return;this.context.stats.get("Layer updates").incrementCount();const t=this.props,n=this.context,s=this.internalState,r=n.viewport,o=this._updateUniformTransition();s.propsInTransition=o,n.viewport=s.viewport||r,this.props=o;try{const a=this._getUpdateParams(),c=this.getModels();if(n.device)this.updateState(a);else try{this.updateState(a)}catch{}for(const u of this.props.extensions)u.updateState.call(this,a,u);this.setNeedsRedraw(),this._updateAttributes();const l=this.getModels()[0]!==c[0];this._postUpdate(a,l)}finally{n.viewport=r,this.props=t,this._clearChangeFlags(),s.needsUpdate=!1,s.resetOldProps()}}_finalize(){pe(tC,this),this.finalizeState(this.context);for(const e of this.props.extensions)e.finalizeState.call(this,this.context,e)}_drawLayer({renderPass:e,shaderModuleProps:t=null,uniforms:n={},parameters:s={}}){this._updateAttributeTransition();const r=this.props,o=this.context;this.props=this.internalState.propsInTransition||r;try{t&&this.setShaderModuleProps(t);const{getPolygonOffset:a}=this.props,c=a&&a(n)||[0,0];o.device instanceof kt&&o.device.setParametersWebGL({polygonOffset:c});const l=o.device instanceof kt?null:oC(s);if(aC(this.getModels(),e,s,l),o.device instanceof kt)o.device.withParametersWebGL(s,()=>{const u={renderPass:e,shaderModuleProps:t,uniforms:n,parameters:s,context:o};for(const f of this.props.extensions)f.draw.call(this,u,f);this.draw(u)});else{l!=null&&l.renderPassParameters&&e.setParameters(l.renderPassParameters);const u={renderPass:e,shaderModuleProps:t,uniforms:n,parameters:s,context:o};for(const f of this.props.extensions)f.draw.call(this,u,f);this.draw(u)}}finally{this.props=r}}getChangeFlags(){var e;return(e=this.internalState)==null?void 0:e.changeFlags}setChangeFlags(e){if(!this.internalState)return;const{changeFlags:t}=this.internalState;for(const s in e)if(e[s]){let r=!1;switch(s){case"dataChanged":const o=e[s],a=t[s];o&&Array.isArray(a)&&(t.dataChanged=Array.isArray(o)?a.concat(o):o,r=!0);default:t[s]||(t[s]=e[s],r=!0)}r&&pe(QA,this,s,e)}const n=!!(t.dataChanged||t.updateTriggersChanged||t.propsChanged||t.extensionsChanged);t.propsOrDataChanged=n,t.somethingChanged=n||t.viewportChanged||t.stateChanged}_clearChangeFlags(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}}_diffProps(e,t){var s;const n=EA(e,t);if(n.updateTriggersChanged)for(const r in n.updateTriggersChanged)n.updateTriggersChanged[r]&&this.invalidateAttribute(r);if(n.transitionsChanged)for(const r in n.transitionsChanged)this.internalState.uniformTransitions.add(r,t[r],e[r],(s=e.transitions)==null?void 0:s[r]);return this.setChangeFlags(n)}validateProps(){PA(this.props)}updateAutoHighlight(e){this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex)&&this._updateAutoHighlight(e)}_updateAutoHighlight(e){const t={highlightedObjectColor:e.picked?e.color:null},{highlightColor:n}=this.props;e.picked&&typeof n=="function"&&(t.highlightColor=n(e)),this.setShaderModuleProps({picking:t}),this.setNeedsRedraw()}_getAttributeManager(){const e=this.context;return new ll(e.device,{id:this.props.id,stats:e.stats,timeline:e.timeline})}_postUpdate(e,t){const{props:n,oldProps:s}=e,r=this.state.model;r!=null&&r.isInstanced&&r.setInstanceCount(this.getNumInstances());const{autoHighlight:o,highlightedObjectIndex:a,highlightColor:c}=n;if(t||s.autoHighlight!==o||s.highlightedObjectIndex!==a||s.highlightColor!==c){const l={};Array.isArray(c)&&(l.highlightColor=c),(t||s.autoHighlight!==o||a!==s.highlightedObjectIndex)&&(l.highlightedObjectColor=Number.isFinite(a)&&a>=0?this.encodePickingColor(a):null),this.setShaderModuleProps({picking:l})}}_getUpdateParams(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}}_getNeedsRedraw(e){if(!this.internalState)return!1;let t=!1;t=t||this.internalState.needsRedraw&&this.id;const n=this.getAttributeManager(),s=n?n.getNeedsRedraw(e):!1;if(t=t||s,t)for(const r of this.props.extensions)r.onNeedsRedraw.call(this,r);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!e.clearRedrawFlags,t}_onAsyncPropUpdated(){this._diffProps(this.props,this.internalState.getOldProps()),this.setNeedsUpdate()}}Di.defaultProps=rC;Di.layerName="Layer";function oC(i){const{blendConstant:e,...t}=i;return e?{pipelineParameters:t,renderPassParameters:{blendConstant:e}}:{pipelineParameters:t}}function aC(i,e,t,n){for(const s of i)s.device.type==="webgpu"?(cC(s,e),s.setParameters({...s.parameters,...n==null?void 0:n.pipelineParameters})):s.setParameters(t)}function cC(i,e){var o,a;const t=e.props.framebuffer||(e.framebuffer??null);if(!t)return;const n=t.colorAttachments.map(c=>{var l;return((l=c==null?void 0:c.texture)==null?void 0:l.format)??null}),s=(a=(o=t.depthStencilAttachment)==null?void 0:o.texture)==null?void 0:a.format,r=i;(!lC(r.props.colorAttachmentFormats,n)||r.props.depthStencilAttachmentFormat!==s)&&(r.props.colorAttachmentFormats=n,r.props.depthStencilAttachmentFormat=s,r._setPipelineNeedsUpdate("attachment formats"))}function lC(i,e){if(i===e)return!0;if(!i||!e||i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0}const uC="compositeLayer.renderLayers";class cp extends Di{get isComposite(){return!0}get isDrawable(){return!1}get isLoaded(){return super.isLoaded&&this.getSubLayers().every(e=>e.isLoaded)}getSubLayers(){return this.internalState&&this.internalState.subLayers||[]}initializeState(e){}setState(e){super.setState(e),this.setNeedsUpdate()}getPickingInfo({info:e}){const{object:t}=e;return t&&t.__source&&t.__source.parent&&t.__source.parent.id===this.id&&(e.object=t.__source.object,e.index=t.__source.index),e}filterSubLayer(e){return!0}shouldRenderSubLayer(e,t){return t&&t.length}getSubLayerClass(e,t){const{_subLayerProps:n}=this.props;return n&&n[e]&&n[e].type||t}getSubLayerRow(e,t,n){return e.__source={parent:this,object:t,index:n},e}getSubLayerAccessor(e){if(typeof e=="function"){const t={index:-1,data:this.props.data,target:[]};return(n,s)=>n&&n.__source?(t.index=n.__source.index,e(n.__source.object,t)):e(n,s)}return e}getSubLayerProps(e={}){var L;const{opacity:t,pickable:n,visible:s,parameters:r,getPolygonOffset:o,highlightedObjectIndex:a,autoHighlight:c,highlightColor:l,coordinateSystem:u,coordinateOrigin:f,wrapLongitude:d,positionFormat:g,modelMatrix:p,extensions:m,fetch:b,operation:v,_subLayerProps:_}=this.props,y={id:"",updateTriggers:{},opacity:t,pickable:n,visible:s,parameters:r,getPolygonOffset:o,highlightedObjectIndex:a,autoHighlight:c,highlightColor:l,coordinateSystem:u,coordinateOrigin:f,wrapLongitude:d,positionFormat:g,modelMatrix:p,extensions:m,fetch:b,operation:v},w=_&&e.id&&_[e.id],x=w&&w.updateTriggers,P=e.id||"sublayer";if(w){const C=this.props[pt],O=e.type?e.type._propTypes:{};for(const M in w){const k=O[M]||C[M];k&&k.type==="accessor"&&(w[M]=this.getSubLayerAccessor(w[M]))}}Object.assign(y,e,w),y.id=`${this.props.id}-${P}`,y.updateTriggers={all:(L=this.props.updateTriggers)==null?void 0:L.all,...e.updateTriggers,...x};for(const C of m){const O=C.getSubLayerProps.call(this,C);O&&Object.assign(y,O,{updateTriggers:Object.assign(y.updateTriggers,O.updateTriggers)})}return y}_updateAutoHighlight(e){for(const t of this.getSubLayers())t.updateAutoHighlight(e)}_getAttributeManager(){return null}_postUpdate(e,t){let n=this.internalState.subLayers;const s=!n||this.needsUpdate();if(s){const r=this.renderLayers();n=Si(r,Boolean),this.internalState.subLayers=n}pe(uC,this,s,n);for(const r of n)r.parent=this}}cp.layerName="CompositeLayer";const Qt=Math.PI/180,nd=180/Math.PI,Es=6370972,gt=256,sd=.75,fC=.35,dC=1.15;function hC(){const i=gt/Es,e=Math.PI/180*gt;return{unitsPerMeter:[i,i,i],unitsPerMeter2:[0,0,0],metersPerUnit:[1/i,1/i,1/i],unitsPerDegree:[e,e,i],unitsPerDegree2:[0,0,0],degreesPerUnit:[1/e,1/e,1/i]}}class dl extends Bi{constructor(e={}){const{longitude:t=0,bearing:n=0,pitch:s=0,zoom:r=0,nearZMultiplier:o=.5,farZMultiplier:a=1,resolution:c=10}=e;let{latitude:l=0,height:u,altitude:f=1.5,fovy:d}=e;l=Math.max(Math.min(l,90),-90),u=u||1,d?f=qc(d):d=Mn(f);const g=Math.max(Math.min(l,Ye),-Ye),p=Math.pow(2,r-he(g)),m=s*Qt,b=e.nearZ??o,v=e.farZ??(f+gt*2*p/u/Math.max(Math.cos(m),.1))*a,_=new $e().lookAt({eye:[0,-f,0],up:[0,0,1]}).rotateX(-m).rotateY(-n*Qt).rotateX(l*Qt).rotateZ(-t*Qt).scale(p/u);super({...e,height:u,viewMatrix:_,longitude:t,latitude:l,zoom:r,distanceScales:hC(),fovy:d,focalDistance:f,near:b,far:v}),this.scale=p,this.latitude=l,this.longitude=t,this.bearing=n,this.pitch=s,this.fovy=d,this.resolution=c}get projectionMode(){return _e.GLOBE}getDistanceScales(){return this.distanceScales}getBounds(e={}){const t={targetZ:e.z||0},n=this.unproject([0,this.height/2],t),s=this.unproject([this.width/2,0],t),r=this.unproject([this.width,this.height/2],t),o=this.unproject([this.width/2,this.height],t);return r[0]<this.longitude&&(r[0]+=360),n[0]>this.longitude&&(n[0]-=360),[Math.min(n[0],r[0],s[0],o[0]),Math.min(n[1],r[1],s[1],o[1]),Math.max(n[0],r[0],s[0],o[0]),Math.max(n[1],r[1],s[1],o[1])]}_getRayToGlobe(e,{topLeft:t=!0,targetZ:n}={}){const[s,r]=e,o=t?r:this.height-r,{pixelUnprojectionMatrix:a}=this,c=zo(a,[s,o,-1,1]),l=zo(a,[s,o,1,1]),u=((n||0)/Es+1)*gt,f=oo(Gh([],c,l)),d=oo(c),g=oo(l),m=4*((4*d*g-(f-d-g)**2)/16)/f;return{rayStartPosition:c,rayEndPosition:l,radius:u,rayLengthSquared:f,rayStartDistanceSquared:d,distanceToCenterSquared:m}}_getRayDistanceToGlobeCenterRatio(e,t){const{distanceToCenterSquared:n,radius:s}=this._getRayToGlobe(e,t);return Math.sqrt(Math.max(0,n))/s}getZoomAnchorStrength(e){const t=this._getRayDistanceToGlobeCenterRatio(e);return t>dC?0:1-Math.max(0,Math.min(1,(t-sd)/(1-sd)))*(1-fC)}unproject(e,{topLeft:t=!0,targetZ:n}={}){const[s,r,o]=e,a=t?r:this.height-r,{pixelUnprojectionMatrix:c}=this;let l;if(Number.isFinite(o))l=zo(c,[s,a,o,1]);else{const{rayStartPosition:g,rayEndPosition:p,radius:m,rayLengthSquared:b,rayStartDistanceSquared:v,distanceToCenterSquared:_}=this._getRayToGlobe(e,{topLeft:t,targetZ:n}),y=Math.sqrt(v-_),w=Math.sqrt(Math.max(0,m*m-_)),x=(y-w)/Math.sqrt(b);l=zw([],g,p,x)}const[u,f,d]=this.unprojectPosition(l);return Number.isFinite(o)?[u,f,d]:Number.isFinite(n)?[u,f,n]:[u,f]}projectPosition(e){const[t,n,s=0]=e,r=t*Qt,o=n*Qt,a=Math.cos(o),c=(s/Es+1)*gt;return[Math.sin(r)*a*c,-Math.cos(r)*a*c,Math.sin(o)*c]}unprojectPosition(e){const[t,n,s]=e,r=jh(e),o=Math.asin(s/r),c=Math.atan2(t,-n)*nd,l=o*nd,u=(r/gt-1)*Es;return[c,l,u]}projectFlat(e){return e}unprojectFlat(e){return e}panByPosition(e,t,n){if(!n){const d=this.getZoomAnchorStrength(t);if(d===0)return{longitude:this.longitude,latitude:this.latitude};const g=this.unproject(t),p=In(e[0]-g[0]+180,360)-180,m=this.longitude+p*d,b=Math.max(Math.min(this.latitude+(e[1]-g[1])*d,90),-90);return{longitude:m,latitude:b}}const[s,r,o]=e,c=.25/Math.pow(2,this.zoom-he(this.latitude)),l=s+c*(n[0]-t[0]);let u=r-c*(n[1]-t[1]);u=Math.max(Math.min(u,90),-90);const f={longitude:l,latitude:u,zoom:o-he(r)};return f.zoom+=he(f.latitude),f}}dl.displayName="GlobeViewport";function he(i,e){e&&(i=Math.max(Math.min(i,Ye),-Ye));const t=Math.PI*Math.cos(i*Math.PI/180);return Math.log2(t)}function zo(i,e){const t=Ri([],e,i);return Gc(t,t,1/t[3]),t}const Jt=Math.PI/180,Go=180/Math.PI;class J{static toPosition(e,t){const n=t*Jt,s=e*Jt,r=Math.cos(n);return[r*Math.cos(s),r*Math.sin(s),Math.sin(n)]}static toLngLat(e){return[Math.atan2(e[1],e[0])*Go,Math.asin(te(e[2],-1,1))*Go]}static tangentBasis(e,t){const n=t*Jt,s=e*Jt,r=Math.sin(n),o=Math.cos(n),a=Math.sin(s),c=Math.cos(s);return{N:[-r*c,-r*a,o],E:[-a,c,0]}}static upVector(e,t,n){const{N:s,E:r}=J.tangentBasis(e,t),o=n*Jt,a=Math.cos(o),c=Math.sin(o);return[s[0]*a+r[0]*c,s[1]*a+r[1]*c,s[2]*a+r[2]*c]}static bearing(e,t,n){const{N:s,E:r}=J.tangentBasis(t,n);return Math.atan2(un(e,r),un(e,s))*Go}static cameraFrame(e,t,n){const s=J.toPosition(e,t),r=J.upVector(e,t,n),{N:o,E:a}=J.tangentBasis(e,t),c=n*Jt,l=Math.cos(c),u=Math.sin(c),f=[a[0]*l-o[0]*u,a[1]*l-o[1]*u,a[2]*l-o[2]*u];return{position:s,up:r,axisHorizontal:It([],s,f),axisVertical:It([],s,r),longitude:e,latitude:t,bearing:n}}static angularDistance(e,t){const n=J.toPosition(e.longitude,e.latitude),s=J.toPosition(t.longitude,t.latitude);return Math.acos(te(un(n,s),-1,1))}static greatCircleAxis(e,t){const n=J.toPosition(e.longitude,e.latitude),s=J.toPosition(t.longitude,t.latitude);return zh([],It([],n,s))}static rotate(e,t,n){const s=new Dx().fromAxisRotation(t,n);return Nc([],e,s)}static rotateFrame(e,t,n,s){let r=J.rotate(e.position,e.axisHorizontal,t);r=J.rotate(r,e.axisVertical,n);let o=J.rotate(e.up,e.axisHorizontal,t);o=J.rotate(o,e.axisVertical,n);const[a,c]=J.toLngLat(r),l=s?0:J.bearing(o,a,c);return{...e,position:r,up:o,longitude:a,latitude:c,bearing:l}}}const gC=1/(1-Math.exp(-5)),pC=i=>(1-Math.exp(-5*i))*gC;class rd extends vg{constructor(e){const t="axis"in e;super({compare:["longitude","latitude"],extract:t?["longitude","latitude","zoom","bearing"]:["longitude","latitude","zoom"],required:["longitude","latitude"]}),t?(this._mode="rotation",this._axis=e.axis,this._totalAngle=e.totalAngle):(this._mode="linear",this._targetLongitude=e.targetLongitude)}initializeProps(e,t){const n=super.initializeProps(e,t);return this._startZoom=e.zoom,this._mode==="rotation"?this._startFrame={...J.cameraFrame(e.longitude,e.latitude,e.bearing||0),axisHorizontal:this._axis}:n.end.longitude=this._targetLongitude,n}interpolateProps(e,t,n){if(this._mode==="rotation"){const{longitude:a,latitude:c,bearing:l}=J.rotateFrame(this._startFrame,this._totalAngle*n,0),u=this._startZoom+he(c,!0)-he(this._startFrame.latitude,!0);return{bearing:l,longitude:a,latitude:c,zoom:u}}const s=e.longitude+(t.longitude-e.longitude)*n,r=e.latitude+(t.latitude-e.latitude)*n,o=this._startZoom+he(r,!0)-he(e.latitude,!0);return{longitude:s,latitude:r,zoom:o}}}const et=Math.PI/180,mC=180/Math.PI;function od(i,e=0){const t=Math.min(180,i)*et;return gt*2*Math.sin(t/2)*Math.pow(2,e)}function ei(i,e=0){const t=i/Math.pow(2,e);return Math.asin(Math.min(1,t/gt/2))*2*mC}class bC extends Eg{constructor(e){const{startPanPos:t,startPanCameraFrame:n,startPanAngularRate:s,startPanLockBearing:r,...o}=e;o.normalize=!1,super(o);const a=this._state;t!==void 0&&(a.startPanPos=t),n!==void 0&&(a.startPanCameraFrame=n),s!==void 0&&(a.startPanAngularRate=s),r!==void 0&&(a.startPanLockBearing=r)}panStart({pos:e}){const{latitude:t,longitude:n,zoom:s,bearing:r=0}=this.getViewportProps(),o=J.cameraFrame(n,t,r),a=Math.abs(r)<1;a&&(o.axisHorizontal=[0,0,1]);const l=.25/Math.pow(2,s-he(t,!0))*et;return this._getUpdatedState({startPanPos:e,startPanCameraFrame:o,startPanAngularRate:l,startPanLockBearing:a,startZoom:s})}pan({pos:e,startPos:t}){const n=this.getState(),s=n.startPanPos||t;if(!s)return this;const r=n.startPanCameraFrame,o=n.startPanAngularRate,a=n.startZoom??this.getViewportProps().zoom;if(!r||!o)return this;const c=s[0]-e[0],l=s[1]-e[1];let u=c*o,f=-l*o;const d=n.startPanLockBearing;if(d){const m=Math.cos(r.latitude*et);u=c*o/Math.max(m,.25);const b=(Ye-r.latitude)*et,v=-(Ye+r.latitude)*et;f=te(f,v,b)}const g=J.rotateFrame(r,u,f,d),p=a+he(g.latitude,!0)-he(r.latitude,!0);return this._getUpdatedState({longitude:g.longitude,latitude:g.latitude,bearing:g.bearing,zoom:p})}panEnd(){return this._getUpdatedState({startPanPos:null,startPanCameraFrame:null,startPanAngularRate:null,startPanLockBearing:null,startZoom:null})}_panFromCenter(e){const{width:t,height:n}=this.getViewportProps(),s=[t/2,n/2];return this.panStart({pos:s}).pan({pos:[s[0]+e[0],s[1]+e[1]]}).panEnd()}applyConstraints(e){const t=e,n=t[Lt];delete t[Lt];const{latitude:s,maxBounds:r}=e;if(e.zoom=this._constrainZoom(e.zoom,e),n){const a=this.makeViewport(e);Object.assign(e,a.panByPosition(n.position,n.screenPosition))}(e.longitude<-180||e.longitude>180)&&(e.longitude=In(e.longitude+180,360)-180),e.latitude=te(e.latitude,-90,90),(e.bearing<-180||e.bearing>180)&&(e.bearing=In(e.bearing+180,360)-180),e.pitch=te(e.pitch,e.minPitch,e.maxPitch);const o=r?Js(e.width,e.height,e.maxBoundsPadding):null;if(r&&o&&(o.width>=0&&(e.longitude=te(e.longitude,r[0][0],r[1][0])),o.height>=0&&(e.latitude=te(e.latitude,r[0][1],r[1][1]))),r&&o){const a=this.makeViewport({...e,bearing:0,pitch:0}),c=xg(a,[e.longitude,e.latitude],o),l=e.zoom-he(s),u=r[1][0]-r[0][0],f=r[1][1]-r[0][1];if(o.height>=0&&f>0&&f<180){const d=Math.min(ei(o.height,l),f),g=o.height?d*c.bottom/o.height:ei(c.bottom,l),p=o.height?d*c.top/o.height:ei(c.top,l);e.latitude=te(e.latitude,r[0][1]+g,r[1][1]-p)}if(o.width>=0&&u>0&&u<360){const d=Math.min(ei(o.width/Math.cos(e.latitude*et),l),u),g=o.width?d*c.left/o.width:ei(c.left/Math.cos(e.latitude*et),l),p=o.width?d*c.right/o.width:ei(c.right/Math.cos(e.latitude*et),l);e.longitude=te(e.longitude,r[0][0]+g,r[1][0]-p)}}return e.latitude!==s&&(e.zoom+=he(e.latitude,!0)-he(s,!0)),e}_constrainZoom(e,t){t||(t=this.getViewportProps());const{maxZoom:n,maxBounds:s}=t;let{minZoom:r}=t;if(s!==null&&t.width>0&&t.height>0){const c=Js(t.width,t.height,t.maxBoundsPadding),l=s[0][1],u=s[1][1],f=Math.sign(l)===Math.sign(u)?Math.min(Math.abs(l),Math.abs(u)):0,d=he(0),g=od(s[1][0]-s[0][0])*Math.cos(f*et),p=od(s[1][1]-s[0][1]);c.width>0&&g>0&&(r=Math.max(r,Math.log2(c.width/g)+d)),c.height>0&&p>0&&(r=Math.max(r,Math.log2(c.height/p)+d)),r>n&&(r=n)}const a=he(t.latitude,!0)-he(0,!0);return te(e,r+a,n+a)}}class yC extends wg{constructor(){super(...arguments),this.ControllerState=bC,this.transition={transitionDuration:300,transitionInterpolator:new Jc({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this._panHistory=[]}getZoomPosition(e){const t=super.getZoomPosition(e),n=this.makeViewport(this.controllerState.getViewportProps());return!(n instanceof dl)||n.getZoomAnchorStrength(t)>0?t:n.project([n.longitude,n.latitude])}_onPanStart(e){return this._panHistory=[],super._onPanStart(e)}_onMultiPanStart(e){return this._panHistory=[],super._onMultiPanStart(e)}_onPanMove(e){if(!this.dragPan)return!1;const t=this.getCenter(e),n=this.controllerState.pan({pos:t});this.updateViewport(n,{transitionDuration:0},{isDragging:!0,isPanning:!0});const{longitude:s,latitude:r}=n.getViewportProps();return this._panHistory.push({longitude:s,latitude:r,timestamp:Date.now()}),this._panHistory.length>5&&this._panHistory.shift(),!0}_onPanMoveEnd(e){const{inertia:t}=this;if(this.dragPan&&t&&this._panHistory.length>=2){const s=this._panHistory[0],r=this._panHistory[this._panHistory.length-1],o=r.timestamp-s.timestamp;if(o>0){const a=this.controllerState.getViewportProps(),c=this.controllerState.getState(),u=J.angularDistance(s,r)/o;if(u>1e-6){const f=u*t/2;let d,g,p;if(c.startPanLockBearing){let b=r.longitude-s.longitude;b>180?b-=360:b<-180&&(b+=360);const v=r.latitude-s.latitude,_=b/o,y=v/o;g=a.longitude+_*t/2,p=te(a.latitude+y*t/2,-90,90),d=new rd({targetLongitude:g})}else{const b=J.greatCircleAxis(s,r),v=J.cameraFrame(a.longitude,a.latitude,a.bearing||0),_=J.rotateFrame({...v,axisHorizontal:b},f,0);g=_.longitude,p=te(_.latitude,-90,90),d=new rd({axis:b,totalAngle:f})}const m=this.controllerState.panEnd();return this.updateViewport(m,{transitionInterpolator:d,transitionDuration:t,transitionEasing:pC,longitude:g,latitude:p},{isDragging:!1,isPanning:!0}),this._panHistory=[],!0}}}this._panHistory=[];const n=this.controllerState.panEnd();return this.updateViewport(n,null,{isDragging:!1,isPanning:!1}),!0}}const _C={cullMode:"back"};class lp extends _g{constructor(e={}){super({...e,parameters:{..._C,...e.parameters}})}getViewportType(e){return e.zoom>12?nt:dl}get ControllerType(){return yC}}lp.displayName="GlobeView";class vC{constructor(e){this.indexStarts=[0],this.vertexStarts=[0],this.vertexCount=0,this.instanceCount=0;const{attributes:t={}}=e;this.typedArrayManager=Ei,this.attributes={},this._attributeDefs=t,this.opts=e,this.updateGeometry(e)}updateGeometry(e){Object.assign(this.opts,e);const{data:t,buffers:n={},getGeometry:s,geometryBuffer:r,positionFormat:o,dataChanged:a,normalize:c=!0}=this.opts;if(this.data=t,this.getGeometry=s,this.positionSize=r&&r.size||(o==="XY"?2:3),this.buffers=n,this.normalize=c,r&&(Y(t.startIndices),this.getGeometry=this.getGeometryFromBuffer(r),c||(n.vertexPositions=r)),this.geometryBuffer=n.vertexPositions,Array.isArray(a))for(const l of a)this._rebuildGeometry(l);else this._rebuildGeometry()}updatePartialGeometry({startRow:e,endRow:t}){this._rebuildGeometry({startRow:e,endRow:t})}getGeometryFromBuffer(e){const t=e.value||e;return ArrayBuffer.isView(t)?Vg(t,{size:this.positionSize,offset:e.offset,stride:e.stride,startIndices:this.data.startIndices}):null}_allocate(e,t){const{attributes:n,buffers:s,_attributeDefs:r,typedArrayManager:o}=this;for(const a in r)if(a in s)o.release(n[a]),n[a]=null;else{const c=r[a];c.copy=t,n[a]=o.allocate(n[a],e,c)}}_forEachGeometry(e,t,n){const{data:s,getGeometry:r}=this,{iterable:o,objectInfo:a}=al(s,t,n);for(const c of o){a.index++;const l=r?r(c,a):null;e(l,a.index)}}_rebuildGeometry(e){if(!this.data)return;let{indexStarts:t,vertexStarts:n,instanceCount:s}=this;const{data:r,geometryBuffer:o}=this,{startRow:a=0,endRow:c=1/0}=e||{},l={};if(e||(t=[0],n=[0]),this.normalize||!o)this._forEachGeometry((f,d)=>{const g=f&&this.normalizeGeometry(f);l[d]=g,n[d+1]=n[d]+(g?this.getGeometrySize(g):0)},a,c),s=n[n.length-1];else if(n=r.startIndices,s=n[r.length]||0,ArrayBuffer.isView(o))s=s||o.length/this.positionSize;else if(o instanceof U){const f=this.positionSize*4;s=s||o.byteLength/f}else if(o.buffer){const f=o.stride||this.positionSize*4;s=s||o.buffer.byteLength/f}else if(o.value){const f=o.value,d=o.stride/f.BYTES_PER_ELEMENT||this.positionSize;s=s||f.length/d}this._allocate(s,!!e),this.indexStarts=t,this.vertexStarts=n,this.instanceCount=s;const u={};this._forEachGeometry((f,d)=>{const g=l[d]||f;u.vertexStart=n[d],u.indexStart=t[d];const p=d<n.length-1?n[d+1]:s;u.geometrySize=p-n[d],u.geometryIndex=d,this.updateGeometryAttributes(g,u)},a,c),this.vertexCount=t[t.length-1]}}class wC{constructor(e){Y(e.id,"id is required"),this.id=e.id,this.type="custom",this.renderingMode=e.renderingMode||"3d",this.slot=e.slot,this.beforeId=e.beforeId,this.map=null}onAdd(e,t){this.map=e}render(e,t){this.map&&TC(this.map.__deck,this.map,this,t)}}const jo="__UNDEFINED__";function bn(i){return i.props.beforeId?`deck-layer-group-before:${i.props.beforeId}`:i.props.slot?`deck-layer-group-slot:${i.props.slot}`:"deck-layer-group-last"}function xC(i,e,t){if(!i||!i.style||!i.style._loaded)return;const n=Si(t,Boolean);if(e!==t){const o=Si(e,Boolean),a=new Set(o.map(l=>bn(l))),c=new Set(n.map(l=>bn(l)));for(const l of a)c.has(l)||i.getLayer(l)&&i.removeLayer(l)}const s={};for(const o of n){const a=bn(o),c=i.getLayer(a);if(c){const l=c.implementation||c;s[a]=l}else{const l=new wC({id:a,slot:o.props.slot,beforeId:o.props.beforeId});s[a]=l,i.addLayer(l,o.props.beforeId)}}const r=i.style._order;for(const[o,a]of Object.entries(s)){const c=a.beforeId||jo,l=c===jo?r.length:r.indexOf(c);if(l===-1)continue;if(r.indexOf(o)!==l-1){const f=c===jo?void 0:c;i.moveLayer(o,f)}}}const Ti="mapbox",Vo=512,PC=Math.PI/180;function EC({map:i,deck:e}){if(i.__deck)return i.__deck;const t=e.props._customRender,n=e.props.onLoad,s={...e.props,_customRender:()=>{i.triggerRepaint(),t==null||t("")}};return s.views||(s.views=sr(i)),Object.assign(s,{width:null,height:null,touchAction:"unset",viewState:On(i)}),e.isInitialized?ad(e,i):s.onLoad=()=>{ad(e,i),dp(e,i),n==null||n()},e.setProps(s),i.__deck=e,i.on("render",()=>{e.isInitialized&&AC(e,i)}),e}function ad(i,e){const t=()=>{i.isInitialized?dp(i,e):e.off("move",t)};e.on("move",t)}function SC(i){var e;(e=i.__deck)==null||e.finalize(),i.__deck=null}function Wo(i,e){return e?{depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0,blend:!0,blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",blendColorOperation:"add",blendAlphaOperation:"add"}:{}}function TC(i,e,t,n){if(!i.isInitialized)return;let{currentViewport:s}=i.userData,r=!1;s||(s=fp(i,e,n),i.userData.currentViewport=s,r=!0),s&&i._drawLayers("mapbox-repaint",{viewports:[s],layerFilter:o=>{if(i.props.layerFilter&&!i.props.layerFilter(o))return!1;const a=o.layer;return a.props.beforeId===t.beforeId&&a.props.slot===t.slot},clearStack:r,clearCanvas:!1})}function up(i){var n;let e;try{e=(n=i.getProjection)==null?void 0:n.call(i)}catch{return"mercator"}const t=(e==null?void 0:e.type)||(e==null?void 0:e.name);if(t==="globe")return"globe";if(t&&t!=="mercator")throw new Error("Unsupported projection");return"mercator"}function sr(i){return up(i)==="globe"?new lp({id:Ti}):new el({id:Ti})}function On(i){var s;const{lng:e,lat:t}=i.getCenter(),n={longitude:(e+540)%360-180,latitude:t,zoom:i.getZoom(),bearing:i.getBearing(),pitch:i.getPitch(),padding:i.getPadding(),repeat:i.getRenderWorldCopies()};return(s=i.getTerrain)!=null&&s.call(i)&&LC(i,n),n}function LC(i,e){if(i.getFreeCameraOptions){const{position:t}=i.getFreeCameraOptions();if(!t||t.z===void 0)return;const n=i.transform.height,{longitude:s,latitude:r,pitch:o}=e,a=t.x*Vo,c=(1-t.y)*Vo,l=t.z*Vo,u=Nt([s,r]),f=a-u[0],d=c-u[1],g=Math.sqrt(f*f+d*d),p=o*PC,m=1.5*n,b=p<.001?m*Math.cos(p)/l:m*Math.sin(p)/g;e.zoom=Math.log2(b);const v=m*Math.cos(p)/b,_=l-v;e.position=[0,0,_/_s(r)]}else typeof i.transform.elevation=="number"&&(e.position=[0,0,i.transform.elevation])}function fp(i,e,t){const n=On(e),s=i.getView(Ti)||sr(e);t&&(s.props.nearZMultiplier=.2);const r=(t==null?void 0:t.nearZ)??e.transform._nearZ,o=(t==null?void 0:t.farZ)??e.transform._farZ;return Number.isFinite(r)&&(n.nearZ=r/e.transform.height,n.farZ=o/e.transform.height),s.makeViewport({width:i.width,height:i.height,viewState:n})}function AC(i,e){var a,c,l,u;const n=Si(i.props.layers,Boolean).some(f=>f&&!e.getLayer(bn(f)));let s=i.getViewports();const r=s.findIndex(f=>f.id===Ti),o=s.length>1||r<0;if(n||o){if(r>=0){s=s.slice();const f=fp(i,e);f?s[r]=f:s.splice(r,1)}i._drawLayers("mapbox-repaint",{viewports:s,layerFilter:f=>(!i.props.layerFilter||i.props.layerFilter(f))&&(f.viewport.id!==Ti||!e.getLayer(bn(f.layer))),clearCanvas:!1})}else{const f=i.device,d=f==null?void 0:f.gl;(c=(a=i.props).onBeforeRender)==null||c.call(a,{device:f,gl:d}),(u=(l=i.props).onAfterRender)==null||u.call(l,{device:f,gl:d})}i.userData.currentViewport=null}function dp(i,e){i.setProps({viewState:On(e)}),i.needsRedraw({clearRedrawFlags:!0})}class CC{constructor(e){this._handleStyleChange=()=>{var s;if(this._resolveLayers(this._map,this._deck,this._props.layers,this._props.layers),!this._map)return;up(this._map)&&((s=this._deck)==null||s.setProps({views:this._getViews(this._map)}))},this._updateContainerSize=()=>{if(this._map&&this._container){const{clientWidth:n,clientHeight:s}=this._map.getContainer();Object.assign(this._container.style,{width:`${n}px`,height:`${s}px`})}},this._updateViewState=()=>{const n=this._deck,s=this._map;n&&s&&(n.setProps({views:this._getViews(s),viewState:On(s)}),n.isInitialized&&n.redraw())},this._handleMouseEvent=n=>{const s=this._deck;if(!s||!s.isInitialized)return;const r={type:n.type,offsetCenter:n.point,srcEvent:n},o=this._lastMouseDownPoint;switch(!n.point&&o&&(r.deltaX=n.originalEvent.clientX-o.clientX,r.deltaY=n.originalEvent.clientY-o.clientY,r.offsetCenter={x:o.x+r.deltaX,y:o.y+r.deltaY}),r.type){case"mousedown":s._onPointerDown(r),this._lastMouseDownPoint={...n.point,clientX:n.originalEvent.clientX,clientY:n.originalEvent.clientY};break;case"dragstart":r.type="panstart",s._onEvent(r);break;case"drag":r.type="panmove",s._onEvent(r);break;case"dragend":r.type="panend",s._onEvent(r);break;case"click":r.tapCount=1,s._onEvent(r);break;case"dblclick":r.type="click",r.tapCount=2,s._onEvent(r);break;case"mousemove":r.type="pointermove",s._onPointerMove(r);break;case"mouseout":r.type="pointerleave",s._onPointerMove(r);break;default:return}};const{interleaved:t=!1}=e;this._interleaved=t,this._props=this.filterProps(e)}filterProps(e){const{interleaved:t,useDevicePixels:n,...s}=e;return!this._interleaved&&n!==void 0&&(s.useDevicePixels=n),s}setProps(e){this._interleaved&&e.layers&&this._resolveLayers(this._map,this._deck,this._props.layers,e.layers),Object.assign(this._props,this.filterProps(e)),this._deck&&this._map&&this._deck.setProps({...this._props,views:this._getViews(this._map),parameters:{...Wo(this._map,this._interleaved),...this._props.parameters}})}onAdd(e){return this._map=e,this._interleaved?this._onAddInterleaved(e):this._onAddOverlaid(e)}_onAddOverlaid(e){var n;const t=document.createElement("div");return Object.assign(t.style,{position:"absolute",left:0,top:0,textAlign:"initial",pointerEvents:"none"}),this._container=t,this._deck=new tr({...this._props,parent:t,deviceProps:{...this._props.deviceProps,createCanvasContext:{...typeof((n=this._props.deviceProps)==null?void 0:n.createCanvasContext)=="object"?this._props.deviceProps.createCanvasContext:void 0,pixelSizeSource:"css-dpr"}},parameters:{...Wo(e,!1),...this._props.parameters},views:this._getViews(e),viewState:On(e)}),e.on("resize",this._updateContainerSize),e.on("render",this._updateViewState),e.on("mousedown",this._handleMouseEvent),e.on("dragstart",this._handleMouseEvent),e.on("drag",this._handleMouseEvent),e.on("dragend",this._handleMouseEvent),e.on("mousemove",this._handleMouseEvent),e.on("mouseout",this._handleMouseEvent),e.on("click",this._handleMouseEvent),e.on("dblclick",this._handleMouseEvent),this._updateContainerSize(),t}_onAddInterleaved(e){const t=e.painter.context.gl;return t instanceof WebGLRenderingContext&&q.warn("Incompatible basemap library. See: https://deck.gl/docs/api-reference/mapbox/overview#compatibility")(),this._deck=EC({map:e,deck:new tr({...this._props,views:this._getViews(e),gl:t,parameters:{...Wo(e,!0),...this._props.parameters}})}),e.on("styledata",this._handleStyleChange),this._resolveLayers(e,this._deck,[],this._props.layers),document.createElement("div")}_resolveLayers(e,t,n,s){xC(e,n,s)}onRemove(){const e=this._map;e&&(this._interleaved?this._onRemoveInterleaved(e):this._onRemoveOverlaid(e)),this._deck=void 0,this._map=void 0,this._container=void 0}_onRemoveOverlaid(e){var t,n;e.off("resize",this._updateContainerSize),e.off("render",this._updateViewState),e.off("mousedown",this._handleMouseEvent),e.off("dragstart",this._handleMouseEvent),e.off("drag",this._handleMouseEvent),e.off("dragend",this._handleMouseEvent),e.off("mousemove",this._handleMouseEvent),e.off("mouseout",this._handleMouseEvent),e.off("click",this._handleMouseEvent),e.off("dblclick",this._handleMouseEvent),(t=this._deck)==null||t.finalize(),(n=this._container)==null||n.remove()}_onRemoveInterleaved(e){e.off("styledata",this._handleStyleChange),this._resolveLayers(e,this._deck,this._props.layers,[]),SC(e)}getDefaultPosition(){return"top-left"}pickObject(e){return Y(this._deck),this._deck.pickObject(e)}pickMultipleObjects(e){return Y(this._deck),this._deck.pickMultipleObjects(e)}pickObjects(e){return Y(this._deck),this._deck.pickObjects(e)}finalize(){this._map&&this._map.removeControl(this)}getCanvas(){return this._map?this._interleaved?this._map.getCanvas():this._deck.getCanvas():null}_getViews(e){if(!this._props.views)return sr(e);const t=Array.isArray(this._props.views)?this._props.views:[this._props.views];return t.some(s=>s.id===Ti)?this._props.views:[sr(e),...t]}}const cd=`layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
} scatterplot;
`,MC={name:"scatterplot",vs:cd,fs:cd,source:"",uniformTypes:{radiusScale:"f32",radiusMinPixels:"f32",radiusMaxPixels:"f32",lineWidthScale:"f32",lineWidthMinPixels:"f32",lineWidthMaxPixels:"f32",stroked:"f32",filled:"f32",antialiasing:"f32",billboard:"f32",radiusUnits:"i32",lineWidthUnits:"i32"}},IC=`#version 300 es
#define SHADER_NAME scatterplot-layer-vertex-shader
in vec3 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceRadius;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec2 instancePixelOffset;
out vec4 vFillColor;
out vec4 vLineColor;
out vec2 unitPosition;
out float innerUnitRadius;
out float outerRadiusPixels;
void main(void) {
geometry.worldPosition = instancePositions;
outerRadiusPixels = clamp(
project_size_to_pixel(scatterplot.radiusScale * instanceRadius, scatterplot.radiusUnits),
scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
);
float lineWidthPixels = clamp(
project_size_to_pixel(scatterplot.lineWidthScale * instanceLineWidths, scatterplot.lineWidthUnits),
scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
);
outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
float edgePadding = scatterplot.antialiasing ? (outerRadiusPixels + SMOOTH_EDGE_RADIUS) / outerRadiusPixels : 1.0;
unitPosition = edgePadding * positions.xy;
geometry.uv = unitPosition;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / outerRadiusPixels;
if (scatterplot.billboard) {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = edgePadding * positions * outerRadiusPixels;
offset.xy += instancePixelOffset;
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset = edgePadding * positions * project_pixel_size(outerRadiusPixels);
offset.xy += project_pixel_size(instancePixelOffset);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`,RC=`#version 300 es
#define SHADER_NAME scatterplot-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in vec2 unitPosition;
in float innerUnitRadius;
in float outerRadiusPixels;
out vec4 fragColor;
void main(void) {
geometry.uv = unitPosition;
float distToCenter = length(unitPosition) * outerRadiusPixels;
float inCircle = scatterplot.antialiasing ?
smoothedge(distToCenter, outerRadiusPixels) :
step(distToCenter, outerRadiusPixels);
if (inCircle == 0.0) {
discard;
}
if (scatterplot.stroked > 0.5) {
float isLine = scatterplot.antialiasing ?
smoothedge(innerUnitRadius * outerRadiusPixels, distToCenter) :
step(innerUnitRadius * outerRadiusPixels, distToCenter);
if (scatterplot.filled > 0.5) {
fragColor = mix(vFillColor, vLineColor, isLine);
} else {
if (isLine == 0.0) {
discard;
}
fragColor = vec4(vLineColor.rgb, vLineColor.a * isLine);
}
} else if (scatterplot.filled < 0.5) {
discard;
} else {
fragColor = vFillColor;
}
fragColor.a *= inCircle;
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,BC=`// Main shaders

struct ScatterplotUniforms {
  radiusScale: f32,
  radiusMinPixels: f32,
  radiusMaxPixels: f32,
  lineWidthScale: f32,
  lineWidthMinPixels: f32,
  lineWidthMaxPixels: f32,
  stroked: f32,
  filled: i32,
  antialiasing: i32,
  billboard: i32,
  radiusUnits: i32,
  lineWidthUnits: i32,
};

@group(0) @binding(0) var<uniform> scatterplot: ScatterplotUniforms;

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @builtin(vertex_index) vertexIndex : u32,
  @location(0) positions: vec3<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceRadius: f32,
  @location(4) instanceLineWidths: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) unitPosition: vec2<f32>,
  @location(3) innerUnitRadius: f32,
  @location(4) outerRadiusPixels: f32,
  @location(5) pickingColor: vec3<f32>,
  @location(6) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  // Draw an inline geometry constant array clip space triangle to verify that rendering works.
  // var positions = array<vec2<f32>, 3>(vec2(0.0, 0.5), vec2(-0.5, -0.5), vec2(0.5, -0.5));
  // if (attributes.instanceIndex == 0) {
  //   varyings.position = vec4<f32>(positions[attributes.vertexIndex], 0.0, 1.0);
  //   return varyings;
  // }

  geometry.worldPosition = attributes.instancePositions;

  // Multiply out radius and clamp to limits
  varyings.outerRadiusPixels = clamp(
    project_unit_size_to_pixel(scatterplot.radiusScale * attributes.instanceRadius, scatterplot.radiusUnits),
    scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
  );

  // Multiply out line width and clamp to limits
  let lineWidthPixels = clamp(
    project_unit_size_to_pixel(scatterplot.lineWidthScale * attributes.instanceLineWidths, scatterplot.lineWidthUnits),
    scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
  );

  // outer radius needs to offset by half stroke width
  varyings.outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
  // Expand geometry to accommodate edge smoothing
  // WGSL selects the second value when the condition is true, so keep the antialiased path second.
  let edgePadding = select(
    1.0,
    (varyings.outerRadiusPixels + SMOOTH_EDGE_RADIUS) / varyings.outerRadiusPixels,
    scatterplot.antialiasing != 0
  );

  // position on the containing square in [-1, 1] space
  varyings.unitPosition = edgePadding * attributes.positions.xy;
  geometry.uv = varyings.unitPosition;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  varyings.innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / varyings.outerRadiusPixels;

  if (scatterplot.billboard != 0) {
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = project_globe_billboard_clipspace(projectedPosition.clipPosition, geometry.position.xyz);
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
    var offset = edgePadding * attributes.positions * varyings.outerRadiusPixels;
    offset = vec3<f32>(offset.xy + attributes.instancePixelOffset, offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipPixels = project_pixel_size_to_clipspace(offset.xy);
    varyings.position = vec4<f32>(varyings.position.x + clipPixels.x, varyings.position.y + clipPixels.y, varyings.position.z, varyings.position.w);
    geometry.position = vec4<f32>(
      geometry.position.xy + project_pixel_size_vec2(offset.xy),
      geometry.position.zw
    );
    // Hide points whose anchor is behind the globe; culling handles non-billboard points
    if (project_globe_is_occluded(projectedPosition.commonPosition.xyz)) {
      varyings.position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
  } else {
    var offset = edgePadding * attributes.positions * project_pixel_size_float(varyings.outerRadiusPixels);
    offset = vec3<f32>(offset.xy + project_pixel_size_vec2(attributes.instancePixelOffset), offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offset
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
  }

  varyings.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  // Apply opacity to instance color, or return instance picking color
  varyings.vFillColor = vec4<f32>(attributes.instanceFillColors.rgb, attributes.instanceFillColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vFillColor, geometry);
  varyings.vLineColor = vec4<f32>(attributes.instanceLineColors.rgb, attributes.instanceLineColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vLineColor, geometry);
  varyings.pickingColor = geometry.pickingColor;

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  // var geometry: Geometry;
  // geometry.uv = unitPosition;

  let distToCenter = length(varyings.unitPosition) * varyings.outerRadiusPixels;
  let inCircle = select(
    step(distToCenter, varyings.outerRadiusPixels),
    smoothedge(distToCenter, varyings.outerRadiusPixels),
    scatterplot.antialiasing != 0
  );

  if (inCircle == 0.0) {
    discard;
  }

  var fragColor: vec4<f32>;

  if (scatterplot.stroked != 0) {
    let isLine = select(
      step(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      smoothedge(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      scatterplot.antialiasing != 0
    );

    if (scatterplot.filled != 0) {
      fragColor = mix(varyings.vFillColor, varyings.vLineColor, isLine);
    } else {
      if (isLine == 0.0) {
        discard;
      }
      fragColor = vec4<f32>(varyings.vLineColor.rgb, varyings.vLineColor.a * isLine);
    }
  } else if (scatterplot.filled == 0) {
    discard;
  } else {
    fragColor = varyings.vFillColor;
  }

  fragColor.a *= inCircle;

  clip_filterColor(varyings.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);

  return fragColor;
  // return vec4<f32>(0, 0, 1, 1);
}
`;function OC(i){return BC.replace("PICKING_COLOR_ATTRIBUTE",i?"@location(8) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",i?"picking_getPickingColorFromIndex(attributes.rowIndexes)":"picking_getPickingColorFromIndex(attributes.instanceIndex)")}const lc=0,hp=1,kC=`struct ClipUniforms {
  enabled: i32,
  mode: i32,
  bounds: vec4<f32>,
  worldWidth: f32,
};

@group(2) @binding(auto) var<uniform> clipUniforms: ClipUniforms;

fn clip_isInBounds(coordinates: vec2<f32>) -> bool {
  return coordinates.x >= clipUniforms.bounds.x &&
    coordinates.y >= clipUniforms.bounds.y &&
    coordinates.x < clipUniforms.bounds.z &&
    coordinates.y < clipUniforms.bounds.w;
}

// Geometry-mode coordinates: flat (Mercator / cartesian) common space, matching the bounds set by
// ClipExtension.draw() in every projection mode including globe. Continuous within each triangle
// (the globe seam is moved opposite the camera); clip_filterColor wraps about the bounds centre.
fn clip_getCoordinates(commonPosition: vec4<f32>) -> vec2<f32> {
  return project_common_position_to_flat_continuous(
    commonPosition.xyz, project_common_position_to_flat(project.cameraPosition).x
  );
}

// Move a flat position to the world copy nearest the bounds centre, so bounds that cross the
// antimeridian (right edge unwrapped past one world width) clip correctly
fn clip_isGeometryInBounds(coordinates: vec2<f32>) -> bool {
  var position = coordinates;
  if (clipUniforms.worldWidth > 0.0) {
    let centerX = 0.5 * (clipUniforms.bounds.x + clipUniforms.bounds.z);
    position.x -= clipUniforms.worldWidth * floor((position.x - centerX) / clipUniforms.worldWidth + 0.5);
  }
  return clip_isInBounds(position);
}

fn clip_filterPosition(position: ptr<function, vec4<f32>>, instanceCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == ${hp} &&
    !clip_isInBounds(instanceCoordinates)
  ) {
    *position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
  }
}

fn clip_filterColor(geometryCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == ${lc} &&
    !clip_isGeometryInBounds(geometryCoordinates)
  ) {
    discard;
  }
}
`,gp={name:"clip",source:kC,props:{},uniforms:{},bindingLayout:[{name:"clip",group:2}],uniformTypes:{enabled:"i32",mode:"i32",bounds:"vec4<f32>",worldWidth:"f32"},defaultUniforms:{enabled:0,mode:lc,bounds:[0,0,1,1],worldWidth:0},getUniforms(i={}){const e={};return i.enabled!==void 0&&(e.enabled=i.enabled?1:0),i.mode!==void 0&&(e.mode=i.mode==="instance"?hp:lc),i.bounds!==void 0&&(e.bounds=i.bounds),i.worldWidth!==void 0&&(e.worldWidth=i.worldWidth),e}},ld=[0,0,0,255],DC={radiusUnits:"meters",radiusScale:{type:"number",min:0,value:1},radiusMinPixels:{type:"number",min:0,value:0},radiusMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},lineWidthUnits:"meters",lineWidthScale:{type:"number",min:0,value:1},lineWidthMinPixels:{type:"number",min:0,value:0},lineWidthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:"accessor",value:i=>i.position},getRadius:{type:"accessor",value:1},getFillColor:{type:"accessor",value:ld},getLineColor:{type:"accessor",value:ld},getLineWidth:{type:"accessor",value:1},getPixelOffset:{type:"accessor",value:[0,0]},strokeWidth:{deprecatedFor:"getLineWidth"},outline:{deprecatedFor:"stroked"},getColor:{deprecatedFor:["getFillColor","getLineColor"]}};class yn extends Di{getShaders(){var t,n;const e=!!((n=(t=this.props.data)==null?void 0:t.attributes)!=null&&n.rowIndexes);return super.getShaders({vs:IC,fs:RC,source:OC(e),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[Or,jc,cg,MC,...this.context.device.type==="webgpu"?[gp]:[]]})}initializeState(){var t,n;const e=(n=(t=this.props.data)==null?void 0:t.attributes)!=null&&n.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceRadius:{size:1,transition:!0,accessor:"getRadius",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineWidths:{size:1,transition:!0,accessor:"getLineWidth",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instancePixelOffset:{size:2,transition:!0,accessor:"getPixelOffset",bufferGroup:"scatterplot-instance-data"},...e})}updateState(e){var t;super.updateState(e),e.changeFlags.extensionsChanged&&((t=this.state.model)==null||t.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:e}){const{radiusUnits:t,radiusScale:n,radiusMinPixels:s,radiusMaxPixels:r,stroked:o,filled:a,billboard:c,antialiasing:l,lineWidthUnits:u,lineWidthScale:f,lineWidthMinPixels:d,lineWidthMaxPixels:g}=this.props,p={stroked:o,filled:a,billboard:c,antialiasing:l,radiusUnits:Ft[t],radiusScale:n,radiusMinPixels:s,radiusMaxPixels:r,lineWidthUnits:Ft[u],lineWidthScale:f,lineWidthMinPixels:d,lineWidthMaxPixels:g},m=this.state.model;m.shaderInputs.setProps({scatterplot:p}),m.draw(this.context.renderPass)}_getModel(){const e=[-1,-1,0,1,-1,0,-1,1,0,1,1,0];return new _t(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Kc({topology:"triangle-strip",attributes:{positions:{size:3,value:new Float32Array(e)}}}),isInstanced:!0})}}yn.defaultProps=DC;yn.layerName="ScatterplotLayer";function ds(i,e){const t=e.length,n=i.length;if(n>0){let s=!0;for(let r=0;r<t;r++)if(i[n-t+r]!==e[r]){s=!1;break}if(s)return!1}for(let s=0;s<t;s++)i[n+s]=e[s];return!0}function ud(i,e){const t=e.length;for(let n=0;n<t;n++)i[n]=e[n]}function fd(i,e,t,n,s=[]){const r=n+e*t;for(let o=0;o<t;o++)s[o]=i[r+o];return s}function dd(i,e,t,n,s=[]){let r,o;if(t&8)r=(n[3]-i[1])/(e[1]-i[1]),o=3;else if(t&4)r=(n[1]-i[1])/(e[1]-i[1]),o=1;else if(t&2)r=(n[2]-i[0])/(e[0]-i[0]),o=2;else if(t&1)r=(n[0]-i[0])/(e[0]-i[0]),o=0;else return null;for(let a=0;a<i.length;a++)s[a]=(o&1)===a?n[o]:r*(e[a]-i[a])+i[a];return s}function Ho(i,e){let t=0;return i[0]<e[0]?t|=1:i[0]>e[2]&&(t|=2),i[1]<e[1]?t|=4:i[1]>e[3]&&(t|=8),t}function pp(i,e){const{size:t=2,broken:n=!1,gridResolution:s=10,gridOffset:r=[0,0],startIndex:o=0,endIndex:a=i.length}=e||{},c=(a-o)/t;let l=[];const u=[l],f=fd(i,0,t,o);let d,g;const p=$C(f,s,r,[]),m=[];ds(l,f);for(let b=1;b<c;b++){for(d=fd(i,b,t,o,d),g=Ho(d,p);g;){dd(f,d,g,p,m);const v=Ho(m,p);v&&(dd(f,m,v,p,m),g=v),ds(l,m),ud(f,m),FC(p,s,g),n&&l.length>t&&(l=[],u.push(l),ds(l,f)),g=Ho(d,p)}ds(l,d),ud(f,d)}return n?u:u[0]}function $C(i,e,t,n){const s=Math.floor((i[0]-t[0])/e)*e+t[0],r=Math.floor((i[1]-t[1])/e)*e+t[1];return n[0]=s,n[1]=r,n[2]=s+e,n[3]=r+e,n}function FC(i,e,t){t&8?(i[1]+=e,i[3]+=e):t&4?(i[1]-=e,i[3]-=e):t&2?(i[0]+=e,i[2]+=e):t&1&&(i[0]-=e,i[2]-=e)}function NC(i,e){const{size:t=2,startIndex:n=0,endIndex:s=i.length,normalize:r=!0}=e||{},o=i.slice(n,s);UC(o,t,0,s-n);const a=pp(o,{size:t,broken:!0,gridResolution:360,gridOffset:[-180,-180]});if(r)for(const c of a)zC(c,t);return a}function UC(i,e,t,n){let s=i[0],r;for(let o=t;o<n;o+=e){r=i[o];const a=r-s;(a>180||a<-180)&&(r-=Math.round(a/360)*360),i[o]=s=r}}function zC(i,e){let t;const n=i.length/e;for(let r=0;r<n&&(t=i[r*e],(t+180)%360===0);r++);const s=-Math.round(t/360)*360;if(s!==0)for(let r=0;r<n;r++)i[r*e]+=s}function GC(i,e,t,n){let s;if(Array.isArray(i[0])){const r=i.length*e;s=new Array(r);for(let o=0;o<i.length;o++)for(let a=0;a<e;a++)s[o*e+a]=i[o][a]||0}else s=i;return t?pp(s,{size:e,gridResolution:t}):n?NC(s,{size:e}):s}const jC=1,VC=2,Ji=4;class WC extends vC{constructor(e){super({...e,attributes:{positions:{size:3,padding:18,initialize:!0,type:e.fp64?Float64Array:Float32Array},segmentTypes:{size:1,type:e.isWebGPU?Float32Array:Uint8ClampedArray}}})}get(e){return this.attributes[e]}getPathSegmentIndices(e){const t=this.attributes.segmentTypes,n=this.vertexStarts[e],s=Math.min(this.vertexStarts[e+1]??this.instanceCount,this.instanceCount),r=[];for(let o=n;o<s-1;o++)(t[o]&Ji)===0&&r.push(o);return r.length&&(t[n]&Ji)!==0&&r.unshift(r.pop()),r}getGeometryFromBuffer(e){return this.normalize||this.opts.isWebGPU?super.getGeometryFromBuffer(e):null}normalizeGeometry(e){return this.normalize?GC(e,this.positionSize,this.opts.resolution,this.opts.wrapLongitude):e}getGeometrySize(e){if(hd(e)){let n=0;for(const s of e)n+=this.getGeometrySize(s);return n}const t=this.getPathLength(e);return t<2?0:this.isClosed(e)?t<3?0:t+2:t}updateGeometryAttributes(e,t){if(t.geometrySize!==0)if(e&&hd(e))for(const n of e){const s=this.getGeometrySize(n);t.geometrySize=s,this.updateGeometryAttributes(n,t),t.vertexStart+=s}else this._updateSegmentTypes(e,t),this._updatePositions(e,t)}_updateSegmentTypes(e,t){const n=this.attributes.segmentTypes,s=e?this.isClosed(e):!1,{vertexStart:r,geometrySize:o}=t;n.fill(0,r,r+o),s?(n[r]=Ji,n[r+o-2]=Ji):(n[r]+=jC,n[r+o-2]+=VC),n[r+o-1]=Ji}_updatePositions(e,t){const{positions:n}=this.attributes;if(!n||!e)return;const{vertexStart:s,geometrySize:r}=t,o=new Array(3);for(let a=s,c=0;c<r;a++,c++)this.getPointOnPath(e,c,o),n[a*3]=o[0],n[a*3+1]=o[1],n[a*3+2]=o[2]}getPathLength(e){return e.length/this.positionSize}getPointOnPath(e,t,n=[]){const{positionSize:s}=this;t*s>=e.length&&(t+=1-e.length/s);const r=t*s;return n[0]=e[r],n[1]=e[r+1],n[2]=s===3&&e[r+2]||0,n}isClosed(e){if(!this.normalize)return!!this.opts.loop;const{positionSize:t}=this,n=e.length-t;return e[0]===e[n]&&e[1]===e[n+1]&&(t===2||e[2]===e[n+2])}}function hd(i){return Array.isArray(i[0])}const HC=`struct PathUniforms {
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  jointType: f32,
  capType: f32,
  miterLimit: f32,
  billboard: f32,
  widthUnits: i32,
};

@group(0) @binding(auto)
var<uniform> path: PathUniforms;
`,gd=`layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,qC={name:"path",source:HC,vs:gd,fs:gd,uniformTypes:{widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",jointType:"f32",capType:"f32",miterLimit:"f32",billboard:"f32",widthUnits:"i32"}},YC=`const EPSILON: f32 = 0.001;
const ZERO_OFFSET: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);

struct JoinResult {
  offset: vec3<f32>,
  cornerOffset: vec2<f32>,
  miterLength: f32,
  pathPosition: vec2<f32>,
  pathLength: f32,
  jointType: f32,
};

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) instanceTypes: f32,
  @location(2) instanceLeftPositions: vec3<f32>,
  @location(3) instanceStartPositions: vec3<f32>,
  @location(4) instanceEndPositions: vec3<f32>,
  @location(5) instanceRightPositions: vec3<f32>,
  @location(6) instanceLeftPositions64Low: vec3<f32>,
  @location(7) instanceStartPositions64Low: vec3<f32>,
  @location(8) instanceEndPositions64Low: vec3<f32>,
  @location(9) instanceRightPositions64Low: vec3<f32>,
  @location(10) instanceStrokeWidths: f32,
  @location(11) instanceColors: vec4<f32>,
  @location(12) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) vCornerOffset: vec2<f32>,
  @location(2) vMiterLength: f32,
  @location(3) vPathPosition: vec2<f32>,
  @location(4) vPathLength: f32,
  @location(5) vJointType: f32,
  // Location 6 is reserved for TripsLayer's injected vTime varying.
  @location(7) clipCoordinates: vec2<f32>,
#ifdef DASH_ENABLED
  @location(8) vPathBounds: vec2<f32>,
#endif
};

fn flipIfTrue(flag: bool) -> f32 {
  return select(1.0, -1.0, flag);
}

fn clipLine(position: vec4<f32>, refPosition: vec4<f32>) -> vec4<f32> {
  if (position.w < EPSILON) {
    let r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
    return refPosition + (position - refPosition) * r;
  }
  return position;
}

#ifdef DASH_ENABLED
// Return the visible interval of the original segment before clipLine moves either endpoint.
fn getClippedPathRange(startW: f32, endW: f32) -> vec2<f32> {
  let startClipped = startW < EPSILON;
  let endClipped = endW < EPSILON;
  if (startClipped && endClipped) {
    return vec2<f32>(0.0, 0.0);
  }
  if (startClipped || endClipped) {
    let intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
    if (startClipped) {
      return vec2<f32>(intersection, 1.0);
    }
    return vec2<f32>(0.0, intersection);
  }
  return vec2<f32>(0.0, 1.0);
}
#endif

fn getLineJoinOffset(
  prevPoint: vec3<f32>,
  currPoint: vec3<f32>,
  nextPoint: vec3<f32>,
  width: vec2<f32>,
#ifdef DASH_ENABLED
  sourcePathLength: f32,
  sourcePathRange: vec2<f32>,
#endif
#ifdef ANTIALIASING
  coverageScale: f32,
#endif
  positions: vec2<f32>,
  instanceTypes: f32
) -> JoinResult {
  let isEnd = positions.x > 0.0;
  let sideOfPath = positions.y;
  let isJoint = select(0.0, 1.0, sideOfPath == 0.0);

  var deltaA3 = currPoint - prevPoint;
  var deltaB3 = nextPoint - currPoint;

  let rotationResult = project_needs_rotation(currPoint);
  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    deltaA3 = rotationResult.transform * deltaA3;
    deltaB3 = rotationResult.transform * deltaB3;
  }

  let deltaA = deltaA3.xy / width;
  let deltaB = deltaB3.xy / width;

  let lenA = length(deltaA);
  let lenB = length(deltaB);

  let dirA = select(vec2<f32>(0.0, 0.0), normalize(deltaA), lenA > 0.0);
  let dirB = select(vec2<f32>(0.0, 0.0), normalize(deltaB), lenB > 0.0);

  let perpA = vec2<f32>(-dirA.y, dirA.x);
  let perpB = vec2<f32>(-dirB.y, dirB.x);

  var tangent = dirA + dirB;
  tangent = select(perpA, normalize(tangent), length(tangent) > 0.0);
  let miterVec = vec2<f32>(-tangent.y, tangent.x);
  let dir = select(dirB, dirA, isEnd);
  let perp = select(perpB, perpA, isEnd);
#ifdef DASH_ENABLED
  let segmentLength2D = select(lenB, lenA, isEnd);

  // Extrusion happens in the XY plane, so segmentLength2D is a 2D length and pathPosition.y
  // below measures 2D distance along the segment. For a path that also moves in Z the true
  // arc length is longer by this ratio. Scaling pathLength and pathPosition.y by it makes
  // the coordinate measure real 3D distance while leaving the joint tests unchanged, since
  // they compare the two against each other and both are scaled alike. Billboard mode
  // extrudes in clip space, where the perspective divide has already reduced the segment to
  // its screen projection, so its complete common-space length is supplied by the caller.
  // Mirrors path-layer-vertex.glsl.ts.
  let currDelta3 = select(deltaB3, deltaA3, isEnd);
  let currLength2D = length(currDelta3.xy);
  // Do not clamp a valid denominator to EPSILON: high-zoom Web Mercator deltas are often
  // smaller than that in common space, and changing their scale corrupts even flat paths.
  let safeLength2D = select(1.0, currLength2D, currLength2D > 0.0);
  var arcLengthRatio = 1.0;
  var pathPositionOffset = 0.0;
  var pathLength = segmentLength2D;
  if (path.billboard != 0.0) {
    // clipLine may shorten the visible screen-space segment. Preserve the corresponding interval
    // of the complete common-space arclength instead of compressing the full dash period into the
    // visible span. Keep pathLength complete so justification is stable as the camera clips it.
    let visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
    arcLengthRatio = 0.0;
    if (segmentLength2D > 0.0) {
      arcLengthRatio = visiblePathLength / segmentLength2D;
    }
    pathPositionOffset = sourcePathLength * sourcePathRange.x;
    pathLength = sourcePathLength;
  } else if (currLength2D > 0.0) {
    arcLengthRatio = length(currDelta3) / safeLength2D;
    pathLength = segmentLength2D * arcLengthRatio;
  }
#else
  let pathLength = select(lenB, lenA, isEnd);
#endif

  let sinHalfA = abs(dot(miterVec, perp));
  let cosHalfA = abs(dot(dirA, miterVec));
  let turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
  let cornerPosition = sideOfPath * turnDirection;

  var miterSize = 1.0 / max(sinHalfA, EPSILON);
  miterSize = mix(
    min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
    miterSize,
    step(0.0, cornerPosition)
  );

  var offsetVec =
    mix(miterVec * miterSize, perp, step(0.5, cornerPosition)) *
    (sideOfPath + isJoint * turnDirection);

  let isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
  let isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
  let isCap = isStartCap || isEndCap;

  var jointType = path.jointType;
  if (isCap) {
    offsetVec = mix(
      perp * sideOfPath,
      dir * path.capType * 4.0 * flipIfTrue(isStartCap),
      isJoint
    );
    jointType = path.capType;
  }

#ifdef ANTIALIASING
  let coverageOffsetVec = offsetVec * coverageScale;
  var miterLength = dot(coverageOffsetVec, miterVec * turnDirection);
#else
  var miterLength = dot(offsetVec, miterVec * turnDirection);
#endif
  miterLength = select(miterLength, isJoint, isCap);

#ifdef ANTIALIASING
  let offsetFromStartOfPath = coverageOffsetVec + deltaA * select(0.0, 1.0, isEnd);
#else
  let offsetFromStartOfPath = offsetVec + deltaA * select(0.0, 1.0, isEnd);
#endif
  let pathPosition = vec2<f32>(
    dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
    pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
    dot(offsetFromStartOfPath, dir)
#endif
  );
  let isValid = step(f32(instanceTypes), 3.5);
#ifdef ANTIALIASING
  var offset = vec3<f32>(coverageOffsetVec * width * isValid, 0.0);
#else
  var offset = vec3<f32>(offsetVec * width * isValid, 0.0);
#endif

  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    offset = rotationResult.transform * offset;
  }

#ifdef ANTIALIASING
  return JoinResult(
    offset, coverageOffsetVec, miterLength, pathPosition, pathLength, jointType
  );
#else
  return JoinResult(offset, offsetVec, miterLength, pathPosition, pathLength, jointType);
#endif
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let isEnd = attributes.positions.x;

  let prevPosition = mix(attributes.instanceLeftPositions, attributes.instanceStartPositions, isEnd);
  let prevPosition64Low = mix(
    attributes.instanceLeftPositions64Low,
    attributes.instanceStartPositions64Low,
    isEnd
  );
  let currPosition = mix(attributes.instanceStartPositions, attributes.instanceEndPositions, isEnd);
  let currPosition64Low = mix(
    attributes.instanceStartPositions64Low,
    attributes.instanceEndPositions64Low,
    isEnd
  );
  let nextPosition = mix(attributes.instanceEndPositions, attributes.instanceRightPositions, isEnd);
  let nextPosition64Low = mix(
    attributes.instanceEndPositions64Low,
    attributes.instanceRightPositions64Low,
    isEnd
  );

  geometry.worldPosition = currPosition;

  let widthPixels =
    clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * path.widthScale, path.widthUnits),
      path.widthMinPixels,
      path.widthMaxPixels
    ) / 2.0;

  if (path.billboard != 0.0) {
#ifdef DASH_ENABLED
    let prevProjection = project_position_to_clipspace_and_commonspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    let nextProjection = project_position_to_clipspace_and_commonspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
    let prevPositionCommon = prevProjection.commonPosition.xyz;
    let nextPositionCommon = nextProjection.commonPosition.xyz;
    var prevPositionScreen = prevProjection.clipPosition;
    var nextPositionScreen = nextProjection.clipPosition;
#else
    var prevPositionScreen = project_position_to_clipspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    var nextPositionScreen = project_position_to_clipspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
#endif
    let currProjection = project_position_to_clipspace_and_commonspace(
      currPosition, currPosition64Low, ZERO_OFFSET
    );
    geometry.position = currProjection.commonPosition;
    var currPositionScreen = currProjection.clipPosition;
#ifdef DASH_ENABLED
    let currPositionCommon = currProjection.commonPosition.xyz;
    let sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
    let sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
    let billboardPathRange = getClippedPathRange(
      sourcePathStartScreen.w, sourcePathEndScreen.w
    );
#endif

    prevPositionScreen = clipLine(prevPositionScreen, currPositionScreen);
    nextPositionScreen = clipLine(nextPositionScreen, currPositionScreen);
    currPositionScreen = clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));

#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
#ifdef DASH_ENABLED
    let currentDeltaCommon = select(
      nextPositionCommon - currPositionCommon,
      currPositionCommon - prevPositionCommon,
      isEnd > 0.0
    );
    let billboardPathLength = select(
      0.0,
      length(currentDeltaCommon) * project.scale / (widthPixels * project.focalDistance),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionScreen.xyz / prevPositionScreen.w,
      currPositionScreen.xyz / currPositionScreen.w,
      nextPositionScreen.xyz / nextPositionScreen.w,
      project_pixel_size_to_clipspace(vec2<f32>(widthPixels, widthPixels)),
#ifdef DASH_ENABLED
      billboardPathLength,
      billboardPathRange,
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    // Phase and justification use the complete source segment, while cap and joint coverage
    // must still recognize the endpoints moved by clipLine.
    varyings.vPathBounds = billboardPathLength * billboardPathRange;
#endif

    geometry.uv = join.pathPosition;
    varyings.position = vec4<f32>(
      currPositionScreen.xyz + join.offset * currPositionScreen.w,
      currPositionScreen.w
    );
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  } else {
    let prevPositionCommon = project_position_vec3_f64(prevPosition, prevPosition64Low);
    let currPositionCommon = project_position_vec3_f64(currPosition, currPosition64Low);
    let nextPositionCommon = project_position_vec3_f64(nextPosition, nextPosition64Low);

    let width = vec2<f32>(
      project_pixel_size_float(widthPixels),
      project_pixel_size_float(widthPixels)
    );
#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionCommon,
      currPositionCommon,
      nextPositionCommon,
      width,
#ifdef DASH_ENABLED
      1.0,
      vec2<f32>(0.0, 1.0),
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    varyings.vPathBounds = vec2<f32>(0.0, join.pathLength);
#endif

    geometry.position = vec4<f32>(currPositionCommon + join.offset, 1.0);
    geometry.uv = join.pathPosition;
    varyings.position = project_common_position_to_clipspace(geometry.position);
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  }

  varyings.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  varyings.vColor = vec4<f32>(
    attributes.instanceColors.rgb,
    attributes.instanceColors.a * layer.opacity
  );
  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.vPathPosition;

#ifdef ANTIALIASING
  // Coordinates of the outer silhouette, in units of half-width: rounded joints and caps are
  // bounded by the corner offset, everywhere else by the edge of the stroke. Dividing by the
  // screen-space derivative converts the distance to the boundary into device pixels, which stays
  // correct under perspective foreshortening and under extensions that rescale the stroke.
#ifdef DASH_ENABLED
  let isCorner =
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y;
#else
  let isCorner = varyings.vPathPosition.y < 0.0 || varyings.vPathPosition.y > varyings.vPathLength;
#endif
  let isRound = varyings.vJointType > 0.5;

  // Distance to the silhouette in device pixels, from the derivative of the coordinate that
  // bounds it. Computed before the discards below: derivatives need uniform control flow and are
  // undefined after a discard in the quad. See dev-docs/RFCs/v9.4/analytic-antialiasing-rfc.md
  let bodyCoord = abs(varyings.vPathPosition.x);
  let cornerCoord = length(varyings.vCornerOffset);
  // Both evaluated so each derivative stays on one field across the corner/body boundary
  let bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
  let cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
  // Rounded corners still intersect the stroke-width envelope. Extensions may remap
  // vPathPosition.x independently of vCornerOffset, as PathStyleExtension does for offsets.
  let edgePixels = select(bodyPixels, min(cornerPixels, bodyPixels), isRound && isCorner);
#else
  let edgePixels = select(bodyPixels, cornerPixels, isRound && isCorner);
#endif

  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }

  if (isCorner) {
    if (!isRound && varyings.vMiterLength > path.miterLimit + 1.0) {
      discard;
    }
  }

  var color = varyings.vColor;

  // Feather one device pixel across the width only, before premultiplication. edgePixels is a
  // signed device-pixel distance and SMOOTH_EDGE_RADIUS is 0.5, so this ramps across one pixel.
  color.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
  if (
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y
  ) {
#else
  if (
    varyings.vPathPosition.y < 0.0 ||
    varyings.vPathPosition.y > varyings.vPathLength
  ) {
#endif
    if (varyings.vJointType > 0.5 && length(varyings.vCornerOffset) > 1.0) {
      discard;
    }
    if (
      varyings.vJointType < 0.5 &&
      varyings.vMiterLength > path.miterLimit + 1.0
    ) {
      discard;
    }
  }
#endif

  // Fragment-layer injections that discard pixels must run after analytic coverage derivatives.
  // See TripsLayer, which rejects fragments outside of the active time window at this anchor.
  // DECKGL_FILTER_COLOR
  clip_filterColor(varyings.clipCoordinates);
#ifdef ANTIALIASING
  return deckgl_premultiplied_alpha(color);
#else
  return deckgl_premultiplied_alpha(varyings.vColor);
#endif
}
`,XC=`#version 300 es
#define SHADER_NAME path-layer-vertex-shader
in vec2 positions;
in float instanceTypes;
in vec3 instanceStartPositions;
in vec3 instanceEndPositions;
in vec3 instanceLeftPositions;
in vec3 instanceRightPositions;
in vec3 instanceLeftPositions64Low;
in vec3 instanceStartPositions64Low;
in vec3 instanceEndPositions64Low;
in vec3 instanceRightPositions64Low;
in float instanceStrokeWidths;
in vec4 instanceColors;
in float rowIndexes;
uniform float opacity;
out vec4 vColor;
out vec2 vCornerOffset;
out float vMiterLength;
out vec2 vPathPosition;
out float vPathLength;
out float vJointType;
#ifdef DASH_ENABLED
out vec2 vPathBounds;
#endif
const float EPSILON = 0.001;
const vec3 ZERO_OFFSET = vec3(0.0);
float flipIfTrue(bool flag) {
return -(float(flag) * 2. - 1.);
}
vec3 getLineJoinOffset(
vec3 prevPoint, vec3 currPoint, vec3 nextPoint,
vec2 width
#ifdef DASH_ENABLED
, float sourcePathLength, vec2 sourcePathRange
#endif
#ifdef ANTIALIASING
, float coverageScale
#endif
) {
bool isEnd = positions.x > 0.0;
float sideOfPath = positions.y;
float isJoint = float(sideOfPath == 0.0);
vec3 deltaA3 = (currPoint - prevPoint);
vec3 deltaB3 = (nextPoint - currPoint);
mat3 rotationMatrix;
bool needsRotation = !path.billboard && project_needs_rotation(currPoint, rotationMatrix);
if (needsRotation) {
deltaA3 = deltaA3 * rotationMatrix;
deltaB3 = deltaB3 * rotationMatrix;
}
vec2 deltaA = deltaA3.xy / width;
vec2 deltaB = deltaB3.xy / width;
float lenA = length(deltaA);
float lenB = length(deltaB);
vec2 dirA = lenA > 0. ? normalize(deltaA) : vec2(0.0, 0.0);
vec2 dirB = lenB > 0. ? normalize(deltaB) : vec2(0.0, 0.0);
vec2 perpA = vec2(-dirA.y, dirA.x);
vec2 perpB = vec2(-dirB.y, dirB.x);
vec2 tangent = dirA + dirB;
tangent = length(tangent) > 0. ? normalize(tangent) : perpA;
vec2 miterVec = vec2(-tangent.y, tangent.x);
vec2 dir = isEnd ? dirA : dirB;
vec2 perp = isEnd ? perpA : perpB;
float L = isEnd ? lenA : lenB;
#ifdef DASH_ENABLED
vec3 currDelta3 = isEnd ? deltaA3 : deltaB3;
float currLength2D = length(currDelta3.xy);
float arcLengthRatio = 1.0;
float pathPositionOffset = 0.0;
float pathLength = L;
if (path.billboard) {
float visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
arcLengthRatio = L > 0.0 ? visiblePathLength / L : 0.0;
pathPositionOffset = sourcePathLength * sourcePathRange.x;
pathLength = sourcePathLength;
} else if (currLength2D > 0.0) {
arcLengthRatio = length(currDelta3) / currLength2D;
pathLength = L * arcLengthRatio;
}
#endif
float sinHalfA = abs(dot(miterVec, perp));
float cosHalfA = abs(dot(dirA, miterVec));
float turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
float cornerPosition = sideOfPath * turnDirection;
float miterSize = 1.0 / max(sinHalfA, EPSILON);
miterSize = mix(
min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
miterSize,
step(0.0, cornerPosition)
);
vec2 offsetVec = mix(miterVec * miterSize, perp, step(0.5, cornerPosition))
* (sideOfPath + isJoint * turnDirection);
bool isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
bool isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
bool isCap = isStartCap || isEndCap;
if (isCap) {
offsetVec = mix(perp * sideOfPath, dir * path.capType * 4.0 * flipIfTrue(isStartCap), isJoint);
vJointType = path.capType;
} else {
vJointType = path.jointType;
}
#ifdef ANTIALIASING
vec2 coverageOffsetVec = offsetVec * coverageScale;
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = coverageOffsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = coverageOffsetVec + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(coverageOffsetVec * width * isValid, 0.0);
#else
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = offsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = vCornerOffset + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(offsetVec * width * isValid, 0.0);
#endif
if (needsRotation) {
offset = rotationMatrix * offset;
}
return offset;
}
void clipLine(inout vec4 position, vec4 refPosition) {
if (position.w < EPSILON) {
float r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
position = refPosition + (position - refPosition) * r;
}
}
#ifdef DASH_ENABLED
vec2 getClippedPathRange(float startW, float endW) {
bool startClipped = startW < EPSILON;
bool endClipped = endW < EPSILON;
if (startClipped && endClipped) {
return vec2(0.0);
}
if (startClipped || endClipped) {
float intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
return startClipped ? vec2(intersection, 1.0) : vec2(0.0, intersection);
}
return vec2(0.0, 1.0);
}
#endif
void main() {
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);
float isEnd = positions.x;
vec3 prevPosition = mix(instanceLeftPositions, instanceStartPositions, isEnd);
vec3 prevPosition64Low = mix(instanceLeftPositions64Low, instanceStartPositions64Low, isEnd);
vec3 currPosition = mix(instanceStartPositions, instanceEndPositions, isEnd);
vec3 currPosition64Low = mix(instanceStartPositions64Low, instanceEndPositions64Low, isEnd);
vec3 nextPosition = mix(instanceEndPositions, instanceRightPositions, isEnd);
vec3 nextPosition64Low = mix(instanceEndPositions64Low, instanceRightPositions64Low, isEnd);
geometry.worldPosition = currPosition;
vec2 widthPixels = vec2(clamp(
project_size_to_pixel(instanceStrokeWidths * path.widthScale, path.widthUnits),
path.widthMinPixels, path.widthMaxPixels) / 2.0);
vec3 width;
if (path.billboard) {
#ifdef DASH_ENABLED
vec4 prevPositionCommon;
vec4 nextPositionCommon;
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET, prevPositionCommon
);
#else
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET
);
#endif
vec4 currPositionScreen = project_position_to_clipspace(currPosition, currPosition64Low, ZERO_OFFSET, geometry.position);
#ifdef DASH_ENABLED
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET, nextPositionCommon
);
#else
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET
);
#endif
#ifdef DASH_ENABLED
vec4 sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
vec4 sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
vec2 billboardPathRange = getClippedPathRange(
sourcePathStartScreen.w, sourcePathEndScreen.w
);
#endif
clipLine(prevPositionScreen, currPositionScreen);
clipLine(nextPositionScreen, currPositionScreen);
clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));
width = vec3(widthPixels, 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = vec2(0.5 / project.devicePixelRatio);
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
#ifdef DASH_ENABLED
vec3 currentDeltaCommon = isEnd > 0.0
? geometry.position.xyz - prevPositionCommon.xyz
: nextPositionCommon.xyz - geometry.position.xyz;
float billboardPathLength = width.x > 0.0
? length(currentDeltaCommon) * project.scale / (width.x * project.focalDistance)
: 0.0;
#endif
vec3 offset = getLineJoinOffset(
prevPositionScreen.xyz / prevPositionScreen.w,
currPositionScreen.xyz / currPositionScreen.w,
nextPositionScreen.xyz / nextPositionScreen.w,
project_pixel_size_to_clipspace(width.xy)
#ifdef DASH_ENABLED
,
billboardPathLength, billboardPathRange
#endif
#ifdef ANTIALIASING
,
coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = billboardPathLength * billboardPathRange;
#endif
DECKGL_FILTER_GL_POSITION(currPositionScreen, geometry);
gl_Position = vec4(currPositionScreen.xyz + offset * currPositionScreen.w, currPositionScreen.w);
} else {
prevPosition = project_position(prevPosition, prevPosition64Low);
currPosition = project_position(currPosition, currPosition64Low);
nextPosition = project_position(nextPosition, nextPosition64Low);
width = vec3(project_pixel_size(widthPixels), 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = project_pixel_size(vec2(0.5 / project.devicePixelRatio));
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
vec3 offset = getLineJoinOffset(
prevPosition, currPosition, nextPosition, width.xy
#ifdef DASH_ENABLED
, 1.0, vec2(0.0, 1.0)
#endif
#ifdef ANTIALIASING
, coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = vec2(0.0, vPathLength);
#endif
geometry.position = vec4(currPosition + offset, 1.0);
gl_Position = project_common_position_to_clipspace(geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,ZC=`#version 300 es
#define SHADER_NAME path-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 vCornerOffset;
in float vMiterLength;
in vec2 vPathPosition;
in float vPathLength;
in float vJointType;
#ifdef DASH_ENABLED
in vec2 vPathBounds;
#endif
out vec4 fragColor;
void main(void) {
geometry.uv = vPathPosition;
#ifdef ANTIALIASING
#ifdef DASH_ENABLED
bool isCorner = vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y;
#else
bool isCorner = vPathPosition.y < 0.0 || vPathPosition.y > vPathLength;
#endif
bool isRound = vJointType > 0.5;
float bodyCoord = abs(vPathPosition.x);
float cornerCoord = length(vCornerOffset);
float bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
float cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
float edgePixels = isRound && isCorner ? min(cornerPixels, bodyPixels) : bodyPixels;
#else
float edgePixels = isRound && isCorner ? cornerPixels : bodyPixels;
#endif
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
if (isCorner) {
if (!isRound && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
fragColor.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
if (vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y) {
#else
if (vPathPosition.y < 0.0 || vPathPosition.y > vPathLength) {
#endif
if (vJointType > 0.5 && length(vCornerOffset) > 1.0) {
discard;
}
if (vJointType < 0.5 && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,mp=[0,0,0,255],KC={widthUnits:"meters",widthScale:{type:"number",min:0,value:1},widthMinPixels:{type:"number",min:0,value:0},widthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},jointRounded:!1,capRounded:!1,miterLimit:{type:"number",min:0,value:4},antialiasing:!1,billboard:!1,_pathType:null,getPath:{type:"accessor",value:i=>i.path},getColor:{type:"accessor",value:mp},getWidth:{type:"accessor",value:1},rounded:{deprecatedFor:["jointRounded","capRounded"]}},qo={enter:(i,e)=>e.length?e.subarray(e.length-i.length):i};function QC(i){if(i.isGeospatial)return null;const{unitsPerMeter:e}=i.distanceScales;return[e[0],e[1],e[2]]}function pd(i,e){return i===e||!!(i&&e&&i.length===e.length&&i.every((t,n)=>t===e[n]))}class Fr extends Di{getShaders(){const{antialiasing:e}=this.props;return super.getShaders({vs:XC,fs:ZC,source:YC,defines:e?{ANTIALIASING:1}:{},modules:[Or,jc,cg,qC,...this.context.device.type==="webgpu"?[gp]:[]]})}get wrapLongitude(){return!1}getBounds(){var e;return this.context.device.type==="webgpu"?null:(e=this.getAttributeManager())==null?void 0:e.getBounds(["vertexPositions"])}getPathProjectionScale(e){var o;const t=this.props.coordinateSystem;if(!!!((o=this.getAttributeManager())!=null&&o.getAttributes().instanceDashOffsets))return null;if(e instanceof nt&&e.zoom>=12&&(t==="default"||t==="lnglat"||t==="cartesian")){const a=Br.getUniforms({viewport:e,coordinateSystem:t,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude});return[e.projectionMode,a.coordinateOrigin[1],a.commonOrigin[1],...a.commonUnitsPerWorldUnit,...a.commonUnitsPerWorldUnit2,a.commonUnitsPerMeter[2]]}const r=QC(e);return r?[e.projectionMode,...r]:[e.projectionMode]}shouldUpdateState(e){var n,s;const{viewport:t}=this.context;return super.shouldUpdateState(e)||((n=this.state)==null?void 0:n.tessellationResolution)!==t.resolution||!pd((s=this.state)==null?void 0:s.pathProjectionScale,this.getPathProjectionScale(t))}initializeState(){const t=this.context.device.type==="webgpu";this.getAttributeManager().addInstanced({...t?{pathPositions:{size:24,type:"float32",transition:!1,accessor:"getPath",update:this.calculateWebGPUPositions,shaderAttributes:{instanceLeftPositions:{size:3,elementOffset:0},instanceStartPositions:{size:3,elementOffset:3},instanceEndPositions:{size:3,elementOffset:6},instanceRightPositions:{size:3,elementOffset:9},instanceLeftPositions64Low:{size:3,elementOffset:12},instanceStartPositions64Low:{size:3,elementOffset:15},instanceEndPositions64Low:{size:3,elementOffset:18},instanceRightPositions64Low:{size:3,elementOffset:21}},noAlloc:!0}}:{vertexPositions:{size:3,vertexOffset:1,type:"float64",fp64:this.use64bitPositions(),transition:qo,accessor:"getPath",update:this.calculatePositions,noAlloc:!0,shaderAttributes:{instanceLeftPositions:{vertexOffset:0},instanceStartPositions:{vertexOffset:1},instanceEndPositions:{vertexOffset:2},instanceRightPositions:{vertexOffset:3}}}},instanceTypes:{size:1,type:t?"float32":"uint8",update:this.calculateSegmentTypes,noAlloc:!0},instanceStrokeWidths:{size:1,accessor:"getWidth",transition:t?!1:qo,defaultValue:1,bufferGroup:"path-instance-data"},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",accessor:"getColor",transition:t?!1:qo,defaultValue:mp,bufferGroup:"path-instance-data"},rowIndexes:{size:1,type:"uint32",accessor:(s,{index:r})=>s&&s.__source?s.__source.index:r,bufferGroup:"path-instance-data"}}),this.setState({pathTesselator:new WC({fp64:this.use64bitPositions(),isWebGPU:t}),tessellationResolution:this.context.viewport.resolution,pathProjectionScale:this.getPathProjectionScale(this.context.viewport)})}updateState(e){var g;super.updateState(e);const{props:t,oldProps:n,changeFlags:s}=e,r=this.getAttributeManager(),{viewport:o}=this.context,a=this.state.tessellationResolution!==o.resolution,c=this.getPathProjectionScale(o),l=!pd(this.state.pathProjectionScale,c),f=s.updateTriggersChanged&&(s.updateTriggersChanged.all||s.updateTriggersChanged.getPath)||t._pathType!==n._pathType||t.positionFormat!==n.positionFormat||t.wrapLongitude!==n.wrapLongitude||a;if(s.dataChanged||f){const{pathTesselator:p}=this.state,m=t.data.attributes||{};p.updateGeometry({data:t.data,geometryBuffer:m.getPath,buffers:m,normalize:!t._pathType,loop:t._pathType==="loop",getGeometry:t.getPath,positionFormat:t.positionFormat,wrapLongitude:t.wrapLongitude,resolution:o.resolution,dataChanged:f?void 0:s.dataChanged}),this.setState({numInstances:p.instanceCount,startIndices:p.vertexStarts,tessellationResolution:o.resolution,pathProjectionScale:c}),!s.dataChanged||f?r.invalidateAll():l&&r.invalidate("instanceDashOffsets")}else l&&(this.setState({pathProjectionScale:c}),r.invalidate("instanceDashOffsets"));(s.extensionsChanged||t.antialiasing!==n.antialiasing)&&((g=this.state.model)==null||g.destroy(),this.state.model=this._getModel(),r.invalidateAll())}getPickingInfo(e){const t=super.getPickingInfo(e),{index:n}=t,s=this.props.data;return s[0]&&s[0].__source&&(t.object=s.find(r=>r.__source.index===n)),t}disablePickingIndex(e){const t=this.props.data;if(t[0]&&t[0].__source)for(let n=0;n<t.length;n++)t[n].__source.index===e&&this._disablePickingIndex(n);else super.disablePickingIndex(e)}draw({uniforms:e}){const{jointRounded:t,capRounded:n,billboard:s,miterLimit:r,widthUnits:o,widthScale:a,widthMinPixels:c,widthMaxPixels:l}=this.props,u=this.state.model,f={jointType:Number(t),capType:Number(n),billboard:s,widthUnits:Ft[o],widthScale:a,miterLimit:r,widthMinPixels:c,widthMaxPixels:l};u.shaderInputs.setProps({path:f}),u.draw(this.context.renderPass)}_getModel(){const e=[0,1,2,1,4,2,1,3,4,3,5,4],t=[0,0,0,-1,0,1,1,-1,1,1,1,0];return new _t(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Kc({topology:"triangle-list",attributes:{indices:new Uint16Array(e),positions:{value:new Float32Array(t),size:2}}}),isInstanced:!0})}calculatePositions(e){const{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("positions")}calculateSegmentTypes(e){const{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("segmentTypes")}calculateWebGPUPositions(e){const{pathTesselator:t}=this.state,n=t.get("positions");if(!n){e.value=null;return}const s=t.instanceCount,r=new Float32Array(s*24),o=[-1,0,1,2];for(let a=0;a<s;a++){const c=a*24;for(let l=0;l<4;l++){const u=a+o[l],f=c+l*3;for(let d=0;d<3;d++){const g=u>=0&&u<s?n[u*3+d]:0,p=Math.fround(g);r[f+d]=p,r[f+d+12]=g-p}}}e.startIndices=t.vertexStarts,e.value=r}}Fr.defaultProps=KC;Fr.layerName="PathLayer";const JC=`struct TripsUniforms {
  fadeTrail: f32,
  trailLength: f32,
  currentTime: f32,
};

@group(0) @binding(auto)
var<uniform> trips: TripsUniforms;
`,md=`layout(std140) uniform tripsUniforms {
  bool fadeTrail;
  float trailLength;
  float currentTime;
} trips;
`,eM={name:"trips",source:JC,vs:md,fs:md,uniformTypes:{fadeTrail:"f32",trailLength:"f32",currentTime:"f32"}};function tM(i,e=i.length,t=!1){const n=new Float32Array(e*2);if(i.length===0)return n;const s=e>i.length,r=t?i.length:Math.max(i.length-1,1);for(let o=0;o<e;o++){const a=s?o%r:Math.min(o,i.length-1),c=s?(a+1)%r:Math.min(a+1,i.length-1);n[o*2]=i[a],n[o*2+1]=i[c]}return n}const iM={"  @location(12) rowIndexes: u32,":`
  @location(13) instanceTimestamps: vec2<f32>,`,"  @location(5) vJointType: f32,":`
  @location(6) vTime: f32,`,"    attributes.instanceColors.a * layer.opacity\n  );":`

  varyings.vTime = mix(
    attributes.instanceTimestamps.x,
    attributes.instanceTimestamps.y,
    varyings.vPathPosition.y / varyings.vPathLength
  );

  if (trips.fadeTrail > 0.5) {
    varyings.vColor.a *=
      1.0 - (trips.currentTime - varyings.vTime) / trips.trailLength;
  }`,"  // DECKGL_FILTER_COLOR":`
  if (
    varyings.vTime > trips.currentTime ||
    (trips.fadeTrail > 0.5 && varyings.vTime < trips.currentTime - trips.trailLength)
  ) {
    discard;
  }`},nM={fadeTrail:!0,trailLength:{type:"number",value:120,min:0},currentTime:{type:"number",value:0,min:0},getTimestamps:{type:"accessor",value:i=>i.timestamps}},sM={"vs:#decl":`in float instanceTimestamps;
in float instanceNextTimestamps;
out float vTime;
`,"vs:#main-end":`vTime = instanceTimestamps + (instanceNextTimestamps - instanceTimestamps) * vPathPosition.y / vPathLength;
`,"fs:#decl":`in float vTime;
`,"fs:DECKGL_FILTER_COLOR":`if(vTime > trips.currentTime || (trips.fadeTrail && (vTime < trips.currentTime - trips.trailLength))) {
  discard;
}
if(trips.fadeTrail) {
  color.a *= 1.0 - (trips.currentTime - vTime) / trips.trailLength;
}
`};class hl extends Fr{getShaders(){const e=super.getShaders();return e.inject=this.context.device.type==="webgpu"?iM:sM,e.modules=[...e.modules,eM],e}initializeState(){super.initializeState(),this.getAttributeManager().addInstanced({...this.context.device.type==="webgpu"?{instanceTimestamps:{size:2,accessor:"getTimestamps",update:this.calculateWebGPUTimestamps,bufferGroup:"path-instance-data"}}:{timestamps:{size:1,accessor:"getTimestamps",shaderAttributes:{instanceTimestamps:{vertexOffset:0},instanceNextTimestamps:{vertexOffset:1}}}}})}calculateWebGPUTimestamps(e,{data:t,props:n}){var u;const{pathTesselator:s}=this.state,{instanceCount:r,vertexStarts:o}=s,a=new Float32Array(r*2),{iterable:c,objectInfo:l}=al(t);for(const f of c){l.index++;const d=o[l.index],g=o[l.index+1]??r;if(g<=d)continue;const p=((u=n.getTimestamps)==null?void 0:u.call(n,f,l))??[];a.set(tM(p,g-d,n._pathType==="loop"),d*2)}e.startIndices=o,e.value=a}draw(e){const{fadeTrail:t,trailLength:n,currentTime:s}=this.props,r={fadeTrail:t,trailLength:n,currentTime:s};this.state.model.shaderInputs.setProps({trips:r}),super.draw(e)}}hl.layerName="TripsLayer";hl.defaultProps=nM;const rM=[[255,255,178],[254,217,118],[254,178,76],[253,141,60],[240,59,32],[189,0,38]];function oM(i,e=!1,t=Float32Array){let n;if(Number.isFinite(i[0]))n=new t(i);else{n=new t(i.length*4);let s=0;for(let r=0;r<i.length;r++){const o=i[r];n[s++]=o[0],n[s++]=o[1],n[s++]=o[2],n[s++]=Number.isFinite(o[3])?o[3]:255}}if(e)for(let s=0;s<n.length;s++)n[s]/=255;return n}function aM(i){const e=i.map(a=>a[0]),t=i.map(a=>a[1]),n=Math.min.apply(null,e),s=Math.max.apply(null,e),r=Math.min.apply(null,t),o=Math.max.apply(null,t);return[n,r,s,o]}function cM(i,e){return e[0]>=i[0]&&e[2]<=i[2]&&e[1]>=i[1]&&e[3]<=i[3]}const bd=new Float32Array(12);function yd(i,e=2){let t=0;for(const n of i)for(let s=0;s<e;s++)bd[t++]=n[s]||0;return bd}function lM(i,e,t){const[n,s,r,o]=i,a=r-n,c=o-s;let l=a,u=c;a/c<e/t?l=e/t*c:u=t/e*a,l<e&&(l=e,u=t);const f=(r+n)/2,d=(o+s)/2;return[f-l/2,d-u/2,f+l/2,d+u/2]}function uM(i,e){const[t,n,s,r]=e;return[(i[0]-t)/(s-t),(i[1]-n)/(r-n)]}const fM=`struct TriangleAttributes {
  @location(0) positions: vec3<f32>,
  @location(1) texCoords: vec2<f32>,
};

struct TriangleVaryings {
  @builtin(position) position: vec4<f32>,
  @location(0) textureCoordinates: vec2<f32>,
  @location(1) intensityMinimum: f32,
  @location(2) intensityMaximum: f32,
};

@vertex
fn vertexMain(attributes: TriangleAttributes) -> TriangleVaryings {
  var output: TriangleVaryings;
  output.position = project_position_to_clipspace(
    attributes.positions,
    vec3<f32>(0.0),
    vec3<f32>(0.0)
  );
  // WebGPU render-target textures use a top-left origin.
  output.textureCoordinates = vec2<f32>(attributes.texCoords.x, 1.0 - attributes.texCoords.y);

  let maxWeights = textureLoad(maxTexture, vec2<i32>(0), 0);
  var maximumValue = select(maxWeights.r, maxWeights.g, triangle.aggregationMode > 0.5);
  var minimumValue = maximumValue * triangle.threshold;

  if (triangle.colorDomain.y > 0.0) {
    maximumValue = triangle.colorDomain.y;
    minimumValue = triangle.colorDomain.x;
  }

  output.intensityMaximum = triangle.intensity / maximumValue;
  output.intensityMinimum = triangle.intensity / minimumValue;
  return output;
}

@fragment
fn fragmentMain(varyings: TriangleVaryings) -> @location(0) vec4<f32> {
  let weights = textureSample(weightsTexture, weightsTextureSampler, varyings.textureCoordinates);
  var weight = weights.r;

  if (triangle.aggregationMode > 0.5) {
    weight /= max(1.0, weights.a);
  }

  let colorCoordinates = vec2<f32>(
    clamp(weight * varyings.intensityMaximum, 0.0, 1.0),
    0.5
  );
  var color = textureSample(colorTexture, colorTextureSampler, colorCoordinates);

  if (weight <= 0.0) {
    discard;
  }

  color.a *= min(weight * varyings.intensityMinimum, 1.0) * layer.opacity;
  return deckgl_premultiplied_alpha(color);
}
`,dM=`#version 300 es
#define SHADER_NAME heatp-map-layer-vertex-shader
uniform sampler2D maxTexture;
in vec3 positions;
in vec2 texCoords;
out vec2 vTexCoords;
out float vIntensityMin;
out float vIntensityMax;
void main(void) {
gl_Position = project_position_to_clipspace(positions, vec3(0.0), vec3(0.0));
vTexCoords = texCoords;
vec4 maxTexture = texture(maxTexture, vec2(0.5));
float maxValue = triangle.aggregationMode < 0.5 ? maxTexture.r : maxTexture.g;
float minValue = maxValue * triangle.threshold;
if (triangle.colorDomain[1] > 0.) {
maxValue = triangle.colorDomain[1];
minValue = triangle.colorDomain[0];
}
vIntensityMax = triangle.intensity / maxValue;
vIntensityMin = triangle.intensity / minValue;
}
`,hM=`#version 300 es
#define SHADER_NAME triangle-layer-fragment-shader
precision highp float;
uniform sampler2D weightsTexture;
uniform sampler2D colorTexture;
in vec2 vTexCoords;
in float vIntensityMin;
in float vIntensityMax;
out vec4 fragColor;
vec4 getLinearColor(float value) {
float factor = clamp(value * vIntensityMax, 0., 1.);
vec4 color = texture(colorTexture, vec2(factor, 0.5));
color.a *= min(value * vIntensityMin, 1.0);
return color;
}
void main(void) {
vec4 weights = texture(weightsTexture, vTexCoords);
float weight = weights.r;
if (triangle.aggregationMode > 0.5) {
weight /= max(1.0, weights.a);
}
if (weight <= 0.) {
discard;
}
vec4 linearColor = getLinearColor(weight);
linearColor.a *= layer.opacity;
fragColor = linearColor;
}
`,gM=`struct triangleUniforms {
  aggregationMode: f32,
  colorDomain: vec2<f32>,
  intensity: f32,
  threshold: f32,
};

@group(0) @binding(auto) var<uniform> triangle: triangleUniforms;
@group(0) @binding(auto) var colorTexture: texture_2d<f32>;
@group(0) @binding(auto) var colorTextureSampler: sampler;
@group(0) @binding(auto) var maxTexture: texture_2d<f32>;
@group(0) @binding(auto) var weightsTexture: texture_2d<f32>;
@group(0) @binding(auto) var weightsTextureSampler: sampler;
`,_d=`layout(std140) uniform triangleUniforms {
  float aggregationMode;
  vec2 colorDomain;
  float intensity;
  float threshold;
} triangle;
`,pM={name:"triangle",source:gM,vs:_d,fs:_d,uniformTypes:{aggregationMode:"f32",colorDomain:"vec2<f32>",intensity:"f32",threshold:"f32"}};class bp extends Di{getShaders(){return super.getShaders({source:fM,vs:dM,fs:hM,modules:[Or,jc,pM]})}initializeState({device:e}){this.setState({model:this._getModel(e)})}_getModel(e){const{vertexCount:t,data:n}=this.props;return new _t(e,{...this.getShaders(),id:this.props.id,attributes:n.attributes,bufferLayout:[{name:"positions",format:"float32x3"},{name:"texCoords",format:"float32x2"}],topology:"triangle-strip",vertexCount:t})}draw(){const{model:e}=this.state,{aggregationMode:t,colorDomain:n,intensity:s,threshold:r,colorTexture:o,maxTexture:a,weightsTexture:c}=this.props,l={aggregationMode:t,colorDomain:n,intensity:s,threshold:r,colorTexture:o,maxTexture:a,weightsTexture:c};e.shaderInputs.setProps({triangle:l}),e.draw(this.context.renderPass)}}bp.layerName="TriangleLayer";function mM(i,e){const t={};for(const n in i)e.includes(n)||(t[n]=i[n]);return t}class yp extends cp{initializeAggregationLayer(e){super.initializeState(this.context),this.setState({ignoreProps:mM(this.constructor._propTypes,e.data.props),dimensions:e})}updateState(e){super.updateState(e);const{changeFlags:t}=e;if(t.extensionsChanged){const n=this.getShaders({});n&&n.defines&&(n.defines.NON_INSTANCED_MODEL=1),this.updateShaders(n)}this._updateAttributes()}updateAttributes(e){this.setState({changedAttributes:e})}getAttributes(){return this.getAttributeManager().getAttributes()}getModuleSettings(){const{viewport:e,mousePosition:t,device:n}=this.context;return Object.assign(Object.create(this.props),{viewport:e,mousePosition:t,picking:{isActive:0},devicePixelRatio:n.canvasContext.cssToDeviceRatio()})}updateShaders(e){}isAggregationDirty(e,t={}){const{props:n,oldProps:s,changeFlags:r}=e,{compareAll:o=!1,dimension:a}=t,{ignoreProps:c}=this.state,{props:l,accessors:u=[]}=a,{updateTriggersChanged:f}=r;if(r.dataChanged)return!0;if(f){if(f.all)return!0;for(const d of u)if(f[d])return!0}if(o)return r.extensionsChanged?!0:ul({oldProps:s,newProps:n,ignoreProps:c,propTypes:this.constructor._propTypes});for(const d of l)if(n[d]!==s[d])return!0;return!1}isAttributeChanged(e){const{changedAttributes:t}=this.state;return e?t&&t[e]!==void 0:!bM(t)}_getAttributeManager(){return new ll(this.context.device,{id:this.props.id,stats:this.context.stats})}}yp.layerName="AggregationLayer";function bM(i){let e=!0;for(const t in i){e=!1;break}return e}const Yo=`#version 300 es
in vec3 positions;
in vec3 positions64Low;
in float weights;
out vec4 weightsTexture;
void main()
{
weightsTexture = vec4(weights * weight.weightsScale, 0., 0., 1.);
float radiusTexels = project_pixel_size(weight.radiusPixels) * weight.textureWidth / (weight.commonBounds.z - weight.commonBounds.x);
gl_PointSize = radiusTexels * 2.;
vec3 commonPosition = project_position(positions, positions64Low);
gl_Position.xy = (commonPosition.xy - weight.commonBounds.xy) / (weight.commonBounds.zw - weight.commonBounds.xy) ;
gl_Position.xy = (gl_Position.xy * 2.) - (1.);
gl_Position.w = 1.0;
}
`,Xo=`#version 300 es
in vec4 weightsTexture;
out vec4 fragColor;
float gaussianKDE(float u){
return pow(2.71828, -u*u/0.05555)/(1.77245385*0.166666);
}
void main()
{
float dist = length(gl_PointCoord - vec2(0.5, 0.5));
if (dist > 0.5) {
discard;
}
fragColor = weightsTexture * gaussianKDE(2. * dist);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,yM=`#version 300 es
uniform sampler2D inTexture;
out vec4 outTexture;
void main()
{
int yIndex = gl_VertexID / int(maxWeight.textureSize);
int xIndex = gl_VertexID - (yIndex * int(maxWeight.textureSize));
vec2 uv = (0.5 + vec2(float(xIndex), float(yIndex))) / maxWeight.textureSize;
outTexture = texture(inTexture, uv);
gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
gl_PointSize = 1.0;
}
`,_M=`#version 300 es
in vec4 outTexture;
out vec4 fragColor;
void main() {
fragColor = outTexture;
fragColor.g = outTexture.r / max(1.0, outTexture.a);
}
`,vM=`struct MaxWeightVaryings {
  @builtin(position) position: vec4<f32>,
  @location(0) weights: vec4<f32>,
};

const MAX_WEIGHT_REDUCTION_SIZE: u32 = 16u;

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> MaxWeightVaryings {
  var output: MaxWeightVaryings;
  let textureSize = u32(maxWeight.textureSize);
  let reducedTextureSize =
    (textureSize + MAX_WEIGHT_REDUCTION_SIZE - 1u) / MAX_WEIGHT_REDUCTION_SIZE;
  let blockCoordinates = vec2<u32>(
    vertexIndex % reducedTextureSize,
    vertexIndex / reducedTextureSize
  );
  var maximumWeights = vec4<f32>(0.0);

  for (var y = 0u; y < MAX_WEIGHT_REDUCTION_SIZE; y++) {
    for (var x = 0u; x < MAX_WEIGHT_REDUCTION_SIZE; x++) {
      let textureCoordinates = blockCoordinates * MAX_WEIGHT_REDUCTION_SIZE + vec2<u32>(x, y);

      if (textureCoordinates.x < textureSize && textureCoordinates.y < textureSize) {
        let weights = textureLoad(inTexture, vec2<i32>(textureCoordinates), 0);
        maximumWeights.r = max(maximumWeights.r, weights.r);
        maximumWeights.g = max(maximumWeights.g, weights.r / max(1.0, weights.a));
        maximumWeights.b = max(maximumWeights.b, weights.b);
        maximumWeights.a = max(maximumWeights.a, weights.a);
      }
    }
  }

  output.position = vec4<f32>(0.0, 0.0, 0.0, 1.0);
  output.weights = maximumWeights;
  return output;
}

@fragment
fn fragmentMain(varyings: MaxWeightVaryings) -> @location(0) vec4<f32> {
  return varyings.weights;
}
`,wM=`struct WeightAttributes {
  @builtin(vertex_index) vertexIndex: u32,
  @location(0) instancePositions: vec3<f32>,
  @location(1) instancePositions64Low: vec3<f32>,
  @location(2) instanceWeights: f32,
};

struct WeightVaryings {
  @builtin(position) position: vec4<f32>,
  @location(0) pointCoordinates: vec2<f32>,
  @location(1) weights: vec4<f32>,
};

const WEIGHT_QUAD_POSITIONS = array<vec2<f32>, 6>(
  vec2<f32>(-1.0, -1.0),
  vec2<f32>(1.0, -1.0),
  vec2<f32>(-1.0, 1.0),
  vec2<f32>(-1.0, 1.0),
  vec2<f32>(1.0, -1.0),
  vec2<f32>(1.0, 1.0)
);

@vertex
fn vertexMain(attributes: WeightAttributes) -> WeightVaryings {
  var output: WeightVaryings;
  let commonPosition = project_position_vec3_f64(
    attributes.instancePositions,
    attributes.instancePositions64Low
  );
  let clipPosition =
    (commonPosition.xy - weight.commonBounds.xy) /
    (weight.commonBounds.zw - weight.commonBounds.xy) * 2.0 - vec2<f32>(1.0);
  let radiusTexels =
    project_pixel_size_float(weight.radiusPixels) * weight.textureWidth /
    (weight.commonBounds.z - weight.commonBounds.x);
  let offset = WEIGHT_QUAD_POSITIONS[attributes.vertexIndex];

  output.position = vec4<f32>(
    clipPosition + offset * radiusTexels * 2.0 / weight.textureWidth,
    0.0,
    1.0
  );
  output.pointCoordinates = (offset + vec2<f32>(1.0)) * 0.5;
  output.weights = vec4<f32>(attributes.instanceWeights * weight.weightsScale, 0.0, 0.0, 1.0);
  return output;
}

@fragment
fn fragmentMain(varyings: WeightVaryings) -> @location(0) vec4<f32> {
  let distanceFromCenter = length(varyings.pointCoordinates - vec2<f32>(0.5));
  if (distanceFromCenter > 0.5) {
    discard;
  }

  let gaussian = exp(-pow(2.0 * distanceFromCenter, 2.0) / 0.05555) /
    (1.77245385 * 0.166666);
  return varyings.weights * gaussian;
}
`,xM=`struct weightUniforms {
  commonBounds: vec4<f32>,
  radiusPixels: f32,
  textureWidth: f32,
  weightsScale: f32,
};

@group(0) @binding(auto) var<uniform> weight: weightUniforms;
`,PM=`layout(std140) uniform weightUniforms {
  vec4 commonBounds;
  float radiusPixels;
  float textureWidth;
  float weightsScale;
} weight;
`,EM={name:"weight",source:xM,vs:PM,uniformTypes:{commonBounds:"vec4<f32>",radiusPixels:"f32",textureWidth:"f32",weightsScale:"f32"}},SM={name:"maxWeight",source:`struct maxWeightUniforms {
  textureSize: f32,
};

@group(0) @binding(auto) var<uniform> maxWeight: maxWeightUniforms;
@group(0) @binding(auto) var inTexture: texture_2d<f32>;
`,vs:`layout(std140) uniform maxWeightUniforms {
  float textureSize;
} maxWeight;
`,uniformTypes:{textureSize:"f32"}},TM=2,LM=16,Zo={format:"rgba8unorm",dimension:"2d",width:1,height:1,sampler:{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}},vd=[0,0],AM={SUM:0,MEAN:1},CM={getPosition:{type:"accessor",value:i=>i.position},getWeight:{type:"accessor",value:1},intensity:{type:"number",min:0,value:1},radiusPixels:{type:"number",min:1,max:100,value:50},colorRange:rM,threshold:{type:"number",min:0,max:1,value:.05},colorDomain:{type:"array",value:null,optional:!0},aggregation:"SUM",weightsTextureSize:{type:"number",min:128,max:2048,value:2048},debounceTimeout:{type:"number",min:0,max:1e3,value:500}},MM=["float32-renderable-webgl","texture-blend-float-webgl"],IM={data:{props:["radiusPixels"]}};class gl extends yp{getShaders(e){let t=[Or];return e.modules&&(t=[...t,...e.modules]),super.getShaders({...e,modules:t})}initializeState(){super.initializeAggregationLayer(IM),this.setState({colorDomain:vd}),this._setupTextureParams(),this._setupAttributes(),this._setupResources()}shouldUpdateState({changeFlags:e}){return e.somethingChanged}updateState(e){super.updateState(e),this._updateHeatmapState(e)}_updateHeatmapState(e){const{props:t,oldProps:n}=e,s=this._getChangeFlags(e);if((s.dataChanged||s.viewportChanged)&&(s.boundsChanged=this._updateBounds(s.dataChanged),this._updateTextureRenderingBounds()),s.dataChanged||s.boundsChanged){if(clearTimeout(this.state.updateTimer),this.setState({isWeightMapDirty:!0}),s.dataChanged){const r=this.getShaders({vs:Yo,fs:Xo});this._createWeightsTransform(r)}}else s.viewportZoomChanged&&this._debouncedUpdateWeightmap();t.colorRange!==n.colorRange&&this._updateColorTexture(e),this.state.isWeightMapDirty&&this._updateWeightmap(),this.setState({zoom:e.context.viewport.zoom})}renderLayers(){const{weightsTexture:e,triPositionBuffer:t,triTexCoordBuffer:n,maxWeightsTexture:s,colorTexture:r,colorDomain:o}=this.state,{updateTriggers:a,intensity:c,threshold:l,aggregation:u}=this.props,f=this.getSubLayerClass("triangle",bp);return new f(this.getSubLayerProps({id:"triangle-layer",updateTriggers:a}),{coordinateSystem:"default",data:{attributes:{positions:t,texCoords:n}},vertexCount:4,maxTexture:s,colorTexture:r,aggregationMode:AM[u]||0,weightsTexture:e,intensity:c,threshold:l,colorDomain:o})}finalizeState(e){super.finalizeState(e);const{weightsTransform:t,weightsTexture:n,maxWeightTransform:s,maxWeightsTexture:r,triPositionBuffer:o,triTexCoordBuffer:a,colorTexture:c,updateTimer:l}=this.state;t==null||t.destroy(),n==null||n.destroy(),s==null||s.destroy(),r==null||r.destroy(),o==null||o.destroy(),a==null||a.destroy(),c==null||c.destroy(),l&&clearTimeout(l)}_getAttributeManager(){return new ll(this.context.device,{id:this.props.id,stats:this.context.stats})}_getChangeFlags(e){const t={},{dimensions:n}=this.state;t.dataChanged=this.isAttributeChanged()&&"attribute changed"||this.isAggregationDirty(e,{compareAll:!0,dimension:n.data})&&"aggregation is dirty",t.viewportChanged=e.changeFlags.viewportChanged;const{zoom:s}=this.state;return(!e.context.viewport||e.context.viewport.zoom!==s)&&(t.viewportZoomChanged=!0),t}_createTextures(){const{textureSize:e,format:t}=this.state;this.setState({weightsTexture:this.context.device.createTexture({...Zo,width:e,height:e,format:t}),maxWeightsTexture:this.context.device.createTexture({...Zo,width:1,height:1,format:t})})}_setupAttributes(){const e=this.getAttributeManager();this.context.device.type==="webgpu"?(e.addInstanced({instancePositions:{size:3,type:"float64",accessor:"getPosition",transform:t=>[t[0],t[1],t[2]??0]},instanceWeights:{size:1,accessor:"getWeight"}}),this.setState({positionAttributeName:"instancePositions"})):(e.add({positions:{size:3,type:"float64",accessor:"getPosition"},weights:{size:1,accessor:"getWeight"}}),this.setState({positionAttributeName:"positions"}))}_setupTextureParams(){const{device:e}=this.context,{weightsTextureSize:t}=this.props,n=Math.min(t,e.limits.maxTextureDimension2D),s=e.type==="webgpu",r=s?e.getTextureFormatCapabilities("rgba16float").blend:MM.every(c=>e.features.has(c)),o=r?s?"rgba16float":"rgba32float":"rgba8unorm",a=r?1:1/255;this.setState({textureSize:n,format:o,weightsScale:a}),r||q.warn(`HeatmapLayer: ${this.id} rendering to float texture not supported, falling back to low precision format`)()}_createWeightsTransform(e){let{weightsTransform:t}=this.state;const{weightsTexture:n}=this.state,s=this.context.device.type==="webgpu",r=this.getAttributeManager();t==null||t.destroy(),t=new of(this.context.device,{id:`${this.id}-weights-transform`,...e,source:wM,bufferLayout:r.getBufferLayouts({isInstanced:s}),vertexCount:s?6:1,...s?{colorAttachmentFormats:[n.format],isInstanced:!0,instanceCount:this.getNumInstances()}:{},targetTexture:n,parameters:{depthWriteEnabled:!1,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"},topology:s?"triangle-list":"point-list",modules:[...e.modules,EM]}),this.setState({weightsTransform:t})}_setupResources(){this._createTextures();const{device:e}=this.context,{textureSize:t,weightsTexture:n,maxWeightsTexture:s}=this.state,r=this.getShaders({vs:Yo,fs:Xo});this._createWeightsTransform(r);const o=this.getShaders({source:vM,vs:yM,fs:_M,modules:[SM]}),a=new of(e,{id:`${this.id}-max-weights-transform`,targetTexture:s,...o,...e.type==="webgpu"?{colorAttachmentFormats:[s.format]}:{},vertexCount:e.type==="webgpu"?Math.ceil(t/LM)**2:t*t,topology:"point-list",parameters:{depthWriteEnabled:!1,blend:!0,blendColorOperation:"max",blendAlphaOperation:"max",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}}),c={inTexture:n,textureSize:t};a.model.shaderInputs.setProps({maxWeight:c}),this.setState({weightsTexture:n,maxWeightsTexture:s,maxWeightTransform:a,zoom:null,triPositionBuffer:e.createBuffer({byteLength:48}),triTexCoordBuffer:e.createBuffer({byteLength:48})})}updateShaders(e){this._createWeightsTransform({vs:Yo,fs:Xo,...e})}_updateMaxWeightValue(){const{maxWeightTransform:e}=this.state;e.run({parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]})}_updateBounds(e=!1){const{viewport:t}=this.context,n=[t.unproject([0,0]),t.unproject([t.width,0]),t.unproject([0,t.height]),t.unproject([t.width,t.height])].map(a=>a.map(Math.fround)),s=aM(n),r={visibleWorldBounds:s,viewportCorners:n};let o=!1;if(e||!this.state.worldBounds||!cM(this.state.worldBounds,s)){const a=this._worldToCommonBounds(s),c=this._commonToWorldBounds(a);this.props.coordinateSystem==="lnglat"&&(c[1]=Math.max(c[1],-85.051129),c[3]=Math.min(c[3],85.051129),c[0]=Math.max(c[0],-360),c[2]=Math.min(c[2],360));const l=this._worldToCommonBounds(c);r.worldBounds=c,r.normalizedCommonBounds=l,o=!0}return this.setState(r),o}_updateTextureRenderingBounds(){const{triPositionBuffer:e,triTexCoordBuffer:t,normalizedCommonBounds:n,viewportCorners:s}=this.state,{viewport:r}=this.context;e.write(yd(s,3));const o=s.map(a=>uM(r.projectPosition(a),n));t.write(yd(o,2))}_updateColorTexture(e){const{colorRange:t}=e.props;let{colorTexture:n}=this.state;const s=oM(t,!1,Uint8Array);n==null||n.destroy(),n=this.context.device.createTexture({...Zo,data:s,width:t.length,height:1}),this.setState({colorTexture:n})}_updateWeightmap(){const{radiusPixels:e,colorDomain:t,aggregation:n}=this.props,{worldBounds:s,textureSize:r,weightsScale:o,weightsTexture:a}=this.state,c=this.state.weightsTransform;this.state.isWeightMapDirty=!1;const l=this._worldToCommonBounds(s,{useLayerCoordinateSystem:!0});if(t&&n==="SUM"){const{viewport:y}=this.context,w=y.distanceScales.metersPerUnit[2]*(l[2]-l[0])/r;this.state.colorDomain=[t[0]*w*o,t[1]*w*o]}else this.state.colorDomain=t||vd;const f=this.getAttributeManager().getAttributes(),d=this.getModuleSettings();if(this._setModelAttributes(c.model,f),this.context.device.type==="webgpu"){const y=this.getNumInstances();c.model.setVertexCount(y>0?6:0),c.model.setInstanceCount(y)}else c.model.setVertexCount(this.getNumInstances());const g={radiusPixels:e,commonBounds:l,textureWidth:r,weightsScale:o,weightsTexture:a},{viewport:p,devicePixelRatio:m,coordinateSystem:b,coordinateOrigin:v}=d,{modelMatrix:_}=this.props;c.model.shaderInputs.setProps({project:{viewport:p,devicePixelRatio:m,modelMatrix:_,coordinateSystem:b,coordinateOrigin:v},weight:g}),c.run({parameters:{viewport:[0,0,r,r]},clearColor:[0,0,0,0]}),this._updateMaxWeightValue()}_debouncedUpdateWeightmap(e=!1){let{updateTimer:t}=this.state;const{debounceTimeout:n}=this.props;e?(t=null,this._updateBounds(!0),this._updateTextureRenderingBounds(),this.setState({isWeightMapDirty:!0})):(this.setState({isWeightMapDirty:!1}),clearTimeout(t),t=setTimeout(this._debouncedUpdateWeightmap.bind(this,!0),n)),this.setState({updateTimer:t})}_worldToCommonBounds(e,t={}){const{useLayerCoordinateSystem:n=!1}=t,[s,r,o,a]=e,{viewport:c}=this.context,{textureSize:l}=this.state,{coordinateSystem:u}=this.props,f=n&&(u==="lnglat-offsets"||u==="meter-offsets"),d=f?c.projectPosition(this.props.coordinateOrigin):[0,0],g=l*TM/c.scale;let p,m;return n&&!f?(p=this.projectPosition([s,r,0]),m=this.projectPosition([o,a,0])):(p=c.projectPosition([s,r,0]),m=c.projectPosition([o,a,0])),lM([p[0]-d[0],p[1]-d[1],m[0]-d[0],m[1]-d[1]],g,g)}_commonToWorldBounds(e){const[t,n,s,r]=e,{viewport:o}=this.context,a=o.unprojectPosition([t,n]),c=o.unprojectPosition([s,r]);return a.slice(0,2).concat(c.slice(0,2))}}gl.layerName="HeatmapLayer";gl.defaultProps=CM;const RM=30,Ko=180,hs=7,BM=20,OM={1:[0,184,98],0:[236,28,36]},kM={1:[62,150,104,150],0:[176,74,68,150]},DM=[255,184,28];function ti(i,e){let t=0,n=i.length;for(;t<n;){const s=t+n>>1;i[s]<e?t=s+1:n=s}return t}function ii(i,e){let t=0,n=i.length;for(;t<n;){const s=t+n>>1;i[s]<=e?t=s+1:n=s}return t}function $M(i,e=5){const t=10**e,n=[];let s=0,r=0,o=0;for(;s<i.length;){for(const a of[0,1]){let c=0,l=0,u;do u=i.charCodeAt(s++)-63,l|=(u&31)<<c,c+=5;while(u>=32);const f=l&1?~(l>>1):l>>1;a===0?r+=f:o+=f}n.push(o/t,r/t)}return n}function FM(i){const e=new Map;if(!(i!=null&&i.routes))return e;const t=i.precision??5;for(const[n,s,r]of i.routes)e.set(n+"-"+s,r.length?$M(r,t):null);return e}const uc=Math.cos(45.76*Math.PI/180);function NM(i,e,t,n,s,r=10){const o=(t-i)*uc,a=n-e,c=(i+t)/2-a*s/uc,l=(e+n)/2+o*s,u=[];for(let f=0;f<r;f++){const d=f/(r-1),g=1-d;u.push(g*g*i+2*g*d*c+d*d*t,g*g*e+2*g*d*l+d*d*n)}return u}function wd(i){const e=i.length/2,t=new Float32Array(e);let n=0;for(let s=1;s<e;s++){const r=(i[2*s]-i[2*s-2])*uc,o=i[2*s+1]-i[2*s-1];n+=Math.hypot(r,o),t[s]=n}if(n>0)for(let s=1;s<e;s++)t[s]/=n;else for(let s=1;s<e;s++)t[s]=s/(e-1);return t}async function UM(i,{stations:e,day:t,routes:n=new Map,onTick:s,onStationClick:r,startMinute:o=435}){const a=new Map(e.map(T=>[T.n,T])),c=t.trips,l=new Map;let u=0,f=0;function d(T,I,$){const j=T+"-"+I;let F=l.get(j);if(F)return F;let W=n.get(j);if(!W){const G=n.get(I+"-"+T);if(G){W=[];for(let oe=G.length-2;oe>=0;oe-=2)W.push(G[oe],G[oe+1])}}if(W&&W.length>=4)F={coords:W,frac:wd(W),routed:!0};else{const G=a.get(T),oe=a.get(I),ye=NM(G.lon,G.lat,oe.lon,oe.lat,$);F={coords:ye,frac:wd(ye),routed:!1}}return l.set(j,F),F}const g=[];for(let T=0;T<c.dep.length;T++){const I=c.from[T],$=c.to[T];if(I===$||c.dur[T]>Ko||!a.has(I)||!a.has($))continue;const j=((g.length*9301+49297)%233280/233280-.5)*.3,F=d(I,$,j);f++,F.routed&&u++,g.push({dep:c.dep[T]+T*7919%60/60,dur:Math.max(1,c.dur[T]),a:I,b:$,e:c.e[T]?1:0,p:F})}g.sort((T,I)=>T.dep-I.dep);const p=Float64Array.from(g,T=>T.dep),m=[];for(let T=0;T<24;T++){const I=ti(p,T*60),$=ti(p,(T+1)*60);let j=0,F=T*60;for(let Fe=I;Fe<$;Fe++)j+=g[Fe].p.coords.length/2,F=Math.max(F,g[Fe].dep+g[Fe].dur);const W=new Float32Array(j*2),G=new Float32Array(j),oe=new Uint8Array(j*4),ye=new Uint32Array($-I);let Ni=0;for(let Fe=I;Fe<$;Fe++){const Ui=g[Fe],wl=Ui.p.coords,Ep=Ui.p.frac,xl=wl.length/2,Sp=kM[Ui.e];ye[Fe-I]=Ni,W.set(wl,Ni*2);for(let zi=0;zi<xl;zi++)G[Ni+zi]=Ui.dep+Ep[zi]*Ui.dur,oe.set(Sp,(Ni+zi)*4);Ni+=xl}m.push({h:T,lo:I,hi:$,maxEnd:F,data:{length:$-I,startIndices:ye,attributes:{getPath:{value:W,size:2},getTimestamps:{value:G,size:1},getColor:{value:oe,size:4,normalized:!0}}}})}function b(T,I,$){const j=Math.min(1,Math.max(0,(I-T.dep)/T.dur)),F=T.p.frac,W=T.p.coords;let G=ii(F,j)-1;G>=F.length-1&&(G=F.length-2),G<0&&(G=0);const oe=F[G+1]-F[G],ye=oe>0?(j-F[G])/oe:0;return $[0]=W[2*G]+(W[2*G+2]-W[2*G])*ye,$[1]=W[2*G+1]+(W[2*G+3]-W[2*G+1])*ye,$}const v=[];let _=1;for(let T=0;T<24;T++){const I=ti(p,T*60),$=ti(p,(T+1)*60),j=new Map;for(let W=I;W<$;W++){const G=g[W].a+"-"+g[W].b;j.set(G,(j.get(G)||0)+1)}const F=[...j.entries()].sort((W,G)=>G[1]-W[1]).slice(0,BM).map(([W,G])=>{const[oe,ye]=W.split("-").map(Number);return{a:oe,b:ye,c:G,p:d(oe,ye,.12),h:T}});F[0]&&(_=Math.max(_,F[0].c)),v.push(F)}const y=new Array(144).fill(0);for(const T of c.dep)y[Math.min(143,Math.floor(T/10))]++;const w=document.createElement("div");w.className="map-gl",i.append(w);const x=(T,I)=>{const $=[...T].sort((j,F)=>j-F);return $[Math.floor(I*($.length-1))]},P=e.map(T=>T.lon),L=e.map(T=>T.lat),C=[[x(P,.05),x(L,.05)],[x(P,.95),x(L,.95)]],O=[[Math.min(...P),Math.min(...L)],[Math.max(...P),Math.max(...L)]],M=await Ap(w,{bounds:C,padding:24,interactive:!0,cooperative:!0});if(!M)return i.insertAdjacentHTML("beforeend",'<p class="map-error">Ton navigateur ne peut pas afficher la carte (WebGL désactivé).</p>'),null;class k{onAdd(){const I=document.createElement("div");I.className="maplibregl-ctrl maplibregl-ctrl-group",I.innerHTML='<button type="button" class="fit-all" title="Voir toute la métropole" aria-label="Voir toute la métropole"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/></svg></button>';let $=!1;return I.firstChild.addEventListener("click",()=>{$=!$,M.fitBounds($?O:C,{padding:24,duration:900}),I.firstChild.title=$?"Revenir au centre":"Voir toute la métropole"}),I}onRemove(){}}M.addControl(new k,"top-right");let A=o,B=!0,D="trips",ee=.1,re=[],fe=0;function wt(){const T=ti(p,A-Ko),I=ii(p,A);re=[];for(let $=T;$<I;$++)g[$].dep+g[$].dur+hs>A&&re.push($);fe=I}const pl=e,$i=()=>new yn({id:"stations",data:pl,getPosition:T=>[T.lon,T.lat],radiusUnits:"pixels",getRadius:2.2,getFillColor:[181,174,158,70],pickable:!0,autoHighlight:!0,highlightColor:[255,184,28,255]}),ml=[0,0];let Nr=[],Ur=[],zr=-1;function vp(){const T=[];for(const I of m){const $=I.data.length>0&&I.h*60<=A+1&&I.maxEnd+hs>=A;T.push(new hl({id:"trips-"+I.h,data:I.data,visible:$,_pathType:"open",positionFormat:"XY",currentTime:A,trailLength:hs,fadeTrail:!0,widthUnits:"pixels",getWidth:1.6,widthMinPixels:1.2,capRounded:!0,jointRounded:!0}))}Nr=[];for(const I of re){const $=g[I];if($.dep+$.dur<=A)continue;const j=b($,A,ml);Nr.push({x:j[0],y:j[1],e:$.e})}return T.push(new yn({id:"heads",data:Nr,getPosition:I=>[I.x,I.y],getFillColor:I=>OM[I.e],radiusUnits:"meters",getRadius:28,radiusMinPixels:1.8,radiusMaxPixels:5,stroked:!0,getLineColor:[11,13,20,200],lineWidthUnits:"pixels",getLineWidth:.6,updateTriggers:{getPosition:A}})),T}function wp(){const T=Math.floor(A/60)%24,I=v[T],$=performance.now()/1e3%1,j=[];for(const F of I){const W=2+Math.round(4*Math.sqrt(F.c/_));for(let G=0;G<W;G++){const oe=($+G/W)%1,ye=b({dep:0,dur:1,p:F.p},oe,[0,0]);j.push({x:ye[0],y:ye[1]})}}return[new Fr({id:"flows",data:I,getPath:F=>F.p.coords,positionFormat:"XY",_pathType:"open",getWidth:F=>1.5+8*Math.sqrt(F.c/_),widthUnits:"pixels",capRounded:!0,jointRounded:!0,getColor:F=>[...DM,Math.round(70+170*Math.sqrt(F.c/_))],pickable:!0,autoHighlight:!0,highlightColor:[255,217,138,255],updateTriggers:{getWidth:T,getColor:T}}),new yn({id:"flow-dots",data:j,getPosition:F=>[F.x,F.y],radiusUnits:"pixels",getRadius:2.2,getFillColor:[11,13,20,230],updateTriggers:{getPosition:$}})]}function xp(){const T=Math.round(A*2)/2;if(T!==zr){zr=T,Ur=[];for(let I=A-15;I<=A;I+=.5){const $=ti(p,I-Ko),j=ii(p,I);for(let F=$;F<j;F++){const W=g[F];if(W.dep+W.dur<=I)continue;const G=b(W,I,ml);Ur.push([G[0],G[1]])}}}return[new gl({id:"heat",data:Ur,getPosition:I=>I,getWeight:1,radiusPixels:18,intensity:1,threshold:.03,colorRange:[[20,40,70],[38,78,128],[64,130,190],[140,150,120],[230,170,40],[255,205,100]],updateTriggers:{getPosition:zr}})]}const bl=new CC({interleaved:!1,layers:[],getCursor:({isHovering:T})=>T?"pointer":"grab",getTooltip:({object:T,layer:I})=>{if(!T||!I)return null;if(I.id==="stations")return{html:`<b>${ke(T.name)}</b><br><span>Voir la fiche de la station</span>`,className:"map-tip"};if(I.id==="flows"){const $=a.get(T.a),j=a.get(T.b);return{html:`<b>${ke($.name)} → ${ke(j.name)}</b><br><span>${le(T.c)} trajets entre ${T.h} h et ${T.h+1} h</span>`,className:"map-tip"}}return null},onClick:({object:T,layer:I})=>{T&&(I==null?void 0:I.id)==="stations"&&(r==null||r(T.n))}});M.addControl(bl);function Pp(){const T=[$i()];D==="trips"?T.push(...vp()):D==="flux"?T.push(...wp()):T.push(...xp()),bl.setProps({layers:T})}let Fi=performance.now(),Gr=0,yl=!0;function _l(T){const I=Math.min(.05,(T-Fi)/1e3);if(Fi=T,yl){if(B){A+=I*RM*ee,A>=1440&&(A=0,wt());const $=ii(p,A);for(let j=fe;j<$;j++)re.push(j);fe=$,re=re.filter(j=>g[j].dep+g[j].dur+hs>A)}Pp(),s==null||s(A,ii(c.dep,A))}Gr=requestAnimationFrame(_l)}const vl=new IntersectionObserver(([T])=>{yl=T.isIntersecting,Fi=performance.now()});return vl.observe(i),wt(),window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(B=!1,A=8.5*60,wt()),Gr=requestAnimationFrame(_l),{get playing(){return B},get mode(){return D},get time(){return A},profile:y,routedShare:f?u/f:0,isFallback:!!M.isFallback,toggle(){return B=!B,Fi=performance.now(),B},play(){B=!0,Fi=performance.now()},pause(){B=!1},setTime(T){A=Math.max(0,Math.min(1439.9,T)),wt(),s==null||s(A,ii(c.dep,A))},setMode(T){D=T},setSpeed(T){ee=T},destroy(){cancelAnimationFrame(Gr),vl.disconnect(),M.remove()}}}const ne=i=>document.getElementById(i),zM=["","lun.","mar.","mer.","jeu.","ven.","sam.","dim."];function GM(i){const e=Math.floor(i/60);return e<5?"Les noctambules rentrent des quais et des Pentes.":e<7?"Les premiers vélos quittent les quartiers.":e<10?"Heure de pointe : tout converge vers les campus et la Part-Dieu.":e<16?"La ville roule à son rythme, de place en place.":e<20?"Le grand retour : la Part-Dieu se vide, les Pentes se remplissent.":"La nuit tombe, la Presqu’île prend le relais."}const jM={trips:"Chaque point est un vélo en train de rouler.",flux:"Les 20 trajets les plus fréquents de l’heure. Plus le trait est épais, plus il y a de vélos ; les points montrent le sens.",heat:"Là où roulent le plus de vélos en ce moment."};function VM(i){const e=Math.max(...i,1);return`<svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,40 ${i.map((n,s)=>`${(s/143*1e3).toFixed(1)},${(40-n/e*36).toFixed(1)}`).join(" ")} 1000,40" fill="#232838"/></svg>`}async function WM(i,e,t,n){ne("hero-count").textContent=le(Math.round(t.weekday_avg/1e3)*1e3),ne("hero-eyebrow").textContent=`Le ${ui(e.date)}, rejoué en 48 secondes`;const s=le(e.trips.dep.length);ne("map-date").textContent=ui(e.date);const r=ne("map-clock"),o=ne("map-count"),a=ne("clock"),c=ne("counter"),l=ne("phase"),u=ne("time");let f=-1,d=!1;const g=await UM(ne("map-box"),{stations:i,day:e,routes:FM(n),onStationClick:_=>{location.href=`station.html#${_}`},onTick(_,y){const w=Math.floor(_);w!==f&&(f=w,a.textContent=Jo(w),c.textContent=le(y),r.textContent=Jo(w),o.textContent=`${le(y)} / ${s} trajets`,l.textContent=GM(w),d||(u.value=w),u.style.setProperty("--p",(w/1439*100).toFixed(2)+"%"))}});if(!g)return;ne("timeline-profile").innerHTML=VM(g.profile),g.routedShare<.5&&(ne("route-note").hidden=!1),console.info(`Itinéraires : ${Math.round(g.routedShare*100)} % des trajets suivent les rues`+(n?` (routes.json du ${n.date}, journée du ${e.date})`:" (pas de routes.json)"));const p=ne("play"),m=()=>{p.innerHTML=Ee(g.playing?"player-pause":"player-play",{size:20}),p.setAttribute("aria-label",g.playing?"Mettre la journée en pause":"Lancer la journée"),p.setAttribute("aria-pressed",String(!g.playing))};p.addEventListener("click",()=>{g.toggle(),m()}),ne("speed").addEventListener("change",_=>g.setSpeed(Number(_.target.value))),u.addEventListener("input",()=>{d=!0,g.setTime(Number(u.value))}),u.addEventListener("change",()=>{d=!1});const b=[...document.querySelectorAll("[data-mode]")],v=_=>{g.setMode(_),b.forEach(y=>y.setAttribute("aria-pressed",String(y.dataset.mode===_))),ne("mode-help").textContent=jM[_],ne("map-legend").hidden=_!=="trips"};b.forEach(_=>_.addEventListener("click",()=>v(_.dataset.mode))),v("trips"),m()}function HM(i){const e=(t,n,s,r)=>`
      <div class="big-stat">
        <span class="ico-round">${Ee(t)}</span>
        <span class="v">${n}</span>
        <span class="t">${s}</span>
        <span class="d">${r}</span>
      </div>`;ne("chiffres").innerHTML=`
  <div class="wrap">
    <p class="intro">Du ${Ss(i.period.start)} au ${Ss(i.period.end)}, à Lyon, il faut…</p>
    <div class="big-stats">
      ${e("hourglass",`${We(i.hours_for_one_year)}&nbsp;h`,"pour pédaler une année entière",`Mis bout à bout, les trajets d’une seule journée font plus d’un an de vélo non-stop. Sur toute la période : ${le(i.years_total)} ans.`)}
      ${e("world",`${We(i.hours_for_earth_tour)}&nbsp;h`,"pour faire le tour de la Terre",`Et encore, à vol d’oiseau : par les rues, c’est plus vite. Sur toute la période : ${le(i.earth_tours)} tours.`)}
      ${e("stopwatch",`${We(i.seconds_between_trips)}&nbsp;s`,"entre deux départs",`Jour et nuit, un Vélo’v quitte sa borne toutes les ${We(i.seconds_between_trips)} secondes. Sur toute la période : ${We(i.trips/1e6)} millions de trajets.`)}
    </div>
  </div>`}const en=(i,e,t)=>`<div class="chapter"><span class="chapter-ico">${Ee(e)}</span><span class="roman">${i}</span><span class="places">${t}</span></div>`;function xd(i,e,t){return i.map(n=>`
    <div class="bar-row">
      <span class="name" style="color: ${n.hill?"var(--text)":"var(--muted)"}">${wr(n.n,n.name)}</span>
      <div class="track"><div class="fill" style="width: ${Math.max(0,(n.pct-50)*2).toFixed(1)}%; background: ${n.hill?e:t}"></div></div>
      <span class="val">${We(n.pct)}</span>
    </div>`).join("")}function Pd(i,e){const t=Math.max(...i.map(s=>Math.abs(s.v)),...e.map(s=>Math.abs(s.v))),n=s=>{const r=s.v<0;return`<div class="flow-row">
      <span class="name">${wr(s.n,s.name)}</span>
      <div class="track"><div class="fill" style="width: ${Math.round(Math.abs(s.v)/t*100)}%; background: ${r?"var(--azur)":"var(--gold)"}"></div></div>
      <span class="val" style="color: ${r?"var(--azur-text)":"var(--gold)"}">${Mp(s.v)}</span></div>`};return`<div class="flow-sub">${Ee("arrow-down-left")} se remplissent</div>${i.map(n).join("")}
          <div class="flow-sub">${Ee("arrow-up-right")} se vident</div>${e.map(n).join("")}`}function _p(i){const e=(o,a)=>{let c=o;for(let l=o;l<=a;l++)i[l]>i[c]&&(c=l);return c},t=e(6,10),n=e(15,20),s=e(11,14),r=i[s]>i[s-1]&&i[s]>i[s+1]&&i[s]>1.05*Math.min(...i.slice(t,s))?s:null;return{m:t,n:r,e:n}}function qM(i){const e=Math.max(...i.weekday,...i.weekend)*1.12,t=c=>(c*960/23).toFixed(1),n=c=>(300-c/e*270).toFixed(1),s=c=>c.map((l,u)=>(u?"L":"M")+t(u)+" "+n(l)).join(" "),r=_p(i.weekday),o=(c,l)=>`<circle cx="${t(c)}" cy="${n(i.weekday[c])}" r="5" fill="#FFB81C"/>
    <text x="${t(c)}" y="${Number(n(i.weekday[c]))-14}" text-anchor="middle" fill="#EDE6D6" font-size="15" font-family="Fraunces Variable, serif" font-style="italic">${l}</text>
    <text x="${t(c)}" y="${Number(n(i.weekday[c]))-32}" text-anchor="middle" fill="#8C8575" font-size="12">${c} h · ${le(i.weekday[c])}</text>`,a=(c,l)=>`<rect x="${c}" y="0" width="${l-c}" height="300" fill="#121726"/>
    <text x="${(Number(c)+Number(l))/2}" y="22" text-anchor="middle" fill="#8C8575" font-size="13" letter-spacing="1.5">NUIT</text>`;return`<svg class="curve" viewBox="0 0 960 330" role="img" aria-label="Trajets par heure, en semaine et le week-end">
    ${a(0,t(6))}${a(t(22),960)}
    <line x1="0" y1="300" x2="960" y2="300" stroke="#232838"/>
    <path class="line" d="${s(i.weekend)}" fill="none" stroke="#6E8FB8" stroke-width="2.5" stroke-linejoin="round"/>
    <path class="line" d="${s(i.weekday)}" fill="none" stroke="#FFB81C" stroke-width="4" stroke-linejoin="round"/>
    ${o(r.m,"le matin")}${r.n!=null?o(r.n,"à midi"):""}${o(r.e,"le soir")}
    ${[0,6,12,18,23].map(c=>`<text x="${Math.min(Number(t(c)),925)}" y="324" fill="#8C8575" font-size="14">${c} h</text>`).join("")}
  </svg>`}function YM(i,e){const t=i.hills,n=i.duel,s=n.ELECTRICAL,r=n.MECHANICAL,o=s.per_bike_day/r.per_bike_day,a=_p(e.weekday),c=a.n!=null?"trois fois":"deux fois",l=[2,3,4,5,6,7,1].map(y=>i.nights.find(w=>w.dow===y)).filter(Boolean),u=Math.max(...l.map(y=>y.v)),f=y=>{var w;return((w=i.nights.find(x=>x.dow===y))==null?void 0:w.v)||0},d=f(6),g=f(7),p=f(5),m=[2,3,4].map(f).filter(y=>y>0),b=m.length?m.reduce((y,w)=>y+w,0)/m.length:1,v=i.night_capital,_=wr(v.station,v.name);ne("histoires").innerHTML=`
  ${ji({icon:"mountain",merge:640,color:"var(--green)"})}
  <section class="story" aria-labelledby="h1-collines"><div class="wrap">
    <div class="story-text">
      ${en("I.","mountain","Croix-Rousse · Fourvière · Caluire")}
      <h2 class="h-section" id="h1-collines">Les collines sont <em>électriques</em></h2>
      <p class="lede">Pour monter sur les collines, ${We(t.climb_pct)}&nbsp;% des Lyonnais prennent un électrique. Classe les stations selon la part d’électrique, et le relief de Lyon se dessine tout seul.</p>
    </div>
    <div class="story-vis bars" data-reveal>
      <div class="bars-head"><span>Station</span><span>Part d’électrique (de 50 à 100 %)</span><span style="text-align: right">%</span></div>
      ${xd(t.top.map(y=>({...y,hill:!0})),"var(--green)","")}
      <div class="bars-gap">…</div>
      ${xd(t.bottom.map(y=>({...y,hill:!1})),"","#1F5A3A")}
    </div>
  </div></section>

  ${ji({icon:"sunrise",merge:760,flip:!0})}
  <section class="story stack" aria-labelledby="h2-flux"><div class="wrap">
    <div class="story-text" style="max-width: 780px">
      ${en("II.","sunrise","La Doua · Gerland · Part-Dieu · Les Pentes")}
      <h2 class="h-section" id="h2-flux">Le matin, Lyon va <em>en cours</em>. Le soir, elle remonte <em>sur les Pentes</em>.</h2>
      <p class="lede">Solde moyen de vélos par station, un jour de semaine. Le matin, les campus se remplissent. Le soir, la Part-Dieu se vide et les gones remontent vers le 1<sup>er</sup>.</p>
    </div>
    <div class="twin" data-reveal>
      <div class="card"><div class="head"><span class="serif">${Ee("sunrise")} 7 h – 10 h</span><span class="note">vélos gagnés ou perdus par matin</span></div>${Pd(i.morning.fill,i.morning.empty)}</div>
      <div class="card"><div class="head"><span class="serif">${Ee("sunset")} 17 h – 20 h</span><span class="note">vélos gagnés ou perdus par soir</span></div>${Pd(i.evening.fill,i.evening.empty)}</div>
    </div>
  </div></section>

  ${ji({icon:"heartbeat",merge:580})}
  <section class="story" aria-labelledby="h3-coeur"><div class="wrap">
    <div class="story-text">
      ${en("III.","heartbeat","Toute la Métropole")}
      <h2 class="h-section" id="h3-coeur">Un cœur qui bat <em>${c}</em> par jour</h2>
      <p class="lede">En semaine, Lyon s’emballe ${a.n!=null?"trois fois : pour aller au travail, à la pause de midi, puis":"deux fois : pour aller au travail, puis"} au retour du soir, quand ${le(e.weekday[a.e])} trajets partent en une heure. Le week-end, pas de pointe : la ville se lève tard et roule tout l’après-midi.</p>
    </div>
    <div class="story-vis" data-reveal>
      ${qM(e)}
      <div class="legend" style="padding-top: 10px">
        <span><i class="swatch" style="background: var(--gold); height: 4px"></i>Semaine (trajets par heure)</span>
        <span><i class="swatch" style="background: #6E8FB8"></i>Week-end</span>
      </div>
    </div>
  </div></section>

  ${ji({icon:"moon",merge:820,flip:!0,color:"var(--gold-soft)"})}
  <section class="story reverse" aria-labelledby="h4-nuit"><div class="wrap">
    <div class="story-vis nights" data-reveal>
      <div class="cols">${l.map(y=>`
        <div class="col"><span class="v">${le(y.v)}</span><div class="b${y.dow===6||y.dow===7?" we":""}" style="height: ${Math.max(2,Math.round(y.v/u*210))}px"></div></div>`).join("")}</div>
      <div class="labels">${l.map(y=>`<span>${zM[y.dow===1?7:y.dow-1]}<br>soir</span>`).join("")}</div>
      <p class="note">Nombre moyen de trajets partis entre minuit et 5 h, selon le soir de la semaine. En doré : le week-end.</p>
    </div>
    <div class="story-text">
      ${en("IV.","moon","Presqu’île · "+ke(v.name))}
      <h2 class="h-section" id="h4-nuit">Lyon ne dort <em>jamais vraiment</em></h2>
      <p class="lede">Entre minuit et 5 h, il y a toujours des Vélo’v qui roulent : environ ${le(b)} trajets une nuit de semaine.
        Le vendredi soir, on passe à ${le(d)}, et le samedi soir à ${le(g)} : ${We(Math.max(d,g)/b)} fois plus.${p>1.15*b?` Le jeudi soir, les étudiants ouvrent le bal (${le(p)}).`:""}</p>
      <p class="lede">La station d’où partent le plus de noctambules : ${_}.</p>
      ${i.nights_note?`<p class="note">${ke(i.nights_note)}</p>`:""}
    </div>
  </div></section>

  ${ji({icon:"bolt",merge:700,color:"var(--green)"})}
  <section class="story" aria-labelledby="h5-duel"><div class="wrap">
    <div class="story-text">
      ${en("V.","bolt","Les "+le(i.fleet_size)+" vélos du parc")}
      <h2 class="h-section" id="h5-duel">L’électrique roule <em>${o>=1.8&&o<2.2?"deux fois plus":We(o)+" fois plus"}</em></h2>
      <p class="lede">${Math.round(s.fleet_pct)}&nbsp;% de la flotte, mais ${Math.round(s.trips_pct)}&nbsp;% des trajets. Un Vélo’v électrique repart en moyenne toutes les ${le(1440/s.per_bike_day)} minutes, un mécanique toutes les ${le(1440/r.per_bike_day)}.</p>
    </div>
    <div class="story-vis duel" data-reveal>
      ${[["ELECTRICAL",s,"green","bolt","Électrique"],["MECHANICAL",r,"red","bike","Mécanique"]].map(([,y,w,x,P])=>`
      <div class="card duel-card ${w}">
        <span class="k ${w}">${Ee(x)} ${P}</span>
        <span class="v ${w}">${We(y.per_bike_day)}</span>
        <span style="color: var(--text-2)">trajets par vélo et par jour</span>
        <div class="split"><div class="track"><div class="fill" style="width: ${y.fleet_pct}%"></div></div><span>${Math.round(y.fleet_pct)} % de la flotte</span></div>
        <div class="split"><div class="track"><div class="fill" style="width: ${y.trips_pct}%"></div></div><span>${Math.round(y.trips_pct)} % des trajets</span></div>
      </div>`).join("")}
    </div>
  </div></section>`}const XM={"Journée record":"calendar-event","Plus long trajet":"route","Le vélo star":"bike","La station reine":"crown","Capitale de la nuit":"moon","Le duo inséparable":"arrows-exchange","La plus longue location":"hourglass","Le plus court favori":"ruler-measure"};function ZM(i,e){const t=i.simultaneous.at;ne("palmares").innerHTML=`
  <div class="wrap">
    <div class="top">
      <div style="display: flex; flex-direction: column; gap: 12px">
        <p class="eyebrow">${Ee("trophy")} Saison ${e.period.start.slice(0,4)} · ${ui(e.period.start,!1)} – ${ui(e.period.end,!1)}</p>
        <h2 class="h-section" id="titre-palmares" style="font-size: clamp(48px, 6vw, 64px)">Le <em>palmarès</em></h2>
      </div>
      <p class="lede" style="max-width: 420px; font-size: 16px">Les records de la saison, mis à jour chaque nuit. Clique sur une station pour voir sa fiche.</p>
    </div>
    <div class="record-hero">
      <div style="display: flex; flex-direction: column; gap: 8px">
        <p class="eyebrow">${Ee("flame")} Record absolu</p>
        <span class="v">${le(i.simultaneous.n)}</span>
        <span class="serif it" style="font-size: 26px">vélos en circulation au même instant</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 6px; max-width: 380px">
        <span class="serif" style="font-size: 28px">${ui(t).replace(/^./,n=>n.toUpperCase())},<br>à <span style="white-space: nowrap">${Jo(Number(t.slice(11,13))*60+Number(t.slice(14,16)))}</span></span>
        ${i.simultaneous.comment?`<span style="color: var(--text-2)">${ke(i.simultaneous.comment)}</span>`:""}
      </div>
    </div>
    <div class="records">${i.items.map(n=>`
      <div class="record">
        <span class="k">${Ee(XM[n.label]||"sparkles")}${ke(n.label)}</span>
        <span class="v">${Pl(n.value,n.st)}</span>
        <span class="d">${Pl(n.detail,n.st)}</span>
      </div>`).join("")}
    </div>
  </div>`}async function KM(){ne("skyline").innerHTML=Gp(),document.querySelector(".teaser-ico").innerHTML=Ee("truck");const i=Cp("routes.json"),[e,t,n,s,r,o]=await Promise.all([Ht("summary.json"),Ht("hourly.json"),Ht("stories.json"),Ht("records.json"),Ht("stations.json"),Ht("day.json")]);HM(e),YM(n,t),ZM(s,e),Np(),ne("updated").innerHTML=(e.sample?'<span class="sample-badge">Données d’exemple</span> ':"")+`Données du ${Ss(e.period.start)} au ${Ss(e.period.end)} · mises à jour le ${ui(e.generated_at,!1)}.`,i.then(a=>WM(r,o,e,a)).catch(a=>console.error(a))}KM().catch(i=>{console.error(i),document.getElementById("histoires").innerHTML='<p class="wrap note" style="padding: 40px 24px">Les données n’ont pas pu être chargées.</p>'});export{KT as A,Bn as B,Wa as C,Q as G,_t as M,ue as T,bw as a,Zi as b,BL as c,iI as d,sc as e,Vx as f,vt as g,CL as h,ML as i,IL as j,HL as k,$L as r};
