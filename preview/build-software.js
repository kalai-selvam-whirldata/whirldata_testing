// Generates software-engineering-v1.html, -v2.html, -v3.html (standalone pages, shared copy + dark/gold Liquid Glass theme)
const fs = require('fs'), path = require('path');
const BOOK = 'https://calendly.com/ara-whirldatascience/the-data-architecture-strategy-audit';
const hero = '../images/v1-semantic-glass-nodes.jpg';

/* ---------------- shared copy ---------------- */
const C = {
  eyebrow: 'SOFTWARE ENGINEERING',
  h1: 'Web and mobile apps|that reach *production.*',
  lead: 'Plenty of apps look great in a demo and then struggle with real users: slow when busy, hard to change, easy to break. Whirldata builds web and mobile software the way it will actually be used: tested, secure and documented, then handed over so your own team can run it with confidence.',
  problem: { eb: 'THE PROBLEM', h: 'A prototype is not a product.', sub: 'Demos hide the hard parts. These are the signs the software you have was never built to last.',
    items: [['It works on the demo laptop, not for real users.', 'Pages slow to a crawl or time out as soon as more than a handful of people use them.'],
            ['One small change breaks three other things.', 'Nobody dares to release on a Friday, so improvements queue up for months.'],
            ['Nobody can say whether it is secure.', 'Passwords, keys and customer data live wherever it was quickest to put them.'],
            ['Only the original developer understands it.', 'When they leave, the knowledge leaves too, and every fix gets slower and costlier.']] },
  build: { eb: 'WHAT WE BUILD', h: 'Software your business can depend on.',
    items: [['Full-stack web applications', 'Customer portals, internal tools and platforms, built end to end: the screens people use and the systems behind them.'],
            ['Mobile apps for iOS and Android', 'Fast, reliable apps that work on poor connections and ship through the app stores without drama.'],
            ['APIs and integrations', 'Clean, documented connections between your apps and the systems you already run: payments, CRM, ERP, data platforms.'],
            ['Legacy modernization', 'We rebuild or gradually replace ageing systems without stopping the business, moving one piece at a time.']] },
  rigor: { eb: 'OUR ENGINEERING RIGOR', h: 'Built to be trusted, not just to be shown.',
    items: [['Tested on every change', 'Automated tests run each time anyone changes the code, so problems are caught in minutes, not by your customers.'],
            ['Secure by design', 'Access control, protected secrets, dependency checks and a security review before anything goes live.'],
            ['A clean handover', 'Clear documentation, runbooks and training. You own the code and your team can run it without us.']] },
  out: { eb: 'WHAT CHANGES FOR YOU', h: 'Real business outcomes.',
    items: [['Releases become routine', 'Shipping an improvement stops being a stressful event and becomes a normal Tuesday.'],
            ['Fewer surprises in production', 'Testing, monitoring and alerts mean problems are found early and fixed before they spread.'],
            ['Your team stays in control', 'You hold the code, the documentation and the know-how, with no lock-in to us.'],
            ['Faster from idea to real users', 'A solid foundation means each new feature costs less than the last.']] },
  phases: [['Architecture', 'We agree what to build, how the pieces fit, and what success looks like, before a line of code is written.', ['Requirements and user journeys', 'System design and technology choices', 'Delivery plan with clear milestones']],
           ['Build', 'We build in small, working steps you can see and try every week, not in one big reveal at the end.', ['Weekly working demos', 'Code reviewed by a second engineer', 'Automated tests written alongside features']],
           ['Hardening & QA', 'We deliberately try to break it: load, security and edge cases, then fix what we find.', ['Load and performance testing', 'Security review and fixes', 'Accessibility and device checks']],
           ['Production Handover', 'We launch with monitoring in place, then hand over everything your team needs to own it.', ['Monitored, backed-up live system', 'Documentation and runbooks', 'Training for your team']]],
  cta: { eb: 'THE NEXT STEP', h: 'Talk to the engineers|who would build it.', p: 'Tell us what you need to put in front of real users. We will tell you honestly how we would build it and what it takes.' }
};
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const kin = (t, tag, cls = '') => `<${tag} class="kin ${cls}" data-kin="${e(t)}">${e(t.replace(/\*/g, '').replace(/\|/g, ' '))}</${tag}>`;

