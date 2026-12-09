const SECTIONS = [
  { id: 'k1', title: 'पहिलो माया', en: 'First Love' },
  { id: 'k2', title: 'एकतर्फी र नभनिएको माया', en: 'One-sided and Unspoken Love' },
  { id: 'k3', title: 'टाढाको माया', en: 'Love at a Distance' },
  { id: 'k4', title: 'लुकेको र वर्जित माया', en: 'Hidden and Forbidden Love' },
  { id: 'k5', title: 'सँगै बाँचेको माया', en: 'A Life Lived Together' },
  { id: 'k6', title: 'विरह र छुटेको माया', en: 'Separation and Loss' },
  { id: 'k7', title: 'रिस, अभिमान र मनाउने माया', en: 'Anger, Pride and Reconciliation' },
  { id: 'k8', title: 'अनन्त र आत्मिक माया', en: 'Eternal and Spiritual Love' },
  { id: 'k9', title: 'जीवन र दर्शन', en: 'Life and Philosophy' },
  { id: 'k10', title: 'प्रेम र सम्बन्ध', en: 'Love and Relationships' },
  { id: 'k11', title: 'आमा, परिवार र घर', en: 'Mother, Family and Home' },
  { id: 'k12', title: 'प्रकृति र ऋतु', en: 'Nature and Seasons' },
  { id: 'k13', title: 'समाज र समय', en: 'Society and Time' },
  { id: 'k14', title: 'प्रवास र माटो', en: 'Migration and Homeland' },
  { id: 'k15', title: 'श्रम र पेसा', en: 'Labour and Work' },
  { id: 'k16', title: 'मृत्यु, शोक र मौन', en: 'Death, Grief and Silence' },
  { id: 'k17', title: 'आशा, संघर्ष र आत्मबल', en: 'Hope, Struggle and Resilience' },
  { id: 'k18', title: 'अध्यात्म र आत्मखोज', en: 'Spirituality and Self-Discovery' }
];

const SEED_POEMS = [{
  id: 'p6', section: 'k2', number: '६', title: 'तिमीले नजानेको माया',
  stanzas: `तिमीले कहिल्यै जानिनौ,
कि कसैले तिमीलाई
यति गहिरो माया गर्छ,
जति आकाशले
धर्तीलाई गर्छ,
टाढाबाट, बिना माग।
तिमी हाँस्दा
म गुपचुप खुसी हुन्थेँ,
तिमी रुँदा
म पर उभिएर
प्रार्थना गर्थेँ,
तिमीले यो कहिल्यै देखिनौ।
म तिम्रो सबैभन्दा नजिकको
सबैभन्दा टाढा मान्छे थिएँ,
तिम्रा कुराहरू सुन्थेँ,
तिम्रा खुसी बाँड्थेँ,
तर आफ्नो मन
दराजमा थन्क्याएर राखेँ।
किन भनिनँ?
डर थियो, हो,
तर त्योभन्दा ठूलो कुरा
तिमीलाई गुमाउने
डर थियो,
किनकि बोल्दा
साथ नै गुम्न सक्थ्यो।
आज पनि म
तिम्रो शुभचिन्तक हुँ,
तिमी खुसी भए
मेरो खुसी पूरा हुन्छ,
यो माया
माग्दैन, केवल दिन्छ,
जसरी रुखले छाया दिन्छ。`.replace('。', '।')
}];

