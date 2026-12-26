const $=id=>document.getElementById(id),fr=document.documentElement.lang==='fr',t=(a,b)=>fr?b:a;
const wa='https://wa.me/212665303730?text=';
Object.assign($('lang'),{textContent:t('Français','العربية'),lang:fr?'ar':'fr',href:fr?'./':'fr.html'});
$('title').innerHTML=t('نهار عقدكم،<br><em>بتفاصيل تشبهكم</em>','Votre union,<br><em>à votre image</em>');
for(const [key,a,f] of [
['nav','الكاتالوغ','Catalogue'],['subtitle','من علبة الخواتم حتى للوحة البصمات، اختارو الموديل اللي عجبكم وزيدو عليه سمياتكم.','Choisissez votre coffret ou votre tableau à empreintes et ajoutez vos prénoms.'],
['browse','اكتاشفو الموديلات  ↓','Voir la collection  ↓'],['demo','معاينة غير رسمية','Aperçu non officiel'],['heading','اختارو على ذوقكم','La collection'],
['help','عندكم لون أو فكرة خاصة فبالكم؟ سولونا على إمكانية التخصيص ومدة التحضير.','Une couleur ou une idée en tête ? Écrivez-nous pour connaître les possibilités de personnalisation et les délais.'],
['contact','تواصلو معانا فواتساب','Nous écrire sur WhatsApp'],['zoom','ضغطو على الصورة باش تكبروها','Touchez la photo pour l’agrandir'],
['optional','المعلومات اختيارية. الثمن والتوفر كيتأكدو فواتساب.','Détails facultatifs. Prix et disponibilité à confirmer sur WhatsApp.'],
['namelabel','الأسماء اللي بغيتو على الموديل','Prénoms à inscrire'],['colorlabel','اللون اللي بغيتو','Couleur souhaitée'],['datelabel','تاريخ المناسبة','Date de la cérémonie'],['quantitylabel','العدد','Quantité'],['order','نسول على الثمن فواتساب','Demander le prix sur WhatsApp']])$(key).textContent=t(a,f);
for(const [id,a,f] of [['close','سد','Fermer'],['prev','الصورة السابقة','Photo précédente'],['next','الصورة الموالية','Photo suivante']])$(id).setAttribute('aria-label',t(a,f));
const items=[
[1,[25],'علبة بورݣوندي','Coffret bordeaux'],
[1,[21,22],'علبة الزمرد','Coffret émeraude'],
[1,[23],'علبة أزرق ليلي','Coffret bleu nuit'],
[1,[19,20],'علبة موكا','Coffret moka'],
[2,[15],'لوحة البصمات','Tableau à empreintes'],
[1,[24],'علبة الطوبي','Coffret terre cuite'],
[1,[18],'علبة رمادية','Coffret gris perle'],
[3,[26],'علبة التوزيعات','Boîte à gourmandises']];
const title=item=>item[fr?3:2],dialog=$('modal'),motion=matchMedia('(prefers-reduced-motion: no-preference)');
const observer=motion.matches&&'IntersectionObserver' in window?new IntersectionObserver(events=>{for(const e of events)if(e.isIntersecting){e.target.classList.replace('waiting','visible');observer.unobserve(e.target)}},{threshold:.03}):null;
function reveal(el){if(observer){el.classList.add('waiting');observer.observe(el)}}
function draw(group){
$('grid').replaceChildren();Array.from($('filters').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===group));
items.filter(it=>!group||it[0]===group).forEach((it,i)=>{
 const card=document.createElement('article'),name=title(it);
 card.innerHTML='<button class="photo"><img src="'+it[1][0]+'.webp" alt="'+name+'" loading="lazy"><b aria-hidden="true">↗</b></button><h3>'+name+'</h3><div class="meta"><span>'+t('الثمن في واتساب','Prix sur WhatsApp')+'</span><button>'+t('خصّصو الطلب','Personnaliser')+'</button></div>';
 card.querySelectorAll('button').forEach(b=>b.onclick=()=>openItem(it));card.style.setProperty('--delay',((i%2)*.08)+'s');$('grid').append(card);reveal(card)
})}
[t('الكل','Tout'),t('علب العقد','Coffrets'),t('البصمات','Empreintes'),t('التوزيعات','Cadeaux')].forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>draw(i);$('filters').append(b)});
let chosen,idx;
function refresh(){
const info=[t('السلام عليكم، عجبني هاد الموديل فصفحة MJ Design','Bonjour, ce modèle de MJ Design m’intéresse'),title(chosen)+' · MJ-'+chosen[1][0]];
for(const k of ['names','color','date','qty']){
 const input=$(k),v=input.value.trim();if(!v||!input.validity.valid)continue;
 info.push($(k==='names'?'namelabel':k==='qty'?'quantitylabel':k+'label').textContent+' — '+(k==='date'?v.split('-').reverse().join('/'):v))}
info.push(t('واش ممكن نعرف الثمن ومدة التحضير؟','Pourriez-vous me préciser le prix et le délai de préparation ?'),location.origin+location.pathname.replace(/[^/]*$/,'')+chosen[1][0]+'.webp');
$('order').href=wa+encodeURIComponent(info.join('\n'))}
function picture(){const src=chosen[1][idx]+'.webp';$('full').href=src;$('picture').src=src;$('picture').alt=title(chosen);$('position').textContent=(idx+1)+' / '+chosen[1].length;$('ctrl').hidden=chosen[1].length<2}
function openItem(it){chosen=it;idx=0;$('product').textContent=title(it);picture();refresh();dialog.showModal();dialog.scrollTop=0}
$('next').onclick=()=>{idx=(idx+1)%chosen[1].length;picture()};$('prev').onclick=()=>{idx=(idx+chosen[1].length-1)%chosen[1].length;picture()};
$('close').onclick=()=>dialog.close();dialog.addEventListener('input',refresh);
$('order').onclick=e=>{if(!$('qty').reportValidity())e.preventDefault()};
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
draw(0);reveal(document.querySelector('.end'));
const ribbon=document.querySelector('.ribbon');let scheduled=false;
function ink(){scheduled=false;const y=ribbon.getBoundingClientRect().top;const progress=Math.max(0,Math.min(1,(innerHeight-y)/(innerHeight*.42)));ribbon.style.setProperty('--offset',motion.matches?1-progress:0)}
function scrollUpdate(){if(!scheduled){scheduled=true;requestAnimationFrame(ink)}}
addEventListener('scroll',scrollUpdate,{passive:true});addEventListener('resize',scrollUpdate);motion.addEventListener('change',scrollUpdate);ink();
