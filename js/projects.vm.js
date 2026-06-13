// VIEWMODEL — project list page.

(function () {
  const M = window.PortfolioModel;

  document.getElementById('project-intro').textContent = M.projectIntro;
  document.getElementById('project-list').innerHTML = M.projects.map((p, idx) => `
    <li>
      <a href="projects/project.html?id=${p.id}" target="_blank" rel="noopener" class="group grid gap-2 md:grid-cols-12 md:items-baseline py-8 cursor-pointer">
        <span class="font-serif text-2xl text-mist md:col-span-1">${String(idx + 1).padStart(2, '0')}</span>
        <div class="md:col-span-7">
          <h3 class="font-serif text-2xl md:text-3xl group-hover:italic transition-all duration-200">${p.listTitle}</h3>
          <p class="mt-2 text-sm text-ink/70">${p.listBlurb}</p>
        </div>
        <span class="md:col-span-3 text-[11px] uppercase tracking-[0.2em] text-mist">${p.listTag}</span>
        <span class="md:col-span-1 md:text-right text-sm" aria-hidden="true">&nearr;</span>
      </a>
    </li>`
  ).join('');
})();
