// Keep the dated Android transcript separate from website explanations.
export function renderAppText(markdown) {
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return markdown.trim().split(/\n\s*\n/).map(block => {
    if (block.startsWith('## ')) return '<h2>' + escape(block.slice(3)) + '</h2>';
    return '<p>' + escape(block) + '</p>';
  }).join('\n');
}
