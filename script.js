(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const wordList = $('word-list');
  const search = $('search-input');
  const filters = $('category-filters');
  const themeSelect = $('theme-select');
  const genreSelect = $('genre-select');
  const draft = $('lyrics-draft');
  const preview = $('prompt-preview');
  const toast = $('toast');
  let category = '全部';
  let toastTimer;
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const categories = ['全部', ...new Set(HAKKA_DICTIONARY.map((word) => word.category))];
  const theme = () => SONG_TEMPLATES.themes.find((item) => item.id === themeSelect.value) || SONG_TEMPLATES.themes[0];
  const genre = () => SONG_TEMPLATES.genres.find((item) => item.id === genreSelect.value) || SONG_TEMPLATES.genres[0];

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
  }
  function renderFilters() {
    filters.innerHTML = categories.map((item) => '<button type="button" class="chip' + (item === category ? ' active' : '') + '" data-category="' + esc(item) + '" aria-pressed="' + (item === category) + '">' + esc(item) + '</button>').join('');
  }
  function renderWords() {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = HAKKA_DICTIONARY.filter((word) => {
      if (category !== '全部' && category !== word.category) return false;
      return [word.hakka, word.mandarin, word.pinyin, ...Object.values(word.phoneticGuides)].join(' ').toLocaleLowerCase().includes(query);
    });
    $('result-count').textContent = matches.length;
    $('empty-state').hidden = matches.length > 0;
    wordList.hidden = matches.length === 0;
    wordList.innerHTML = matches.map((word) =>
      '<article class="word-card"><div class="word-top"><div><div class="word-title"><h3>' + esc(word.hakka) + '</h3><span class="pinyin">' + esc(word.pinyin) + '</span></div><p class="meaning">' + esc(word.mandarin) + '</p></div><span class="category">' + esc(word.category) + '</span></div>' +
      '<div class="phonetics"><span class="phonetic"><b>EN</b> ' + esc(word.phoneticGuides.en) + '</span><span class="phonetic"><b>JA</b> ' + esc(word.phoneticGuides.ja) + '</span><span class="phonetic"><b>KO</b> ' + esc(word.phoneticGuides.ko) + '</span></div><p class="tip">✳ ' + esc(word.usageTip) + '</p><div class="actions"><button class="small copy-word" type="button" data-id="' + esc(word.id) + '">複製拼音</button><button class="small add" type="button" data-id="' + esc(word.id) + '">＋ 加入歌詞</button></div></article>'
    ).join('');
  }
  function updatePrompt() {
    const selectedTheme = theme();
    const selectedGenre = genre();
    const raw = draft.value.trim();
    const defaultVerse = '（' + selectedTheme.suggestedWords.slice(0, 2).join('、') + '：寫下四行生活場景）';
    const defaultChorus = '（' + selectedTheme.suggestedWords.slice(2).join('、') + '：寫下四行記憶點與情感）';
    let verse = defaultVerse;
    let chorus = defaultChorus;
    if (raw) {
      const verseMatch = raw.match(/\[Verse\]([\s\S]*?)(?=\[Chorus\]|$)/i);
      const chorusMatch = raw.match(/\[Chorus\]([\s\S]*?)(?=\[Pronunciation Guide\]|$)/i);
      const pronunciationMatch = raw.match(/\[Pronunciation Guide\]([\s\S]*)/i);
      if (verseMatch && verseMatch[1].trim()) verse = verseMatch[1].trim();
      else if (!verseMatch) verse = raw;
      if (chorusMatch && chorusMatch[1].trim()) chorus = chorusMatch[1].trim();
      var pronunciation = pronunciationMatch ? pronunciationMatch[1].trim() : '';
    }
    preview.textContent = 'Style: ' + selectedGenre.sunoStyleTags + '\nMusic Tags: ' + selectedGenre.sunoStyleTags + '\nBPM: ' + selectedGenre.bpm + '\nMood: ' + selectedTheme.mood + '\nLanguage: Hakka (Sixian accent / 四縣腔)\n\n[Verse]\n' + verse + '\n\n[Chorus]\n' + chorus + (pronunciation ? '\n\n[Pronunciation Guide]\n' + pronunciation : '\n\nPronunciation guide: Treat Hakka romanization and EN/JA/KO phonetic cues in parentheses as approximate singing aids. Keep each Hakka syllable clear and natural.');
    $('draft-count').textContent = draft.value.length + ' 字';
  }
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch (_) { /* clipboard fallback */ }
    }
    const temporary = document.createElement('textarea');
    temporary.value = text;
    temporary.setAttribute('readonly', '');
    temporary.style.cssText = 'position:fixed;opacity:0;left:-9999px';
    document.body.appendChild(temporary);
    temporary.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    temporary.remove();
    return ok;
  }
  function addWord(word) {
    const line = word.hakka + '（' + word.pinyin + '｜EN: ' + word.phoneticGuides.en + '・JA: ' + word.phoneticGuides.ja + '・KO: ' + word.phoneticGuides.ko + '）';
    const start = draft.selectionStart;
    const end = draft.selectionEnd;
    const prefix = draft.value && start > 0 && draft.value[start - 1] !== '\n' ? '\n' : '';
    const insert = prefix + line;
    draft.value = draft.value.slice(0, start) + insert + draft.value.slice(end);
    draft.focus();
    draft.setSelectionRange(start + insert.length, start + insert.length);
    updatePrompt();
    $('draft-status').textContent = '已加入「' + word.hakka + '」';
    notify('「' + word.hakka + '」已加入歌詞');
    setTimeout(() => { $('draft-status').textContent = '草稿會即時同步至 Prompt'; }, 1800);
  }

  themeSelect.innerHTML = SONG_TEMPLATES.themes.map((item) => '<option value="' + esc(item.id) + '">' + esc(item.name) + '</option>').join('');
  genreSelect.innerHTML = SONG_TEMPLATES.genres.map((item) => '<option value="' + esc(item.id) + '">' + esc(item.name) + '</option>').join('');
  themeSelect.value = 'mountain-home';
  genreSelect.value = 'indie-folk';
  draft.value = '[Verse]\n天正光 跋炕床\n擐著虆公搭腰旁\n歌緊唱 到園項\n茶頭高大啊\n無輸我的郎\n花盡香 草又長\n露打草花濕衣裳\n東片看 換西向\n茶心靚嫩啊\n還像妹心腸\n\n[Chorus]\n煞猛摘茶賺私房\n留來另日做嫁妝\n剷草唱歌為嬌娘\n汗流脤落望春光\n我唱一句\n我摘一行\n山歌茶葉共籮裝\n雲過崗風轉涼\n唱橫日頭失光芒\n公婆相 鳳凰樣\n婚姻有望啊\n唔會入齋堂\n\n[Pronunciation Guide]\ntyén tsáng ґóng bád háng tshóng kuán dó lúi ґúng dáb yéu póng ґó ґín tshóng dó yén fóng tshá téu ґó tái á mó sǘ ngó díd lóng fá tshín hyóng tshó yú tshóng lǘ dá tshó fá síb yí sóng dúng pyén kón vón hí hyóng tshá sím zyáng nún á hán tshyóng múi sím tshóng sád máng tság tshá tshón sư fóng lyú lói náng ngyíd tsó ґá tsóng tshán tshó tshóng ґó ví ґyéu ngyóng hón lyú sín láb móng tshún ґóng ngó tshóng yíd ґí ngó tság yíd háng sán ґó tshá yáb kyúng ló tsóng yún ґó ґóng fúng tsón lyóng tshóng váng ngyíd téu síd ґóng móng ґúng pó hyóng fúng fóng yóng fún ím yú móng á ng ґói ngyíb tsái tóng';

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    category = button.dataset.category;
    renderFilters();
    renderWords();
  });
  search.addEventListener('input', renderWords);
  search.addEventListener('keydown', (event) => { if (event.key === 'Escape') { search.value = ''; renderWords(); } });
  wordList.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-id]');
    if (!button) return;
    const word = HAKKA_DICTIONARY.find((item) => item.id === button.dataset.id);
    if (!word) return;
    if (button.classList.contains('add')) { addWord(word); return; }
    const ok = await copyText(word.pinyin);
    notify(ok ? '已複製「' + word.pinyin + '」' : '複製失敗，請手動選取拼音');
  });
  [themeSelect, genreSelect].forEach((element) => element.addEventListener('change', updatePrompt));
  draft.addEventListener('input', updatePrompt);
  $('random-inspiration').addEventListener('click', () => {
    themeSelect.value = SONG_TEMPLATES.themes[Math.floor(Math.random() * SONG_TEMPLATES.themes.length)].id;
    genreSelect.value = SONG_TEMPLATES.genres[Math.floor(Math.random() * SONG_TEMPLATES.genres.length)].id;
    updatePrompt();
    notify('抽到「' + theme().name + '」×「' + genre().name.split(' ')[0] + '」');
  });
  $('clear-draft').addEventListener('click', () => {
    draft.value = '';
    updatePrompt();
    $('draft-status').textContent = '草稿已清空';
    notify('歌詞草稿已清空');
  });
  $('reset-all').addEventListener('click', () => {
    category = '全部';
    search.value = '';
    draft.value = '';
    themeSelect.value = 'mountain-home';
    genreSelect.value = 'indie-folk';
    renderFilters();
    renderWords();
    updatePrompt();
    $('draft-status').textContent = '篩選與草稿已重置';
    notify('篩選與草稿已重置');
  });
  $('copy-prompt').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    const ok = await copyText(preview.textContent);
    if (!ok) { notify('無法存取剪貼簿，請手動複製 Prompt'); return; }
    button.textContent = '✓ 已複製 ✓';
    button.classList.add('copied');
    notify('完整 Prompt 已複製');
    setTimeout(() => { button.textContent = '▣ 一鍵複製 Prompt'; button.classList.remove('copied'); }, 2000);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); search.focus(); }
  });
  renderFilters();
  renderWords();
  updatePrompt();
})();
