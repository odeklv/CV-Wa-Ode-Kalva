function selectTab(id) {
  document.querySelectorAll('.tab').forEach(btn => {
    const active = btn.dataset.tab === id;
    btn.classList.toggle('active', active);
  });
  document.querySelectorAll('.page').forEach(sec => {
    sec.classList.toggle('visible', sec.id === id);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Tabs navigation
  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => selectTab(btn.dataset.tab));
  });

  // Experience chips inside Experience section
  const chips = document.querySelectorAll('#experience .chip[data-exp]');
  const panels = {
    work: document.getElementById('exp-work'),
    org: document.getElementById('exp-org'),
    proj: document.getElementById('exp-proj'),
  };
  function selectExp(which) {
    chips.forEach(c => c.classList.toggle('active', c.dataset.exp === which));
    Object.keys(panels).forEach(key => {
      panels[key].classList.toggle('visible', key === which);
    });
  }
  chips.forEach(c => c.addEventListener('click', () => selectExp(c.dataset.exp)));
  // Default
  selectExp('work');

  // Quick chips in About -> jump to Experience + select panel
  document.querySelectorAll('.go-experience').forEach(c => {
    c.addEventListener('click', () => {
      selectTab('experience');
      const target = c.dataset.target;
      if (panels[target]) selectExp(target);
    });
  });
});