// ===== CONFIGURACIÓN DE LA FECHA DE LA BODA =====
// Cambia esta variable para cada invitación (formato: 'Month Day, Year HH:MM:SS GMT-0500')
const WEDDING_DATE = new Date('April 10, 2026 00:00:00 GMT-0500').getTime();

// ===== CONTADOR REGRESIVO =====
function updateCountdown() {
  const now = new Date().getTime();
  const distance = WEDDING_DATE - now;

  if (distance < 0) {
    document.getElementById('days').innerHTML = '00';
    document.getElementById('hours').innerHTML = '00';
    document.getElementById('minutes').innerHTML = '00';
    document.getElementById('seconds').innerHTML = '00';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('days').innerHTML = days < 10 ? '0' + days : days;
  document.getElementById('hours').innerHTML = hours < 10 ? '0' + hours : hours;
  document.getElementById('minutes').innerHTML = minutes < 10 ? '0' + minutes : minutes;
  document.getElementById('seconds').innerHTML = seconds < 10 ? '0' + seconds : seconds;
}

// Iniciar contador y actualizar cada segundo
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== APERTURA DE LA TARJETA (COVER) =====
const cover = document.getElementById('coverInvitation');
const mainContent = document.getElementById('mainInvitation');

if (cover && mainContent) {
  cover.addEventListener('click', () => {
    cover.style.opacity = '0';
    setTimeout(() => {
      cover.style.display = 'none';
      mainContent.classList.add('show');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
  });
}