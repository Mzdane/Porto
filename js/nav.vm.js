// VIEWMODEL — shared navigation header. Renders the nav from the Model and
// marks the current page via <body data-page="...">.

(function () {
  const M = window.PortfolioModel;
  const current = document.body.dataset.page;

  const brand = document.getElementById('nav-brand');
  brand.textContent = M.profile.alias;
  brand.href = 'index.html';

  document.getElementById('nav-links').innerHTML = M.nav.map(n =>
    `<a href="${n.href}"${n.id === current ? ' aria-current="page"' : ''} class="pb-0.5 hover:text-ink transition-colors duration-200 cursor-pointer">${n.label}</a>`
  ).join('');
})();