/* ---------------- shared CSS ---------------- */
const BASE_CSS = String.raw`
@property --sl{syntax:'<number>';inherits:false;initial-value:0}
@property --ang{syntax:'<angle>';inherits:false;initial-value:0deg}
:root{--bg:#100d0a;--amber:#f0a830;--gold-l:#ffd98a;--ink:#f2eadc;--mute:#b9ad9d;--bad:#e5806b;--ok:#34e0a8;--ease:cubic-bezier(.2,.7,.2,1)}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font:18px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--bg);overflow-x:hidden}
a{color:inherit}p{color:var(--mute)}b,em{color:var(--amber);font-style:normal;font-weight:650}
.orb{position:fixed;border-radius:50%;filter:blur(90px);pointer-events:none;z-index:0;will-change:transform}
.o1{width:540px;height:540px;right:-160px;top:6vh;background:#f0a83024}.o2{width:640px;height:640px;left:-240px;top:62vh;background:#f0a8301a}
.cursor{position:fixed;left:0;top:0;width:560px;height:560px;margin:-280px 0 0 -280px;border-radius:50%;background:radial-gradient(closest-side,#f0a8301a,transparent);pointer-events:none;z-index:0;opacity:0;transition:opacity .6s}.cursor.on{opacity:1}
.prog{position:fixed;left:0;top:0;height:2px;width:100%;background:linear-gradient(90deg,var(--amber),var(--gold-l));transform-origin:left;transform:scaleX(var(--sp,0));z-index:60;box-shadow:0 0 10px var(--amber)}
main{position:relative;z-index:1}section{position:relative}
.w{max-width:1080px;margin:auto;padding:90px 24px}
.eb{color:var(--amber);letter-spacing:.16em;font-size:12px;font-weight:600;margin:0 0 6px}
h1,h2{margin:.2em 0 .5em;font-weight:650;letter-spacing:-.02em;line-height:1.08}h1{font-size:clamp(34px,5vw,64px)}h2{font-size:clamp(28px,4vw,48px)}h3{margin:.2em 0;font-size:20px;font-weight:600}
.sub{max-width:620px;margin:0 0 36px}.lede{font-size:clamp(19px,2.1vw,25px);line-height:1.55;color:var(--ink);max-width:800px;font-weight:500;margin:0}
nav{position:fixed;top:0;left:0;right:0;z-index:50;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 28px;background:#100d0acc;backdrop-filter:blur(14px);border-bottom:1px solid #ffffff14}
.brand{font-weight:700;letter-spacing:-.02em;text-decoration:none}.brand i{font-style:normal;color:var(--amber)}
.tabs{display:flex;gap:6px;align-items:center}.tabs a{color:var(--mute);text-decoration:none;font-size:14px;padding:7px 14px;border-radius:999px;border:1px solid transparent;transition:all .25s;white-space:nowrap}
.tabs a:hover{color:var(--ink);border-color:#ffffff24}.tabs a.cur{background:#ffffff12;color:var(--ink);border-color:#f0a83055}.tabs .sep{width:1px;height:20px;background:#ffffff22;margin:0 6px}
.kw{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.16em;margin-bottom:-.16em}
.kw>span{display:inline-block;transform:translateY(115%) rotate(4deg);transform-origin:left bottom;transition:transform 1.05s var(--ease);transition-delay:calc(var(--i)*65ms)}.on .kw>span{transform:none}
.fade{opacity:0;transform:translateY(26px);transition:opacity .9s ease var(--d,0s),transform .9s var(--ease) var(--d,0s)}.fade.on{opacity:1;transform:none}
.glass{position:relative;--mx:50%;--my:50%;--sl:0;--ang:0deg;border:1px solid #ffffff1c;border-radius:24px;
 background:radial-gradient(300px circle at var(--mx) var(--my),rgba(255,222,150,calc(var(--sl)*.24)),transparent 70%),radial-gradient(260px circle at calc(100% - var(--mx)) calc(100% - var(--my)),rgba(240,168,48,calc(var(--sl)*.12)),transparent 70%),linear-gradient(145deg,rgba(240,168,48,.09),rgba(255,255,255,.035));
 backdrop-filter:blur(18px) saturate(1.35);-webkit-backdrop-filter:blur(18px) saturate(1.35);box-shadow:inset 0 1px 0 #ffffff26,0 18px 60px #0008;transition:--sl .4s ease}
.glass:hover{--sl:1}
.glass:after{content:'';position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;background:conic-gradient(from var(--ang),transparent 0 52%,rgba(255,214,140,calc(.25 + var(--sl)*.75)) 72%,transparent 92%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.tilt{transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .3s ease-out,--sl .4s;will-change:transform}
.hero{position:relative;overflow:hidden}.hbg{position:absolute;inset:-80px -20px 0;background:url('${hero}') 60% 50%/cover;opacity:.38;-webkit-mask-image:linear-gradient(#000 35%,transparent);mask-image:linear-gradient(#000 35%,transparent);will-change:transform}
.hero .w{position:relative;padding-top:150px;padding-bottom:100px}
.btns{margin-top:36px}.btn{display:inline-block;background:var(--amber);color:#14110e;padding:14px 30px;border-radius:999px;font-weight:650;text-decoration:none;margin:0 14px 12px 0;will-change:transform;transition:box-shadow .3s,background .3s}
.btn:hover{box-shadow:0 12px 36px #f0a83055}.btn.ghost{background:#ffffff0d;color:var(--ink);border:1px solid #ffffff30}.btn.ghost:hover{box-shadow:none;border-color:var(--amber)}
.grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.card{padding:28px}.card p{margin:.4em 0 0;font-size:16px}.card .n{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--amber);color:#14110e;font-weight:700;margin-bottom:8px}
.cta .band{padding:76px 24px;text-align:center;border-color:#f0a83055;box-shadow:0 0 100px #f0a83022;background:linear-gradient(145deg,#f0a83032,#f0a8300b)}.cta .band p:not(.eb){margin:0 auto 18px;max-width:540px}.cta .w{padding-bottom:120px}
footer{padding:26px 28px;border-top:1px solid #ffffff14;color:var(--mute);display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:14px;position:relative;z-index:1}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.fade,.kw>span{opacity:1;transform:none}html{scroll-behavior:auto}}
@media(max-width:900px){.grid2,.grid3,.grid4{grid-template-columns:1fr}.w{padding:64px 22px}.hero .w{padding-top:110px}.brand,.tabs .sep,.tabs .sm{display:none}nav{padding:0 12px}.tabs a{padding:7px 10px;font-size:13px}}
`.replace('${hero}', hero);

/* ---------------- shared JS ---------------- */
const BASE_JS = String.raw`
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var NS='http://www.w3.org/2000/svg',R=document.documentElement,Q=location.search,ALL=location.hash.indexOf('#all')===0;
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
function mk(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
if(Q.indexOf('static=1')>=0){var st=document.createElement('style');st.textContent='*{transition:none!important;animation:none!important}';document.head.appendChild(st)}
$$('[data-kin]').forEach(function(h){var n=0,emo=false;h.innerHTML=h.dataset.kin.split('|').map(function(l){return l.split(' ').map(function(w){var o=w.charAt(0)==='*',c=w.charAt(w.length-1)==='*',cl=w.replace(/^\*|\*$/g,'');if(o)emo=true;var t=emo?'<em>'+cl+'</em>':cl;if(c)emo=false;return'<span class="kw"><span style="--i:'+(n++)+'">'+t+'</span></span>'}).join(' ')}).join('<br>');h.setAttribute('aria-label',h.dataset.kin.replace(/[*|]/g,' '));h.classList.add('kinh')});
var rev=$$('.fade,.kinh');$$('.hero .kinh,.hero .fade').forEach(function(n){setTimeout(function(){n.classList.add('on')},120)});
rev=rev.filter(function(n){return!n.closest('.hero')});if(ALL)rev.forEach(function(n){n.classList.add('on')});
try{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.2});rev.forEach(function(n){io.observe(n)})}catch(_){rev.forEach(function(n){n.classList.add('on')})}
var cur=$('.cursor'),cx=innerWidth/2,cy=innerHeight/2,tx=cx,ty=cy,mags=$$('.mag'),mp=mags.map(function(){return{x:0,y:0,tx:0,ty:0}});
if(fine)addEventListener('pointermove',function(ev){tx=ev.clientX;ty=ev.clientY;cur.classList.add('on');var g=ev.target.closest&&ev.target.closest('.glass');
 if(g){var r=g.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;g.style.setProperty('--mx',x+'px');g.style.setProperty('--my',y+'px');g.style.setProperty('--ang',(Math.atan2(y-r.height/2,x-r.width/2)*180/Math.PI+90).toFixed(1)+'deg');
  if(g.classList.contains('tilt')&&!reduce){g.style.setProperty('--ry',((x/r.width-.5)*14).toFixed(2)+'deg');g.style.setProperty('--rx',((.5-y/r.height)*10).toFixed(2)+'deg')}}
 mags.forEach(function(m,i){var r=m.getBoundingClientRect(),dx=ev.clientX-(r.left+r.width/2),dy=ev.clientY-(r.top+r.height/2),R0=Math.max(r.width,r.height)*.9;if(Math.hypot(dx,dy)<R0){mp[i].tx=dx*.32;mp[i].ty=dy*.4}else{mp[i].tx=0;mp[i].ty=0}})},{passive:true});
$$('.tilt').forEach(function(c){c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
(function loop(){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;if(fine&&!reduce)cur.style.transform='translate3d('+cx+'px,'+cy+'px,0)';mags.forEach(function(m,i){var p=mp[i];p.x+=(p.tx-p.x)*.18;p.y+=(p.ty-p.y)*.18;m.style.transform='translate3d('+p.x.toFixed(2)+'px,'+p.y.toFixed(2)+'px,0)'});requestAnimationFrame(loop)})();
var hb=$('.hbg'),o1=$('.o1'),o2=$('.o2'),hooks=[],tick=false;
function onScroll(f){hooks.push(f)}
function update(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;R.style.setProperty('--sp',h>0?y/h:0);
 if(!reduce){hb.style.transform='translate3d(0,'+(y*.28)+'px,0) scale(1.05)';o1.style.transform='translateY('+(y*-.12)+'px)';o2.style.transform='translateY('+(y*-.2)+'px)'}hooks.forEach(function(f){f(y)})}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;update()})}},{passive:true});addEventListener('resize',update);
var so=Q.match(/[?&]solo=([a-z0-9]+)/);if(so)$$('main>section').forEach(function(x){if(x.id!==so[1])x.style.display='none'});
`;

