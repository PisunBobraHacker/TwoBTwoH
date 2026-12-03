const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}
document.querySelectorAll('a[href="2b2h.jar"]').forEach(link => {
  link.addEventListener('click', event => {
    // The JAR must be placed beside index.html for this relative download link to work.
    const note = document.querySelector('.download-copy p');
    if (note) note.setAttribute('title', 'Файл ожидается рядом с сайтом: 2b2h.jar');
  });
});
