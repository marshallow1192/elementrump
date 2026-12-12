function setupBosonQuiz() {
  const questions = [
    {
      prompt: '光子と電子、クォークをいっしょに出したよ。だれが2枚引く？',
      options: ['あお', 'みどり', 'もも'],
      answer: 2,
      hint: '電子で逆回り。あなたのすぐ前にいた人はだれかな？',
      why: '逆回りで、あなた → もも の順になるよ。クォークの＋2で、ももが2枚引くよ。'
    },
    {
      prompt: 'クォークの＋2が2枚重なった！ 同じ世代のクォークとグルーオンをいっしょに出したら？',
      options: ['だれも引かない', '自分が4枚引く', 'あおが6枚引く'],
      answer: 0,
      hint: 'グルーオンは、前の人たちの＋2もまとめて消せるよ。',
      why: '前の4枚分も今の2枚分も消えるよ。だれも引かずに、あおの番だね。'
    },
    {
      prompt: 'Wボソンとニュートリノ、クォークを出したよ。スキップと＋2でどうなる？',
      options: ['あおが2枚引く', 'みどりが2枚引く', 'ももが2枚引く'],
      answer: 1,
      hint: 'まず、あなたの次にいるあおを飛ばしてみよう。',
      why: 'あおをスキップした先はみどり。クォークの効果でみどりが2枚引くよ。'
    },
    {
      prompt: 'Zボソンと電子、ニュートリノを出したよ。逆回りとスキップで、次はだれの番？',
      options: ['もも', 'あお', 'みどり'],
      answer: 2,
      hint: '逆回りだと、あなた → もも → みどり → あお。この順で1人飛ばそう。',
      why: '逆回りで次はもも。そこからももをスキップするので、みどりの番だよ。'
    },
    {
      prompt: 'ヒッグスで「次は1族！」と決めたよ。あおが出せる元素はどれ？',
      options: ['K（1族）', 'Mg（2族）', 'Fe（8族）'],
      answer: 0,
      hint: 'カード左上のギザギザの数字が族だよ。「1」を探そう。',
      why: 'Kは1族。ヒッグスでは族のほかに、「第3周期」のように横の段も指定できるよ。'
    },
    {
      prompt: 'クォークの＋2に、あなたが重力子を出したよ。だれが引く？',
      options: ['あおだけが4枚', 'ほかの3人が2枚ずつ', '4人全員が2枚ずつ'],
      answer: 1,
      hint: '前の＋2は消えるよ。重力子を出したあなたは引かないよ。',
      why: 'あお・みどり・ももが2枚ずつ、合計6枚。次は、もとのクォークの星の色に合わせるよ。＋2はもう消えているよ。'
    }
  ];
  const quiz = document.querySelector('#boson-quiz');
  const heading = quiz.querySelector('h4');
  const progress = quiz.querySelector('#boson-progress');
  const question = quiz.querySelector('#boson-question');
  const options = quiz.querySelector('#boson-options');
  const reply = quiz.querySelector('#boson-reply');
  const back = quiz.querySelector('#boson-back');
  const hint = quiz.querySelector('#boson-hint');
  const next = quiz.querySelector('#boson-next');
  let index = 0;

  function showQuestion() {
    const item = questions[index];
    progress.textContent = '第' + (index + 1) + '問 / 全' + questions.length + '問';
    question.textContent = item.prompt;
    reply.textContent = '答えをひとつ選んでね。';
    options.replaceChildren();
    back.disabled = index === 0;
    hint.hidden = false;
    next.hidden = true;
    next.textContent = index === questions.length - 1 ? 'もう一度遊ぶ' : '次の問題へ →';
    item.options.forEach((label, choice) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => {
        if (choice !== item.answer) {
          reply.textContent = 'もう一度！ ' + item.hint;
          return;
        }
        reply.textContent = '正解！ ' + item.why;
        button.classList.add('correct');
        for (const option of options.children) option.disabled = true;
        hint.hidden = true;
        next.hidden = false;
        next.focus({ preventScroll: true });
      });
      options.append(button);
    });
  }

  back.addEventListener('click', () => {
    index--;
    showQuestion();
    heading.focus();
  });
  hint.addEventListener('click', () => {
    reply.textContent = questions[index].hint;
  });
  next.addEventListener('click', () => {
    index = (index + 1) % questions.length;
    showQuestion();
    heading.focus();
  });
  showQuestion();
  quiz.hidden = false;
}

