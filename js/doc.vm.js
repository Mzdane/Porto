// VIEWMODEL — document proof page. Resolves ?id= against the education
// entries in the Model and renders the document images.

(function () {
  const M = window.PortfolioModel;
  const id = new URLSearchParams(location.search).get('id');
  const e = M.education.find(x => x.id === id) || M.education[0];
  const d = e.doc;

  document.title = `${d.title} | ${M.profile.alias}`;
  document.getElementById('doc-content').innerHTML = `
    <p class="text-[11px] uppercase tracking-[0.25em] text-mist text-center">${d.kicker}</p>
    <h1 class="mt-3 font-serif text-2xl md:text-4xl text-center">${d.title}</h1>
    <p class="mt-3 text-sm text-mist text-center italic">${d.sub}</p>
    ${d.images.map((img, i) => `
      <img src="${img.src}" alt="${img.alt}" class="${i ? 'mt-6' : 'mt-10'} w-full border border-line shadow-sm" ${i ? 'loading="lazy"' : ''}>`
    ).join('')}`;
})();