const HOME = String.raw`<!doctype html>
<html lang="ne">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#f6f1e7"><meta name="description" content="प्रबिन सिंखडाका नेपाली कविता—प्रेम, जीवन र अन्तरमनका अनुभूतिहरूको साहित्यिक संग्रह।">
<link rel="canonical" href="https://prabinsimkhada.name.np/">
<meta property="og:type" content="website"><meta property="og:site_name" content="AANTARMAN"><meta property="og:title" content="अन्तरमन — प्रबिन सिंखडा"><meta property="og:description" content="प्रेम, जीवन र अन्तरमनका अनुभूतिहरूका नेपाली कविता।"><meta property="og:url" content="https://prabinsimkhada.name.np/"><meta property="og:locale" content="ne_NP"><meta name="twitter:card" content="summary">
<title>अन्तरमन — Prabin Simkhada</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Noto+Serif+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light;--paper:#f6f1e7;--paper2:#efe7d8;--card:#fcfaf5;--ink:#2a211a;--muted:#66594e;--soft:#76695d;--accent:#873d30;--accent-light:rgba(135,61,48,.09);--rule:#ded4c3;--shadow:0 12px 32px rgba(48,35,25,.07)}*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:82px;-webkit-text-size-adjust:100%}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.75 'Lora','Noto Serif Devanagari',serif;-webkit-font-smoothing:antialiased}body:before{content:'';position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:.13;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E")}.wrap{width:min(100% - 40px,920px);margin-inline:auto}a{color:inherit}.skip{position:absolute;left:12px;top:-60px;z-index:100;background:var(--ink);color:white;padding:10px 14px;border-radius:8px}.skip:focus{top:12px}.topbar{position:sticky;top:0;z-index:20;background:rgba(246,241,231,.94);backdrop-filter:blur(14px);border-bottom:1px solid var(--rule)}.nav{min-height:70px;display:flex;align-items:center;justify-content:space-between;gap:18px}.brand{text-decoration:none;display:flex;align-items:baseline;gap:10px}.brand strong{font:700 1.15rem 'Noto Serif Devanagari',serif}.brand small{font:500 .62rem 'DM Sans',sans-serif;letter-spacing:.25em;color:var(--soft)}.links{display:flex;align-items:center;gap:clamp(12px,3vw,26px)}.links>a{text-decoration:none;color:var(--muted);font:500 .86rem 'DM Sans',sans-serif}.links>a:hover,.links>a:focus-visible{color:var(--accent)}.lang{display:flex;padding:3px;border:1px solid var(--rule);border-radius:999px;background:var(--paper2)}button,select,input,textarea{font:inherit}.lang button{border:0;background:transparent;color:var(--muted);border-radius:999px;padding:6px 10px;font:500 .72rem 'DM Sans',sans-serif;cursor:pointer}.lang button[aria-pressed=true]{background:var(--ink);color:white}.hero{position:relative;text-align:center;padding:clamp(66px,12vw,124px) 0 clamp(58px,9vw,92px);isolation:isolate}.hero:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 20%,rgba(135,61,48,.12),transparent 65%)}.eyebrow{margin:0 0 18px;text-transform:uppercase;letter-spacing:.19em;font:600 .68rem 'DM Sans',sans-serif;color:var(--accent)}h1{font:700 clamp(3.2rem,10vw,6.2rem)/1.12 'Noto Serif Devanagari',serif;letter-spacing:-.04em;margin:0}h1 span{color:var(--accent)}.flourish{color:var(--accent);opacity:.7;margin:15px 0 22px;font-size:1.3rem}.intro{font:400 clamp(1.05rem,2.4vw,1.3rem)/1.9 'Noto Serif Devanagari',serif;max-width:650px;margin:0 auto 8px}.intro.en{font:italic 1rem/1.8 'Lora',serif;color:var(--muted);max-width:630px}.byline{font:500 .78rem 'DM Sans',sans-serif;letter-spacing:.09em;color:var(--soft);margin:26px 0 0}.action{display:inline-flex;margin-top:27px;padding:11px 20px;border-radius:999px;background:var(--ink);color:#fff;text-decoration:none;font:600 .86rem 'DM Sans',sans-serif;box-shadow:0 7px 20px rgba(42,33,26,.14);transition:transform .2s,background .2s}.action:hover{transform:translateY(-2px);background:var(--accent)}.section{padding:48px 0 70px;border-top:1px solid var(--rule)}.section-head{text-align:center;margin-bottom:28px}.section-head h2,.contact h2{font:700 1.55rem 'Noto Serif Devanagari',serif;margin:0}.section-head p{margin:3px 0;color:var(--soft);font:italic .86rem 'Lora',serif}.tools{display:grid;grid-template-columns:1fr minmax(190px,260px);gap:10px;margin:0 auto 28px;max-width:720px}.field{width:100%;min-height:48px;border:1px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);padding:10px 14px;font:400 .94rem 'Noto Serif Devanagari','Lora',serif}.field:focus{outline:3px solid rgba(135,61,48,.2);border-color:var(--accent)}.count{font:500 .78rem 'DM Sans',sans-serif;color:var(--soft);text-align:center;margin:0 0 22px}.category{margin:32px 0 0}.cathead{display:flex;align-items:baseline;gap:14px}.cathead h3{margin:0;font:700 1.06rem 'Noto Serif Devanagari',serif}.cathead:after{content:'';height:1px;flex:1;background:var(--rule)}.cathead small{font:500 .68rem 'DM Sans',sans-serif;letter-spacing:.05em;color:var(--soft)}.poems{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}.poem-card{position:relative;display:flex;align-items:center;gap:14px;min-height:76px;padding:15px 17px;border:1px solid var(--rule);border-radius:12px;background:var(--card);text-decoration:none;transition:transform .2s,border-color .2s,box-shadow .2s}.poem-card:hover,.poem-card:focus-visible{transform:translateY(-2px);border-color:var(--accent);box-shadow:var(--shadow)}.poem-card .number{font:500 .75rem 'DM Sans',sans-serif;color:var(--soft);padding-right:12px;border-right:1px solid var(--rule)}.poem-card strong{font:600 1rem/1.55 'Noto Serif Devanagari',serif;flex:1}.poem-card .arrow{color:var(--accent);font-size:1.1rem}.empty{grid-column:1/-1;text-align:center;padding:35px 20px;color:var(--muted);border:1px dashed var(--rule);border-radius:12px}.contact{padding:46px 0 60px;border-top:1px solid var(--rule);text-align:center}.contact>p{margin:5px 0 22px;color:var(--soft);font:italic .86rem 'Lora',serif}.contact-card{display:inline-flex;flex-direction:column;gap:3px;padding:16px 24px;border:1px solid var(--rule);border-radius:12px;background:var(--card);text-decoration:none}.contact-card small{font:600 .65rem 'DM Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--soft)}.contact-card span{font:500 .95rem 'DM Sans',sans-serif;overflow-wrap:anywhere}.footer{border-top:1px solid var(--rule);padding:26px 0 34px;text-align:center;color:var(--soft);font-size:.77rem}.footer strong{display:block;color:var(--ink);font:600 1rem 'Noto Serif Devanagari',serif}.footer button{border:0;border-bottom:1px solid var(--rule);background:none;color:var(--soft);padding:7px 3px;margin-top:8px;font:600 .68rem 'DM Sans',sans-serif;letter-spacing:.1em;cursor:pointer}.notice{position:fixed;z-index:50;left:50%;bottom:22px;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:var(--ink);color:white;padding:10px 17px;border-radius:99px;font:500 .85rem 'Noto Serif Devanagari',serif;transition:.2s}.notice.show{opacity:1;transform:translate(-50%,0)}.modal[hidden], [hidden]{display:none!important}.modal{position:fixed;inset:0;z-index:40;background:rgba(32,25,20,.58);display:grid;place-items:center;padding:20px}.dialog{width:min(100%,430px);background:var(--card);border-radius:16px;padding:24px;border:1px solid var(--rule);box-shadow:0 25px 70px #0003}.dialog-head,.editor-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.dialog h2,.editor h2{font:700 1.2rem 'Noto Serif Devanagari',serif;margin:0}.close{width:36px;height:36px;border-radius:9px;border:1px solid var(--rule);background:transparent;cursor:pointer}.dialog form{margin-top:20px}.dialog .field{margin-bottom:10px}.error{color:#8c2f22;background:#f7e9e5;padding:9px 12px;border-radius:8px;font-size:.84rem}.button{border:1px solid var(--rule);border-radius:999px;padding:10px 16px;background:transparent;color:var(--ink);cursor:pointer;font:600 .83rem 'DM Sans',sans-serif}.button.primary{background:var(--ink);border-color:var(--ink);color:white}.button:hover{border-color:var(--accent);color:var(--accent)}.button.primary:hover{background:var(--accent);color:#fff}.row-buttons{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.editor{padding:32px 0 50px;border-top:1px solid var(--rule)}.editor form{margin-top:18px}.editor .field{margin-bottom:10px}.editor textarea{min-height:190px;resize:vertical;line-height:2}.editor-list{margin-top:20px;border:1px solid var(--rule);border-radius:12px;overflow:hidden}.editor-item{display:flex;align-items:center;gap:9px;padding:10px 12px;border-bottom:1px solid var(--rule)}.editor-item:last-child{border:0}.editor-item strong{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 .9rem 'Noto Serif Devanagari',serif}.editor-item button{padding:6px 9px;border-radius:7px;border:1px solid var(--rule);background:transparent;cursor:pointer;font:500 .72rem 'DM Sans',sans-serif}.editor-item button:hover{border-color:var(--accent);color:var(--accent)}:focus-visible{outline:3px solid rgba(135,61,48,.45);outline-offset:3px}body.ne .en{display:none!important}@media(max-width:640px){.wrap{width:min(100% - 30px,920px)}.nav{min-height:62px;flex-wrap:wrap;padding:9px 0}.links{gap:12px}.links>a{font-size:.78rem}.brand small{display:none}.lang button{padding:6px 8px;font-size:.67rem}.tools{grid-template-columns:1fr}.poems{grid-template-columns:1fr}.section{padding:38px 0 52px}.hero{padding-top:64px}.cathead small{display:none}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}@media(forced-colors:active){.poem-card,.contact-card,.field{border:1px solid CanvasText}}
</style>
</head>
<body><a class="skip" href="#collection">मुख्य सामग्रीमा जानुहोस् · Skip to content</a>
<header class="topbar"><div class="wrap nav"><a class="brand" href="/" aria-label="अन्तरमन गृहपृष्ठ"><strong>अन्तरमन</strong><small>AANTARMAN</small></a><nav class="links" aria-label="मुख्य नेभिगेसन"><a href="#collection">संग्रह</a><a href="#contact">सम्पर्क</a><span class="lang" aria-label="भाषा छनोट"><button type="button" data-lang="bi" aria-pressed="true">नेपाली · EN</button><button type="button" data-lang="ne" aria-pressed="false">नेपाली</button></span></nav></div></header>
<main><section class="wrap hero"><p class="eyebrow">नेपाली साहित्यिक पोर्टफोलियो · A LITERARY HOME</p><h1>अन्तरमन<span>.</span></h1><p class="flourish" aria-hidden="true">❧</p><p class="intro">प्रेम, जीवन र मनका अव्यक्त अनुभूतिहरू—शब्दमा बाँचेका कविता।</p><p class="intro en">Poems on love, life, and all that lives quietly within us.</p><p class="byline">प्रबिन सिंखडा <span aria-hidden="true">·</span> PRABIN SIMKHADA</p><a class="action" href="#collection">कविता पढ्नुहोस् <span aria-hidden="true">↓</span></a></section>
<section class="wrap section" id="collection"><div class="section-head"><h2>कविता संग्रह</h2><p class="en">A living collection of poems</p></div><div class="tools"><label class="sr-only" for="search">कविता खोज्नुहोस् / Search poems</label><input id="search" class="field" type="search" placeholder="कविता खोज्नुहोस्… / Search poems" autocomplete="off"><label class="sr-only" for="filter">विधा छान्नुहोस्</label><select id="filter" class="field"><option value="">सबै विषय / All themes</option></select></div><p id="count" class="count" aria-live="polite"></p><div id="catalogue" aria-live="polite"></div></section>
<section class="wrap contact" id="contact"><h2>सम्पर्क</h2><p class="en">For conversations, readings, and literary collaborations.</p><a class="contact-card" href="mailto:prabin.simkhada01@gmail.com"><small>Email</small><span>prabin.simkhada01@gmail.com</span></a><p style="margin-bottom:0;font-size:.78rem">इन्स्टाग्राममा <a href="https://www.instagram.com/__aantarman_99/" target="_blank" rel="noopener noreferrer">@__aantarman_99 ↗</a></p></section>
<section class="wrap editor" id="editor" hidden><div class="editor-head"><h2>लेखक सम्पादक</h2><button class="button" id="logout" type="button">बन्द / Logout</button></div><form id="poem-form"><label for="category" class="sr-only">विषय</label><select class="field" id="category" required></select><label class="sr-only" for="number">कविता क्रम</label><input class="field" id="number" placeholder="कविता क्रम (वैकल्पिक)"><label class="sr-only" for="title">शीर्षक</label><input class="field" id="title" placeholder="कविताको शीर्षक" required maxlength="160"><label class="sr-only" for="stanzas">कविता</label><textarea class="field" id="stanzas" placeholder="कविताका पङ्क्तिहरू" required maxlength="20000"></textarea><div class="row-buttons" style="justify-content:flex-start"><button class="button primary" id="save-poem" type="submit">कविता थप्नुहोस्</button><button class="button" id="cancel-edit" type="button" hidden>रद्द गर्नुहोस्</button></div></form><div id="editor-list" class="editor-list"></div></section></main>
<footer class="wrap footer"><strong>© <span id="year"></span> अन्तरमन · AANTARMAN</strong><span>कविताको सानो घर · A small home for poems</span><br><button id="author" type="button">लेखक प्रवेश · AUTHOR</button></footer>
<div class="modal" id="login-modal" hidden><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="login-title"><div class="dialog-head"><h2 id="login-title">लेखक प्रवेश</h2><button type="button" id="close-login" class="close" aria-label="बन्द गर्नुहोस्">×</button></div><form id="login-form"><label class="sr-only" for="pin">लेखक PIN</label><input id="pin" class="field" type="password" placeholder="PIN" autocomplete="current-password" required><p id="login-error" class="error" role="alert" hidden>प्रवेश भएन। PIN जाँच्नुहोस् र केहीबेरपछि फेरि प्रयास गर्नुहोस्।</p><div class="row-buttons"><button type="button" class="button" id="cancel-login">रद्द</button><button type="submit" class="button primary">प्रवेश गर्नुहोस्</button></div></form></section></div><div class="notice" id="notice" role="status" aria-live="polite"></div>
<script>
(()=>{'use strict';const $=id=>document.getElementById(id);let sections=[],poems=[],editing=null,noticeTimer;const notify=text=>{const n=$('notice');n.textContent=text;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2500)};const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){const q=$('search').value.trim().toLocaleLowerCase(),f=$('filter').value,host=$('catalogue');host.replaceChildren();let visible=0;sections.forEach(sec=>{if(f&&f!==sec.id)return;const items=poems.filter(p=>p.section===sec.id&&(!q||(p.title+' '+p.stanzas).toLocaleLowerCase().includes(q)));if(!items.length)return;visible+=items.length;const section=document.createElement('section');section.className='category';const head=document.createElement('div');head.className='cathead';const h=document.createElement('h3');h.textContent=sec.title;head.append(h);const en=document.createElement('small');en.className='en';en.textContent=sec.en||'';head.append(en);section.append(head);const list=document.createElement('div');list.className='poems';items.forEach(p=>{const a=document.createElement('a');a.className='poem-card';a.href='/poem/'+encodeURIComponent(p.id);const num=document.createElement('span');num.className='number';num.textContent=p.number||'❧';const title=document.createElement('strong');title.textContent=p.title;const arrow=document.createElement('span');arrow.className='arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';a.append(num,title,arrow);list.append(a)});section.append(list);host.append(section)});$('count').textContent=visible?visible+' कविता / '+visible+' poem'+(visible===1?'':'s'):'अहिले यस खोजमा कविता भेटिएन · No poems found';if(!sections.length){host.textContent='संग्रह लोड हुन सकेन। केहीबेरपछि फेरि प्रयास गर्नुहोस्।'}}
function fillOptions(){for(const id of ['filter','category']){const select=$(id);while(select.options.length>1)select.remove(1);sections.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.title;select.append(o)})}}
async function load(){try{const r=await fetch('/api/poems',{headers:{accept:'application/json'}});if(!r.ok)throw Error();const d=await r.json();sections=Array.isArray(d.sections)?d.sections:[];poems=Array.isArray(d.poems)?d.poems:[];fillOptions();render()}catch{ $('count').textContent='संग्रह लोड भएन · Could not load the collection';$('catalogue').textContent='कृपया पृष्ठ refresh गरेर फेरि प्रयास गर्नुहोस्।'}}
$('search').addEventListener('input',render);$('filter').addEventListener('change',render);document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{document.body.classList.toggle('ne',b.dataset.lang==='ne');document.querySelectorAll('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}));$('year').textContent=new Date().getFullYear();
const modal=$('login-modal');function closeModal(){modal.hidden=true;$('pin').value='';$('login-error').hidden=true;$('author').focus()}function openModal(){modal.hidden=false;$('pin').focus()}$('author').addEventListener('click',()=>{if(document.body.dataset.author==='1'){$('editor').hidden=false;$('editor').scrollIntoView({behavior:'smooth'});return}openModal()});$('close-login').addEventListener('click',closeModal);$('cancel-login').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});
$('login-form').addEventListener('submit',async e=>{e.preventDefault();const button=e.submitter;button.disabled=true;try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({pin:$('pin').value})});if(!r.ok)throw Error();document.body.dataset.author='1';closeModal();$('editor').hidden=false;renderEditor();$('editor').scrollIntoView({behavior:'smooth'});notify('स्वागत छ');}catch{$('login-error').hidden=false}finally{button.disabled=false}});
function renderEditor(){const host=$('editor-list');host.replaceChildren();poems.forEach(p=>{const row=document.createElement('div');row.className='editor-item';const title=document.createElement('strong');title.textContent=p.title;const edit=document.createElement('button');edit.type='button';edit.textContent='Edit';edit.addEventListener('click',()=>{editing=p.id;$('category').value=p.section;$('number').value=p.number||'';$('title').value=p.title;$('stanzas').value=p.stanzas;$('save-poem').textContent='अपडेट गर्नुहोस्';$('cancel-edit').hidden=false;$('title').focus()});const del=document.createElement('button');del.type='button';del.textContent='मेटाउनुहोस्';del.addEventListener('click',async()=>{if(!confirm('यो कविता सधैँका लागि मेटाउने?'))return;await submit(poems.filter(x=>x.id!==p.id),'कविता हटाइयो')});row.append(title,edit,del);host.append(row)})}
function reset(){editing=null;$('poem-form').reset();$('save-poem').textContent='कविता थप्नुहोस्';$('cancel-edit').hidden=true} $('cancel-edit').addEventListener('click',reset);
async function submit(next,message){try{const r=await fetch('/api/poems',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({poems:next})});if(r.status===401){document.body.dataset.author='';throw Error('session')}if(!r.ok)throw Error();poems=next;render();renderEditor();reset();notify(message);return true}catch(e){notify(e.message==='session'?'सत्र समाप्त भयो—फेरि प्रवेश गर्नुहोस्':'बचत भएन। कृपया फेरि प्रयास गर्नुहोस्');return false}}
$('poem-form').addEventListener('submit',async e=>{e.preventDefault();const item={id:editing||('p'+crypto.randomUUID().replaceAll('-','')),section:$('category').value,number:$('number').value.trim(),title:$('title').value.trim(),stanzas:$('stanzas').value.trim()};if(!item.title||!item.stanzas)return;const next=editing?poems.map(p=>p.id===editing?item:p):[...poems,item];await submit(next,editing?'अपडेट भयो':'कविता थपियो')});$('logout').addEventListener('click',async()=>{await fetch('/api/logout',{method:'POST'});document.body.dataset.author='';$('editor').hidden=true;reset();notify('सम्पादक बन्द भयो')});load();
})();
</script></body></html>`;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
}
function headers(extra = {}) {
  return { 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'DENY', 'permissions-policy': 'camera=(), microphone=(), geolocation=()', ...extra };
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function validPoem(p) {
  return p && typeof p === 'object' && typeof p.id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(p.id) &&
    SECTIONS.some(s => s.id === p.section) && typeof p.title === 'string' && p.title.trim().length > 0 && p.title.length <= 160 &&
    typeof p.stanzas === 'string' && p.stanzas.trim().length > 0 && p.stanzas.length <= 20000 &&
    (p.number == null || (typeof p.number === 'string' && p.number.length <= 30));
}
async function getPoems(env) {
  const saved = await env.POEMS.get('poems');
  if (saved === null) return SEED_POEMS;
  try { const list = JSON.parse(saved); return Array.isArray(list) && list.every(validPoem) ? list : SEED_POEMS; }
  catch { return SEED_POEMS; }
}
function cookieValue(request, name) {
  const raw = request.headers.get('Cookie') || '';
  const found = raw.split(';').map(x => x.trim()).find(x => x.startsWith(name + '='));
  return found ? decodeURIComponent(found.slice(name.length + 1)) : '';
}
async function session(request, env) {
  const id = cookieValue(request, 'aantarman_session');
  if (!id || !/^[a-f0-9-]{36}$/i.test(id)) return null;
  const value = await env.POEMS.get('session:' + id);
  return value ? id : null;
}
async function hash(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function sameSecret(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function login(request, env) {
  const secret = env.AUTHOR_PIN;
  if (!secret || secret.length < 12) return json({ error: 'Author login is not configured' }, 503, headers());
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const key = 'login:' + await hash(ip);
  const now = Math.floor(Date.now() / 1000);
  let state = { count: 0, until: 0 };
  try { state = JSON.parse(await env.POEMS.get(key)) || state; } catch {}
  if (state.until > now) return json({ error: 'Try again later' }, 429, headers({ 'retry-after': String(state.until - now) }));
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400, headers()); }
  if (!body || typeof body.pin !== 'string' || !sameSecret(body.pin, secret)) {
    const count = (state.until <= now ? 0 : state.count) + 1;
    const until = count >= 5 ? now + 900 : now + 900;
    await env.POEMS.put(key, JSON.stringify({ count, until }), { expirationTtl: 900 });
    return json({ error: 'Unauthorized' }, 401, headers());
  }
  await env.POEMS.delete(key);
  const id = crypto.randomUUID();
  await env.POEMS.put('session:' + id, '1', { expirationTtl: 28800 });
  return json({ ok: true }, 200, headers({ 'set-cookie': 'aantarman_session=' + id + '; Path=/; Max-Age=28800; HttpOnly; Secure; SameSite=Strict' }));
}
function poemDocument(poem) {
  const section = SECTIONS.find(s => s.id === poem.section);
  const title = escapeHtml(poem.title);
  const description = escapeHtml((poem.stanzas || '').replace(/\s+/g, ' ').slice(0, 155));
  const url = 'https://prabinsimkhada.name.np/poem/' + encodeURIComponent(poem.id);
  const lines = String(poem.stanzas || '').split(/\r?\n/).map(line => line.trim() ? '<p>' + escapeHtml(line) + '</p>' : '<div class="space" aria-hidden="true"></div>').join('');
  const html = `<!doctype html><html lang="ne"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#181512"><meta name="description" content="${description}"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${title} — अन्तरमन"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary"><title>${title} — अन्तरमन</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=Noto+Serif+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet"><style>*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;min-height:100vh;background:#181512;color:#f1e8d9;font:400 18px/2 'Noto Serif Devanagari',serif}.glow{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% -10%,rgba(201,161,90,.16),transparent 65%)}header{position:sticky;top:0;padding:14px max(20px,calc((100vw - 760px)/2));background:#181512eF;border-bottom:1px solid #ffffff20;backdrop-filter:blur(12px);display:flex;justify-content:space-between;gap:12px}a{color:#d5b879;text-decoration:none}header a{color:#d5c8b3;font-size:.86rem}header strong{letter-spacing:.22em;color:#d5b879;font:500 .72rem 'Lora',serif}main{position:relative;width:min(100% - 40px,660px);margin:auto;padding:clamp(45px,9vw,90px) 0 86px}.kicker{color:#d5b879;font:500 .7rem 'Lora',serif;letter-spacing:.12em;margin:0 0 18px}h1{font-size:clamp(1.8rem,6vw,2.8rem);line-height:1.5;margin:0;font-weight:600}.number{font:500 .75rem 'Lora',serif;letter-spacing:.12em;color:#b9aa92;margin:10px 0}.orn{color:#d5b879;opacity:.6;margin:25px 0;font-size:1.1rem}.verse p{margin:0;font-size:clamp(1rem,3.8vw,1.15rem);line-height:2.1}.space{height:1.45em}footer{display:flex;flex-wrap:wrap;gap:10px;margin-top:55px;padding-top:24px;border-top:1px solid #ffffff24}button{border:1px solid #d5b879;background:#d5b879;color:#211b12;border-radius:999px;padding:10px 16px;font:500 .84rem 'Lora',serif;cursor:pointer}button.secondary{color:#f1e8d9;background:transparent;border-color:#ffffff30}button:focus-visible,a:focus-visible{outline:3px solid #e8c879;outline-offset:3px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}</style></head><body><div class="glow" aria-hidden="true"></div><header><a href="/">← संग्रहमा फर्कनुहोस्</a><strong>अन्तरमन</strong></header><main><article><p class="kicker">${escapeHtml(section?.title || 'कविता')} · ${escapeHtml(section?.en || 'Poetry')}</p><h1>${title}</h1>${poem.number ? '<p class="number">कविता ' + escapeHtml(poem.number) + '</p>' : ''}<div class="orn" aria-hidden="true">❧</div><div class="verse">${lines}</div></article><footer><a href="/">सबै कविता</a><button class="secondary" id="copy" type="button">लिङ्क कपी</button></footer></main><script>document.getElementById('copy').addEventListener('click',async function(){try{await navigator.clipboard.writeText(location.href);this.textContent='कपी भयो'}catch{this.textContent='लिङ्क कपी भएन'}setTimeout(()=>this.textContent='लिङ्क कपी',1800)})</script></body></html>`;
  return new Response(html, { headers: headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60' }) });
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/poems') {
        if (request.method === 'GET') return json({ sections: SECTIONS, poems: await getPoems(env) }, 200, headers());
        if (request.method === 'PUT') {
          if (!await session(request, env)) return json({ error: 'Unauthorized' }, 401, headers());
          let body;
          try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400, headers()); }
          if (!body || !Array.isArray(body.poems) || body.poems.length > 2000 || !body.poems.every(validPoem) || new Set(body.poems.map(p => p.id)).size !== body.poems.length) return json({ error: 'Invalid poem collection' }, 400, headers());
          await env.POEMS.put('poems', JSON.stringify(body.poems));
          return json({ ok: true, count: body.poems.length }, 200, headers());
        }
        return json({ error: 'Method not allowed' }, 405, headers({ allow: 'GET, PUT' }));
      }
      if (url.pathname === '/api/login' && request.method === 'POST') return await login(request, env);
      if (url.pathname === '/api/logout' && request.method === 'POST') {
        const id = cookieValue(request, 'aantarman_session');
        if (id && /^[a-f0-9-]{36}$/i.test(id)) await env.POEMS.delete('session:' + id);
        return json({ ok: true }, 200, headers({ 'set-cookie': 'aantarman_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict' }));
      }
      if (url.pathname.startsWith('/poem/')) {
        if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: headers({ allow: 'GET' }) });
        let id;
        try { id = decodeURIComponent(url.pathname.slice('/poem/'.length)); } catch { return new Response('Not found', { status: 404, headers: headers({ 'content-type': 'text/plain; charset=utf-8' }) }); }
        const poem = (await getPoems(env)).find(p => p.id === id);
        return poem ? poemDocument(poem) : new Response('Not found', { status: 404, headers: headers({ 'content-type': 'text/plain; charset=utf-8' }) });
      }
      if (url.pathname === '/' || url.pathname === '/index.html') return new Response(HOME, { headers: headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' }) });
      return new Response('Not found', { status: 404, headers: headers({ 'content-type': 'text/plain; charset=utf-8' }) });
    } catch (error) {
      return url.pathname.startsWith('/api/') ? json({ error: 'Internal server error' }, 500, headers()) : new Response('Internal server error', { status: 500, headers: headers({ 'content-type': 'text/plain; charset=utf-8' }) });
    }
  }
};
