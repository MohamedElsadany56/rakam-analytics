/* Language and theme switches for the story pages.
   They share the saved choices with the home page. */
(function () {
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const each = (s, f) => document.querySelectorAll(s).forEach(f);
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  function applyLang(l) {
    const en = l === 'en';
    root.lang = l; root.dir = en ? 'ltr' : 'rtl';
    each('[data-en]', el => {
      if (el.dataset.ar === undefined) el.dataset.ar = el.textContent;
      el.textContent = en ? el.dataset.en : el.dataset.ar;
    });
    each('img[data-alt-en]', el => {
      if (el.dataset.altAr === undefined) el.dataset.altAr = el.alt;
      el.alt = en ? el.dataset.altEn : el.dataset.altAr;
    });
    each('[data-label-en]', el => {
      if (el.dataset.labelAr === undefined) el.dataset.labelAr = el.getAttribute('aria-label');
      el.setAttribute('aria-label', en ? el.dataset.labelEn : el.dataset.labelAr);
    });
    each('[data-href-en]', el => { el.href = en ? el.dataset.hrefEn : el.dataset.hrefAr; });
    document.title = en ? document.body.dataset.titleEn : document.body.dataset.titleAr;
    $('#lang').textContent = en ? 'ع' : 'EN';
    $('#lang').setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
  }
  $('#lang').addEventListener('click', () => {
    const l = root.lang === 'en' ? 'ar' : 'en';
    applyLang(l); save('rk-lang-choice', l);
  });
  $('#theme').addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t; save('rk-theme', t);
  });
  applyLang(root.lang === 'en' ? 'en' : 'ar');
})();
