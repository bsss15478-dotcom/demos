const $=id=>document.getElementById(id),fr=document.documentElement.lang==='fr',t=(a,f)=>fr?f:a;
Object.assign($('lang'),{href:fr?'./':'fr.html',lang:fr?'ar':'fr',textContent:t('Français','العربية')});
for(const [key,a,f] of [
['demo','الدار البيضاء · معاينة غير رسمية','Casablanca · Aperçu non officiel'],
['title','أربع روايح على ذوقك','Quatre parfums à votre goût'],
['sub','قلّب بالاسم ولا بالكود، اختار 4 عطور وحدّد الحجم اللي بغيتي.','Cherchez par nom ou par code, choisissez quatre parfums et sélectionnez le format.'],
['shipping','الثمن شامل التوصيل','Livraison incluse'],['go','نختار العطور ديالي ↓','Composer mon coffret ↓'],
['collection','لائحة العطور','Les parfums'],['label','الباقة ديالك','Votre coffret'],['incl','المجموع مع التوصيل','Total livré'],
['order','طلب عبر واتساب','Commander sur WhatsApp'],['check','شوف الباقة ↓','Voir le coffret ↓'],
['original','شوف صور الكاتالوغ الأصلي','Voir les images du catalogue d’origine'],
['men','رجالي','Homme'],['women','نسائي','Femme'],['more','عرض المزيد','Voir plus']])$(key).textContent=t(a,f);
const query=$('search');query.placeholder=t('الاسم، الماركة أو الكود بحال M06','Nom, marque ou code, ex. M06');query.setAttribute('aria-label',query.placeholder);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const selected=new Set();let volume=30,filter='',limit=12;
try{let prev=JSON.parse(sessionStorage.getItem('as-pack1'));if(prev){volume=prev.volume===50?50:30;prev.ids.slice(0,4).forEach(i=>{const k=Number.isInteger(i)?i:list.findIndex(p=>p.code===i.code&&p.name===i.name);if(list[k])selected.add(k)})}}catch{}
function btn(text,click){let b=document.createElement('button');b.textContent=text;b.onclick=click;return b}
function mark(el,on){el.setAttribute('aria-pressed',String(on))}
for(const [key,name] of [['',t('الكل','Tous')],['M',$('men').textContent],['W',$('women').textContent]]){
const b=btn(name,()=>{filter=key;limit=12;for(const item of $('tabs').children)mark(item,item===b);draw()});mark(b,!key);$('tabs').append(b)}
for(const v of [30,50]){let b=btn('4 × '+v+' ml',()=>{volume=v;refresh()});b.dir='ltr';b.dataset.v=v;$('vol').append(b)}
function draw(){
const terms=query.value.trim().split(/\s+/).map(norm).filter(Boolean);
const found=list.map((p,i)=>({...p,i})).filter(p=>p.code.startsWith(filter)&&terms.every(x=>norm(p.code+p.brand+p.name).includes(x)));
$('entries').replaceChildren();$('results').textContent=found.length?found.length+t(' عطر',' parfums'):t('ما لقينا حتى عطر. جرّب اسم آخر.','Aucun résultat. Essayez un autre nom.');
for(const p of found.slice(0,limit)){
 const b=btn('',()=>{if(selected.has(p.i))selected.delete(p.i);else if(selected.size<4)selected.add(p.i);else{$('pack').scrollIntoView({block:'center'});$('status').textContent=t('حيد عطر من الباقة باش تبدلو بواحد آخر.','Retirez un parfum pour le remplacer.');return}refresh()});
 b.className='entry';b.dataset.i=p.i;b.innerHTML='<b>'+p.code+'</b><span><small>'+p.brand+'</small>'+p.name+'</span><i aria-hidden="true"></i>';$('entries').append(b)
}
$('more').hidden=found.length<=limit;refresh()
}
function refresh(){
const ids=Array.from(selected),n=ids.length,price=volume===30?199:249;
try{sessionStorage.setItem('as-pack1',JSON.stringify({volume,ids}))}catch{}
for(const b of $('vol').children)mark(b,+b.dataset.v===volume);
for(const b of $('entries').children){const on=selected.has(+b.dataset.i);mark(b,on);b.lastChild.textContent=on?'✓':'+'}
$('jump').hidden=!n;$('counter').textContent=n+'/4 · '+price+' DH';$('counter').dir='ltr';$('count').textContent=n+' / 4';$('total').textContent=price+' DH';
$('chosen').replaceChildren();
const lines=ids.map(i=>{const {code,name,brand}=list[i],text=code+' · '+brand+' — '+name;
const line=document.createElement('div');line.className='row';line.textContent=text;const x=btn('×',()=>{selected.delete(i);refresh()});x.setAttribute('aria-label',t('حيد ','Retirer ')+name);line.append(x);$('chosen').append(line);return text});
$('status').textContent=n===4?t('تأكد من توفر العطور فواتساب.','Disponibilité à confirmer sur WhatsApp.'):t('كمّل اختيار 4 عطور باش تفتح الطلب.','Choisissez 4 parfums pour poursuivre.');
const link=$('order');link.removeAttribute('href');link.setAttribute('aria-disabled',String(n!==4));
if(n===4)link.href='https://wa.me/212651496925?text='+encodeURIComponent([t('السلام عليكم، بغيت نطلب باقة AS Fragrance','Bonjour, je souhaite commander le coffret AS Fragrance'),'4 × '+volume+' ml · '+price+' DH '+t('شاملة التوصيل','livraison incluse'),...lines,t('واش هاد العطور متوفرة؟','Ces parfums sont-ils disponibles ?')].join('\n'))
}
query.oninput=()=>{limit=12;draw()};$('more').onclick=()=>{limit+=24;draw()};draw();
