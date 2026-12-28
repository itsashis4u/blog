(() => {
  const lab = document.querySelector('[data-tap-lab]');
  if (!lab) return;
  const stage = lab.querySelector('.tap-lab-stage');
  const status = lab.querySelector('.tap-lab-status');
  const search = lab.querySelector('input');
  const modes = [...lab.querySelectorAll('[data-tap-mode]')];
  const outline = lab.querySelector('[data-tap-outline]');
  const say = message => { status.textContent = message; };
  modes.forEach(button => button.addEventListener('click', () => {
    const mode = button.dataset.tapMode;
    stage.dataset.mode = mode;
    modes.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    say(mode === 'expanded' ? 'More room. Same arrow. Try the dot again.' : 'Icon only. Try tapping the dot.');
  }));
  outline.addEventListener('click', () => {
    const shown = stage.dataset.outline !== 'true';
    stage.dataset.outline = String(shown);
    outline.setAttribute('aria-pressed', String(shown));
    outline.textContent = shown ? 'Hide target' : 'Show target';
  });
  lab.querySelector('.tap-lab-lane').addEventListener('click', event => {
    if (!event.target.closest('.tap-lab-back')) say('Missed Back. The tap landed outside the small target.');
  });
  lab.querySelector('.tap-lab-back').addEventListener('click', () => say('Back registered. The arrow stayed the same size.'));
  search.addEventListener('focus', () => say('Search focused. The Back target didn’t take this tap.'));
  search.addEventListener('input', () => say('Search is still yours to type in. Nothing is sent.'));
})();
