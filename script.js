const search = document.getElementById('publication-search');
const filters = [...document.querySelectorAll('[data-filter]')];
const publications = [...document.querySelectorAll('.pub')];
let status = 'All';
function filterPublications(){const query=search.value.toLowerCase().trim();let count=0;publications.forEach(p=>{const matchesStatus=status==='All'||p.dataset.status===status||(status==='Ongoing'&&['Under review','In preparation','In progress'].includes(p.dataset.status));const show=matchesStatus&&p.textContent.toLowerCase().includes(query);p.hidden=!show;if(show)count++;});document.getElementById('pub-count').textContent=count+' '+(count===1?'entry':'entries');document.getElementById('no-results').hidden=count!==0;}
filters.forEach(button=>button.addEventListener('click',()=>{status=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filterPublications();}));search.addEventListener('input',filterPublications);document.getElementById('year').textContent=new Date().getFullYear();filterPublications();
