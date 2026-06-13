// VIEWMODEL — project detail page. Resolves ?id= against the Model and
// renders the case-study sections. All project imagery is forced through the
// site's monochrome theme (.bw / .nda-img filters).

(function () {
  const M = window.PortfolioModel;
  const id = new URLSearchParams(location.search).get('id');
  const p = M.projects.find(x => x.id === id) || M.projects[0];

  document.title = `${p.listTitle} | ${M.profile.alias}`;
  document.getElementById('header-title').textContent = p.headerTitle;
  document.getElementById('header-tag').textContent = p.headerTag;
  document.getElementById('footer-line').textContent = p.footer;

  // ---- hero ----
  const h = p.hero;
  document.getElementById('hero').innerHTML = `
    <p class="text-[11px] uppercase tracking-[0.25em] text-mist">${h.kicker}</p>
    <h1 class="mt-5 font-serif text-3xl md:text-5xl leading-tight">${h.title}</h1>
    ${h.sub ? `<p class="mt-5 text-sm uppercase tracking-[0.2em] text-mist">${h.sub}</p>` : ''}
    ${h.chips ? `<div class="mt-8 flex flex-wrap justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em]">
      ${h.chips.map(c => `<span class="border border-ink px-3 py-1.5">${c}</span>`).join('')}
    </div>` : ''}
    ${h.ndaImage ? `<div class="mt-10 flex items-center justify-center border border-line bg-[#f0ede8]" style="height:320px">
      <span class="border border-ink bg-paper px-4 py-2 text-[10px] font-medium uppercase tracking-[0.25em]">${h.ndaImage.badge}</span>
    </div>` : ''}
    ${h.body ? `<p class="mt-8 text-base leading-relaxed text-ink/80">${h.body}</p>` : ''}
    ${h.metrics ? `<dl class="mt-12 grid grid-cols-3 gap-6 border-y border-line py-8 max-w-xl mx-auto">
      ${h.metrics.map(m => `<div>
        <dd class="font-serif text-3xl md:text-4xl">${m.value}</dd>
        <dt class="mt-1 text-[10px] uppercase tracking-[0.15em] text-mist">${m.label}</dt>
      </div>`).join('')}
    </dl>` : ''}`;

  // ---- sections ----
  const renderers = {
    text: s => `
      <p class="text-[11px] uppercase tracking-[0.25em] text-mist">${s.kicker}</p>
      <h2 class="mt-3 font-serif text-2xl md:text-3xl">${s.title}</h2>
      <p class="mt-5 leading-relaxed text-ink/80 max-w-3xl">${s.body}</p>`,

    flow: s => `
      <p class="text-[11px] uppercase tracking-[0.25em] text-mist">${s.kicker}</p>
      <h2 class="mt-3 font-serif text-2xl md:text-3xl">${s.title}</h2>
      <div class="mt-10 flex flex-col sm:flex-row sm:items-stretch gap-2">
        ${s.boxes.map((b, i) => `
          ${i ? '<span class="self-center text-mist" aria-hidden="true">&rarr;</span>' : ''}
          <div class="flow-box flex-1">${b.label}<span class="flow-tech">${b.tech}</span></div>`).join('')}
      </div>
      ${s.items ? `<ul class="mt-10 space-y-2 text-sm max-w-3xl">${s.items.map(i => `<li>— ${i}</li>`).join('')}</ul>` : ''}
      ${s.note ? `<p class="mt-8 text-sm text-mist italic leading-relaxed max-w-3xl">${s.note}</p>` : ''}`,

    gallery: s => `
      <p class="text-[11px] uppercase tracking-[0.25em] text-mist">${s.kicker}</p>
      <h2 class="mt-3 font-serif text-2xl md:text-3xl">${s.title}</h2>
      ${s.body ? `<p class="mt-5 leading-relaxed text-ink/80 max-w-3xl">${s.body}</p>` : ''}
      <div class="mt-10 grid gap-6 md:grid-cols-2">
        ${s.images.map(img => `<figure>
          <img src="${img.src}" alt="${img.alt}" loading="lazy" class="bw w-full border border-line shadow-sm">
          <figcaption class="mt-2 text-[11px] uppercase tracking-[0.15em] text-mist">${img.caption}</figcaption>
        </figure>`).join('')}
      </div>`,

    list: s => `
      <p class="text-[11px] uppercase tracking-[0.25em] text-mist">${s.kicker}</p>
      <h2 class="mt-3 font-serif text-2xl md:text-3xl">${s.title}</h2>
      <ul class="mt-8 space-y-3 text-base max-w-3xl">${s.items.map(i => `<li>— ${i}</li>`).join('')}</ul>
      ${s.chips ? `<div class="mt-10 flex flex-wrap gap-2 text-[11px] font-medium uppercase tracking-[0.15em]">
        ${s.chips.map(c => `<span class="border border-ink px-3 py-1.5">${c}</span>`).join('')}
      </div>` : ''}`,

    numbered: s => `
      <p class="text-[11px] uppercase tracking-[0.25em] text-mist">${s.kicker}</p>
      <h2 class="mt-3 font-serif text-2xl md:text-3xl">${s.title}</h2>
      <ol class="mt-8 space-y-4 text-sm max-w-3xl">
        ${s.items.map((it, i) => `<li><span class="font-serif text-mist mr-2">${String(i + 1).padStart(2, '0')}</span><strong>${it.title}</strong> — ${it.body}</li>`).join('')}
      </ol>
      ${s.note ? `<p class="mt-10 text-sm italic text-mist leading-relaxed max-w-3xl">${s.note}</p>` : ''}`,
  };

  document.getElementById('sections').innerHTML = p.sections.map(s => `
    <section class="mx-auto max-w-5xl px-6 py-12 border-t border-line">${renderers[s.type](s)}</section>`
  ).join('');
})();
