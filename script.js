const sidebar = document.querySelector('.sidebar');
const toggle = document.getElementById('sidebarToggle');

if (sidebar && toggle) {
  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    toggle.textContent = sidebar.classList.contains('collapsed') ? 'Expand' : 'Collapse';
  });
}
