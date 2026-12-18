// Cena interativa: três pontos (lençóis, lenço, lugar vazio). Cada um mostra o seu painel.
// Sem JavaScript, todos os painéis ficam visíveis (ver css/estudo.css).
document.documentElement.classList.add('js');

const svg = document.getElementById('svg-cena');
const pontos = [...document.querySelectorAll('.ponto')];
const chips = [...document.querySelectorAll('.chip')];
const paineis = [...document.querySelectorAll('.painel')];
const alvos = { 1: svg.querySelector('#lencois'), 2: svg.querySelector('#lenco'), 3: svg.querySelector('#lugar') };
const dica = document.getElementById('dica');
const fim = document.getElementById('fim-cena');
const vistos = new Set();
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Celular em pé: aproxima o enquadramento nos lençóis e no lenço (o arco da luz fica de fora).
const estreito = matchMedia('(max-width: 600px)');
const enquadrar = () => svg.setAttribute('viewBox', estreito.matches ? '30 180 590 300' : '0 0 800 520');
enquadrar();
estreito.addEventListener('change', enquadrar);

function abrir(n, rolar) {
  vistos.add(n);
  for (const el of [...pontos, ...chips]) {
    const i = Number(el.dataset.ponto);
    el.classList.toggle('on', i === n);
    el.classList.toggle('visto', vistos.has(i) && i !== n);
    el.setAttribute('aria-pressed', String(i === n));
  }
  for (const [i, el] of Object.entries(alvos)) {
    el.classList.remove('on');
    if (Number(i) === n) { void el.getBoundingClientRect(); el.classList.add('on'); } // reinicia a animação
  }
  for (const p of paineis) p.classList.toggle('on', Number(p.dataset.painel) === n);
  dica.textContent = vistos.size < 3 ? `Você viu ${vistos.size} de 3. Toque nos outros pontos.` : 'Você viu os três pontos.';
  fim.hidden = vistos.size < 3;
  if (rolar) document.getElementById('p' + n).scrollIntoView({ block: 'nearest', behavior: calmo ? 'auto' : 'smooth' });
}

for (const el of pontos) {
  el.addEventListener('click', () => abrir(Number(el.dataset.ponto), true));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(Number(el.dataset.ponto), true); }
  });
}
for (const el of chips) el.addEventListener('click', () => abrir(Number(el.dataset.ponto), false));
