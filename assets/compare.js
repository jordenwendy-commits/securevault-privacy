// Each choice is a real fragment link. With scripts disabled the four
// comparisons stay in reading order, and the same links jump to the tables.
{
  const choices = [...document.querySelectorAll('.product-choices a')];
  const articles = document.querySelectorAll('.comparison');
  function selectComparison() {
    const active = choices.find(link => link.hash === location.hash) || choices[0];
    for (const link of choices) {
      if (link === active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    for (const article of articles) {
      article.hidden = article.id !== active.getAttribute('aria-controls');
    }
  }
  selectComparison();
  window.addEventListener('hashchange',selectComparison);
}
