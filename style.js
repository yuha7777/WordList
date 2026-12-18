(function () {
  const array = document.querySelector('.array');
  // data/ フォルダ内の品詞別ファイルが定義する配列をまとめて使用します。
  const baseData = [
    window.wordDataVerb,
    window.wordDataNoun,
    window.wordDataAdjective,
    window.wordDataAdverb,
    window.wordDataPronoun,
    window.wordDataPreposition,
    window.wordDataConjunction,
    window.wordDataInterjection,
    window.wordDataAuxiliaryverb,
    window.wordDataArticle,
    window.wordDataAnthroponym,
    window.wordDataOther
  ].flatMap(list => Array.isArray(list) ? list : []);
  const synth = window.speechSynthesis;
  const status = document.querySelector('#speechStatus');
  const rateInput = document.querySelector('#speechRate');
  const rateValue = document.querySelector('#rateValue');
  const settingsBackdrop = document.querySelector('#settingsBackdrop');
  const openSettingsButton = document.querySelector('#openSettings');
  const closeSettingsButton = document.querySelector('#closeSettings');
  const doneSettingsButton = document.querySelector('#doneSettings');
  const darkModeToggle = document.querySelector('#darkModeToggle');

  const data = baseData;


  function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    darkModeToggle.checked = isDark;
    try { localStorage.setItem('wordbook-dark-mode', isDark ? 'on' : 'off'); } catch (error) {}
  }
  let savedDarkMode = false;
  try { savedDarkMode = localStorage.getItem('wordbook-dark-mode') === 'on'; } catch (error) {}
  applyTheme(savedDarkMode);
  darkModeToggle.addEventListener('change', () => applyTheme(darkModeToggle.checked));

  function openSettings() {
    settingsBackdrop.classList.add('is-open');
    openSettingsButton.setAttribute('aria-expanded', 'true');
    closeSettingsButton.focus();
  }
  function closeSettings() {
    settingsBackdrop.classList.remove('is-open');
    openSettingsButton.setAttribute('aria-expanded', 'false');
    openSettingsButton.focus();
  }
  openSettingsButton.addEventListener('click', openSettings);
  closeSettingsButton.addEventListener('click', closeSettings);
  doneSettingsButton.addEventListener('click', closeSettings);
  settingsBackdrop.addEventListener('click', event => {
    if (event.target === settingsBackdrop) closeSettings();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && settingsBackdrop.classList.contains('is-open')) closeSettings();
  });

  function speakEnglish(text, label) {
    if (!('speechSynthesis' in window)) {
      status.textContent = 'このブラウザーは音声読み上げに対応していません。';
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = Number(rateInput.value);
    utterance.pitch = 1;
    utterance.volume = 1;
    const voices = synth.getVoices();
    const englishVoice = voices.find(voice => voice.lang.toLowerCase() === 'en-us')
      || voices.find(voice => voice.lang.toLowerCase().startsWith('en-'));
    if (englishVoice) utterance.voice = englishVoice;
    utterance.onstart = () => { status.textContent = `読み上げ中：${label}`; };
    utterance.onend = () => { status.textContent = '読み上げが終わりました。'; };
    utterance.onerror = () => { status.textContent = '読み上げに失敗しました。端末の音声設定を確認してください。'; };
    synth.speak(utterance);
  }

  document.querySelector('#stopSpeech').addEventListener('click', () => {
    synth.cancel();
    status.textContent = '読み上げを停止しました。';
  });
  rateInput.addEventListener('input', () => {
    rateValue.textContent = Number(rateInput.value).toFixed(1);
  });

  // 検索欄をページ上部に追加
  const toolbar = document.createElement('section');
  toolbar.className = 'word-toolbar';
  toolbar.innerHTML = `
    <input id="wordSearch" type="search" aria-label="単語検索" placeholder="英単語・意味などで検索">
  `;
  array.parentElement.insertBefore(toolbar, array);
  const searchInput = toolbar.querySelector('#wordSearch');

  // 複数条件を組み合わせられる並び替えコントロール
  const sortStyle = document.createElement('style');
  sortStyle.textContent = `
    .sort-controls { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .sort-controls label { display:flex; align-items:center; gap:6px; color:var(--text); font-size:13px; }
    .sort-controls select { min-width:145px; max-width:100%; padding:10px 11px; border:1px solid var(--line); border-radius:9px; background:var(--card-bg); color:var(--text); font:inherit; }
    @media (max-width:560px) { .sort-controls { display:grid; grid-template-columns:1fr; } .sort-controls label, .sort-controls select { width:100%; } }
  `;
  document.head.appendChild(sortStyle);

  const sortControls = document.createElement('div');
  sortControls.className = 'sort-controls';
  sortControls.innerHTML = `
    <label>優先順位1
      <select id="sortPrimary" aria-label="並び替えの優先順位1">
        <option value="none">指定なし</option>
        <option value="pos">品詞順</option>
        <option value="az">アルファベット順（A→Z）</option>
        <option value="za">逆アルファベット順（Z→A）</option>
      </select>
    </label>
    <label>優先順位2
      <select id="sortSecondary" aria-label="並び替えの優先順位2">
        <option value="none">指定なし</option>
        <option value="pos">品詞順</option>
        <option value="az" selected>アルファベット順（A→Z）</option>
        <option value="za">逆アルファベット順（Z→A）</option>
      </select>
    </label>
  `;
  toolbar.appendChild(sortControls);
  const sortPrimary = sortControls.querySelector('#sortPrimary');
  const sortSecondary = sortControls.querySelector('#sortSecondary');

  // 品詞の並び順（単語追加フォームの品詞にも対応）
  const partOfSpeechOrder = [
    '動詞', '名詞', '形容詞', '副詞', '代名詞', '前置詞',
    '接続詞', '間投詞', '助動詞', '冠詞', '人名', 'その他'
  ];

  function compareBySort(a, b, mode) {
    if (mode === 'pos') {
      const aPos = a.PoS || 'その他';
      const bPos = b.PoS || 'その他';
      const aIndex = partOfSpeechOrder.indexOf(aPos);
      const bIndex = partOfSpeechOrder.indexOf(bPos);
      const ai = aIndex === -1 ? partOfSpeechOrder.length : aIndex;
      const bi = bIndex === -1 ? partOfSpeechOrder.length : bIndex;
      return ai - bi || aPos.localeCompare(bPos, 'ja');
    }
    if (mode === 'az') return String(a.word || '').localeCompare(String(b.word || ''), 'en', { sensitivity: 'base' });
    if (mode === 'za') return String(b.word || '').localeCompare(String(a.word || ''), 'en', { sensitivity: 'base' });
    return 0;
  }


  function renderWords(query = '') {
    array.replaceChildren();
    const q = query.trim().toLocaleLowerCase();
    const filtered = data.filter(item => {
      // 例文(item.eg)は検索対象に含めない
      const searchable = [
        item.word, item.PoS, item.pronunciation, item.conjugation, item.Japanese
      ].join(' ').toLocaleLowerCase();
      return searchable.includes(q);
    });

    const sortModes = [sortPrimary.value, sortSecondary.value].filter(mode => mode !== 'none');
    if (sortModes.length) {
      const originalOrder = new Map(data.map((item, index) => [item, index]));
      filtered.sort((a, b) => {
        for (const mode of sortModes) {
          const result = compareBySort(a, b, mode);
          if (result !== 0) return result;
        }
        // 条件が同じ場合は元の登録順を維持
        return originalOrder.get(a) - originalOrder.get(b);
      });
    }

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-result';
      empty.textContent = q ? '一致する単語が見つかりませんでした。' : '単語データがありません。';
      array.appendChild(empty);
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('section');
      const posClassMap = {
        '動詞': 'pos-verb', '名詞': 'pos-noun', '形容詞': 'pos-adjective',
        '副詞': 'pos-adverb', '代名詞': 'pos-pronoun', '前置詞': 'pos-preposition',
        '接続詞': 'pos-conjunction', '間投詞': 'pos-interjection', '助動詞': 'pos-auxiliaryverb', '冠詞': 'pos-article', '人名': 'pos-anthroponym'
      };
      card.className = `list ${posClassMap[item.PoS] || 'pos-other'}`;
      card.dataset.pos = item.PoS || 'その他';
      const heading = document.createElement('div');
      heading.className = 'word-heading';
      const title = document.createElement('h2');
      title.textContent = item.word || '';
      const wordButton = document.createElement('button');
      wordButton.type = 'button';
      wordButton.textContent = '▶ 単語を聞く';
      wordButton.addEventListener('click', () => speakEnglish(item.word, item.word));
      heading.append(title, wordButton);
      card.appendChild(heading);

      const ul = document.createElement('ul');
      const fields = [
        ['代名詞の種類', item['pronoun-types']],
        ['接続詞の種類', item['conjunction-types']],
        ['発音', item.pronunciation],
        ['品詞', item.PoS],
        ['活用', item.conjugation],
        ['意味', item.Japanese]
      ];
      fields.forEach(([label, value]) => {
        if (!value || (label === '活用' && !String(value).trim())) return;
        const li = document.createElement('li');
        li.className = 'listItem';
        const strong = document.createElement('strong');
        strong.textContent = label + '：';
        const span = document.createElement('span');

        if (label === '活用') {
          String(value).split(/\n+/).map(line => line.trim()).filter(Boolean).forEach(line => {
            const match = line.match(/^([^:：]+)[:：]\s*(.+)$/);
            const row = document.createElement('div');
            row.className = 'conjugation-line';
            if (match) {
              const formLabel = document.createElement('span');
              formLabel.className = 'conjugation-label';
              formLabel.textContent = match[1] + '：';
              const formWord = document.createElement('span');
              formWord.className = 'conjugation-word';
              formWord.textContent = match[2];
              const button = document.createElement('button');
              button.type = 'button';
              button.className = 'conjugation-play-button';
              button.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">play_arrow</span>';
              button.setAttribute('aria-label', `${item.word}の${match[1]} ${match[2]}を聞く`);
              // readの過去形・過去分詞だけ、表示はreadのまま発音をredにする
              const pronunciationText = item.word.toLowerCase() === 'read'
                && (match[1] === '過去形' || match[1] === '過去分詞') ? 'red' : match[2];
              button.addEventListener('click', () => speakEnglish(pronunciationText, `${item.word} の${match[1]}`));
              row.append(formLabel, formWord, button);
            } else {
              row.textContent = line;
            }
            span.appendChild(row);
          });
        } else if (label === '意味') {
          const meanings = String(value).split(/\n+/).map(line => line.trim()).filter(Boolean);
          const list = document.createElement('ul');
          list.className = 'meaning-list';
          meanings.forEach(meaning => {
            const text = meaning.replace(/^[・•\-]\s*/, '');
            const liMeaning = document.createElement('li');
            liMeaning.textContent = text;
            list.appendChild(liMeaning);
          });
          span.appendChild(list);
        } else {
          span.textContent = value;
        }
        li.append(strong, span);
        ul.appendChild(li);
      });

      const exampleLines = String(item.eg || '').split(/\n+/).map(line => line.trim()).filter(Boolean);
      if (exampleLines.length) {
        const examples = document.createElement('li');
        examples.className = 'listItem';
        const exampleTitle = document.createElement('strong');
        exampleTitle.textContent = '例文：';
        examples.appendChild(exampleTitle);
        exampleLines.forEach((sentence, index) => {
          const row = document.createElement('div');
          row.className = 'example-line';
          const text = document.createElement('span');
          text.textContent = sentence;
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = '▶ 聞く';
          button.addEventListener('click', () => speakEnglish(sentence, `${item.word} の例文 ${index + 1}`));
          row.append(text, button);
          examples.appendChild(row);
        });
        ul.appendChild(examples);
      }
      card.appendChild(ul);
      array.appendChild(card);
    });
  }

  searchInput.addEventListener('input', () => renderWords(searchInput.value));
  sortPrimary.addEventListener('change', () => renderWords(searchInput.value));
  sortSecondary.addEventListener('change', () => renderWords(searchInput.value));

  renderWords();
  if ('speechSynthesis' in window) synth.getVoices();
})();
