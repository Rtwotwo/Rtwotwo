(() => {
  'use strict';

  const root = document.documentElement;
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const papers = [...document.querySelectorAll('.paper[data-topic]')];
  const status = document.querySelector('#filter-status');
  const nav = document.querySelector('.nav');
  const links = [...nav.querySelectorAll('.nav-links a')];
  const sections = links.map(link => document.querySelector(link.hash));

  function updateNavigation() {
    const top = nav.getBoundingClientRect().bottom + 4;
    const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= top) active = index;
    });
    // Short sections near the end of the page cannot always reach the sticky bar.
    if (atBottom) {
      const target = links.findIndex(link => link.hash === location.hash);
      active = target > active ? target : links.length - 1;
    }
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function announce() {
    const count = papers.filter(paper => !paper.hidden).length;
    status.textContent = root.lang === 'zh-CN'
      ? `显示 ${count} 篇论文`
      : `Showing ${count} ${count === 1 ? 'publication' : 'publications'}`;
    updateNavigation();
  }

  function setLanguage(language) {
    root.lang = language === 'zh-CN' ? 'zh-CN' : 'en';
    const chinese = root.lang === 'zh-CN';
    languageButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === root.lang));
    });
    nav.setAttribute('aria-label', chinese ? '站点导航' : 'Main navigation');
    document.querySelector('.languages').setAttribute('aria-label', chinese ? '语言' : 'Language');
    document.querySelector('.filters').setAttribute('aria-label', chinese ? '论文分类' : 'Research topics');
    document.title = chinese ? '饶欣瑶 | 南京大学 · 世界模型与自动驾驶' : 'Xinyao Rao | World Models & Autonomous Driving';
    try { localStorage.setItem('xinyao-language', root.lang); } catch (_) { /* Storage is optional. */ }
    announce();
  }

  languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    papers.forEach(paper => { paper.hidden = filter !== 'all' && paper.dataset.topic !== filter; });
    announce();
  }));

  document.querySelectorAll('.copy-citation').forEach(button => {
    const citation = document.getElementById(button.dataset.copy);
    const label = [...button.children];
    let reset;
    button.addEventListener('click', async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(citation.textContent);
        copied = true;
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(citation);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      const chinese = root.lang === 'zh-CN';
      button.textContent = copied
        ? (chinese ? '已复制' : 'Copied')
        : (chinese ? '已选中，请手动复制' : 'Selected — copy manually');
      clearTimeout(reset);
      reset = setTimeout(() => button.replaceChildren(...label), 2200);
    });
  });

  let language = 'en';
  try { language = localStorage.getItem('xinyao-language'); } catch (_) { /* English by default. */ }
  document.querySelectorAll('[data-enhanced]').forEach(element => { element.hidden = false; });
  setLanguage(language);
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  window.addEventListener('hashchange', updateNavigation);
})();
