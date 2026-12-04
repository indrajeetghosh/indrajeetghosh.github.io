const search = document.getElementById('publication-search');
const publications = [...document.querySelectorAll('.pub')];
const yearGroups = [...document.querySelectorAll('.publication-year')];
function filterPublications() {
  const query = search.value.toLowerCase().trim();
  let count = 0;
  publications.forEach(p => {
    const text = p.textContent + ' ' + p.closest('.publication-year').dataset.year;
    const show = text.toLowerCase().includes(query);
    p.hidden = !show;
    if (show) count++;
  });
  yearGroups.forEach(group => { group.hidden = ![...group.querySelectorAll('.pub')].some(p => !p.hidden); });
  document.getElementById('pub-count').textContent = count + ' ' + (count === 1 ? 'entry' : 'entries');
  document.getElementById('no-results').hidden = count !== 0;
}
search.addEventListener('input', filterPublications);
document.getElementById('year').textContent = new Date().getFullYear();
filterPublications();
