// Focus the destination as well as scrolling to it for keyboard navigation.
document.querySelector('main').addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  const id = link?.getAttribute('href').slice(1);
  if (!id || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const destination = document.getElementById(id);
  if (!destination) return;
  event.preventDefault();
  destination.focus({ preventScroll: true });
  destination.scrollIntoView({ block: 'start', behavior: 'instant' });
});