/* ---------------- shared markup ---------------- */
function nav(cur) {
  const t = (n, f) => `<a${cur === n ? ' class="cur" aria-current="page"' : ''} href="software-engineering-v${n}.html">${f}</a>`;
  return `<nav aria-label="Main"><a class="brand" href="software-engineering-v1.html">Whirld<i>data</i></a><div class="tabs"><a href="cloud-engineering-v1.html">Cloud V1</a><a class="sm" href="cloud-engineering-v2.html">Cloud V2</a>${t(1, 'Software V1')}${t(2, 'Software V2')}${t(3, 'Software V3')}<span class="sep"></span><a class="sm" href="index.html">Semantic V1</a><a class="sm" href="semantic-ontology-v2.html">Semantic V2</a></div></nav>`;
}
const heroBlock = (extra = '') => `<section class="hero" data-sec><div class="hbg"></div><div class="w"><p class="eb" data-node>${C.eyebrow}</p>${kin(C.h1, 'h1')}<p class="lede fade" style="--d:.5s">${e(C.lead)}</p>
 <div class="btns fade" style="--d:.7s"><a class="btn mag" href="${BOOK}">Book a call</a><a class="btn ghost mag" href="#${extra || 'problem'}">See how we work</a></div></div></section>`;
const ctaBlock = `<section class="cta" data-sec><div class="w"><div class="glass band fade"><p class="eb" data-node>${C.cta.eb}</p>${kin(C.cta.h, 'h2')}<p>${e(C.cta.p)}</p><a class="btn mag" href="${BOOK}">Book a call</a></div></div></section>`;
const page = (n, title, css, body, js) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Software Engineering · ${title} (preview)</title>
<style>${BASE_CSS}${css}</style></head><body>
<div class="prog" aria-hidden="true"></div><div class="orb o1"></div><div class="orb o2"></div><div class="cursor" aria-hidden="true"></div>
${nav(n)}<main id="main">${body}</main><footer><span>Whirldata · Software engineering</span><span>Version ${n} preview</span></footer>
<script>(function(){${BASE_JS}${js}update();})();</script></body></html>`;
const cardsOf = (o, cls = 'card glass tilt', wrap = 'grid2', numbered = false) => `<div class="${wrap}">${o.items.map((it, i) => `<div class="fade" style="--d:${i * .08}s"><article class="${cls}" style="height:100%">${numbered ? `<span class="n">${i + 1}</span>` : ''}<h3>${e(it[0])}</h3><p>${e(it[1])}</p></article></div>`).join('')}</div>`;
const head = (o, extra = '') => `<p class="eb fade" data-node>${o.eb}</p>${kin(o.h, 'h2')}${o.sub ? `<p class="sub fade">${e(o.sub)}</p>` : ''}${extra}`;

/* ================= V1: blueprint & pipeline flow ================= */
const v1css = String.raw`
.thread{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:visible}
.t-base{fill:none;stroke:#ffffff14;stroke-width:2}.t-live{fill:none;stroke:var(--amber);stroke-width:2.6;stroke-linejoin:round;filter:drop-shadow(0 0 6px #f0a830)}
.t-head{fill:#ffe2a8;filter:drop-shadow(0 0 8px #f0a830)}.t-halo{fill:#f0a83030;transform-box:fill-box;transform-origin:center;animation:halo 2s ease-in-out infinite}@keyframes halo{50%{transform:scale(1.7);opacity:.3}}
.t-dots rect{fill:#1a1510;stroke:#ffffff30;stroke-width:2;transition:all .5s}.t-dots rect.lit{fill:var(--amber);stroke:var(--amber);filter:drop-shadow(0 0 8px #f0a830)}
.sym{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}.sym article{padding:26px}.sym h3{display:flex;gap:10px;align-items:flex-start}.sym h3:before{content:'✕';color:var(--bad);font-size:16px;margin-top:3px}.sym p{margin:.4em 0 0;font-size:16px}
.pp{position:relative;height:clamp(500px,64vh,640px);overflow:hidden;cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none;--p:50%;border-radius:24px;border:1px solid #ffffff1c;box-shadow:0 18px 60px #0008}
.pl{position:absolute;inset:0;display:grid;place-items:center;padding:24px}.prod{background:linear-gradient(145deg,#1d1710,#14100b)}.proto{background:#1a1210;clip-path:inset(0 calc(100% - var(--p)) 0 0)}
.proto:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,#ffffff07 0 1px,transparent 1px 26px)}
.pt{position:absolute;top:18px;z-index:3;padding:6px 12px;border:1px solid;font:600 11px ui-monospace,Consolas,monospace;letter-spacing:.12em;border-radius:999px}.pt.l{left:18px;color:var(--bad);border-color:var(--bad);background:#1a1210}.pt.r{right:18px;color:var(--ok);border-color:var(--ok);background:#14100b}
.code{position:relative;font:13.5px/1.6 ui-monospace,Consolas,monospace;color:#e8c9a8;background:#251b15;border:1px solid #5a3b2a;border-radius:14px;padding:18px 20px;max-width:540px;box-shadow:6px 6px 0 #0006;white-space:pre-wrap}.code .c{color:#8a7560}.code .x{color:var(--bad)}
.flags{position:absolute;left:24px;right:24px;bottom:22px;display:flex;gap:8px;flex-wrap:wrap}.flag{font:600 11px ui-monospace,Consolas,monospace;padding:4px 10px;border-radius:999px;background:var(--bad);color:#2a0f08;letter-spacing:.06em}.flag.ok{background:var(--ok);color:#06241a}
.arch{width:min(94%,900px);height:auto}.arch text{font-family:system-ui,sans-serif}
.ph{position:absolute;top:0;bottom:0;left:var(--p);width:0;z-index:4}.ph:before{content:'';position:absolute;top:0;bottom:0;left:-1px;width:2px;background:var(--amber);box-shadow:0 0 18px var(--amber)}
.kn{position:absolute;top:50%;left:0;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:var(--amber);color:#14110e;display:grid;place-items:center;font:700 15px ui-monospace,Consolas,monospace;box-shadow:0 8px 30px #000a;outline:none}.kn:focus-visible{box-shadow:0 0 0 4px #fff6,0 8px 30px #000a}.kn.hint{animation:nudge 2s ease-in-out 1.5s 2}@keyframes nudge{50%{transform:scale(1.18)}}
.cap{display:flex;justify-content:space-between;color:var(--mute);font-size:13px;margin-top:12px;letter-spacing:.08em}
.pipe{counter-reset:s}.pipe .card{position:relative}.pipe .card:before{content:'';position:absolute;left:0;top:28px;bottom:28px;width:3px;border-radius:3px;background:linear-gradient(var(--amber),transparent)}
@media(max-width:900px){.sym{grid-template-columns:1fr}.code{font-size:11.5px}.pp{height:560px}}
`;
const v1body = `
${heroBlock('problem')}
<section id="problem" data-sec><div class="w">${head(C.problem)}<div class="sym">${C.problem.items.map((it, i) => `<article class="glass fade" style="--d:${i * .08}s"><div><h3>${e(it[0])}</h3><p>${e(it[1])}</p></div></article>`).join('')}</div></div></section>
<section id="slider" data-sec><div class="w"><p class="eb fade" data-node>PROTOTYPE VS PRODUCTION</p>${kin('Drag to see the *difference.*', 'h2')}<p class="sub fade">Left: the demo code that wins a pitch. Right: the same feature, engineered to survive real life.</p>
 <div class="pp fade" id="pp"><div class="pl prod"><span class="pt r">● PRODUCTION-READY</span>
  <svg class="arch" viewBox="0 0 900 420" role="img" aria-label="Production architecture: clients, API gateway, services and database, wrapped by testing, monitoring and security">
   <defs><marker id="ma" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#f0a830"/></marker></defs>
   <g fill="rgba(240,168,48,.08)" stroke="#f0a830" stroke-opacity=".6"><rect x="20" y="90" width="150" height="70" rx="12"/><rect x="20" y="190" width="150" height="70" rx="12"/><rect x="250" y="130" width="170" height="100" rx="12"/><rect x="500" y="60" width="160" height="70" rx="12"/><rect x="500" y="170" width="160" height="70" rx="12"/><rect x="500" y="280" width="160" height="70" rx="12"/><rect x="740" y="130" width="140" height="100" rx="12"/></g>
   <g stroke="#f0a830" stroke-width="1.6" fill="none" marker-end="url(#ma)"><path d="M172 125H248"/><path d="M172 225L250 190"/><path d="M422 160L498 105"/><path d="M422 180H498"/><path d="M422 200L498 310"/><path d="M662 95L738 150"/><path d="M662 205L738 180"/><path d="M662 315L738 210"/></g>
   <g fill="#f2eadc" font-size="15" font-weight="600" text-anchor="middle"><text x="95" y="130">Web app</text><text x="95" y="230">Mobile app</text><text x="335" y="175">API gateway</text><text x="335" y="198" font-size="12" fill="#b9ad9d" font-weight="400">login · limits · validation</text><text x="580" y="100">Orders</text><text x="580" y="210">Payments</text><text x="580" y="320">Notifications</text><text x="810" y="175">Database</text><text x="810" y="198" font-size="12" fill="#b9ad9d" font-weight="400">backed up daily</text></g>
   <g fill="none" stroke="#34e0a8" stroke-dasharray="5 6" stroke-opacity=".7"><rect x="8" y="372" width="884" height="42" rx="10"/></g>
   <g fill="#34e0a8" font-size="13" font-weight="600" text-anchor="middle" font-family="ui-monospace,Consolas,monospace"><text x="170" y="398">✓ AUTOMATED TESTS</text><text x="450" y="398">✓ MONITORING &amp; ALERTS</text><text x="730" y="398">✓ SECURITY REVIEWED</text></g></svg>
  <div class="flags"><span class="flag ok">Tested on every change</span><span class="flag ok">Secrets protected</span><span class="flag ok">Scales with demand</span><span class="flag ok">Documented</span></div></div>
 <div class="pl proto"><span class="pt l">● DEMO CODE</span>
  <div class="code"><span class="c">// payment.js — works on my machine</span>
const KEY = <span class="x">"sk-live-8f3a91..."</span>;  <span class="c">// secret in the code</span>

app.post("/pay", (req, res) =&gt; {
  charge(req.body.amount);   <span class="c">// no checks</span>
  res.send("ok");            <span class="x">// even if it failed</span>
});

<span class="c">// TODO: tests, logging, backups, errors</span></div>
  <div class="flags"><span class="flag">No tests</span><span class="flag">Secret in code</span><span class="flag">Breaks at 50 users</span><span class="flag">Only one person understands it</span></div></div>
 <div class="ph"><div class="kn hint" id="kn" role="slider" tabindex="0" aria-label="Compare prototype and production" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">⟷</div></div></div>
 <div class="cap"><span>← PROTOTYPE</span><span>PRODUCTION →</span></div></div></section>
<section id="build" data-sec><div class="w">${head(C.build)}<div class="pipe">${cardsOf(C.build)}</div></div></section>
<section id="rigor" data-sec><div class="w">${head(C.rigor)}${cardsOf(C.rigor, 'card glass tilt', 'grid3', true)}</div></section>
<section id="out" data-sec><div class="w">${head(C.out)}${cardsOf(C.out, 'card glass tilt', 'grid2')}</div></section>
${ctaBlock}`;
const v1js = String.raw`
var main=$('#main'),svg=mk('svg',{class:'thread','aria-hidden':'true'}),pB=mk('path',{class:'t-base'},svg),pL=mk('path',{class:'t-live'},svg),dG=mk('g',{class:'t-dots'},svg),halo=mk('circle',{class:'t-halo',r:14},svg),head=mk('circle',{class:'t-head',r:5},svg);main.insertBefore(svg,main.firstChild);
var len=0,smp=[],dots=[];
function rounded(p,r){var d='M'+p[0][0]+' '+p[0][1];for(var i=1;i<p.length-1;i++){var a=p[i-1],b=p[i],c=p[i+1],l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),rr=Math.min(r,l1/2,l2/2),
 x1=b[0]+(a[0]-b[0])/l1*rr,y1=b[1]+(a[1]-b[1])/l1*rr,x2=b[0]+(c[0]-b[0])/l2*rr,y2=b[1]+(c[1]-b[1])/l2*rr;d+=' L'+x1+' '+y1+' Q'+b[0]+' '+b[1]+' '+x2+' '+y2}
 return d+' L'+p[p.length-1][0]+' '+p[p.length-1][1]}
function build(){var mr=main.getBoundingClientRect(),W=mr.width,H=main.scrollHeight;svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('height',H);
 var gx=Math.max(14,(W-1080)/4),secs=$$('[data-sec]'),pts=[],dy=[];
 secs.forEach(function(s,i){var n=$('[data-node]',s),sr=s.getBoundingClientRect(),nr=n.getBoundingClientRect(),x=i%2?W-gx:gx,y0=nr.top+nr.height/2-mr.top,y1=i===secs.length-1?y0+10:sr.bottom-mr.top-30;
  if(i>0){var py=pts[pts.length-1],ym=(py[1]+y0)/2;pts.push([py[0],ym]);pts.push([x,ym])}pts.push([x,y0]);if(y1>y0+12)pts.push([x,y1]);dy.push([x,y0])});
 var d=rounded(pts,18);pB.setAttribute('d',d);pL.setAttribute('d',d);len=pL.getTotalLength();pL.style.strokeDasharray=len;smp=[];for(var i=0;i<=500;i++){var l=len*i/500,p=pL.getPointAtLength(l);smp.push({l:l,y:p.y})}
 dG.innerHTML='';dots=dy.map(function(p){var c=mk('rect',{x:p[0]-8,y:p[1]-8,width:16,height:16,rx:4,transform:'rotate(45 '+p[0]+' '+p[1]+')'},dG);return{el:c,y:p[1]}});frame()}
function lenAt(y){if(!smp.length||y<=smp[0].y)return 0;if(y>=smp[smp.length-1].y)return len;var lo=0,hi=smp.length-1;while(hi-lo>1){var m=(lo+hi)>>1;if(smp[m].y<y)lo=m;else hi=m}var a=smp[lo],b=smp[hi];return a.l+(b.l-a.l)*(y-a.y)/((b.y-a.y)||1)}
function frame(){var hy=ALL?1e9:scrollY+innerHeight*.6-(main.getBoundingClientRect().top+scrollY),l=lenAt(hy);pL.style.strokeDashoffset=len-l;if(smp.length){var p=pL.getPointAtLength(Math.max(.01,l));head.setAttribute('cx',p.x);head.setAttribute('cy',p.y);halo.setAttribute('cx',p.x);halo.setAttribute('cy',p.y)}dots.forEach(function(d){d.el.classList.toggle('lit',hy>=d.y)})}
onScroll(frame);addEventListener('resize',build);if(window.ResizeObserver)new ResizeObserver(build).observe(main);addEventListener('load',build);build();
var pp=$('#pp'),kn=$('#kn'),P=50,drag=false;function setP(v){P=clamp(v,3,97);pp.style.setProperty('--p',P+'%');kn.setAttribute('aria-valuenow',Math.round(P))}
function fromEv(ev){var r=pp.getBoundingClientRect();setP((ev.clientX-r.left)/r.width*100)}
pp.addEventListener('pointerdown',function(ev){drag=true;pp.setPointerCapture(ev.pointerId);kn.classList.remove('hint');fromEv(ev)});pp.addEventListener('pointermove',function(ev){if(drag)fromEv(ev)});
['pointerup','pointercancel'].forEach(function(n){pp.addEventListener(n,function(){drag=false})});
kn.addEventListener('keydown',function(ev){var s=ev.shiftKey?10:3;if(ev.key==='ArrowLeft'){setP(P-s);ev.preventDefault()}if(ev.key==='ArrowRight'){setP(P+s);ev.preventDefault()}});
var qp=Q.match(/[?&]p=([0-9]+)/);setP(qp?+qp[1]:50);
try{var dm=new IntersectionObserver(function(es){if(es[0].isIntersecting){dm.disconnect();if(reduce||qp)return;var t0=performance.now(),seq=[50,20,80,50];(function s(now){if(drag)return;var k=(now-t0)/2600,i=Math.min(2,Math.floor(k*3)),f=Math.min(1,k*3-i);if(k>=1){setP(50);return}setP(seq[i]+(seq[i+1]-seq[i])*ease(f));requestAnimationFrame(s)})(t0)}},{threshold:.6});dm.observe(pp)}catch(_){}
`;

/* ================= V2: 3D bento & pinned stage ================= */
const v2css = String.raw`
.bento{display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:150px;gap:18px;perspective:1400px}
.tile{padding:26px 28px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;translate:0 0;animation:float 8s ease-in-out infinite;animation-delay:var(--fd,0s)}.tile:hover{animation-play-state:paused}@keyframes float{50%{translate:0 -9px}}
.tile h3{font-size:clamp(19px,1.9vw,25px);margin:6px 0}.tile p{margin:.2em 0 0;font-size:16px}.tag{color:var(--amber);font-size:11px;letter-spacing:.16em;font-weight:650}
.b1{grid-column:1/7;grid-row:1/5}.b2{grid-column:7/13;grid-row:1/3;--fd:-2s}.b3{grid-column:7/10;grid-row:3/5;--fd:-4s}.b4{grid-column:10/13;grid-row:3/6;--fd:-1s}.b5{grid-column:1/6;grid-row:5/8;--fd:-5s}.b6{grid-column:6/10;grid-row:5/8;--fd:-3s}.b7{grid-column:10/13;grid-row:6/8;--fd:-6s}
.b1 .big{font-size:clamp(24px,2.8vw,38px);line-height:1.15;font-weight:650;letter-spacing:-.02em;margin:10px 0}.list{list-style:none;margin:10px 0 0;padding:0}.list li{padding:8px 0;border-top:1px solid #ffffff14;font-size:16px;color:#d8cdbd;display:flex;gap:10px}.list li:before{content:'→';color:var(--amber)}
.pin{height:480vh;position:relative}.stick{position:sticky;top:0;height:100vh;padding-top:56px;display:flex;align-items:center;overflow:hidden}
.stage{max-width:1180px;margin:auto;width:100%;padding:0 24px;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.3fr);gap:32px;align-items:center}
.chaps{position:relative;height:360px;perspective:900px}.chap{position:absolute;inset:0;opacity:0;transform:translateZ(-160px) scale(.92);filter:blur(10px);transition:all .8s var(--ease);pointer-events:none}.chap.on{opacity:1;transform:none;filter:none}
.no{font-size:clamp(64px,8vw,108px);line-height:.9;font-weight:700;color:transparent;-webkit-text-stroke:1.5px var(--amber);letter-spacing:-.04em;filter:drop-shadow(0 0 22px #f0a83055)}.chap h2{font-size:clamp(26px,3vw,40px);margin:14px 0 10px}.chap p{font-size:18px;margin:0;max-width:430px}
.dots{display:flex;gap:10px;margin-top:26px}.dots i{height:3px;width:40px;background:#ffffff1f;border-radius:2px;position:relative;overflow:hidden}.dots i:after{content:'';position:absolute;inset:0;background:var(--amber);transform:scaleX(var(--d,0));transform-origin:left;box-shadow:0 0 10px var(--amber)}
.vwrap{position:relative;height:420px;perspective:1000px;padding:0}.vis{position:absolute;inset:0;padding:28px;opacity:0;transform:translateZ(-200px) rotateY(12deg) scale(.9);filter:blur(8px);transition:all .8s var(--ease);pointer-events:none;display:flex;flex-direction:column;gap:10px;justify-content:center}.vis.on{opacity:1;transform:none;filter:none}
.vis h4{margin:0 0 6px;font-size:11px;letter-spacing:.16em;color:var(--amber);text-transform:uppercase}.box{padding:12px 16px;border:1px solid #f0a83066;background:#f0a83014;border-radius:12px;font-size:15px;color:var(--ink)}.row{display:flex;gap:10px}.row .box{flex:1;text-align:center}
.cl{font:13px/1.55 ui-monospace,Consolas,monospace;background:#0006;border-radius:10px;padding:10px 14px;color:#e2bd84}.cl i{font-style:normal;color:var(--ok)}.chk{display:flex;gap:10px;align-items:center;padding:9px 14px;border-radius:10px;background:#ffffff08;border:1px solid #ffffff14;font-size:15px;color:#d8cdbd}.chk:before{content:'✓';color:var(--ok);font-weight:700}
.bar{height:8px;border-radius:4px;background:#ffffff14;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--amber),var(--gold-l));width:var(--w,50%)}
@media(max-width:900px){.bento{grid-template-columns:1fr;grid-auto-rows:auto}.bento>.tile{grid-column:1!important;grid-row:auto!important;animation:none}.stage{grid-template-columns:1fr;gap:4px;align-content:center}.chaps{height:200px;order:2}.vwrap{height:300px}.no{font-size:48px}.chap h2{font-size:21px;margin:4px 0}.chap p{font-size:14px}.dots{margin-top:8px}.vis{padding:16px}}
`;
const v2body = `
${heroBlock('bento')}
<section id="bento" data-sec><div class="w"><p class="eb fade" data-node>WHAT WE BUILD AND HOW</p>${kin('Production software, *in detail.*', 'h2')}<p class="sub fade">Hover a card: it tilts toward you and catches the light.</p>
 <div class="bento">
  <article class="glass tile tilt b1"><div><span class="tag">WHAT WE BUILD</span><div class="big">Full-stack web apps, mobile apps, APIs and legacy modernization.</div><ul class="list">${C.build.items.map(i => `<li>${e(i[0])}</li>`).join('')}</ul></div></article>
  <article class="glass tile tilt b2"><div><span class="tag">THE PROBLEM</span><h3>A prototype is not a product</h3><p>Demos hide the hard parts. We build for real users, real load and real change.</p></div></article>
  <article class="glass tile tilt b3"><div><span class="tag">TESTING</span><h3>${e(C.rigor.items[0][0])}</h3></div><p>${e(C.rigor.items[0][1])}</p></article>
  <article class="glass tile tilt b4"><div><span class="tag">SECURITY</span><h3>${e(C.rigor.items[1][0])}</h3><p>${e(C.rigor.items[1][1])}</p></div></article>
  <article class="glass tile tilt b5"><div><span class="tag">HANDOVER</span><h3>${e(C.rigor.items[2][0])}</h3><p>${e(C.rigor.items[2][1])}</p></div></article>
  <article class="glass tile tilt b6"><div><span class="tag">OUTCOME</span><h3>${e(C.out.items[0][0])}</h3><p>${e(C.out.items[0][1])}</p></div></article>
  <article class="glass tile tilt b7"><div><span class="tag">OUTCOME</span><h3>${e(C.out.items[2][0])}</h3></div></article>
 </div></div></section>
<section class="pin" id="stage" data-sec><div class="stick"><div class="stage">
 <div><div class="chaps">${C.phases.map((p, i) => `<div class="chap${i ? '' : ' on'}"><div class="no">0${i + 1}</div><h2>${e(p[0])}</h2><p>${e(p[1])}</p></div>`).join('')}</div><div class="dots">${C.phases.map(() => '<i></i>').join('')}</div></div>
 <div class="glass vwrap">
  <div class="vis on"><h4>Architecture</h4><div class="row"><div class="box">Web app</div><div class="box">Mobile app</div></div><div class="box" style="text-align:center">API gateway · login · limits</div><div class="row"><div class="box">Services</div><div class="box">Database</div><div class="box">Monitoring</div></div></div>
  <div class="vis"><h4>Build</h4><div class="cl">feature/checkout <i>✓ reviewed</i><br>feature/invoices <i>✓ reviewed</i><br>feature/reports  in progress…</div><div class="bar"><i style="--w:72%"></i></div><div class="chk">Weekly working demo shared</div><div class="chk">Tests written with the feature</div></div>
  <div class="vis"><h4>Hardening &amp; QA</h4><div class="chk">Load test: busy-day traffic</div><div class="chk">Security review and fixes</div><div class="chk">Accessibility and device checks</div><div class="chk">Backup and restore rehearsed</div></div>
  <div class="vis"><h4>Production handover</h4><div class="box">📘 Documentation &amp; runbooks</div><div class="box">🔔 Monitoring &amp; alerts live</div><div class="box">🎓 Team trained, code handed over</div><div class="chk">You own it</div></div>
 </div></div></div></section>
<section id="out" data-sec><div class="w">${head(C.out)}${cardsOf(C.out, 'card glass tilt', 'grid2')}</div></section>
${ctaBlock}`;
const v2js = String.raw`
var chaps=$$('.chap'),vis=$$('.vis'),dots=$$('.dots i'),pin=$('#stage'),qf=Q.match(/[?&]f=([0-9.]+)/);
function stage(f){var i=clamp(Math.round(f-.001),0,3);if(f<=.5)i=0;chaps.forEach(function(c,j){c.classList.toggle('on',j===i)});vis.forEach(function(c,j){c.classList.toggle('on',j===i)});dots.forEach(function(d,j){d.style.setProperty('--d',clamp(f-j+.5,0,1))})}
onScroll(function(){if(qf)return;var r=pin.getBoundingClientRect(),p=clamp(-r.top/Math.max(1,r.height-innerHeight),0,1);stage(p*3.999)});if(qf)stage(+qf[1]);
`;

/* ================= V3: architecture explorer & kinetic type ================= */
const SB = [
  { tab: 'Web Platform', lead: 'Fast, accessible web applications with roles, workflows and an admin area, built for the way your people actually work.', lit: [0, 1, 4],
    chips: { 0: ['Responsive UI', 'Accessibility', 'Design system'], 1: ['Business rules', 'Roles & permissions', 'Workflows'], 4: ['CDN & caching', 'Zero-downtime releases'] },
    del: ['Production web app, deployed and monitored', 'Design system and reusable components', 'Automated tests on every change', 'Performance and accessibility report', 'Admin and role management'] },
  { tab: 'Mobile App', lead: 'iOS and Android apps that stay usable offline, update safely and sail through the app stores.', lit: [0, 1, 2],
    chips: { 0: ['iOS & Android', 'Offline mode', 'Push notifications'], 1: ['Shared business logic', 'Secure local storage'], 2: ['Versioned API for older app versions'] },
    del: ['iOS and Android apps in the stores', 'Release pipeline: build, sign, submit', 'Crash reporting and analytics', 'Offline sync strategy', 'App-store compliance checks'] },
  { tab: 'API & Integrations', lead: 'Clean, documented connections between your apps and the systems you already run, so data flows without manual work.', lit: [1, 2, 3],
    chips: { 1: ['Domain logic', 'Validation'], 2: ['REST & GraphQL APIs', 'Webhooks', 'Payments, CRM, ERP'], 3: ['Safe migrations', 'Backups'] },
    del: ['Documented, versioned APIs', 'Integrations with your existing systems', 'Contract tests so changes never break clients', 'Data migration plan', 'Monitoring and alerts per integration'] },
  { tab: 'Security & Scale', lead: 'Protection and capacity built into every layer from day one, then proven with load tests and security reviews.', lit: [0, 1, 2, 3, 4],
    chips: { 0: ['Input hardening'], 1: ['Access control'], 2: ['Rate limiting', 'Authentication'], 3: ['Encryption', 'Tested restores'], 4: ['Monitoring', 'Autoscaling', 'Secrets management'] },
    del: ['Threat review and fixes', 'Load-test results', 'Secrets and key management', 'Backup and restore, tested', 'Runbooks and on-call alerts'] }];
const LAYERS = ['Screens & interfaces', 'Application logic', 'APIs & integrations', 'Data & storage', 'Infrastructure & security'];
const v3css = String.raw`
.hero h1{font-size:clamp(40px,7.4vw,108px);line-height:.98;letter-spacing:-.035em}.pills{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.pill{display:inline-block;padding:11px 22px;border-radius:999px;border:1px solid #f0a83066;background:#f0a8301a;color:var(--gold-l);text-decoration:none;font-weight:600;font-size:15px;will-change:transform;transition:background .3s,border-color .3s}.pill:hover{background:#f0a83040;border-color:var(--amber)}
.statement{font-size:clamp(28px,4.6vw,64px);line-height:1.1;font-weight:650;letter-spacing:-.03em;margin:0 0 .4em}.statement+.statement{color:var(--mute)}
.rows{border-top:1px solid #ffffff1c}.rows .r{display:grid;grid-template-columns:90px 1fr 1.2fr;gap:20px;align-items:baseline;padding:26px 0;border-bottom:1px solid #ffffff1c}.rows .r .k{color:var(--amber);font:600 13px ui-monospace,Consolas,monospace;letter-spacing:.1em}.rows h3{font-size:clamp(22px,2.6vw,34px);line-height:1.15;margin:0;letter-spacing:-.02em}.rows p{margin:0;font-size:17px}
.sbx{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:22px;align-items:start}.tabsb{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:22px}
.tb{font:inherit;font-size:15px;font-weight:600;color:var(--ink);cursor:pointer;padding:11px 22px;border-radius:999px;border:1px solid #ffffff2a;background:#ffffff0a;will-change:transform;transition:background .3s,color .3s,border-color .3s}.tb:hover{border-color:var(--amber)}.tb[aria-pressed=true]{background:var(--amber);color:#14110e;border-color:var(--amber)}
.stack{perspective:1100px;padding:10px;display:flex;flex-direction:column;gap:10px}.lay{transform:rotateX(6deg);transform-origin:center top;border-radius:18px;border:1px solid #ffffff1f;background:linear-gradient(145deg,#ffffff0b,#ffffff03);padding:0 20px;overflow:hidden;opacity:.5;transition:all .6s var(--ease)}
.lay .hd{display:flex;justify-content:space-between;align-items:center;min-height:52px;font-weight:600}.lay .hd small{font:11px ui-monospace,Consolas,monospace;letter-spacing:.12em;color:var(--mute)}
.lay .bd{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s var(--ease)}.lay .bd>div{overflow:hidden;display:flex;flex-wrap:wrap;gap:8px}
.lay.lit{opacity:1;border-color:var(--amber);background:linear-gradient(145deg,#f0a83038,#f0a8300d);box-shadow:0 0 34px #f0a83040,inset 0 1px 0 #ffffff30;transform:rotateX(0) translateZ(24px)}.lay.lit .bd{grid-template-rows:1fr}.lay.lit .bd>div{padding-bottom:16px}.lay.lit .hd small{color:var(--amber)}
.ch{padding:5px 12px;border-radius:999px;border:1px solid #f0a83077;background:#f0a8301a;color:var(--gold-l);font-size:13px}
.dpanel{padding:28px;min-height:100%}.dpanel h3{font-size:24px;margin:0 0 6px}.dpanel .ld{margin:0 0 14px;color:#d8cdbd}.dpanel h4{margin:16px 0 8px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--amber)}
.dpanel li{list-style:none;padding:9px 12px;border-radius:10px;border:1px solid #ffffff14;background:#ffffff08;margin:6px 0;font-size:16px;color:var(--ink);animation:sw .5s var(--ease) both;animation-delay:calc(var(--i)*70ms)}.dpanel li:before{content:'✓ ';color:var(--ok)}.dpanel ul{margin:0;padding:0}@keyframes sw{from{opacity:0;transform:translateX(12px)}}
@media(max-width:900px){.sbx{grid-template-columns:1fr}.rows .r{grid-template-columns:1fr;gap:6px}}
`;
const v3body = `
<section class="hero" data-sec><div class="hbg"></div><div class="w"><p class="eb" data-node>${C.eyebrow}</p>${kin('Web and mobile|apps that reach|*production.*', 'h1')}<p class="lede fade" style="--d:.5s">${e(C.lead)}</p>
 <div class="pills fade" style="--d:.7s"><a class="pill mag" href="#stack">Web platform</a><a class="pill mag" href="#stack">Mobile apps</a><a class="pill mag" href="#stack">APIs &amp; integrations</a><a class="pill mag" href="#stack">Legacy modernization</a></div>
 <div class="btns fade" style="--d:.8s"><a class="btn mag" href="${BOOK}">Book a call</a><a class="btn ghost mag" href="#stack">Explore the stack</a></div></div></section>
<section id="why" data-sec><div class="w"><p class="eb fade" data-node>${C.problem.eb}</p>${kin('A prototype is *not* a product.', 'h2', 'statement')}<p class="sub fade">${e(C.problem.sub)}</p>
 <div class="rows">${C.problem.items.map((it, i) => `<div class="r fade" style="--d:${i * .06}s"><span class="k">0${i + 1}</span><h3>${e(it[0])}</h3><p>${e(it[1])}</p></div>`).join('')}</div></div></section>
<section id="stack" data-sec><div class="w"><p class="eb fade" data-node>LIVE APP STACK SANDBOX</p>${kin('Pick a part of the stack.|Watch it *light up.*', 'h2')}<p class="sub fade">Every real application has layers. Choose what you care about to see which layers we engineer, and what you get at the end.</p>
 <div class="tabsb fade" id="tabsb">${SB.map((s, i) => `<button class="tb mag" data-i="${i}" aria-pressed="${i === 0}">${e(s.tab)}</button>`).join('')}</div>
 <div class="sbx"><div class="glass stack fade" id="stk">${LAYERS.map((l, i) => `<div class="lay" data-l="${i}"><div class="hd"><span>${e(l)}</span><small>LAYER 0${i + 1}</small></div><div class="bd"><div></div></div></div>`).join('')}</div>
 <div class="glass dpanel fade" id="dp" style="--d:.1s" aria-live="polite"></div></div></div></section>
<section id="rigor" data-sec><div class="w"><p class="eb fade" data-node>${C.rigor.eb}</p>${kin(C.rigor.h, 'h2')}<div class="rows">${C.rigor.items.map((it, i) => `<div class="r fade" style="--d:${i * .06}s"><span class="k">0${i + 1}</span><h3>${e(it[0])}</h3><p>${e(it[1])}</p></div>`).join('')}</div></div></section>
<section id="build" data-sec><div class="w">${head(C.build)}${cardsOf(C.build)}</div></section>
<section id="out" data-sec><div class="w"><p class="eb fade" data-node>${C.out.eb}</p>${kin(C.out.h, 'h2')}<div class="rows">${C.out.items.map((it, i) => `<div class="r fade" style="--d:${i * .06}s"><span class="k">0${i + 1}</span><h3>${e(it[0])}</h3><p>${e(it[1])}</p></div>`).join('')}</div></div></section>
${ctaBlock}`;
const v3js = `var SB=${JSON.stringify(SB)};` + String.raw`
var tabs=$$('.tb'),lays=$$('.lay'),dp=$('#dp'),cur=-1;
function show(i){cur=i;var s=SB[i];tabs.forEach(function(t,j){t.setAttribute('aria-pressed',j===i)});
 lays.forEach(function(l,j){var lit=s.lit.indexOf(j)>=0;l.classList.toggle('lit',lit);l.querySelector('.bd>div').innerHTML=lit&&s.chips[j]?s.chips[j].map(function(c){return'<span class="ch">'+c+'</span>'}).join(''):''});
 dp.innerHTML='<h3>'+s.tab+'</h3><p class="ld">'+s.lead+'</p><h4>What you get</h4><ul>'+s.del.map(function(d,k){return'<li style="--i:'+k+'">'+d+'</li>'}).join('')+'</ul>'}
tabs.forEach(function(t,i){t.addEventListener('click',function(){show(i)})});
var qs=Q.match(/[?&]tab=([0-9])/);show(qs?+qs[1]:0);
try{var ai=new IntersectionObserver(function(es){if(es[0].isIntersecting){ai.disconnect();if(reduce||qs)return;var n=0,t=setInterval(function(){if(tabsTouched||++n>3){clearInterval(t);return}show(n)},2200)}},{threshold:.6});ai.observe($('#stk'))}catch(_){}
var tabsTouched=false;tabs.forEach(function(t){t.addEventListener('click',function(){tabsTouched=true})});
`;

const out = (n, f) => fs.writeFileSync(path.join(__dirname, `software-engineering-v${n}.html`), f);
out(1, page(1, 'V1 · Blueprint & Pipeline', v1css, v1body, v1js));
out(2, page(2, 'V2 · 3D Bento & Pinned Stage', v2css, v2body, v2js));
out(3, page(3, 'V3 · Architecture Explorer', v3css, v3body, v3js));
console.log('wrote software-engineering-v1/v2/v3.html');
