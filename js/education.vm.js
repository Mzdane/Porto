// VIEWMODEL — education page.

(function () {
  const M = window.PortfolioModel;

  document.getElementById('education-list').innerHTML = M.education.map(e => `
    <li>
      <a href="docs/doc.html?id=${e.id}" target="_blank" rel="noopener" class="group block py-7 cursor-pointer">
        <p class="text-[11px] uppercase tracking-[0.2em] text-mist">${e.period}</p>
        <h3 class="mt-2 font-serif text-2xl md:text-3xl group-hover:italic transition-all duration-200">${e.title}</h3>
        <p class="mt-1 text-sm text-ink/70">${e.detail}</p>
        ${e.highlight ? `<p class="mt-2 text-sm"><span class="font-serif italic">${e.highlight.lead}</span><span class="text-mist">${e.highlight.tail}</span></p>` : ''}
        <span class="mt-3 inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-mist group-hover:text-ink border-b border-line group-hover:border-ink pb-0.5 transition-colors duration-200">${e.linkLabel} &nearr;</span>
      </a>
    </li>`
  ).join('');
})();
