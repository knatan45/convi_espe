const countdown = () => {
  const now = new Date();
  const target = new Date(now);
  target.setHours(20, 0, 0, 0);
  const isToday = now < target;
  if (!isToday) {
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    document.getElementById('countdown-message').textContent = 'A noite é nossa — espero que tenha sido mágica!';
    document.querySelector('.countdown-label').textContent = 'NOSSO ENCONTRO DE HOJE';
    return;
  }
  const diff = Math.max(0, target - now);
  document.getElementById('hours').textContent = String(Math.floor(diff / 3600000)).padStart(2, '0');
  document.getElementById('minutes').textContent = String(Math.floor(diff / 60000) % 60).padStart(2, '0');
  document.getElementById('seconds').textContent = String(Math.floor(diff / 1000) % 60).padStart(2, '0');
};
countdown();
setInterval(countdown, 1000);
const button = document.getElementById('acceptButton');
const toast = document.getElementById('toast');
button.addEventListener('click', () => {
  button.classList.add('accepted');
  button.innerHTML = '<span>✦</span> RESPOSTA RECEBIDA, AMOR! <span>✦</span>';
  document.getElementById('acceptNote').textContent = 'Combinado! Às 20h começa a nossa aventura. ✨';
  toast.textContent = 'Convite aceito! Estou contando os minutos, minha bruxinha favorita. ✨';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4200);
  const colors = ['#d1ad68', '#f1e2bd', '#8fa17a', '#a7715e'];
  for (let i = 0; i < 32; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = Math.random() > .5 ? '✦' : '✧';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.fontSize = `${8 + Math.random() * 13}px`;
    piece.style.animationDelay = `${Math.random() * .8}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3800);
  }
});
