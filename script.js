document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => document.querySelector('.nav').classList.toggle('open'));
document.querySelectorAll('.nav nav a').forEach(a => a.addEventListener('click', () => document.querySelector('.nav').classList.remove('open')));
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const data = new FormData(this);
  const subject = encodeURIComponent('Demande de projet web — ' + (data.get('company') || data.get('name')));
  const body = encodeURIComponent(
    'Nom : ' + data.get('name') + '\nEntreprise : ' + data.get('company') +
    '\nE-mail : ' + data.get('email') + '\n\nProjet :\n' + data.get('message')
  );
  // Remplacer cette adresse par l'adresse professionnelle avant publication.
  window.location.href = 'mailto:bonjour@nexaweb.fr?subject=' + subject + '&body=' + body;
});