/* PTA適正化推進委員会 — simplified site.js */
const SITE_INDEX=[
  {title:'トップページ',url:'index.html',desc:'PTA適正化推進委員会の入口。主要論点と資料への導線。'},
  {title:'保護者の方へ',url:'guide-parent.html',desc:'入会手続、退会、個人情報、会費徴収を保護者向けに整理。'},
  {title:'PTA役員の方へ',url:'guide-pta.html',desc:'入会申込記録、会員台帳、会費、学校との分離をPTA役員向けに整理。'},
  {title:'教育委員会・学校の方へ',url:'guide-board.html',desc:'学校とPTAの分離、職務専念義務、個人情報、会費徴収。'},
  {title:'教育委員会の回答',url:'board-responses.html',desc:'全国教育委員会への照会回答。31団体の本文・要旨を地方別に掲載。'},
  {title:'全国資料館',url:'national-archive.html',desc:'情報公開請求・行政資料・PTA関係文書の資料館。'},
  {title:'法制度マップ',url:'law-map.html',desc:'社会教育法、個人情報保護法、民法、地方公務員法などの関係整理。'},
  {title:'入会手続・オプトアウト',url:'membership.html',desc:'みなし加入、入会申込記録、契約成立の問題。'},
  {title:'個人情報提供',url:'privacy.html',desc:'学校保有個人情報のPTA提供、目的外利用、第三者提供。'},
  {title:'会費徴収',url:'fee-collection.html',desc:'学校徴収金とPTA会費の混在、委任契約、代理徴収。'},
  {title:'教職員関与',url:'personnel.html',desc:'PTA事務と職務専念義務、校務分掌、職専免。'},
  {title:'統合法令ガイド',url:'legacy-legal-guide.html',desc:'民法、地方公務員法、個人情報保護法などPTA適法化の根拠整理。'},
  {title:'適正度診断',url:'audit/index.html',desc:'PTA運営のリスク診断ツール。'}
];
function basePrefix(){return location.pathname.includes('/audit/')?'../':'';}
function initSearch(){
  document.querySelectorAll('.search-input').forEach(input=>{
    const dd=input.closest('.header-search')?.querySelector('.search-results-dropdown');
    if(!dd)return;
    input.addEventListener('input',()=>{
      const q=input.value.trim().toLowerCase();
      if(q.length<2){dd.classList.remove('is-open');return;}
      const hits=SITE_INDEX.filter(p=>p.title.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)).slice(0,7);
      const pre=basePrefix();
      dd.innerHTML=hits.length?hits.map(p=>`<a href="${pre+p.url}" class="srd-item"><div class="srd-item-title">${p.title}</div><div class="srd-item-desc">${p.desc}</div></a>`).join(''):`<div class="srd-empty">該当ページが見つかりません</div>`;
      dd.classList.add('is-open');
    });
    document.addEventListener('click',e=>{if(!input.closest('.header-search')?.contains(e.target))dd.classList.remove('is-open');});
    input.addEventListener('keydown',e=>{if(e.key==='Escape')dd.classList.remove('is-open');});
  });
}
function initHamburger(){
  const btn=document.getElementById('hamburger'),ol=document.getElementById('mobileOverlay'),cl=document.getElementById('closeOverlay');
  if(!btn||!ol)return;
  btn.addEventListener('click',()=>{ol.classList.add('is-open');btn.setAttribute('aria-expanded','true');});
  cl?.addEventListener('click',()=>{ol.classList.remove('is-open');btn.setAttribute('aria-expanded','false');});
  ol.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ol.classList.remove('is-open');btn.setAttribute('aria-expanded','false');}));
}
function initFAQ(){document.querySelectorAll('.faq-item').forEach(item=>{const q=item.querySelector('.faq-q');if(!q)return;q.addEventListener('click',()=>{const o=item.classList.toggle('is-open');const t=item.querySelector('.faq-toggle');if(t)t.textContent=o?'▲':'▼';});});}
function initChecklist(){document.querySelectorAll('.check-box').forEach(box=>{box.addEventListener('click',()=>{box.classList.toggle('checked');box.textContent=box.classList.contains('checked')?'✓':'';});});}
document.addEventListener('DOMContentLoaded',()=>{initSearch();initHamburger();initFAQ();initChecklist();});
