// VIEWMODEL — contact page.

(function () {
  const M = window.PortfolioModel;

  document.getElementById('contact-title').innerHTML = M.contact.title;
  document.getElementById('contact-open').textContent = M.profile.openTo;

  const mail = document.getElementById('contact-email');
  mail.href = 'mailto:' + M.profile.email;
  mail.textContent = M.profile.email;

  document.getElementById('contact-footer').innerHTML =
    `&copy; ${M.profile.year} ${M.profile.name} — ${M.profile.role}`;
})();
