// Native fragment links provide history, sharing, and a linear guide without JS.
{
  const steps = [...document.querySelectorAll('.walk')];
  const lessons = document.querySelectorAll('.chapters a');
  const hints = document.querySelectorAll('.hint-toggle');
  for (const button of hints) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const off = document.body.classList.toggle('hints-off');
      for (const control of hints) control.setAttribute('aria-pressed',String(!off));
    });
  }
  function showStep(event) {
    if (event && location.hash === '#main') return;
    const active = steps.find(s => '#' + s.id === location.hash) || steps[0];
    for (const step of steps) step.hidden = step !== active;
    for (const link of lessons) {
      if (link.hash === '#' + active.dataset.lesson) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    }
    if (event) {
      active.querySelector('h2').focus({preventScroll:true});
      active.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  showStep();
  window.addEventListener('hashchange',showStep);
}
