(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var bar=$('.bar');function top(){bar.classList.toggle('top',scrollY<20)}addEventListener('scroll',top,{passive:true});top();
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add({ok:'(prefers-reduced-motion: no-preference)',wide:'(min-width: 900px)',fine:'(hover: hover) and (pointer: fine)'},function(c){
if(!c.conditions.ok)return;
var wide=c.conditions.wide,fine=c.conditions.fine,root=document.documentElement,obs=[],ac=new AbortController();
root.classList.add('gsap');
function on(el,ev,fn){el.addEventListener(ev,fn,{signal:ac.signal,passive:true})}
function watch(el,o,fn){var m=new MutationObserver(fn);m.observe(el,o);obs.push(m)}
var CLASS={attributes:true,attributeFilter:['class']};
function once(t,start){return {trigger:t,start:start||'top 78%',once:true}}
function cleanup(){ac.abort();obs.forEach(function(m){m.disconnect()});root.classList.remove('gsap')}
try{
/* 1. HERO */
var photo='.hslide.on img';
gsap.timeline({defaults:{ease:'expo.out'}})
 .fromTo(photo,{clipPath:'inset(100% 0% 0% 0%)',scale:1.25},{clipPath:'inset(0% 0% 0% 0%)',scale:1,duration:1.5,ease:'expo.inOut',clearProps:'clipPath'})
 .from('.bar .inner>*',{yPercent:-120,opacity:0,stagger:.07,duration:.7,clearProps:'transform,opacity'},.5)
 .from('.hero h1 .ln span',{yPercent:115,skewY:7,stagger:.11,duration:1.1},.7)
 .from('.tag',{letterSpacing:'.3em',opacity:0,duration:1},1)
 .from('.hero-row>*',{x:-28,opacity:0,stagger:.1,duration:.8},1.15)
 .from('.hbars button',{scaleX:0,transformOrigin:'left',stagger:.08,duration:.6},1.3);
$$('.hslide').forEach(function(s){var was=s.classList.contains('on');watch(s,CLASS,function(){
 var is=s.classList.contains('on');if(is===was)return;was=is;if(!is)return;var i=$('img',s);
 gsap.timeline().fromTo(i,{clipPath:'inset(0% 0% 0% 100%)',scale:1.18},{clipPath:'inset(0% 0% 0% 0%)',scale:1,duration:1.1,ease:'expo.inOut',clearProps:'clipPath',overwrite:true});
 gsap.fromTo('#heroNow',{y:12,opacity:0},{y:0,opacity:1,delay:.45,duration:.5});
})});
var hero=$('.hero');
if(wide){
 gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.6}})
  .to('#hslides',{yPercent:14,ease:'none'},0).to('.hero-copy',{yPercent:-12,opacity:.2,ease:'none'},0);
 if(fine){var mx=gsap.quickTo('.hslide img','x',{duration:.9}),my=gsap.quickTo('.hslide img','y',{duration:.9});
  on(hero,'pointermove',function(e){mx((e.clientX/innerWidth-.5)*-18);my((e.clientY/innerHeight-.5)*-12)})}
}
/* 2. SCROLL Y FOTOS */
$$('.sec-title,.pay h2').forEach(function(h){
 if(!$('.mk',h))h.innerHTML=h.innerHTML.split('<br>').map(function(l){return '<span class="mk"><span>'+l+'</span></span>'}).join('');
 gsap.from($$('.mk>span',h),{yPercent:110,duration:1,ease:'expo.out',stagger:.12,scrollTrigger:once(h,'top 85%')});
});
$$('.story').forEach(function(s,i){
 var h=$('.info h2',s),track=$('.track',s),flip=i%2;
 if(!$('.w',h))h.innerHTML=h.textContent.split(' ').map(function(w){return '<span class="w"><span>'+w+'</span></span>'}).join(' ');
 gsap.timeline({scrollTrigger:once(s,'top 65%'),defaults:{ease:'expo.out'}})
  .fromTo(track,{clipPath:flip?'inset(0% 0% 0% 100%)':'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.2,ease:'expo.inOut',clearProps:'clipPath'})
  .from($$('.w>span',h),{yPercent:110,stagger:.07,duration:.9},.45)
  .from($$('.prices>*',s),{x:flip?-30:30,opacity:0,stagger:.08,duration:.6},.7)
  .from($$('.sz',s),{y:14,opacity:0,stagger:.04,duration:.45,clearProps:'transform,opacity'},.85);
 if(wide)gsap.fromTo($$('.slide img',s),{yPercent:-4,scale:1.1},{yPercent:4,scale:1.1,ease:'none',scrollTrigger:{trigger:s,scrub:true}});
});
gsap.from('.form>*',{x:-24,opacity:0,stagger:.06,duration:.6,clearProps:'transform,opacity',scrollTrigger:once('.fit-grid')});
gsap.from('.pay-grid strong',{yPercent:60,rotationX:-70,opacity:0,transformOrigin:'bottom',stagger:.14,duration:.9,ease:'power3.out',scrollTrigger:once('.pay-grid','top 85%')});
gsap.from('.close-sec h2',{clipPath:'inset(0% 100% 0% 0%)',duration:1.2,ease:'power4.inOut',clearProps:'clipPath',scrollTrigger:once('.close-sec')});
if(wide){var skew=gsap.quickTo('.ticker-track','skewX',{duration:.4});
 ScrollTrigger.create({onUpdate:function(t){skew(gsap.utils.clamp(-8,8,t.getVelocity()/-300))}});
 ScrollTrigger.addEventListener('scrollEnd',function(){skew(0)});}
watch($('#results'),{childList:true},function(){gsap.from('.res strong',{yPercent:40,opacity:0,stagger:.06,duration:.4,overwrite:true})});
/* 3. TARJETAS, GALERIAS, MICRO */
function cards(trig){
 gsap.fromTo('.pc-art',{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.9,ease:'expo.out',stagger:.12,clearProps:'clipPath',scrollTrigger:trig});
 gsap.from('.pc-info>*',{y:14,opacity:0,stagger:.04,delay:.2,duration:.5,clearProps:'transform,opacity',scrollTrigger:trig});
}
var peek=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('peek',e.isIntersecting)})},{rootMargin:'-42% 0px -42% 0px'});
obs.push(peek);function peekAll(){if(!fine)$$('.pc').forEach(function(p){peek.observe(p)})}
cards(once('#pcs'));peekAll();
watch($('#pcs'),{childList:true},function(){cards(null);peekAll();ScrollTrigger.refresh()});
if(fine){
 on($('#pcs'),'pointermove',function(e){var a=e.target.closest('.pc-art');if(!a)return;var r=a.getBoundingClientRect();
  gsap.to($$('img',a),{scale:1.1,xPercent:((e.clientX-r.left)/r.width-.5)*-5,yPercent:((e.clientY-r.top)/r.height-.5)*-5,duration:.6,overwrite:'auto'})});
 on($('#pcs'),'pointerout',function(e){var a=e.target.closest('.pc-art');if(a&&!a.contains(e.relatedTarget))gsap.to($$('img',a),{scale:1,xPercent:0,yPercent:0,duration:.7})});
}
$$('[data-gal]').forEach(function(g){var last=0;$$('.gdots i',g).forEach(function(d,k){watch(d,CLASS,function(){
 if(!d.classList.contains('on')||k===last)return;last=k;var s=$$('.slide',g)[k],i=$('img',s);
 if(i)gsap.fromTo(i,{scale:1.22},{scale:wide?1.1:1,duration:.9,ease:'expo.out'});
 else gsap.fromTo(s,{opacity:.3},{opacity:1,duration:.6});
 gsap.fromTo($('.cap',s),{x:-20,opacity:0},{x:0,opacity:1,delay:.2,duration:.45});
})})});
on(document,'click',function(e){var b=e.target.closest('[data-act],[data-look],.chips button,.tabs button');if(!b)return;
 var act=b.getAttribute('data-act'),id=b.getAttribute('data-id');
 if(act==='size'){var z=$('[data-info="'+id+'"] .sz[aria-pressed="true"]');if(z)gsap.from(z,{scale:.8,duration:.45,ease:'back.out(2)'})}
 else if(act==='fav'&&b.isConnected&&b.classList.contains('on')){b.style.position=b.style.position||getComputedStyle(b).position;var r=document.createElement('i');r.className='ring';b.appendChild(r);
  gsap.fromTo(r,{scale:.6,opacity:1},{scale:1.8,opacity:0,duration:.6,onComplete:function(){r.remove()}})}
});
/* carrito */
var d=$('#drawer'),open=false;
watch(d,CLASS,function(){var is=d.classList.contains('on');if(is===open)return;open=is;
 if(is){gsap.fromTo(d,{x:0,xPercent:104},{x:0,xPercent:0,duration:.7,ease:'expo.out',overwrite:true});
  gsap.from('#lines>*,#summary>*',{x:40,opacity:0,stagger:.05,delay:.15,duration:.5,clearProps:'transform,opacity'})}
 else gsap.fromTo(d,{x:0,xPercent:0},{x:0,xPercent:104,duration:.4,ease:'power3.in',overwrite:true,onComplete:function(){gsap.set(d,{clearProps:'transform'})}});
});
on(d,'click',function(e){var q=e.target.closest('[data-q]');
 if(q){var s=$$('#lines .qty>span')[+q.getAttribute('data-i')];if(s)gsap.from(s,{y:+q.getAttribute('data-q')*12,opacity:0,duration:.35})}
 if(q||e.target.closest('[data-pm],[data-rm]'))gsap.from('.row.tot span:last-child',{y:10,opacity:0,duration:.35});
});
watch($('#cartCount'),{childList:true},function(){gsap.fromTo('#cartBtn',{rotation:-18},{rotation:0,duration:.6,ease:'power4.out',overwrite:true})});
}catch(err){console.error(err);cleanup();gsap.globalTimeline.progress(1)}
return cleanup;
});
})();
