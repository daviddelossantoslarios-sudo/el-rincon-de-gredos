// El Rincón de Gredos — comportamiento mínimo del prototipo
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // El formulario de contacto es solo estructura: aún no está
  // conectado a ningún backend/servicio de envío.
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Formulario de prueba: falta conectar un servicio de envío antes de publicar.');
    });
  }
});
