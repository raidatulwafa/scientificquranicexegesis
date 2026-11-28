(()=>{
// Replacement for the old chapter.js. Requires js/main.js and content/*.json.
const labels = {
 en:{title:'Explore Our Chapters',all:'All Chapters',prev:'Previous Chapter',next:'Next Chapter',chapter:'Chapter',loading:'Loading notes…',error:'Unable to load notes. Please check the chapter file.',source:'Source document'},
 bm:{title:'Terokai Bab',all:'Semua Bab',prev:'Bab Sebelumnya',next:'Bab Seterusnya',chapter:'Bab',loading:'Memuatkan nota…',error:'Nota tidak dapat dimuatkan. Sila semak fail bab.',source:'Dokumen sumber'},
 ar:{title:'استكشف الفصول',all:'جميع الفصول',prev:'الفصل السابق',next:'الفصل التالي',chapter:'الفصل',loading:'جار تحميل المحتوى…',error:'تعذر تحميل المحتوى. يرجى التحقق من الملف.',source:'الوثيقة المصدرية'}
};
let requestVersion=0;
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function renderBlocks(target,blocks){
 let list=null,key='';
 for(const b of blocks){
  if(b.type==='list'){
   const k=b.group+':'+b.level+':'+b.ordered;
   if(!list||key!==k){list=node(b.ordered?'ol':'ul');target.append(list);key=k;}
   list.append(node('li',b.text));continue;
  }
  list=null;
  if(b.type==='table'){
   const wrap=node('div',undefined,'notes-table-wrap'),table=node('table');
   for(const row of b.rows){const tr=node('tr');for(const cell of row)tr.append(node('td',cell));table.append(tr);}wrap.append(table);target.append(wrap);
  }else{const e=node(b.type==='title'?'h2':b.type==='h2'?'h3':b.type==='h3'?'h4':'p',b.text,b.type==='verse'?'notes-verse':'');if(b.type==='verse'){e.dir='rtl';e.lang='ar';}else e.dir='auto';target.append(e);}
 }
}
async function renderNotes(){
 const version=++requestVersion;
 const lang=localStorage.getItem('selectedLanguage')||'en', l=labels[lang]?lang:'en',t=labels[l];
 document.documentElement.lang=l==='bm'?'ms':l;document.documentElement.dir=l==='ar'?'rtl':'ltr';document.body.classList.toggle('rtl',l==='ar');
 const root=document.getElementById('chapterNotes');root.replaceChildren();
 const data=window.chaptersData||(typeof chapters!=='undefined'?chapters:[]);
 const raw=new URLSearchParams(location.search).get('chapter');const id=Number(raw);
 document.getElementById('pageTitle').textContent=t.title;
 if(raw===null||!Number.isInteger(id)||id<1||id>15){
  const grid=node('div',undefined,'chapter-grid');
  for(let i=1;i<=15;i++){const c=data.find(x=>x.id===i),a=node('a',undefined,'chapter-card notes-card');a.href='explore.html?chapter='+i;a.append(node('small',t.chapter+' '+i),node('h3',c?.title?.[l]||t.chapter+' '+i),node('p',c?.subtitle?.[l]||''));grid.append(a);}root.append(grid);return;
 }
 root.append(node('p',t.loading));
 try{
  const path='content/chapter'+String(id).padStart(2,'0')+'.json'; const res=await fetch(path,{cache:'no-store'});if(!res.ok)throw Error(path+' — HTTP '+res.status);const content=await res.json();if(version!==requestVersion)return;
  root.replaceChildren();const article=node('article',undefined,'chapter-detail-card source-notes');article.append(node('span',t.chapter+' '+String(id).padStart(2,'0'),'detail-chapter-number'));if(!Array.isArray(content.languages?.[l]))throw Error('Missing language: '+l);renderBlocks(article,content.languages[l]);article.append(node('p',t.source+': '+content.source,'notes-source'));
  const nav=node('div',undefined,'chapter-navigation');for(const [label,num] of [[t.prev,id-1],[t.all,null],[t.next,id+1]]){if(num!==null&&(num<1||num>15))continue;const a=node('a',label,'chapter-nav-button');a.href=num===null?'explore.html':'explore.html?chapter='+num;nav.append(a);}article.append(nav);root.append(article);
 }catch(e){if(version===requestVersion)root.replaceChildren(node('p',t.error),node('p',String(e)));console.error(e);}
}
document.addEventListener('DOMContentLoaded',()=>{const s=document.getElementById('languageSelect');if(s){s.value=localStorage.getItem('selectedLanguage')||'en';s.addEventListener('change',()=>{localStorage.setItem('selectedLanguage',s.value);renderNotes();});}renderNotes();});

})();
