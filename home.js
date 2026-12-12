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

// Each challenge asks for a specific combination, so a legal single can still be a dead end.
const challenges = [
  {
    field: 'Na', hand: ['C', 'Mg', 'K'], order: ['K', 'C'],
    task: '記号が1文字の札を2枚、どの順番で出せるかな？',
    steps: [
      'Naと同じ1族のKからスタート。もう1枚、記号が1文字の札を選ぼう。',
      'KもCも記号が1文字だから、2枚をまとめて出せるよ。'
    ],
    hints: ['Naと同じ族で、記号が1文字の札はどれ？', 'Mgは2文字。もうひとつの1文字を探そう。'],
    misses: {
      C: 'Cは1文字だけど、場札のNaとは合わないよ。先にNaと同じ族の札を探そう。',
      Mg: 'MgはNaと同じ周期で、1枚なら出せるよ。今回は記号が1文字の札を2枚使おう。'
    },
    extra: 'Mgは2文字だから、1文字どうしの組には入らないよ。'
  },
  {
    field: 'Mg', hand: ['K', 'Na', 'Fe'], order: ['Na', 'K'],
    task: '同じ族で、周期が続く2枚を出してみよう。',
    steps: [
      'MgとNaは同じ第3周期だね。次はNaと同じ1族で、となりの段の札だよ。',
      'Naは第3周期、Kは第4周期。同じ1族で段が続いているね。'
    ],
    hints: ['五角形の数字がMgと同じ「3」の札はどれ？', 'ギザギザの数字が1、五角形の数字が4の札を探そう。'],
    misses: {
      K: 'KはMgと族も周期もちがって、最初には置けないよ。Mgと同じ段の札から始めよう。',
      Fe: 'Feは8族・第4周期。Mgに重ねられる共通点がないよ。'
    },
    extra: 'Feは8族、Naは1族だね。同じ族の札を探そう。'
  },
  {
    field: 'He', hand: ['Na', 'Fe', 'Ne'], order: ['Ne', 'Na'],
    task: '記号の最初の文字が同じ2枚を出そう。',
    steps: [
      'HeとNeはどちらも気体で、同じ18族。次はNeと同じNから始まる札を選ぼう。',
      'NeとNaは、どちらもNから始まるからひと組になるよ。'
    ],
    hints: ['黄色い背景が目印。Heと同じ気体から始めよう。', 'Neの最初の文字はNだよ。'],
    misses: {
      Na: 'NaはNeと組めるけれど、Heの上には置けないよ。先に気体の札を選ぼう。',
      Fe: 'HeとFeは最後の文字が同じだね。記号で合わせるときは最初の文字を見るよ。'
    },
    extra: 'Feの最初の文字はF。Neと同じNから始まる札を探そう。'
  },
  {
    field: 'K', hand: ['Mg', 'Al', 'Na'], order: ['Na', 'Mg', 'Al'],
    task: '最後は3枚！ 原子番号が1ずつ大きくなる順に出そう。',
    steps: [
      'KとNaは同じ1族。Naの原子番号は11だよ。次は何番かな？',
      '11の次は12のMgだね。あと1枚、13の札を重ねよう。',
      'Na・Mg・Alの原子番号は11・12・13。3枚まとめて出せたね！'
    ],
    hints: ['場札のKと同じ1族の札から始めよう。', '11に1を足すと12。Mgの左上を見てね。', '原子番号13のアルミニウムで完成！'],
    misses: {
      Mg: 'MgはKと族も周期もちがうよ。まずKに置ける1族の札を選ぼう。',
      Al: 'Alは最初のKには合わないよ。いちばん小さい番号の札を見てみよう。'
    },
    extra: '11から13へ進むと、12が抜けてしまうよ。12の札を先に選ぼう。'
  }
];

const cardNames = {
  Na: 'ナトリウム', K: 'カリウム', Mg: 'マグネシウム', Fe: '鉄', He: 'ヘリウム',
  C: '炭素', Ne: 'ネオン', Al: 'アルミニウム'
};
const modelNumbers = { C: 6, Ne: 10, Al: 13 };
const photos = new Map();
for (const sample of document.querySelectorAll('.sample')) {
  photos.set(sample.querySelector('.notation').textContent, sample.querySelector('img'));
}

function cardFace(symbol) {
  const face = document.createElement('span');
  face.className = 'combo-face';
  face.setAttribute('aria-hidden', 'true');
  if (photos.has(symbol)) {
    const image = photos.get(symbol).cloneNode();
    image.alt = '';
    image.loading = 'eager';
    face.append(image);
  } else {
    face.classList.add('model-card', symbol === 'Ne' ? 'gas' : 'solid');
    const label = document.createElement('small');
    label.textContent = '模式図';
    const mark = document.createElement('strong');
    mark.textContent = symbol;
    const number = document.createElement('small');
    number.textContent = 'No. ' + modelNumbers[symbol];
    face.append(label, mark, number);
  }
  return face;
}

