// Shared production enhancements. Analytics remains provider-neutral until an ID is supplied.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
window.portfolioAnalytics={track(name,details={}){window.dispatchEvent(new CustomEvent('portfolio:analytics',{detail:{name,...details}}))}};
document.addEventListener('click',e=>{const link=e.target.closest('a');if(link?.href)portfolioAnalytics.track('link_click',{label:link.textContent.trim().slice(0,80),href:link.href})});
