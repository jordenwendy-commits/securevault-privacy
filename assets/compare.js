// Each choice is a real fragment link. With scripts disabled the
// comparisons stay in reading order, and the same links jump to the tables.
{
  const choices = [...document.querySelectorAll('.product-choices a')];
  const articles = document.querySelectorAll('.comparison');
  function selectComparison() {
    // Older shared links may refer to a comparison that no longer exists.
    // Keep stale fragments out of the address and language switcher.
    if (location.hash && !document.getElementById(location.hash.slice(1))) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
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
