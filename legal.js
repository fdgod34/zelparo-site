// A legal page carries its text in each language it has; without this script all stay visible, Turkish first.
(() => {
  const key = 'zelparo-lang';
  const sections = [...document.querySelectorAll('[data-lang-section]')];
  // A language the page has no text in, as Spanish on the terms, reads English.
  const known = lang => sections.some(section => section.dataset.langSection === lang) ? lang : 'en';
  // The game ends the address with its own language, for example #es (MNU-52); a heading's link with its number, #es-6.
  const hashLanguage = () => {
    const match = /^#([a-z]{2})(-|$)/.exec(location.hash);
    return match ? known(match[1]) : null;
  };
  const saved = () => {
    try { const value = localStorage.getItem(key); return value ? known(value) : null; } catch { return null; }
  };
  const browser = () => known(((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase().slice(0, 2));
  // The words around the text (the menu, the footer) are kept in every language of any page.
  const word = (element, name, lang) => element.getAttribute(`data-${name}${lang}`) || element.getAttribute(`data-${name}en`);
  function apply(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.title = word(document.body, 'title-', lang);
    sections.forEach(section => { section.hidden = section.dataset.langSection !== lang; });
    document.querySelectorAll('[data-tr]').forEach(element => { element.textContent = word(element, '', lang); });
    document.querySelectorAll('[data-label-tr]').forEach(element => { element.setAttribute('aria-label', word(element, 'label-', lang)); });
    document.querySelectorAll('[data-lang]').forEach(link => {
      if (link.dataset.lang === lang) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
  }
  document.querySelectorAll('[data-lang]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    const lang = link.dataset.lang;
    try { localStorage.setItem(key, lang); } catch { /* the choice lasts for this page only */ }
    history.replaceState(null, '', '#' + lang);
    apply(lang);
    window.scrollTo(0, 0);
  }));
  apply(hashLanguage() || saved() || browser());
  // An address that only names a language opens at the page's top, with its menu, not at the text the name is an anchor of.
  if (/^#[a-z]{2}$/.test(location.hash)) window.addEventListener('load', () => setTimeout(() => window.scrollTo(0, 0)));
})();
