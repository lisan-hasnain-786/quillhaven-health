// Header, footer, pop-up windows and silent messages shared by every page.
// Deliberately inaccessible (see README). Nothing is sent or stored.
(() => {
  const icon = (d, size = 22) =>
    `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${d}"/></svg>`;
  const PATHS = {
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
    bell: 'M6 17V11a6 6 0 0 1 12 0v6M4 17h16M10 20h4',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 15-5 16 0',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18',
    menu: 'M4 7h16M4 12h16M4 17h16',
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
    phone: 'M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4c-9 2-17-6-15-15z',
    share: 'M12 15V4M7 9l5-5 5 5M5 14v6h14v-6',
    up: 'M12 19V5M6 11l6-6 6 6',
    go: 'M5 12h14M13 6l6 6-6 6',
  };
  window.qhIcon = (name, size) => icon(PATHS[name], size);

  // Without a label a screen reader only says "button". Some labels are wrong on purpose.
  const btn = (name, attrs, label) => `<button type="button" class="ib" ${label ? `aria-label="${label}"` : ''} ${attrs}>${qhIcon(name)}</button>`;

  // Submenus open when focus or the mouse reaches them. The buttons have no
  // aria-expanded or aria-controls, on purpose (4.1.2).
  const menu = (title, links) => `<div class="mi"><button type="button" class="mb">${title} <span aria-hidden="true">▾</span></button><div class="subnav">${
    links.map(([text, href]) => `<a href="${href}">${text}</a>`).join('')}</div></div>`;
  const menus =
    menu('Services', [['All services', 'services.html'], ['Family medicine', 'services.html?s=fm'], ['Dermatology', 'services.html?s=derm'], ['Pediatrics', 'services.html?s=peds']]) +
    menu('Providers', [['All providers', 'providers.html'], ['Family doctors', 'providers.html?s=fm'], ['Specialists', 'providers.html?s=spec']]) +
    menu('Locations', [['All locations', 'locations.html'], ['Harbor Street', 'locations.html?c=harbor'], ['North Ridge', 'locations.html?c=ridge']]);

  const header = `<div class="top"><div class="bar">
      <a href="index.html"><img src="img/qh-mark.svg" width="236" height="40" alt="qh-mark.svg"></a>
      <div class="nav">
        ${menus}<a href="book.html">Book</a>
        ${btn('search', 'data-modal="search"')}${btn('bell', 'data-modal="notices"', 'Button 2')}${btn('globe', 'data-modal="language"', 'Click here')}${btn('user', 'data-modal="account"', 'Search')}${btn('menu', 'data-modal="menu"')}
      </div>
    </div></div>`;

  const footer = `<footer><div class="foot">
      <div><h2>Quillhaven Health</h2><p>Invented for demonstration. Not a real healthcare provider.<br>14 Harbor Street, Quillhaven. (555) 010-0142.</p>
        <div class="icons">${btn('phone', 'data-modal="call"', 'Call us')}${btn('mail', 'data-modal="messages"', 'Email')}${btn('share', 'data-say="Link copied"')}${btn('up', 'data-top', 'Back to top')}</div></div>
      <div><h5>More</h5><p><a href="services.html" tabindex="2">Read more</a><br><a href="providers.html">Read more</a><br><a href="locations.html">Read more</a></p>
        <div class="icons">
          <a href="services.html?social=1">${icon('M4 5h16v11H11l-5 4v-4H4z')}</a>
          <a href="providers.html?social=2">${icon('M5 5h14v14H5zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z')}</a>
          <a href="locations.html?social=3">${icon('M9 7l8 5-8 5z')}</a>
        </div></div>
      <div><h6>Stay in the loop</h6><div class="join"><input id="news" placeholder="Email">${btn('go', 'data-say="Thanks, you are on the list (pretend)" data-clear="news"', 'Go')}</div></div>
    </div></footer>
    <div class="cookie" id="cookie"><p><b>We value your privacy</b><br>We use cookies to keep you signed in, measure visits and improve this site.</p><div class="choices"><button type="button" class="btn" id="cookie-ok">Accept</button><button type="button" class="btn ghost" id="cookie-no">Decline</button></div></div>`;

  const field = (hint) => `<p><input placeholder="${hint}"></p>`;
  const send = (text, say) => `<p><button type="button" class="btn" data-say="${say}">${text}</button></p>`;
  const MODALS = {
    survey: ['Quick question', field('How was your visit today?') + send('Send', 'Thank you (pretend)')],
    book: ['Book an appointment', '<p>Visits are available at Harbor Street, North Ridge and by video.</p><p><a href="book.html">Continue</a></p>'],
    search: ['Search', field('Search Quillhaven') + send('Search', 'No results found')],
    notices: ['Notifications', '<p>Flu shots are walk-in this week.</p><p>Your statement is ready.</p>'],
    language: ['Language', send('Español', 'Language preference noted (pretend)') + send('Tiếng Việt', 'Language preference noted (pretend)')],
    account: ['Sign in', field('Email') + field('Member number') + send('Continue', 'Signed in (pretend)')],
    menu: ['Menu', '<p><a href="index.html">Home</a></p><p><a href="services.html">Services</a></p><p><a href="providers.html">Providers</a></p><p><a href="locations.html">Locations</a></p><p><a href="book.html">Book</a></p>'],
    call: ['Call us', '<p>Appointments: (555) 010-0142</p>' + send('Request a call back', 'We will call you (pretend)')],
    messages: ['Send a message', field('Subject') + '<p><textarea rows="3" placeholder="Message"></textarea></p>' + send('Send', 'Message sent (pretend)')],
    refill: ['Request a refill', field('Medicine name') + field('Pharmacy') + send('Send request', 'Refill requested (pretend)')],
    bill: ['Pay a bill', '<p>Balance due: <b>$25.00</b></p>' + field('Statement number') + send('Look up', 'Statement found (pretend). No payment is taken on this demo.')],
    results: ['Test results', '<p>Blood panel, Dec 2</p><p><span class="green"></span> Ready to view</p>' + send('View', 'Results are not available in this demo')],
    provider: ['About this provider', '<p>Accepting visits at Harbor Street and North Ridge.</p><p><a href="book.html">Book</a></p>'],
  };

  const strip = document.querySelector('.demo-strip');
  strip.insertAdjacentHTML('afterend', header);
  // Hidden off screen but still in the Tab order: focus seems to vanish.
  document.querySelector('.top').insertAdjacentHTML('afterend', '<div class="drawer"><a href="index.html">Home</a><a href="services.html">Services</a><a href="providers.html">Providers</a><a href="locations.html">Locations</a></div>');
  document.body.insertAdjacentHTML('beforeend', footer);
  // Pop-ups sit at the very end of the page, have no dialog role and never take focus.
  document.body.insertAdjacentHTML('beforeend', Object.entries(MODALS).map(([id, [title, body]]) =>
    `<div class="modal" id="m-${id}" hidden><div class="box"><button type="button" class="x" data-close aria-label="X"><span aria-hidden="true">×</span></button><div class="sub">${title}</div>${body}</div></div>`).join(''));

  const skip = document.querySelector('.skip');
  // Sends keyboard focus back to the very top of the page.
  window.qhLoseFocus = () => {
    skip.blur(); // puts the link back on screen if it was hidden
    skip.focus({ preventScroll: false });
  };
  const closeAll = () => document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; });
  const dismiss = () => {
    if (!document.querySelector('.modal:not([hidden])')) return;
    closeAll();
    qhLoseFocus();
  };

  // The page moves to the content, but focus stays on the skip link.
  skip.addEventListener('click', (e) => {
    e.preventDefault();
    let target = document.getElementById('content');
    if (!target.offsetHeight) target = document.querySelector('.wrap');
    target.scrollIntoView({ block: 'start' });
    // Visual focus moves to the content: the ring is drawn there and the link is
    // hidden. Real focus never leaves the link (2.4.3, 2.4.7).
    target.classList.add('landed');
    skip.classList.add('jumped');
    skip.focus({ preventScroll: true });
    skip.addEventListener('blur', () => {
      target.classList.remove('landed');
      skip.classList.remove('jumped');
    }, { once: true });
  });

  // The footer email box holds on to Tab. Shift+Tab still gets out.
  document.addEventListener('keydown', (e) => {
    if (e.target.id === 'news' && e.key === 'Tab' && !e.shiftKey) e.preventDefault();
  });

  // Status messages appear and vanish without a live region.
  let timer;
  window.qhSay = (text) => {
    let t = document.getElementById('said');
    if (!t) {
      t = document.createElement('div');
      t.id = 'said';
      t.className = 'toast';
      document.body.append(t);
    }
    t.textContent = text;
    t.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { t.hidden = true; }, 3500);
  };

  document.addEventListener('click', (e) => {
    const hit = (s) => e.target.closest(s);
    let el;
    if ((el = hit('[data-modal]'))) { e.preventDefault(); closeAll(); document.getElementById(`m-${el.dataset.modal}`).hidden = false; }
    else if (hit('[data-close]') || e.target.classList.contains('modal')) dismiss();
    else if ((el = hit('[data-say]'))) {
      qhSay(el.dataset.say);
      if (el.dataset.clear) document.getElementById(el.dataset.clear).value = '';
      closeAll();
    } else if (hit('[data-top]')) window.scrollTo(0, 0);
    else if (hit('#cookie-ok') || hit('#cookie-no')) document.getElementById('cookie').remove();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') dismiss(); });
})();
