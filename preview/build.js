// Renders content/semantic-modeling.json + preview/style.css + preview/app.js into preview/index.html
const fs = require('fs'), path = require('path');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/^﻿/, '');
const d = JSON.parse(rd('../content/semantic-modeling.json'));
const blk = t => d.blocks.find(b => b.type === t);
const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hero = blk('hero'), work = blk('cardGrid'), cta = blk('ctaBand');
const BOOK = cta.cta.href;

// Kinetic typography: each word becomes a span that blurs/slides into focus. *word* = gold emphasis.
function kin(text, tag, cls = '', style = '') {
  let n = 0;
  const html = text.split('\n').map(line => line.split(' ').map(w => {
    const m = w.match(/^\*(.+?)\*(.*)$/);
    const inner = m ? `<b>${e(m[1])}</b>${e(m[2])}` : e(w);
    return `<span class="k" style="--i:${n++}">${inner}</span>`;
  }).join(' ')).join('<br>');
  return `<${tag} class="kin ${cls}" style="${style}">${html}</${tag}>`;
}

// ILLUSTRATIVE sample terms (not client data)
const terms = [
  { name: 'Active Customer', owner: 'Owner: Head of Customer Success',
    meaning: 'A customer with a paid invoice in the last 90 days and no cancelled contract.',
    sources: [['crm.accounts', 'status = "A"', 'Sales counts any account flagged active.'],
              ['billing.invoices', 'paid_at', 'Finance counts anyone who paid recently.'],
              ['support.tickets', 'opened_at', 'Support counts anyone who got in touch this year.'],
              ['sales_dash', 'active_flag', 'The dashboard keeps its own copy of the flag.']],
    before: [['Sales dashboard', '12,400'], ['Finance report', '9,150'], ['AI assistant', '10,800']], after: '9,150' },
  { name: 'Net Revenue', owner: 'Owner: Finance Controller',
    meaning: 'Invoiced amount minus discounts, credit notes and refunds, in the period it was earned.',
    sources: [['erp.gl_lines', 'amount', 'The ledger books revenue when it is invoiced.'],
              ['sales.orders', 'gross - discount', 'Sales reports revenue when the order is signed.'],
              ['finance.refunds', 'amount', 'Refunds are subtracted in some reports, not others.'],
              ['board_pack', 'revenue_adj', 'The board pack uses a manually adjusted figure.']],
    before: [['Sales dashboard', '$4.2M'], ['Finance report', '$3.8M'], ['AI assistant', '$4.0M']], after: '$3.8M' },
  { name: 'Delayed Shipment', owner: 'Owner: Logistics Manager',
    meaning: 'Delivered more than 1 working day after the promised date, holidays excluded.',
    sources: [['wms.shipments', 'promised_at', 'The warehouse measures against the promised date.'],
              ['tms.legs', 'eta', 'The carrier measures against its own estimate.'],
              ['ops.holidays', 'date', 'Only some reports skip holidays.'],
              ['cs.complaints', 'late_flag', 'Customer service counts what customers complain about.']],
    before: [['Sales dashboard', '214'], ['Finance report', '167'], ['AI assistant', '190']], after: '167' }];

const steps = [
  ['Audit & Term Discovery', 'We talk to the people who use your terms and collect the definitions already in use across documents, spreadsheets and code.'],
  ['Entity & Relationship Mapping', 'We agree one meaning per term, name any genuine variants, and map how customers, orders, assets and policies connect.'],
  ['Knowledge Graph / Semantic Layer Build', 'We write the terms, links and rules into one governed model that software can read.'],
  ['AI & BI Integration', 'We connect the model to your reports, search and AI, so every answer uses the same meaning.']];

const intro = 'Semantic modeling means writing down, *once*, what your business words actually mean: what counts as a "customer", how "revenue" is worked out, and how orders, products and contracts connect. Every report, spreadsheet and AI tool then reads from *one* *shared* *description*. Without it, each team keeps its own version, and AI fills the gaps with guesses.';

