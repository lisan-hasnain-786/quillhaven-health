// Home page behaviour. Every change here is silent on purpose.
const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

// Carousel: moves by itself, no pause, unnamed controls.
let at = 0;
function show(n) {
  at = (n + 3) % 3;
  $('track').style.transform = `translateX(${-100 * at}%)`;
  [...$('dots').children].forEach((d, i) => d.classList.toggle('on', i === at));
}
// No reduced-motion check anywhere; ?motion=off is only for the presenter.
const still = new URLSearchParams(location.search).get('motion') === 'off';
document.documentElement.classList.toggle('still', still);
if (!still) {
  const slides = setInterval(() => show(at + 1), 5000);

  // Headline word swaps itself, with no pause.
  const words = ['week', 'family', 'budget', 'schedule'];
  let w = 0;
  const swap = setInterval(() => { $('word').textContent = words[++w % words.length]; }, 2400);

  // Movement ends after 15 seconds: still too long to pass 2.2.2, but not tiring.
  setTimeout(() => {
    clearInterval(slides);
    clearInterval(swap);
    document.documentElement.classList.add('still');
  }, 15000);

  // Cards slide up into view as you scroll.
  const seen = new IntersectionObserver((list) => list.forEach((x) => {
    if (x.isIntersecting) x.target.classList.add('in');
  }), { threshold: 0.15 });
  document.querySelectorAll('.card, .tile, .person, .q-item').forEach((el) => {
    el.classList.add('reveal');
    seen.observe(el);
  });
}

// Wait times are coloured by how busy they are, with nothing else to say so.
function colour() {
  [1, 2, 3].forEach((i) => {
    const cell = $(`w${i}`);
    const mins = parseInt(cell.textContent, 10);
    cell.className = mins < 15 ? 'low' : mins < 30 ? 'mid' : 'high';
  });
}
colour();

// News bar, counters and the wait-time table rewrite themselves.
const news = ['Flu shots are walk-in this week.', 'North Ridge parking lot closes at 3pm today.', 'Phone lines are busy. Expect a 20 minute hold.', 'Masks are optional in all clinics.'];
let n = 0;
setInterval(() => { $('news-bar').textContent = news[n++ % news.length]; }, 7000);
setInterval(() => {
  $('open').textContent = rand(1, 9);
  $('wait').textContent = `${rand(10, 50)} minutes`;
  [1, 2, 3].forEach((i) => {
    $(`w${i}`).textContent = `${rand(5, 45)} min`;
    $(`n${i}`).textContent = rand(0, 9);
  });
  colour();
}, 8000);

$('plan').onchange = (e) => {
  $('network').textContent = e.target.value ? `Good news: ${e.target.value} is in network.` : '';
  if (e.target.value) qhLoseFocus();
};

document.addEventListener('click', (e) => {
  const hit = (s) => e.target.closest(s);
  let el;
  if ((el = hit('[data-slide]'))) show(at + Number(el.dataset.slide));
  else if ((el = hit('[data-dot]'))) show(Number(el.dataset.dot));
  else if ((el = hit('[data-advice]'))) {
    [...$('symptoms').children].forEach((c) => c.classList.toggle('on', c === el));
    $('advice').textContent = el.dataset.advice;
  } else if ((el = hit('[data-faq]'))) {
    $('answer').textContent = el.dataset.faq;
    qhLoseFocus();
  }
});

// A survey opens by itself once and pulls focus into it, mid-task.
setTimeout(() => {
  if (document.querySelector('.modal:not([hidden])')) return;
  document.getElementById('m-survey').hidden = false;
  document.querySelector('#m-survey input').focus();
}, 45000);
