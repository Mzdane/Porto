// VIEWMODEL — experience page.

(function () {
  const M = window.PortfolioModel;

  document.getElementById('experience-intro').textContent = M.experience.intro;

  const groupHtml = (g, first) => `
    <h3 class="${first ? '' : 'mt-10 '}font-serif text-2xl">${g.title}</h3>
    <ul class="mt-4 space-y-2 text-sm">${g.items.map(i => `<li>— ${i}</li>`).join('')}</ul>`;

  const left = M.experience.groups.filter(g => g.column === 'left');
  const right = M.experience.groups.filter(g => g.column === 'right');

  document.getElementById('experience-left').innerHTML =
    left.map((g, i) => groupHtml(g, i === 0)).join('');
  document.getElementById('experience-right').innerHTML =
    right.map((g, i) => groupHtml(g, i === 0)).join('') +
    `<p class="mt-8 text-sm italic text-mist leading-relaxed">${M.experience.note}</p>`;
})();
