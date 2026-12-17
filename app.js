const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Mapa do rosto ----------
const rosto = document.getElementById('rosto');
const regioes = [...document.querySelectorAll('#regioes button')];
const perguntar = document.getElementById('perguntar');
const pausa = document.getElementById('pausa');
const TEMPO_DA_LUZ = 3000;
let atual = regioes.length - 1;
let relogio;
let naTela = false;
let pausado = menosMovimento;

function iluminar(i) {
  atual = i;
  regioes.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  const { x, y, r } = regioes[i].dataset;
  rosto.style.setProperty('--x', `${x}%`);
  rosto.style.setProperty('--y', `${y}%`);
  rosto.style.setProperty('--r', `${r}%`);
}
function girar() {
  clearInterval(relogio);
  if (naTela && !pausado) relogio = setInterval(() => iluminar((atual + 1) % regioes.length), TEMPO_DA_LUZ);
  pausa.textContent = pausado ? 'Mover a luz' : 'Pausar a luz';
}
// Quem escolhe uma região para a luz ali, e a mensagem do WhatsApp já cita a região.
regioes.forEach((b, i) => b.addEventListener('click', () => {
  iluminar(i);
  pausado = true;
  girar();
  const texto = `Olá! Gostaria de agendar uma avaliação com a Dra. Patricia Menezes. Tenho interesse em ${b.dataset.nome}.`;
  perguntar.href = `https://wa.me/5585997824000?text=${encodeURIComponent(texto)}`;
  perguntar.textContent = `Perguntar sobre ${b.dataset.nome}`;
}));
pausa.hidden = false;
pausa.addEventListener('click', () => { pausado = !pausado; girar(); });
new IntersectionObserver(([e]) => { naTela = e.isIntersecting; girar(); }, { threshold: 0.3 }).observe(rosto);
iluminar(atual);

// ---------- Entradas suaves ----------
const observador = new IntersectionObserver((itens) => itens.forEach((i) => {
  if (i.isIntersecting) { i.target.classList.add('visivel'); observador.unobserve(i.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('[data-surge]').forEach((el) => observador.observe(el));

// ---------- Botão fixo no celular: some onde já existe outro botão igual ----------
const barra = document.getElementById('barra');
const comBotao = new Set();
barra.inert = true;
const vigia = new IntersectionObserver((itens) => {
  itens.forEach((i) => (i.isIntersecting ? comBotao.add(i.target) : comBotao.delete(i.target)));
  barra.inert = comBotao.size > 0;
});
['inicio', 'mapa', 'onde'].forEach((id) => vigia.observe(document.getElementById(id)));
