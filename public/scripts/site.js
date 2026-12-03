const header = document.querySelector('[data-header]');
const toggle = header?.querySelector('.menu-toggle');
const nav = header?.querySelector('.site-nav');

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav?.classList.toggle('is-open', !open);
});

document.querySelectorAll('[data-enter]').forEach((node) => requestAnimationFrame(() => node.classList.add('is-entered')));

const form = document.querySelector('[data-contact-form]');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = form.querySelector('.form-status');
  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = 'Revisá los campos obligatorios para continuar.';
    return;
  }
  const data = new FormData(form);
  const subject = `Consulta web — ${data.get('empresa') || data.get('nombre')}`;
  const body = `Nombre: ${data.get('nombre')}\nEmpresa: ${data.get('empresa') || '-'}\nServicio: ${data.get('servicio')}\n\n${data.get('mensaje')}`;
  status.textContent = 'Abriendo tu aplicación de email…';
  window.location.href = `mailto:hola@ideamos.com.ar?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