const combo = document.querySelector('#combo');
const hand = combo.querySelector('#combo-hand');
const field = combo.querySelector('#combo-field');
const order = combo.querySelector('#combo-order');
const message = combo.querySelector('#combo-message');
const hint = combo.querySelector('#combo-hint');
const undo = combo.querySelector('#combo-undo');
const reset = combo.querySelector('#combo-reset');
const advance = combo.querySelector('#combo-next');
let round = 0;
let placed = 0;

function showMessage(text, state = '') {
  message.textContent = text;
  message.dataset.state = state;
}

function updateBoard() {
  const puzzle = challenges[round];
  const complete = placed === puzzle.order.length;
  for (const button of hand.children) {
    const position = puzzle.order.indexOf(button.dataset.symbol);
    const used = position >= 0 && position < placed;
    button.disabled = used || complete;
    button.classList.toggle('used', used);
    button.querySelector('.combo-label').textContent = used ? (position + 1) + '枚目' : button.dataset.symbol;
  }
  undo.disabled = placed === 0;
  hint.hidden = complete;
  advance.hidden = !complete;
  advance.textContent = round === challenges.length - 1 ? '最初から遊ぶ ↻' : '次の問題へ →';
}

function startRound() {
  const puzzle = challenges[round];
  placed = 0;
  combo.querySelector('#combo-count').textContent = '第' + (round + 1) + '問 / 全' + challenges.length + '問';
  combo.querySelector('#combo-task').textContent = puzzle.task;
  field.replaceChildren(cardFace(puzzle.field), puzzle.field);
  field.setAttribute('aria-label', puzzle.field + ' ' + cardNames[puzzle.field]);
  order.replaceChildren();
  for (let i = 1; i <= puzzle.order.length; i++) {
    const slot = document.createElement('li');
    slot.textContent = i + '枚目';
    order.append(slot);
  }
  hand.replaceChildren();
  for (const symbol of puzzle.hand) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.symbol = symbol;
    button.setAttribute('aria-label', symbol + ' ' + cardNames[symbol] + 'を出す');
    const label = document.createElement('strong');
    label.className = 'combo-label';
    button.append(cardFace(symbol), label, cardNames[symbol]);
    button.addEventListener('click', () => playCard(button));
    hand.append(button);
  }
  updateBoard();
  showMessage('手札を重ねたい順に選ぼう。まずは場札の' + puzzle.field + 'に合う1枚から！');
}

function playCard(button) {
  const puzzle = challenges[round];
  const symbol = button.dataset.symbol;
  if (puzzle.order[placed] !== symbol) {
    showMessage(placed === 0 ? puzzle.misses[symbol] : puzzle.extra, 'retry');
    return;
  }
  const start = button.querySelector('.combo-face').getBoundingClientRect();
  const slot = order.children[placed];
  const face = cardFace(symbol);
  slot.replaceChildren(face, symbol);
  slot.classList.add('filled');
  const explanation = puzzle.steps[placed];
  placed++;
  updateBoard();
  const complete = placed === puzzle.order.length;
  showMessage(complete ? '正解！ ' + explanation + ' 次の場札は' + symbol + 'だよ。' : explanation, 'ok');
  if (face.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const end = face.getBoundingClientRect();
    const move = 'translate(' + (start.left - end.left) + 'px,' + (start.top - end.top) + 'px)';
    face.animate([
      { transform: move + ' scale(' + start.width / end.width + ') rotate(-6deg)' },
      { transform: 'none' }
    ], { duration: 390, easing: 'cubic-bezier(.2,.75,.25,1)' });
  }
  const target = complete ? advance : hand.querySelector('button:enabled');
  target.focus({ preventScroll: true });
}

hint.addEventListener('click', () => showMessage(challenges[round].hints[placed], 'hint'));
undo.addEventListener('click', () => {
  placed--;
  const slot = order.children[placed];
  slot.classList.remove('filled');
  slot.textContent = (placed + 1) + '枚目';
  updateBoard();
  const puzzle = challenges[round];
  showMessage(placed ? puzzle.steps[placed - 1] : 'もう一度、場札に合う1枚を選ぼう。');
  hand.querySelector('[data-symbol="' + puzzle.order[placed] + '"]').focus({ preventScroll: true });
});
reset.addEventListener('click', () => {
  startRound();
  hand.firstElementChild.focus({ preventScroll: true });
});
advance.addEventListener('click', () => {
  round = (round + 1) % challenges.length;
  startRound();
  combo.querySelector('h4').focus();
  combo.scrollIntoView({ block: 'nearest' });
});
startRound();
combo.hidden = false;
document.querySelector('.rule-nav a[href="#combo"]').hidden = false;
document.querySelector('#multi .worked').hidden = true;
