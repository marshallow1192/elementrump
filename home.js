const shelf = document.querySelector('.shelf');
const arrows = document.querySelector('.arrows');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
function updateArrows() {
  prev.disabled = shelf.scrollLeft <= 2;
  next.disabled = shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 2;
}
arrows.hidden = shelf.children.length < 2;
for (const [button, direction] of [[prev,-1],[next,1]]) {
  button.addEventListener('click', () => {
    if (shelf.children.length < 2) return;
    const distance = shelf.children[1].offsetLeft - shelf.children[0].offsetLeft;
    shelf.scrollBy({left: direction * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
}
shelf.addEventListener('scroll', updateArrows, {passive:true});
window.addEventListener('resize', updateArrows);
updateArrows();
const dialog = document.querySelector('#card-view');
for (const link of document.querySelectorAll('[data-card]')) {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const name = link.querySelector('h3').textContent;
    const zoom = dialog.querySelector('#zoom');
    zoom.src = link.href;
    zoom.alt = name + 'の実物カード';
    dialog.querySelector('#dialog-title').textContent = name;
    dialog.querySelector('#card-note').textContent = link.dataset.note;
    dialog.showModal();
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if(event.target === dialog && !dialog.querySelector('.detail').contains(event.target)) {
  const r=dialog.getBoundingClientRect();
  if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
}});
const answers = {
  K:'出せるよ！ NaとKは周期表の同じ縦の列（第1族）にいるよ。',
  Mg:'出せるよ！ NaとMgは周期表の同じ横の段（第3周期）にいるよ。',
  Fe:'今回は出せないよ。FeはNaと縦の列も横の段もちがうよ。ほかの札を選んでみよう。'
};
document.querySelector('.choices').hidden = false;
const choices = document.querySelectorAll('[data-choice]');
for (const button of choices) {
  button.disabled = false;
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    for(const choice of choices) choice.setAttribute('aria-pressed',String(choice === button));
    document.querySelector('#answer').textContent = answers[button.dataset.choice];
  });
}
