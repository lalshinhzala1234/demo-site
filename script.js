// VELOCE GT1 — interaction layer (vanilla JS, no build step required)

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Paint finish selection (visual swatch only — see note in Paint section) ---------- */
  const finishCards = document.querySelectorAll('.finish-card');
  finishCards.forEach(card => {
    card.addEventListener('click', () => {
      finishCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll('.fade-in, .reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => io.observe(el));

  /* ---------- Assembly section progress bar ---------- */
  const assemblySection = document.getElementById('assembly');
  const progressFill = document.getElementById('assemblyProgressFill');

  function updateAssemblyProgress(){
    if (!assemblySection || !progressFill) return;
    const rect = assemblySection.getBoundingClientRect();
    const total = assemblySection.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.min(1, Math.max(0, total > 0 ? scrolled / total : 0));
    progressFill.style.width = `${progress * 100}%`;
  }
  window.addEventListener('scroll', updateAssemblyProgress, { passive: true });
  window.addEventListener('resize', updateAssemblyProgress);
  updateAssemblyProgress();
});
