const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const header = $('#header'), menu = $('#nav-menu'), menuToggle = $('#menu-toggle');
const langToggle = $('#lang-toggle'), themeToggle = $('#theme-toggle');

window.addEventListener('load', () => setTimeout(() => $('#page-loader').classList.add('hidden'), 350));
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 30);
  $('#back-top').classList.toggle('show', y > 650);
  $('#scroll-progress').style.width = `${y / (document.documentElement.scrollHeight - innerHeight) * 100}%`;
});

menuToggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open'); document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', open);
});
$$('.nav-menu a').forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); document.body.classList.remove('menu-open'); }));
$('#back-top').addEventListener('click', () => scrollTo({top: 0, behavior: 'smooth'}));

const translations = {
  en: ['Full-Stack Developer', 'Cybersecurity Specialist', 'Penetration Tester', 'Product Builder'],
  ar: ['مطور Full-Stack', 'متخصص أمن سيبراني', 'مختبر اختراق', 'مطوّر منتجات رقمية']
};
let language = localStorage.getItem('portfolio-language') || 'en', typeIndex = 0, charIndex = 0, deleting = false;
function applyLanguage(lang) {
  language = lang; const html = document.documentElement; html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langToggle.textContent = lang === 'ar' ? 'EN' : 'AR';
  $$('[data-en][data-ar]').forEach(el => el.innerHTML = el.dataset[lang]);
  localStorage.setItem('portfolio-language', lang); typeIndex = charIndex = 0; deleting = false;
}
langToggle.addEventListener('click', () => applyLanguage(language === 'en' ? 'ar' : 'en'));
applyLanguage(language);
function typeWriter() {
  const word = translations[language][typeIndex % translations[language].length];
  charIndex += deleting ? -1 : 1; $('#typewriter').textContent = word.slice(0, charIndex);
  if (!deleting && charIndex === word.length) { deleting = true; return setTimeout(typeWriter, 1400); }
  if (deleting && charIndex === 0) { deleting = false; typeIndex++; }
  setTimeout(typeWriter, deleting ? 35 : 75);
}
typeWriter();

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light-theme');
function updateThemeIcon(){ themeToggle.innerHTML = `<i class="fa-solid fa-${document.body.classList.contains('light-theme') ? 'moon' : 'sun'}"></i>`; }
updateThemeIcon();
themeToggle.addEventListener('click', () => { document.body.classList.toggle('light-theme'); localStorage.setItem('portfolio-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark'); updateThemeIcon(); });

const settingsPanel = $('#settings-panel');
$('#settings-toggle').addEventListener('click', () => settingsPanel.classList.add('open'));
$('#settings-close').addEventListener('click', () => settingsPanel.classList.remove('open'));
$$('.color-options button').forEach(btn => btn.addEventListener('click', () => { document.documentElement.style.setProperty('--green', btn.dataset.color); localStorage.setItem('accent-color', btn.dataset.color); $$('.color-options button').forEach(x => x.classList.toggle('active', x === btn)); }));
const savedColor = localStorage.getItem('accent-color');
if (savedColor) { document.documentElement.style.setProperty('--green', savedColor); $$('.color-options button').forEach(x => x.classList.toggle('active', x.dataset.color === savedColor)); }
$('#motion-toggle').addEventListener('click', e => { document.body.classList.toggle('no-motion'); $('i', e.currentTarget).className = `fa-solid fa-toggle-${document.body.classList.contains('no-motion') ? 'off' : 'on'}`; });

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.1});
$$('.reveal').forEach(el => observer.observe(el));

// Keep the homepage focused; full collections live on their dedicated pages.
$$('.projects .project').slice(3).forEach(card => card.remove());
$('.project-filters')?.remove();
const projectsCta = document.createElement('a');
projectsCta.className = 'collection-cta';
projectsCta.href = 'projects.html';
projectsCta.dataset.en = 'Explore all projects';
projectsCta.dataset.ar = 'استعرض كل المشاريع';
projectsCta.innerHTML = `${language === 'ar' ? 'استعرض كل المشاريع' : 'Explore all projects'} <i class="fa-solid fa-arrow-right"></i>`;
$('.projects')?.after(projectsCta);
$$('.cert-grid .cert-card').slice(3).forEach(card => card.remove());

$$('.project-filters button').forEach(button => button.addEventListener('click', () => {
  $$('.project-filters button').forEach(b => b.classList.remove('active')); button.classList.add('active');
  $$('.project').forEach(card => card.classList.toggle('filtered-out', button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter));
}));

