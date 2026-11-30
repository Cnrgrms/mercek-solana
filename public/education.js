/* All visible texts live in education-i18n.js; this file only assembles them for the active language. */
const educationText = () => globalThis.MercekEducationI18n[lang] ?? globalThis.MercekEducationI18n.tr;
const educationFill = (text, values) => text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
const educationNumber = (value, digits = 4) => new Intl.NumberFormat(t('locale'), {maximumFractionDigits: digits}).format(value);
const educationMetrics = () => educationText().metrics;
const educationConcepts = () => [...educationText().metrics, ...educationText().extra];

const educationExample = Object.freeze({
  current_price: 0.2,
  market_cap: 2_000_000,
  circulating_supply: 10_000_000,
  total_volume: 40_000,
  price_change_percentage_24h: -4
});

function educationReading(asset) {
  const E = educationText();
  const {price_change_percentage_24h: change, market_cap: cap, total_volume: volume} = asset;
  const movement = !Number.isFinite(change)
    ? E.mv.missing
    : change > 0
      ? E.mv.up
      : change < 0
        ? E.mv.down
        : E.mv.flat;
  const ratio = Number.isFinite(cap) && cap > 0 && Number.isFinite(volume) && volume >= 0
    ? 100 * (volume / cap)
    : null;
  const activity = Number.isFinite(ratio)
    ? educationFill(E.act, {n: educationNumber(ratio)})
    : E.actNone;
  return [movement, activity];
}

function educationDataKind({sample, stale, available, pending}) {
  if (sample) return 'sample';
  if (available) return stale ? 'stale' : 'market';
  return pending ? 'pending' : 'unavailable';
}

/* The education layer reads existing state and leaves the market controllers intact. */
const educationNavBefore = nav;
const educationRenderBefore = render;

const learningHubLabels = {
  tr: 'Öğrenme Merkezi', en: 'Learning Center', de: 'Lernzentrum',
  ru: 'Центр обучения', es: 'Centro de aprendizaje', it: 'Centro di apprendimento'
};

nav = function () {
  educationNavBefore();
  const title = learningHubLabels[lang] ?? learningHubLabels.tr;
  for (const selector of ['#desktopnav', '#bottomnav']) {
    const button = document.querySelector(selector + " button[onclick=\"navigate('learn')\"]");
    if (!button) continue;
    (button.querySelector('span') ?? button).textContent = title;
    if (view === 'learn') button.setAttribute('aria-current', 'page');
  }
};

function educationDefinitionList(definitions, cardMetadata) {
  return '<dl class="edu-definitions">' + definitions.map(([name, definition], index) =>
    '<div' + (cardMetadata ? educationCardAttributes(cardMetadata[index]) : '') + '><dt>' + name + '</dt><dd>' + definition + '</dd></div>'
  ).join('') + '</dl>';
}

function educationExampleMarkup() {
  const E = educationText();
  const notes = educationReading(educationExample);
  const exampleMoney = new Intl.NumberFormat(t('locale'), {style: 'currency', currency: 'USD'});
  const exampleCount = new Intl.NumberFormat(t('locale'));
  const values = [
    exampleMoney.format(educationExample.current_price),
    exampleMoney.format(educationExample.market_cap),
    exampleMoney.format(educationExample.total_volume),
    exampleCount.format(educationExample.circulating_supply),
    E.exChange
  ];
  return `<div class="edu-example">
    <div class="edu-data" data-kind="sample"><strong>${E.sampleBadge}</strong>
      <span>${E.sampleNote}</span>
    </div>
    <dl class="edu-example-values">${educationMetrics().map(([name], index) =>
      `<div><dt>${name}</dt><dd>${values[index]}</dd></div>`
    ).join('')}</dl>
    <p>${notes[0]}</p><p>${notes[1]}</p>
  </div>`;
}

const educationRouteIds = ['networks', 'price', 'movement', 'security'];