const html = `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${e(d.title)} (preview)</title>
<style>${rd('style.css')}</style>
<nav class="topnav" aria-label="Main"><span class="tn-brand">Whirld<i>data</i></span><span class="tn-links"><a href="cloud-engineering-v1.html">Cloud V1</a><a href="cloud-engineering-v2.html">Cloud V2</a><a class="cur" href="index.html" aria-current="page">Semantic Modeling · V1</a><a class="v2" href="semantic-ontology-v2.html">Semantic V2</a></span></nav>
<div class="orb o1"></div><div class="orb o2"></div><div class="cursor" aria-hidden="true"></div>
<main id="main"><svg class="thread" aria-hidden="true"><path class="t-base"/><path class="t-live"/><g class="t-dots"></g><circle class="t-halo" r="14"/><circle class="t-head" r="5"/></svg>

<section class="hero" data-sec><div class="hbg" style="background-image:url('${hero.image.src.replace(/^\/images\//, '../images/')}');background-position:${hero.image.focus}"></div>
 <div class="w"><p class="eb" data-node>${e(hero.eyebrow)}</p>
 ${kin(hero.heading, 'h1', 'in-load')}
 ${kin(intro, 'p', 'lede in-load')}
 <p class="cta-row"><a class="btn" href="${e(BOOK)}">Book a Semantic Audit</a><a class="btn ghost" href="#problem">See it in action</a></p>
 <div class="scroll-cue" aria-hidden="true"><i></i><span>Scroll</span></div></div></section>

<section id="problem" data-sec><div class="w wide"><p class="eb rv" data-node>WHY IT MATTERS</p>${kin('Watch scattered data\nbecome one answer', 'h2')}
 <p class="sub rv" style="--d:.1s">Pick a business term and switch between before and after. Hover any source to follow its path.</p>
 <div class="show glass rv" style="--d:.15s">
  <div class="show-top"><div class="tabs" id="tabs">${terms.map((t, i) => `<button class="tab" data-t="${i}" aria-pressed="${i == 0}">${e(t.name)}</button>`).join('')}</div>
   <div class="switch" id="switch" role="group" aria-label="Before or after"><button data-m="before" aria-pressed="true">Before</button><button data-m="after" aria-pressed="false">After</button><i></i></div></div>
  <div class="stage" id="stage" data-mode="before"><svg class="wires" aria-hidden="true"></svg>
   <div class="col"><h4 id="h-src">Raw data, as teams use it today</h4><div id="src"></div></div>
   <div class="col mid"><div class="node" id="node"></div></div>
   <div class="col"><h4>What people and AI are told</h4><div id="out"></div></div></div>
  <p class="tip" id="tip" aria-live="polite"></p></div>
 <p class="note rv">Illustrative examples, to show the pattern. Real definitions come from your own teams.</p></div></section>

<section id="how" data-sec><div class="w wide"><p class="eb rv" data-node>HOW WE WORK</p>${kin('Four steps, from\narguments to agreement', 'h2')}
 <div class="story"><div class="pin" aria-hidden="true">${steps.map((s, i) => `<div class="pin-item${i ? '' : ' on'}"><div class="big">0${i + 1}</div><h3>${e(s[0])}</h3></div>`).join('')}</div>
  <div class="beats">${steps.map((s, i) => `<div class="beat${i ? '' : ' on'}"><div class="glass"><span class="num">Step ${i + 1}</span><h3>${e(s[0])}</h3><p>${e(s[1])}</p></div></div>`).join('')}</div></div></div></section>

<section data-sec><div class="w wide"><p class="eb rv" data-node>IN PRACTICE</p>${kin('Where this has worked', 'h2')}
 <div class="cards">${work.items.map((c, i) => `<div class="rv" style="--d:${i * .15}s"><a class="card glass tilt" href="#"><span class="eb">${e(c.tag)}</span><h3>${e(c.title)}</h3><p>${e(c.body)}</p></a></div>`).join('')}</div></div></section>

<section class="cta" data-sec><div class="w"><div class="band glass rv"><p class="eb" data-node>THE NEXT STEP</p>${kin(cta.heading, 'h2', 'c')}<p>We start with the terms behind one report or decision your teams argue about.</p><a class="btn" href="${e(BOOK)}">Book a Semantic Audit</a></div></div></section>
</main>
<script>window.T=${JSON.stringify(terms)};</script><script>${rd('app.js')}</script>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('wrote preview/index.html');
