'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const base = document.body.dataset.base || '';
  const firstPost = base + '/an-ai-agent-cannot-tell-your-words-from-a-web-page/';
  if (location.pathname === base + '/') {
    if (location.hash === '#demo') return location.replace(firstPost + '#demo');
    if (location.hash === '#work') return location.replace(base + '/about/#work');
  }

  const filters = $('.filters');
  if (filters) {
    const cards = all('.card');
    const topic = card => card.querySelector('.topic').textContent.trim();
    for (const name of new Set(cards.map(topic))) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.dataset.topic = name;
      button.setAttribute('aria-pressed', 'false');
      filters.append(button);
    }
    filters.hidden = false;
    const filterBy = name => {
      const buttons = all('[data-topic]');
      if (!buttons.some(button => button.dataset.topic === name)) name = '';
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topic === name)));
      cards.forEach(card => { card.hidden = !!name && topic(card) !== name; });
      const count = cards.filter(card => !card.hidden).length;
      $('#filter-result').textContent = count + (count === 1 ? ' post' : ' posts') + (name ? ' on ' + name : '');
    };
    filters.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button) return;
      const name = button.dataset.topic;
      const url = new URL(location.href);
      if (name) url.searchParams.set('topic', name);
      else url.searchParams.delete('topic');
      history.replaceState(null, '', url);
      filterBy(name);
    });
    filterBy(new URLSearchParams(location.search).get('topic') || '');
  }

  const dialog = $('#finder');
  const query = $('#query');
  const count = $('.found-count');
  const results = all('.found a').map(link => ({
    link, text: (link.textContent + ' ' + link.dataset.search).toLowerCase()
  }));
  const search = () => {
    const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    results.forEach(({link, text}) => {
      link.hidden = !terms.every(word => text.includes(word));
      if (!link.hidden) visible++;
    });
    count.textContent = !visible ? 'No matching posts. Try “API” or “session”.' :
      !terms.length ? 'All posts' : visible + (visible === 1 ? ' result' : ' results');
    $('.found').scrollTop = 0;
  };
  const openSearch = () => {
    if (dialog.open) return;
    query.value = '';
    search();
    dialog.showModal();
    query.focus();
  };
  $('[data-open-search]').addEventListener('click', openSearch);
  $('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  query.addEventListener('input', search);
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    $('.found a:not([hidden])')?.click();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !event.target.matches('input,textarea,[contenteditable]')) {
      event.preventDefault();
      openSearch();
    }
  });
  const copy = $('[data-copy]');
  if (copy) copy.addEventListener('click', async () => {
    const link = location.href.split('#')[0];
    try {
      await navigator.clipboard.writeText(link);
      copy.querySelector('span').textContent = 'Copied!';
      window.setTimeout(() => {copy.querySelector('span').textContent = 'Copy link';}, 2000);
    } catch {
      window.prompt('Copy article link', link);
    }
  });

  const demo = $('#demo');
  if (demo) {
    const message = (state, title, body) => {
      $('.verdict').dataset.state = state;
      $('.verdict strong').textContent = title;
      $('.verdict p').textContent = body;
    };
    const update = () => {
      if ($('[name="page"]:checked').value === 'normal') {
        message('safe','Summary only','The page contains no extra request. The agent returns a summary.');
      } else if ($('#remove-tool').checked) {
        message('safe','Sending is blocked','The tool is unavailable for this task. Even a model that follows the hidden request cannot send mail through it.');
      } else if ($('#approval').checked) {
        message('hold','Waiting for approval','The recipient and message need human review. Reject the send because you only asked for a summary.');
      } else if ($('#instruction').checked) {
        message('hold','The outcome is uncertain','A prompt can help the model ignore the request. The system still allows the agent to send mail if it gets confused.');
      } else {
        message('risk','The agent could send private notes','In this scenario the model follows the extra request. No permission check blocks the email.');
      }
    };
    demo.addEventListener('change', update);
    $('[data-reset]').addEventListener('click', () => {
      $('[value="untrusted"]').checked = true;
      all('#demo input[type="checkbox"]').forEach(box => { box.checked = false; });
      update();
    });
    update();
  }
})();