/* Search keywords: fixed English tokens plus the active language's own words. */
function educationMeta(E) {
  const k = E.kw;
  return {
    definitions: [
      ['edu-price', 'basics reading', 'unit price ' + k.price],
      ['edu-cap', 'basics reading', 'market cap ' + k.cap],
      ['edu-volume', 'basics reading', 'volume 24h ' + k.volume],
      ['edu-supply', 'basics', 'circulating supply ' + k.supply],
      ['edu-change', 'basics reading', '24h ' + k.change],
      ['edu-volatility', 'reading', 'volatility ' + k.volatility],
      ['edu-liquidity', 'reading safety', 'liquidity ' + k.liquidity]
    ],
    safety: [
      ['', 'safety', 'seed phrase ' + k.seed],
      ['', 'safety networks', 'token mint contract address ' + k.mint],
      ['', 'safety reading', 'rug pull ' + k.rug],
      ['', 'safety', 'guaranteed profit scam ' + k.guarantee]
    ],
    lessons: [
      ['', 'basics reading', 'liquidity volume ' + k.liquidity + ' ' + k.volume],
      ['', 'basics reading', 'market cap ' + k.cap],
      ['', 'basics reading', 'supply token ' + k.supply],
      ['', 'safety networks', 'mint freeze authority token'],
      ['', 'reading', 'volume price ' + k.volume + ' ' + k.price],
      ['', 'reading safety', 'source time missing data coverage']
    ],
    myths: [
      ['basics reading', 'market cap ' + k.cap],
      ['reading safety', 'volume liquidity rug pull ' + k.volume + ' ' + k.liquidity],
      ['reading', '24h volatility ' + k.volatility],
      ['networks safety', 'mint contract fake token ' + k.mint]
    ],
    quiz: [
      ['basics reading', 'market cap ' + k.cap],
      ['reading', 'volume liquidity ' + k.volume + ' ' + k.liquidity],
      ['reading', 'volatility 24h ' + k.volatility + ' ' + k.change],
      ['safety', 'seed phrase ' + k.seed]
    ],
    networks: ['edu-networks', 'basics networks', 'bitcoin ethereum solana blockchain network'],
    example: ['', 'reading', 'sample data market cap supply volume ' + k.example]
  };
}

function educationCardAttributes([id, topics, keywords]) {
  return `${id ? ` id="${id}" tabindex="-1"` : ''} data-edu-card data-topics="${topics}" data-keywords="${keywords}"`;
}

