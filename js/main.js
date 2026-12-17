var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
function ph(label,color,photo){
 var webp=photo&&photo.replace(/\.jpe?g$/i,".webp");
 var inner=photo?'<picture style="position:absolute;inset:0;width:100%;height:100%"><source srcset="'+webp+'" type="image/webp"><img src="'+photo+'" alt="Рассада клубники сорта '+label+'" width="800" height="600" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></picture>'
 :'<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#berry" x="110" y="90" width="190" height="218" style="--b:'+color+'"/><use href="#berry" x="270" y="220" width="100" height="115" style="--b:'+color+'"/></svg>';
 return inner+(photo?'':'<small>Место для фото: '+label+'</small>');}
function varietySlider(v){
 var slides=v.photos.map(function(photo,i){var plant=photo.kind==="seedling";return '<img class="variety-slide '+(plant?'variety-slide--plant':'variety-slide--fruit')+(i===0?' is-active':'')+'" src="'+photo.src+'" alt="'+photo.alt+'" width="900" height="900" loading="lazy" decoding="async" aria-hidden="'+(i===0?'false':'true')+'">' }).join("");
 return '<div class="ph variety-photo-slider" role="group" aria-label="Фото рассады и ягод сорта '+v.name+'" data-photo-index="0">'+slides+'<button type="button" class="variety-slide-arrow variety-slide-prev" data-photo-step="-1" aria-label="Предыдущее фото сорта '+v.name+'">‹</button><button type="button" class="variety-slide-arrow variety-slide-next" data-photo-step="1" aria-label="Следующее фото сорта '+v.name+'">›</button></div>';
}
function varietyCard(i){var v=VARIETIES[i],type=i===0?"НСД":"КСД";return '<article class="card rv">'+varietySlider(v)+'<div class="row"><h3>'+v.name+'</h3><span class="price">'+v.price+' ₽ <small>/шт.</small></span></div><span class="variety-type">'+type+' · '+(type==="НСД"?"нейтрального дня":"короткого дня")+'</span><p>'+v.text+'</p><div class="card-actions"><a class="btn ghost" href="/varieties/'+v.slug+'/">Подробнее</a><button type="button" class="btn" data-order="'+i+'">Заказать</button></div></article>'}
function varietyGroup(title,subtitle,indices){return '<div class="variety-group" role="group" aria-label="'+title+' сорта клубники"><div class="variety-heading"><h3 class="variety-group-title">'+title+' <span>'+subtitle+'</span></h3></div><div class="variety-grid">'+indices.map(varietyCard).join("")+'</div></div>'}
$("#vars").innerHTML=varietyGroup("КСД","Короткого светового дня",[1,2,3])+varietyGroup("НСД","Нейтрального светового дня",[0]);
function moveVarietyPhoto(frame,step){
 var slides=Array.prototype.slice.call(frame.querySelectorAll(".variety-slide")),length=slides.length;if(length<2)return;
 var current=parseInt(frame.getAttribute("data-photo-index"),10);if(!isFinite(current))current=0;
 var next=((current+step)%length+length)%length;
 slides.forEach(function(slide,index){var active=index===next;slide.classList.toggle("is-active",active);slide.setAttribute("aria-hidden",active?"false":"true")});
 frame.setAttribute("data-photo-index",String(next));
}
$("#vars").addEventListener("click",function(e){
 var target=e.target&&e.target.closest?e.target:e.target&&e.target.parentElement;
 var arrow=target&&target.closest?target.closest("[data-photo-step]"):null;if(!arrow)return;
 var frame=arrow.closest(".variety-photo-slider");if(!frame)return;
 e.preventDefault();moveVarietyPhoto(frame,Number(arrow.getAttribute("data-photo-step"))||1);
});
$$(".variety-photo-slider",$("#vars")).forEach(function(frame){
 var startX=0,startY=0;
 frame.addEventListener("touchstart",function(e){if(!e.changedTouches.length)return;startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY},{passive:true});
 frame.addEventListener("touchend",function(e){if(!e.changedTouches.length)return;var dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.2)moveVarietyPhoto(frame,dx<0?1:-1)},{passive:true});
});
$("#ptable").innerHTML=VARIETIES.map(function(v,i){return '<tr><td>'+v.name+' <small class="ptype">'+(i===0?'НСД':'КСД')+'</small></td><td>'+v.price+' ₽/шт.</td></tr>'}).join("");
$("#gal").innerHTML=GALLERY.map(function(g){return '<button type="button" class="ph gallery-photo" aria-label="Открыть фото: '+g.title+'"><img src="'+g.photo+'" alt="'+g.title+'" width="900" height="900" loading="lazy" decoding="async"><span class="gallery-caption">'+g.title+'</span><span class="gallery-zoom" aria-hidden="true">Увеличить ↗</span></button>'}).join("");
var galleryDialog=document.createElement("dialog");galleryDialog.className="gallery-lightbox";galleryDialog.setAttribute("aria-label","Просмотр фотографии");galleryDialog.innerHTML='<button type="button" class="gallery-lightbox-close" aria-label="Закрыть фото">×</button><img alt=""><p></p>';document.body.appendChild(galleryDialog);
$("#gal").addEventListener("click",function(e){var item=e.target.closest(".gallery-photo");if(!item)return;var pic=$("img",item),large=$("img",galleryDialog);large.src=pic.currentSrc||pic.src;large.alt=pic.alt;$("p",galleryDialog).textContent=pic.alt;if(galleryDialog.showModal)galleryDialog.showModal();else galleryDialog.setAttribute("open","")});
$(".gallery-lightbox-close").addEventListener("click",function(){galleryDialog.close()});galleryDialog.addEventListener("click",function(e){if(e.target===galleryDialog)galleryDialog.close()});
/* contacts */
$$("[data-link]").forEach(function(a){var t=a.dataset.link;a.href=t=="tel"?"tel:"+CONTACT.tel:"https://t.me/"+CONTACT.tg;if(t=="tg"){a.target="_blank";a.rel="noopener"}if(a.dataset.text)a.textContent=t=="tel"?CONTACT.phone:"@"+CONTACT.tg});
$("#loc").textContent=CONTACT.location;
/* contact links with phone and Telegram icons */
$("footer .fphone").innerHTML='<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l2 5-2 1.5a15 15 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6c0-1.7.7-3 2-3Z"/></svg><span>'+CONTACT.phone+'</span>';
$("footer .ftg").innerHTML='<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-7.5 18-3.8-7.7L2 9.5 21 3Z"/><path d="m9.7 13.3 5-5"/></svg><span>@'+CONTACT.tg+'</span>';
/* header + menu */
var hdr=$("#hdr"),nav=$("#nav"),bg=$("#burger");
function onScroll(){hdr.classList.toggle("solid",scrollY>40)}
addEventListener("scroll",onScroll,{passive:true});onScroll();
var sectionNav=$$('nav a[href^="#"]'),sectionTargets=sectionNav.map(function(a){var id=a.getAttribute("href").slice(1);return id==="top"?$(".hero"):document.getElementById(id)}).filter(Boolean);
function updateSectionNav(){var active=-1,limit=(hdr?hdr.offsetHeight:0)+48;sectionTargets.forEach(function(el,i){if(el.getBoundingClientRect().top<=limit)active=i});if(active<0&&sectionNav.length)active=0;sectionNav.forEach(function(a,i){if(i===active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}
addEventListener("scroll",updateSectionNav,{passive:true});addEventListener("resize",updateSectionNav);updateSectionNav();
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function par(){if(rm)return;$$("[data-par]").forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.style.translate="0 "+((r.top+r.height/2-innerHeight/2)*(+el.dataset.par))+"px"})}
addEventListener("scroll",par,{passive:true});par();
var navPlaceholder=document.createComment("mobile menu location");
if(nav&&nav.parentNode)nav.parentNode.insertBefore(navPlaceholder,nav);
function restoreMenu(){if(nav&&nav.parentNode===document.body&&navPlaceholder.parentNode){nav.classList.remove("mobile-nav-portal");navPlaceholder.parentNode.insertBefore(nav,navPlaceholder.nextSibling)}}
function toggle(o){
 if(!nav||!bg)return;
 if(o&&innerWidth<=900&&nav.parentNode!==document.body){nav.classList.add("mobile-nav-portal");document.body.appendChild(nav)}
 nav.classList.toggle("open",o);
 bg.setAttribute("aria-expanded",o?"true":"false");
 bg.setAttribute("aria-label",o?"Закрыть меню":"Открыть меню");
 document.body.classList.toggle("mobile-menu-open",o);
 document.body.style.overflow=o?"hidden":"";
 if(!o)restoreMenu();
}
bg.addEventListener("click",function(e){e.preventDefault();toggle(!nav.classList.contains("open"))});
nav.addEventListener("click",function(e){if(e.target===nav)toggle(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){toggle(false);bg.focus()}});
addEventListener("resize",function(){if(innerWidth>900&&nav.classList.contains("open"))toggle(false)});
$$("nav a").forEach(function(a){a.addEventListener("click",function(){toggle(false)})});
/* reveal */
var revealTargets=$$(".rv");
function revealVisible(){var viewHeight=window.innerHeight||document.documentElement.clientHeight;$$(".rv:not(.in)").forEach(function(el){var box=el.getBoundingClientRect();if(box.bottom>0&&box.top<viewHeight)el.classList.add("in")})}
if(typeof window.IntersectionObserver==="function"){
 try{
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"80px 0px"});
  revealTargets.forEach(function(el){io.observe(el)});
  document.documentElement.classList.add("reveal-ready");
  window.addEventListener("scroll",revealVisible,{passive:true});
  window.setTimeout(revealVisible,1200);
 }catch(revealError){revealTargets.forEach(function(el){el.classList.add("in")})}
}else{revealTargets.forEach(function(el){el.classList.add("in")})}
/* оформление заказа: форма → расчёт → Telegram */
var dlg=$("#dlg"),ol=$("#ol"),Q=VARIETIES.map(function(){return 0n});
ol.innerHTML=VARIETIES.map(function(v,i){return '<div class="orow" data-i="'+i+'"><div><b>'+v.name+' <small class="ptype">'+(i===0?'НСД':'КСД')+'</small></b><span>'+v.price+' ₽ за штуку</span></div><div class="qty"><button type="button" data-d="-1" aria-label="Уменьшить: '+v.name+'">−</button><input type="text" min="0" value="0" inputmode="numeric" aria-label="Количество: '+v.name+'"><button type="button" data-d="1" aria-label="Увеличить: '+v.name+'">+</button></div><span class="lc"></span></div>'}).join("");
function fmt(n){return n.toLocaleString("ru-RU")}
function rub(n){return fmt(n)+" ₽"}
function calc(){var n=0n,gross=0n;$$(".orow",ol).forEach(function(r,i){var v=VARIETIES[i],q=Q[i],inp=$("input",r),line=q*BigInt(v.price);n+=q;gross+=line;r.classList.toggle("on",q>0n);$(".lc",r).textContent=q>0n?fmt(q)+" шт. × "+v.price+" ₽ = "+rub(line):"Не выбрано";if(document.activeElement!==inp)inp.value=fmt(q)});var rate=n>=30000n?10n:(n>=10000n?5n:0n),discount=gross*rate/100n,s=gross-discount;$("#tq").textContent=fmt(n);$("#tp").textContent=rub(s);var dh=$("#discountHint");dh.hidden=!rate;dh.textContent=rate?"Оптовая скидка "+rate+"%: −"+rub(discount):"";$("#err").hidden=true;$("#hint").hidden=true;return{n:n,s:s,gross:gross,discount:discount,rate:rate}}
ol.addEventListener("click",function(e){var b=e.target.closest("button[data-d]");if(!b)return;var i=+b.closest(".orow").dataset.i;Q[i]=b.dataset.d==="1"?Q[i]+1n:(Q[i]>0n?Q[i]-1n:0n);calc()});
ol.addEventListener("input",function(e){var r=e.target.closest(".orow");if(!r)return;var raw=e.target.value.replace(/[\s\u00a0\u202f]/g,"");Q[+r.dataset.i]=/^\d+$/.test(raw)?BigInt(raw):0n;calc()});
function openOrder(i){calc();if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");document.body.style.overflow="hidden"}
document.addEventListener("click",function(e){var b=e.target.closest("[data-order]");if(!b)return;e.preventDefault();openOrder(b.dataset.order===""?-1:+b.dataset.order)});
function mask(v){var d=v.replace(/\D/g,"");if(d[0]=="7"||d[0]=="8")d=d.slice(1);d=d.slice(0,10);if(!d)return"";var s="+7 ("+d.slice(0,3);if(d.length>3)s+=") "+d.slice(3,6);if(d.length>6)s+="-"+d.slice(6,8);if(d.length>8)s+="-"+d.slice(8,10);return s}
$("#cn").addEventListener("input",function(){this.removeAttribute("aria-invalid")});
$("#cr").addEventListener("input",function(){this.removeAttribute("aria-invalid")});
var crInput=$("#cr"),crOptions=$("#regionOptions"),regionNames=$$("#regions-ru option").map(function(o){return o.value});
function showRegions(){var q=crInput.value.trim().toLocaleLowerCase("ru");if(!q){crOptions.hidden=true;return}var matches=regionNames.filter(function(n){return n.toLocaleLowerCase("ru").includes(q)}).slice(0,8);crOptions.innerHTML=matches.map(function(n){return '<button type="button" class="region-option" role="option">'+n+'</button>'}).join("");crOptions.hidden=!matches.length}
crInput.addEventListener("input",showRegions);crInput.addEventListener("focus",showRegions);
crOptions.addEventListener("click",function(e){var b=e.target.closest(".region-option");if(!b)return;crInput.value=b.textContent;crInput.dispatchEvent(new Event("input",{bubbles:true}));crOptions.hidden=true});
document.addEventListener("click",function(e){if(!e.target.closest("#regionOptions")&&e.target!==crInput)crOptions.hidden=true});
$("#cp").addEventListener("input",function(){this.value=mask(this.value);this.removeAttribute("aria-invalid")});
$("#close").onclick=function(){dlg.close()};
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener("close",function(){document.body.style.overflow=""});
$("#go").onclick=function(){var t=calc(),nm=$("#cn").value.trim(),ph=$("#cp").value,pd=ph.replace(/\D/g,""),region=$("#cr").value.trim();
 function bad(m,el){$("#err").textContent=m;$("#err").hidden=false;if(el){el.setAttribute("aria-invalid","true");el.focus()}}
 if(!t.n){bad("Выберите хотя бы один сорт: укажите количество больше нуля.");return}
 if(t.n<54n){bad("Минимальный заказ — 54 шт. Увеличьте количество растений.");return}
 if(nm.length<2){bad("Укажите ваше имя.",$("#cn"));return}
 if(!/^7[2-9]\d{9}$/.test(pd)){bad("Введите номер телефона полностью: +7 и 10 цифр.",$("#cp"));return}
 if(region.length<2){bad("Укажите ваш регион.",$("#cr"));return}
 var L=VARIETIES.map(function(v,i){return Q[i]>0n?v.name+" — "+fmt(Q[i])+" шт. — "+rub(Q[i]*BigInt(v.price)):""}).filter(Boolean);
 var msg="Здравствуйте! Хочу забронировать рассаду клубники.\n\nЗаказ:\n\n"+L.join("\n\n")+"\n\nКоличество: "+fmt(t.n)+" шт.\n\n"+(t.rate?"Сумма: "+rub(t.gross)+"\n\nОптовая скидка "+t.rate+"%: −"+rub(t.discount)+"\n\n":"")+"Итого: "+rub(t.s)+"\n\nРегион: "+region+"\n\n"+nm+"\n\n"+ph;
 try{navigator.clipboard.writeText(msg).catch(function(){})}catch(x){}
 $("#hint").hidden=false;
 var u="https://t.me/"+CONTACT.tg+"?text="+encodeURIComponent(msg);if(!window.open(u,"_blank"))location.href=u};
var ll=CONTACT.lon+"%2C"+CONTACT.lat;
$("#mOpen").href="https://yandex.ru/maps/?ll="+ll+"&z=12&pt="+ll+",pm2rdm";
$("#mRoute").href="https://yandex.ru/maps/?rtext=~"+CONTACT.lat+"%2C"+CONTACT.lon+"&rtt=auto";
$("#mG").href="https://www.google.com/maps/search/?api=1&query="+CONTACT.lat+","+CONTACT.lon;