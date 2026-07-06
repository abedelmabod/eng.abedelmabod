const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const langBtn=$('#lang-toggle'), themeBtn=$('#theme-toggle'), menu=$('#nav-menu'), menuBtn=$('#menu-toggle');
let lang=localStorage.getItem('portfolio-language')||'en';
function setLang(value){lang=value;document.documentElement.lang=value;document.documentElement.dir=value==='ar'?'rtl':'ltr';langBtn.textContent=value==='ar'?'EN':'AR';$$('[data-en][data-ar]').forEach(x=>x.innerHTML=x.dataset[value]);localStorage.setItem('portfolio-language',value)}
setLang(lang);langBtn.addEventListener('click',()=>setLang(lang==='en'?'ar':'en'));
if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.add('light-theme');
function themeIcon(){themeBtn.innerHTML=`<i class="fa-solid fa-${document.body.classList.contains('light-theme')?'moon':'sun'}"></i>`}themeIcon();
themeBtn.addEventListener('click',()=>{document.body.classList.toggle('light-theme');localStorage.setItem('portfolio-theme',document.body.classList.contains('light-theme')?'light':'dark');themeIcon()});
const savedColor=localStorage.getItem('accent-color');if(savedColor)document.documentElement.style.setProperty('--green',savedColor);
menuBtn.addEventListener('click',()=>{const open=menu.classList.toggle('open');document.body.classList.toggle('menu-open',open);menuBtn.setAttribute('aria-expanded',open)});
window.addEventListener('scroll',()=>{$('#header').classList.toggle('scrolled',scrollY>30);$('#back-top').classList.toggle('show',scrollY>500);$('#scroll-progress').style.width=`${scrollY/(document.documentElement.scrollHeight-innerHeight)*100}%`});
$('#back-top').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const projectIds=['elhadidy','nook','noxara','pixelshift','games','baya3'];
$$('.project').forEach((card,index)=>{if(!projectIds[index])return;const link=document.createElement('a');link.className='details-btn case-link';link.href=`case-study.html?project=${projectIds[index]}`;link.innerHTML=`<span>${lang==='ar'?'عرض دراسة الحالة':'View full case study'}</span><i class="fa-solid fa-arrow-right"></i>`;$('.project-info',card).appendChild(link)});
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.project').forEach(c=>c.classList.toggle('filtered-out',b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter))}));
$$('[data-cert-filter]').forEach(b=>b.addEventListener('click',()=>{$$('[data-cert-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.cert-card').forEach(c=>c.classList.toggle('filtered-out',b.dataset.certFilter!=='all'&&c.dataset.certCategory!==b.dataset.certFilter))}));
$('#year').textContent=new Date().getFullYear();