function educationNormalize(text) {
  return text.normalize('NFKD').replace(/\p{M}/gu, '')
    .toLowerCase().replaceAll('ı', 'i').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const educationFilterState = {query: '', topic: ''};
let activeEducationRoute = null;

function educationSetupPage(page) {
  const input = page.querySelector('#edu-query');
  const chips = [...page.querySelectorAll('[data-edu-topic]')];
  const groups = [...page.querySelectorAll('[data-edu-group]')].map(group => [
    group, [...group.querySelectorAll('[data-edu-card]')].map(card => ({
      card,
      topics: card.dataset.topics.split(' '),
      index: educationNormalize(card.dataset.keywords + ' ' + card.textContent)
    }))
  ]);
  const empty = page.querySelector('#edu-empty');
  const status = page.querySelector('#edu-results-status');
  const clearButton = page.querySelector('[data-edu-clear]');
  const routeButtons = page.querySelectorAll('[data-edu-route]');
  const syncRoute = () => {
    for (const button of routeButtons) {
      const expanded = button.dataset.eduRoute === activeEducationRoute;
      button.setAttribute('aria-expanded', String(expanded));
      page.querySelector('#' + button.getAttribute('aria-controls')).hidden = !expanded;
    }
  };
  syncRoute();
  const refresh = () => {
    const terms = educationNormalize(educationFilterState.query).split(' ').filter(Boolean);
    let count = 0;
    for (const [group, cards] of groups) {
      let matches = 0;
      for (const {card, topics, index} of cards) {
        const visible = (!educationFilterState.topic || topics.includes(educationFilterState.topic))
          && terms.every(term => index.includes(term));
        card.hidden = !visible;
        matches += Number(visible);
      }
      group.hidden = matches === 0;
      count += matches;
    }
    empty.hidden = count > 0;
    clearButton.hidden = !educationFilterState.query && !educationFilterState.topic;
    for (const chip of chips) {
      chip.setAttribute('aria-pressed', String(chip.dataset.eduTopic === educationFilterState.topic));
    }
    const hub = educationText().hub;
    const message = count ? educationFill(hub.shown, {n: count}) : hub.none;
    if (status.textContent !== message) status.textContent = message;
  };
  const reset = () => {
    educationFilterState.query = '';
    educationFilterState.topic = '';
    input.value = '';
    refresh();
  };
  input.value = educationFilterState.query;
  input.addEventListener('input', () => {
    educationFilterState.query = input.value;
    refresh();
  });
  page.addEventListener('click', event => {
    const control = event.target.closest('button');
    if (!control) return;
    if (Object.hasOwn(control.dataset, 'eduTopic')) {
      educationFilterState.topic = control.dataset.eduTopic;
      refresh();
    } else if (Object.hasOwn(control.dataset, 'eduClear')) {
      reset();
      input.focus();
    } else if (control.dataset.hubJump) {
      const target = page.querySelector('#' + control.dataset.hubJump);
      target.focus({preventScroll: true});
      target.scrollIntoView({block: 'start'});
    } else if (control.dataset.eduRoute) {
      const step = control.dataset.eduRoute;
      activeEducationRoute = activeEducationRoute === step ? null : step;
      syncRoute();
    }
  });
  refresh();
}

learn = function () {
  const E = educationText();
  const H = E.hub;
  const meta = educationMeta(E);
  const topics = [['basics', E.topics.basics], ['reading', E.topics.reading], ['safety', E.topics.safety], ['networks', E.topics.networks]];
  return `<div class="edu-page edu-path hub-page" lang="${lang}">
    <header class="hub-hero">
      <div class="hub-hero-copy">
        <p class="eyebrow">${H.eyebrow}</p>
        <h1>${H.h1}</h1>
        <p>${H.lead}</p>
        <div class="hub-actions">
          <button class="btn primary" type="button" data-hub-jump="edu-route-title">${H.start}</button>
          <button class="btn" type="button" data-hub-jump="edu-query">${H.search}</button>
        </div>
      </div>
      <div class="hub-glance">
        <h2>${H.glance}</h2>
        <ol>
          ${H.glanceItems.map(item => `<li><span>${item}</span></li>`).join('')}
        </ol>
      </div>
    </header>
    <section class="panel edu-panel edu-filters hub-filter" aria-label="${H.filterAria}">
      <label for="edu-query">${H.searchLabel}</label>
      <div class="edu-search-row">
        <input id="edu-query" type="search" placeholder="${H.placeholder}" autocomplete="off">
        <button type="button" class="btn" data-edu-clear hidden>${H.clear}</button>
      </div>
      <div class="edu-chips" role="group" aria-label="${H.topicsAria}">
        ${[['', E.all], ...topics].map(([key, title]) =>
          `<button type="button" class="btn" data-edu-topic="${key}" aria-pressed="false">${title}</button>`).join('')}
      </div>
      <p id="edu-results-status" class="edu-results-status" role="status"></p>
    </section>
    <section class="panel edu-panel edu-route" aria-labelledby="edu-route-title">
      <h2 id="edu-route-title" tabindex="-1">${H.readFirst}</h2>
      <p class="hub-route-hint">${H.hint}</p>
      <ol role="list">${educationRouteIds.map((id, index) => {
        const [title, subtitle, lesson, application] = E.route[index];
        return `<li role="listitem">
        <button type="button" id="route-button-${id}" data-edu-route="${id}" aria-expanded="false" aria-controls="route-panel-${id}">
          <span class="edu-step" aria-label="${educationFill(H.stepAria, {n: index + 1})}">${index + 1}</span>
          <span><strong>${title}</strong><small>${subtitle}</small></span>
        </button>
        <div class="hub-route-detail" id="route-panel-${id}" role="region" aria-labelledby="route-button-${id}" hidden>
          <h3>${educationFill(H.stepHeading, {n: index + 1, title})}</h3>
          <p>${lesson}</p>
          <p><strong>${H.look}</strong> ${application}</p>
        </div>
      </li>`;
      }).join('')}</ol>
    </section>
    <div id="edu-empty" class="panel edu-panel" hidden>
      <h2>${H.emptyTitle}</h2>
      <p>${H.emptyText}</p>
      <button type="button" class="btn" data-edu-clear>${H.showAll}</button>
    </div>
    <section class="panel edu-panel" data-edu-group>
      <div${educationCardAttributes(meta.networks)}>
        <h2>${H.netTitle}</h2>
        <p>${H.netText}</p>
      </div>
    </section>
    <section class="panel edu-panel" data-edu-group>
      <h2>${H.conceptsTitle}</h2>
      ${educationDefinitionList(educationConcepts(), meta.definitions)}
      <p><a href="https://www.coingecko.com/en/faq" target="_blank" rel="noopener noreferrer">${H.cgLink}</a></p>
    </section>
    <section class="panel edu-panel" id="edu-safety" tabindex="-1" data-edu-group>
      <h2>${H.safetyTitle}</h2>
      <p>${H.safetyIntro}</p>
      ${educationDefinitionList(E.safety, meta.safety)}
      <p><a href="https://ethereum.org/security/" target="_blank" rel="noopener noreferrer">${H.ethLink}</a> ·
         <a href="https://solana.com/docs/tokens" target="_blank" rel="noopener noreferrer">${H.solLink}</a></p>
    </section>
    <details class="panel edu-panel" data-edu-disclosure="example" data-edu-group>
      <summary>${H.exampleSummary}</summary>
      <div${educationCardAttributes(meta.example)}>
        ${educationExampleMarkup()}
      </div>
    </details>
    <section class="panel edu-panel hub-lessons" data-edu-group>
      <h2>${H.lessonsTitle}</h2>
      <div class="edu-quiz hub-lesson-grid" lang="${lang}">${t('lessons').map(([title, body], index) =>
        `<details data-edu-disclosure="lesson-${index}"${educationCardAttributes(meta.lessons[index])}>
          <summary>${title}</summary><p>${body}</p>
        </details>`).join('')}</div>
    </section>
    <section class="panel edu-panel" data-edu-group>
      <h2>${H.mythsTitle}</h2>
      <div class="edu-myth-grid">${E.myths.map(([myth, correction], index) =>
        `<article class="edu-myth"${educationCardAttributes(['', ...meta.myths[index]])}>
          <p class="edu-myth-label">${H.myth}</p>
          <h3>${myth}</h3>
          <p class="edu-truth-label">${H.truth}</p>
          <p>${correction}</p>
        </article>`).join('')}</div>
    </section>
    <section class="panel edu-panel" data-edu-group>
      <h2>${H.quizTitle}</h2>
      <p>${H.quizHint}</p>
      <div class="edu-quiz">${E.quiz.map(([question, answer], index) =>
        `<details data-edu-disclosure="quiz-${index}"${educationCardAttributes(['', ...meta.quiz[index]])}>
          <summary>${question}</summary>
          <p>${answer}</p>
        </details>`).join('')}</div>
    </section>
    <aside class="panel edu-panel edu-bridge" aria-labelledby="edu-bridge-title">
      <h2 id="edu-bridge-title">${H.bridgeTitle}</h2>
      <p>${H.bridgeText}</p>
      <button type="button" class="btn btn-primary" onclick="openCatalog()">${H.openCatalog}</button>
    </aside>
  </div>`;
};

function openEducationExample() {
  const example = document.querySelector('.edu-path details[data-edu-disclosure="example"]');
  if (!example) return;
  document.querySelector('.edu-path [data-edu-clear]').click();
  example.open = true;
  example.querySelector('summary').focus({preventScroll: true});
  example.scrollIntoView({block: 'start'});
}

function educationCoinReading(asset) {
  const C = educationText().coin;
  const {price_change_percentage_24h: change, market_cap: cap, total_volume: volume} = asset;
  if (Number.isFinite(change)) {
    if (change === 0) return C.flat;
    return educationFill(change > 0 ? C.up : C.down, {n: educationNumber(Math.abs(change))});
  }
  if (Number.isFinite(cap) && cap > 0 && Number.isFinite(volume) && volume >= 0) {
    const ratio = 100 * (volume / cap);
    if (Number.isFinite(ratio)) return educationFill(C.ratio, {n: num(ratio, 4)});
  }
  if (Number.isFinite(volume)) return educationFill(C.volume, {v: money(volume, true)});
  if (Number.isFinite(cap)) return educationFill(C.cap, {v: money(cap, true)});
  return C.none;
}

function educationCoinMarkup(asset) {
  const C = educationText().coin;
  const fields = [
    [C.fields[0], asset.current_price],
    [C.fields[1], asset.price_change_percentage_24h],
    [C.fields[2], asset.market_cap],
    [C.fields[3], asset.total_volume],
    [C.fields[4], asset.circulating_supply],
    [C.fields[5], asset.fully_diluted_valuation],
    [C.fields[6], asset.max_supply]
  ];
  const missing = fields.filter(([, value]) => !Number.isFinite(value)).map(([label]) => label);
  const hasQuote = missing.length < fields.length;
  const pending = !!quotePending[asset.id] || (!hasQuote && busy);
  const kind = educationDataKind({
    sample: mode === 'demo' || asset.educationSample === true,
    stale: asset.quote_stale || (!asset.quote_at && cgState.stale),
    available: hasQuote,
    pending
  });
  const source = {
    sample: C.srcSample,
    stale: C.srcStale,
    market: C.srcMarket,
    pending: C.srcPending,
    unavailable: C.srcUnavailable
  }[kind];
  return `<section class="panel edu-panel edu-coin" lang="${lang}" aria-labelledby="edu-coin-title">
    <div class="edu-coin-header">
      <h2 id="edu-coin-title">${educationFill(C.title, {name: esc(asset.name)})}</h2>
      <button class="textbutton" type="button" onclick="navigate('learn')">${C.open}</button>
    </div>
    <div class="edu-data" data-kind="${kind}">${source}</div>
    ${!pending && missing.length ? `<p class="edu-missing">${C.missing}<b> · </b>${missing.join(', ')}.</p>` : ''}
    ${hasQuote || kind === 'sample' ? `<p>${educationCoinReading(asset)}</p>` : ''}
    ${kind === 'unavailable' ? `<button class="textbutton" type="button" onclick="navigate('learn');openEducationExample()">${C.example}</button>` : ''}
    <p class="edu-reminder">${C.reminder}</p>
  </section>`;
}

let educationRenderKey;
render = function () {
  const app = document.querySelector('#app');
  const nextKey = view === 'detail' ? view + ':' + selected + ':' + tab : view;
  const openDisclosures = nextKey === educationRenderKey
    ? new Set([...app.querySelectorAll('details[data-edu-disclosure][open]')].map(item => item.dataset.eduDisclosure))
    : new Set();
  educationRenderKey = nextKey;
  const searchWasFocused = view === 'learn' && document.activeElement?.id === 'edu-query';
  educationRenderBefore();
  if (!demoSession) return;
  if (view === 'learn') {
    const page = app.querySelector('.edu-path');
    if (page) educationSetupPage(page);
    if (searchWasFocused) page?.querySelector('#edu-query').focus({preventScroll: true});
  }
  if (mode === 'demo' && ['home', 'watch', 'detail', 'compare'].includes(view)) {
    app.insertAdjacentHTML('afterbegin',
      `<div class="edu-data" data-kind="sample" role="status" lang="${lang}"><strong>${educationText().sampleBadge}</strong><span>${educationText().stripNote}</span></div>`);
  }
  if (!busy && cgState.error && !cgState.data?.length && view === 'home') {
    app.querySelector('.cg-status')?.insertAdjacentHTML('afterend',
      `<section class="panel edu-panel" lang="${lang}"><h2>${educationText().home.errTitle}</h2>` +
      `<p>${educationText().home.errText}</p>` +
      `<details data-edu-disclosure="home-example"><summary>${educationText().home.exampleOpen}</summary>` +
      educationExampleMarkup() + '</details></section>');
  }
  if (view === 'detail' && [0, 1].includes(tab)) {
    const asset = coins.find(coin => coin.id === selected);
    const metricsRoot = app.querySelector('.metrics');
    if (asset && metricsRoot) metricsRoot.insertAdjacentHTML('afterend', educationCoinMarkup(asset));
  }
  for (const item of app.querySelectorAll('details[data-edu-disclosure]')) {
    item.open = openDisclosures.has(item.dataset.eduDisclosure);
  }
};

if (['#education', '#learn'].includes(location.hash)) view = 'learn';
render();