if (matchMedia('(hover:hover)').matches) $$('.project').forEach(card => {
  card.addEventListener('mousemove', e => { const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; card.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-5px)`; });
  card.addEventListener('mouseleave', () => card.style.transform='');
});

const projectData = {
  student:{type:{en:'EDUCATION PLATFORM',ar:'منصة تعليمية'},title:{en:'Secure Student Management Platform',ar:'منصة آمنة لإدارة الطلاب'},description:{en:'A private production platform developed for Dr. Mohamed El-Hadidy.',ar:'منصة إنتاج خاصة تم تطويرها للدكتور محمد الحديدي.'},challenge:{en:'Centralize student records and daily academic operations without exposing sensitive learning data.',ar:'توحيد سجلات الطلاب والعمليات الأكاديمية اليومية دون تعريض البيانات الحساسة للخطر.'},solution:{en:'A streamlined role-based system with secure authentication, structured data and a clear operations dashboard.',ar:'نظام مبسط قائم على الصلاحيات مع مصادقة آمنة وبيانات منظمة ولوحة عمليات واضحة.'},tags:['Next.js','Firebase','Secure Auth']},
  nook:{type:{en:'BARBER POS & MANAGEMENT',ar:'نقاط بيع وإدارة للحلاق'},title:{en:'Nook Barber Sales & Management System',ar:'نظام مبيعات وإدارة Nook Barber'},description:{en:'A complete point-of-sale and operations platform developed for Nook Barber.',ar:'منصة متكاملة لنقاط البيع وإدارة العمليات تم تطويرها لـNook Barber.'},challenge:{en:'Organize sales, services, customers and daily barber operations in one reliable system.',ar:'تنظيم المبيعات والخدمات والعملاء وعمليات الحلاق اليومية داخل نظام واحد موثوق.'},solution:{en:'A realtime POS and management flow with clear sales tracking, service handling and operational controls.',ar:'نظام لحظي لنقاط البيع والإدارة مع تتبع واضح للمبيعات والخدمات والتحكم في العمليات.'},tags:['POS','Realtime DB','Business Management']},
  noxara:{type:{en:'EVENT DATA',ar:'بيانات فعاليات'},title:{en:'Noxara Event Data Tracking',ar:'نظام تتبع بيانات فعالية Noxara'},description:{en:'A live-ready system for organized, accessible event information.',ar:'نظام جاهز للتشغيل المباشر لبيانات فعالية منظمة ومتاحة.'},challenge:{en:'Keep changing event data accurate and accessible during time-sensitive live operations.',ar:'الحفاظ على دقة بيانات الفعالية المتغيرة وإتاحتها أثناء التشغيل المباشر.'},solution:{en:'A structured cloud data layer with clear tracking and reliable operational access.',ar:'طبقة بيانات سحابية منظمة مع تتبع واضح ووصول تشغيلي موثوق.'},tags:['Database','Analytics','Cloud']}
};
const modal = $('#project-modal');
function openProject(id){ const p=projectData[id]; $('#modal-type').textContent=p.type[language]; $('#modal-title').textContent=p.title[language]; $('#modal-description').textContent=p.description[language]; $('#modal-challenge').textContent=p.challenge[language]; $('#modal-solution').textContent=p.solution[language]; $('#modal-tags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join(''); modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('menu-open'); }
$$('[data-open-project]').forEach(btn => btn.addEventListener('click', e => {e.stopPropagation(); openProject(btn.dataset.openProject);}));
$$('[data-close-modal]').forEach(btn => btn.addEventListener('click', () => {modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('menu-open');}));
document.addEventListener('keydown', e => {if(e.key==='Escape'){modal.classList.remove('open');settingsPanel.classList.remove('open');document.body.classList.remove('menu-open');}});

$('#show-credentials').addEventListener('click', e => { const open=$('#extra-credentials').classList.toggle('open'); e.currentTarget.classList.toggle('open',open); $('span',e.currentTarget).textContent=open?(language==='ar'?'عرض أقل':'Show less'):(language==='ar'?'عرض كل الشهادات':'Show all credentials'); });
$$('[data-cert-filter]').forEach(button => button.addEventListener('click', () => {
  $$('[data-cert-filter]').forEach(b => b.classList.remove('active')); button.classList.add('active');
  $$('.cert-card').forEach(card => card.classList.toggle('filtered-out', button.dataset.certFilter !== 'all' && card.dataset.certCategory !== button.dataset.certFilter));
}));
$('#cert-show-all').addEventListener('click', () => location.href='certificates.html');
$('#contact-form').addEventListener('submit', e => { e.preventDefault(); const data=new FormData(e.currentTarget); const subject=encodeURIComponent(`Project request: ${data.get('type')} — ${data.get('name')}`); const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nProject type: ${data.get('type')}\nBudget: ${data.get('budget')}\nTimeline: ${data.get('timeline')}\n\nProject details:\n${data.get('message')}`); location.href=`mailto:biboaboshady2002@gmail.com?subject=${subject}&body=${body}`; });
$('#copy-email').addEventListener('click',async e=>{await navigator.clipboard.writeText('biboaboshady2002@gmail.com');const span=$('span',e.currentTarget),old=span.textContent;span.textContent=language==='ar'?'تم النسخ ✓':'Copied ✓';setTimeout(()=>span.textContent=old,1800)});
$('#year').textContent = new Date().getFullYear();