function setupFissionQuiz() {
  const copernicium = { symbol: 'Cn', name: 'コペルニシウム', number: 112, marked: true };
  const cards = [
    { symbol: 'Ca', name: 'カルシウム', number: 20 },
    { symbol: 'Po', name: 'ポロニウム', number: 84, marked: true },
    { symbol: 'Ne', name: 'ネオン', number: 10 },
    { symbol: 'Ni', name: 'ニッケル', number: 28 },
    { symbol: 'Xe', name: 'キセノン', number: 54 }
  ];
  const quiz = document.querySelector('#fission-quiz');
  const progress = quiz.querySelector('#fission-progress');
  const field = quiz.querySelector('#fission-field');
  const hand = quiz.querySelector('#fission-hand');
  const order = quiz.querySelector('#fission-order');
  const sum = quiz.querySelector('#fission-sum');
  const reply = quiz.querySelector('#fission-reply');
  const undo = quiz.querySelector('#fission-undo');
  const hint = quiz.querySelector('#fission-hint');
  const reset = quiz.querySelector('#fission-reset');
  const play = quiz.querySelector('#fission-play');
  let target;
  let selected;
  let finished;

  function drawCard(element, card) {
    const number = document.createElement('span');
    number.textContent = card.number + (card.marked ? ' ☢' : '');
    const symbol = document.createElement('b');
    symbol.textContent = card.symbol;
    const name = document.createElement('small');
    name.textContent = card.name;
    element.replaceChildren(number, symbol, name);
    element.className = 'number-card';
    if (card.marked) element.classList.add('marked');
    element.setAttribute('aria-label', card.name + ' ' + card.number + (card.marked ? ' 放射性元素の印あり' : ''));
  }

  function total() {
    return selected.reduce((value, card) => value + card.number, 0);
  }

  function updateSelection() {
    order.textContent = selected.map(card => card.symbol).join(' → ') || 'まだ選んでいないよ';
    sum.textContent = selected.length
      ? selected.map(card => card.number).join(' ＋ ') + ' ＝ ' + total()
      : '目標は ' + target.number;
    for (const button of hand.children) {
      const position = selected.indexOf(cards[button.dataset.index]);
      button.setAttribute('aria-pressed', String(position >= 0));
      button.querySelector('.pick-order').textContent = position < 0 ? '' : (position + 1) + '枚目';
      button.disabled = finished;
    }
    undo.disabled = finished || !selected.length;
    play.disabled = finished || selected.length < 2;
    hint.disabled = finished;
    const left = target.number - total();
    if (!selected.length) {
      reply.textContent = '合計が' + target.number + 'になるように、2枚以上選んでね。';
    } else if (left > 0) {
      reply.textContent = '合計は' + total() + '。あと' + left + 'だよ。';
    } else if (left < 0) {
      reply.textContent = '合計が' + (-left) + '大きいよ。選んだ札を押すと手札にもどせるよ。';
    } else {
      reply.textContent = 'ぴったり！ いちばん上は' + selected.at(-1).symbol + '。「核分裂！」を押してみよう。';
    }
  }

  function deal(fieldCard, remaining = cards) {
    target = fieldCard;
    finished = false;
    selected = [];
    progress.textContent = target === copernicium ? '1回目' : '2回目';
    drawCard(field, target);
    hand.replaceChildren();
    for (const card of remaining) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.index = cards.indexOf(card);
      drawCard(button, card);
      const position = document.createElement('span');
      position.className = 'pick-order';
      button.append(position);
      button.addEventListener('click', () => {
        const previous = selected.indexOf(card);
        if (previous === -1) selected.push(card);
        else selected.splice(previous, 1);
        updateSelection();
      });
      hand.append(button);
    }
    updateSelection();
  }

  undo.addEventListener('click', () => {
    selected.pop();
    updateSelection();
    if (undo.disabled) hand.firstElementChild.focus({ preventScroll: true });
  });
  hint.addEventListener('click', () => {
    reply.textContent = target === copernicium
      ? '2回続けるには、印のあるPoを最後に置こう。112から84を引くと、最初の札は何番かな？'
      : '残りの3枚を全部足してみよう。順番はどれからでもいいよ。';
  });
  reset.addEventListener('click', () => {
    deal(copernicium);
    hand.firstElementChild.focus({ preventScroll: true });
  });
  play.addEventListener('click', () => {
    if (total() !== target.number) {
      const gap = target.number - total();
      reply.textContent = (gap > 0 ? 'あと' + gap + '足りないよ。' : (-gap) + '大きいよ。') +
        '合計を' + target.number + 'にしてみよう。';
      return;
    }
    const top = selected.at(-1);
    if (top.marked) {
      deal(top, cards.filter(card => !selected.includes(card)));
      reply.textContent = '1回目は成功！ NiとPoで112。上に置いたPoにも印があるから、今度は84を作ろう。';
      hand.firstElementChild.focus({ preventScroll: true });
      return;
    }
    finished = true;
    updateSelection();
    const won = target !== copernicium;
    progress.textContent = won ? '2回成功！' : '1回成功！';
    reply.textContent = won
      ? '大成功！ 3枚で84。2回の核分裂で手札5枚を使い切ったよ！'
      : '合計112で1回目は成功！ でも、いちばん上の' + top.symbol + 'に印がないからここまで。最初から、今度はPoを最後に置いてみよう。';
    reset.focus({ preventScroll: true });
  });
  deal(copernicium);
  quiz.hidden = false;
}

setupBosonQuiz();
setupFissionQuiz();
