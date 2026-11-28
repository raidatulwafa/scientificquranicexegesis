// Set youtubeId to a reviewed, embeddable video ID, or add local MP4 files.
const mediaTopics = ['Quranic scientific exegesis','Lightning and thunder','Earth and the heavens','Mosquito anatomy','Rocks and groundwater','Menstrual cycle','Human skin','Crow intelligence','Makkah and qibla','Atmospheric pressure and altitude','Honey bees','Embryonic development','Estuaries and salinity','Iron and metallurgy','Mountains and tectonics'];
const versePaths = [null,'2/19','2/22','2/26','2/74','2/222','4/56','5/31','6/92','6/125','16/68-69','22/5','25/53','57/25','78/6-7'];
const youtubeIds = {}; // Example: 2: 'VIDEO_ID' (replace with actual ID)
const mediaLabels = {
 en:['Learning Media','Chapter illustration','Image not yet uploaded','Quran recitation','Listen on Quran.com','Local audio not yet uploaded','Educational video','Video not yet uploaded','Find educational videos','Illustration'],
 bm:['Media Pembelajaran','Ilustrasi bab','Gambar belum dimuat naik','Bacaan al-Quran','Dengar di Quran.com','Audio belum dimuat naik','Video pembelajaran','Video belum dimuat naik','Cari video pendidikan','Ilustrasi'],
 ar:['وسائط التعلم','صورة الفصل','لم تُرفع الصورة بعد','تلاوة القرآن','استمع عبر Quran.com','لم يُرفع الصوت بعد','الفيديو التعليمي','لم يُرفع الفيديو بعد','ابحث عن فيديوهات تعليمية','صورة توضيحية']
};
function addLearningMedia(){
 const id=Number(new URLSearchParams(location.search).get('chapter'));
 const article=document.querySelector('#chapterNotes .source-notes');
 if(!article||id<1||id>15||!Number.isInteger(id)||article.querySelector('.learning-media'))return;
 const t=mediaLabels[localStorage.getItem('selectedLanguage')]||mediaLabels.en;
 const name='chapter'+String(id).padStart(2,'0');
 const section=document.createElement('section');section.className='learning-media';
 const heading=document.createElement('h2');heading.textContent=t[0];section.append(heading);
 function panel(title){const div=document.createElement('div');div.className='media-panel';const h=document.createElement('h3');h.textContent=title;div.append(h);section.append(div);return div;}
 function status(parent,txt){const p=document.createElement('p');p.textContent=txt;p.className='media-status';parent.append(p);return p;}
 function link(parent,txt,url){const a=document.createElement('a');a.textContent=txt;a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.className='media-link';parent.append(a);}
 const picture=panel(t[1]);const img=document.createElement('img');img.alt=t[9];img.hidden=true;const ip=status(picture,t[2]);img.onload=()=>{img.hidden=false;ip.hidden=true;};picture.append(img);img.src='assets/images/'+name+'.jpg';
 if(versePaths[id-1]){const audioPanel=panel(t[3]);const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';audio.hidden=true;const ap=status(audioPanel,t[5]);audio.onloadedmetadata=()=>{audio.hidden=false;ap.hidden=true;};audioPanel.append(audio);audio.src='assets/audio/'+name+'.mp3';link(audioPanel,t[4],'https://quran.com/'+versePaths[id-1]);}
 const vp=panel(t[6]);const yt=youtubeIds[id];if(yt&&/^[\w-]{11}$/.test(yt)){const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+yt;frame.title=t[6];frame.loading='lazy';frame.allowFullscreen=true;vp.append(frame);}else{const video=document.createElement('video');video.controls=true;video.preload='metadata';video.hidden=true;const p=status(vp,t[7]);video.onloadedmetadata=()=>{video.hidden=false;p.hidden=true;};vp.append(video);video.src='assets/videos/'+name+'.mp4';link(vp,t[8],'https://www.youtube.com/results?search_query='+encodeURIComponent(mediaTopics[id-1]+' educational science'));}
 const nav=article.querySelector('.chapter-navigation');article.insertBefore(section,nav);
}
document.addEventListener('DOMContentLoaded',()=>{const root=document.getElementById('chapterNotes');if(!root)return;new MutationObserver(addLearningMedia).observe(root,{childList:true,subtree:true});addLearningMedia();});
