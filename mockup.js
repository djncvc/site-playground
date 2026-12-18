(() => {
  // Isolated concept: reuse the repository's sample content without contacting Sheets.
  const copy = {
    sr: {
      title:'НАУМ — простор за радозналост', preview:'Дизајн концепт · Приказани су примјери садржаја, не актуелне пријаве.', skip:'Пређи на садржај', faculty:'Филозофски факултет', university:'Универзитет у Бањој Луци', programs:'Програми', mentors:'Ментори', about:'О нама', contact:'Контакт', center:'Центар за надареност НАУМ', hero:'Велике идеје почињу', accent:'радозналошћу.', intro:'Мјесто гдје дјеца и млади истражују своја интересовања, откривају таленте и расту уз подршку ментора.', explore:'Истражи програме', meet:'Упознај НАУМ', note:'Наука, креативност и простор да будеш свој.', artTitle:'Свако питање је нови почетак.', artSub:'Истражуј. Повезуј. Стварај.', principles:['Учење кроз откривање','Подршка ментора','Заједница радозналих'], eyebrow:'Пронађи своје интересовање', programTitle:'Мали кораци. Велика открића.', programIntro:'Од првих питања до смјелих идеја — истражи шта те покреће.', all:'Све', education:'Образовни програми', workshop:'Радионице', activity:'Активности', detail:'О програму', closed:'Пријаве затворене', prep:'У припреми', aboutEye:'Простор за потенцијал', aboutTitle:'Надареност расте када има подршку.', aboutText:'Центар за надареност НАУМ, при Филозофском факултету Универзитета у Бањој Луци, повезује дјецу и младе са знањем, менторима и приликама за развој.', aboutText2:'Кроз програме, радионице и заједничко истраживање, радозналост добија простор да се претвори у нове идеје.', mentorTitle:'Уз добре менторе, даље се види.', mentorIntro:'Упознај људе који дијеле знање и подстичу нова питања.', bio:'Прочитај биографију', faq:'Питања су увијек добродошла.', cta:'Твоја сљедећа велика идеја почиње овдје.', ctaSub:'Истражи могућности и пронађи свој пут у НАУМ-у.', apply:'Отвори страницу за пријаву', footer:'Центар за надареност НАУМ · Бања Лука', original:'Отвори постојећи сајт', close:'Затвори', sample:'Примјер програма из локалних података. Актуелне услове и доступност провјери на постојећем сајту.', live:'Провјери актуелне програме', language:'Језик'
    },
    lat: {
      title:'NAUM — prostor za radoznalost', preview:'Dizajn koncept · Prikazani su primjeri sadržaja, ne aktuelne prijave.', skip:'Pređi na sadržaj', faculty:'Filozofski fakultet', university:'Univerzitet u Banjoj Luci', programs:'Programi', mentors:'Mentori', about:'O nama', contact:'Kontakt', center:'Centar za nadarenost NAUM', hero:'Velike ideje počinju', accent:'radoznalošću.', intro:'Mjesto gdje djeca i mladi istražuju svoja interesovanja, otkrivaju talente i rastu uz podršku mentora.', explore:'Istraži programe', meet:'Upoznaj NAUM', note:'Nauka, kreativnost i prostor da budeš svoj.', artTitle:'Svako pitanje je novi početak.', artSub:'Istražuj. Povezuj. Stvaraj.', principles:['Učenje kroz otkrivanje','Podrška mentora','Zajednica radoznalih'], eyebrow:'Pronađi svoje interesovanje', programTitle:'Mali koraci. Velika otkrića.', programIntro:'Od prvih pitanja do smjelih ideja — istraži šta te pokreće.', all:'Sve', education:'Obrazovni programi', workshop:'Radionice', activity:'Aktivnosti', detail:'O programu', closed:'Prijave zatvorene', prep:'U pripremi', aboutEye:'Prostor za potencijal', aboutTitle:'Nadarenost raste kada ima podršku.', aboutText:'Centar za nadarenost NAUM, pri Filozofskom fakultetu Univerziteta u Banjoj Luci, povezuje djecu i mlade sa znanjem, mentorima i prilikama za razvoj.', aboutText2:'Kroz programe, radionice i zajedničko istraživanje, radoznalost dobija prostor da se pretvori u nove ideje.', mentorTitle:'Uz dobre mentore, dalje se vidi.', mentorIntro:'Upoznaj ljude koji dijele znanje i podstiču nova pitanja.', bio:'Pročitaj biografiju', faq:'Pitanja su uvijek dobrodošla.', cta:'Tvoja sljedeća velika ideja počinje ovdje.', ctaSub:'Istraži mogućnosti i pronađi svoj put u NAUM-u.', apply:'Otvori stranicu za prijavu', footer:'Centar za nadarenost NAUM · Banja Luka', original:'Otvori postojeći sajt', close:'Zatvori', sample:'Primjer programa iz lokalnih podataka. Aktuelne uslove i dostupnost provjeri na postojećem sajtu.', live:'Provjeri aktuelne programe', language:'Jezik'
    },
    en: {
      title:'NAUM — room for curiosity', preview:'Design concept · Sample content, not current enrollment availability.', skip:'Skip to content', faculty:'Faculty of Philosophy', university:'University of Banja Luka', programs:'Programs', mentors:'Mentors', about:'About us', contact:'Contact', center:'NAUM Center for Giftedness', hero:'Big ideas begin', accent:'with curiosity.', intro:'A place for children and young people to explore their interests, discover their talents, and grow with the support of mentors.', explore:'Explore programs', meet:'Discover NAUM', note:'Science, creativity, and room to be yourself.', artTitle:'Every question is a new beginning.', artSub:'Explore. Connect. Create.', principles:['Learning through discovery','Guidance from mentors','A community of curious minds'], eyebrow:'Find what sparks your interest', programTitle:'Small steps. Big discoveries.', programIntro:'From first questions to bold ideas — explore what inspires you.', all:'All', education:'Educational programs', workshop:'Workshops', activity:'Activities', detail:'Program details', closed:'Applications closed', prep:'In preparation', aboutEye:'Room for potential', aboutTitle:'Talent grows with the right support.', aboutText:'NAUM Center for Giftedness, affiliated with the Faculty of Philosophy at the University of Banja Luka, connects children and young people with knowledge, mentors, and opportunities to grow.', aboutText2:'Through programs, workshops, and shared exploration, curiosity has room to become new ideas.', mentorTitle:'Go further with a good mentor.', mentorIntro:'Meet people who share their knowledge and encourage new questions.', bio:'Read biography', faq:'Questions are always welcome.', cta:'Your next big idea starts here.', ctaSub:'Explore the possibilities and find your place at NAUM.', apply:'Open the application page', footer:'NAUM Center for Giftedness · Banja Luka', original:'Open the existing site', close:'Close', sample:'A sample program from local data. Check the existing site for current terms and availability.', live:'Check current programs', language:'Language'
    }
  };
  let lang = 'sr', filter = 'all', returnFocus;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const art = `<svg viewBox="0 0 540 490" aria-hidden="true"><rect width="540" height="490" fill="#e9edff"/><circle cx="460" cy="65" r="105" fill="#d5ddfc"/><path d="M-30 410 Q110 260 280 440" fill="none" stroke="#d0dafd" stroke-width="55"/><g transform="translate(90 45)"><path d="M105 270V100a92 92 0 0 1 184 0v170" fill="#233fc1"/><circle cx="197" cy="105" r="47" fill="#ffe578"/><path d="M197 30v-15m0 180v-15m75-75h15m-180 0h15m22-53-11-11m106 106 11 11m0-117-11 11m-106 106 11-11" stroke="#ffe578" stroke-width="5" stroke-linecap="round"/><path d="M190 133v32h14v-32" stroke="#233fc1" stroke-width="5" fill="none"/><path d="M33 244h135v103H33z" fill="#a9b9fa"/><path d="M33 244l66-45 69 45" fill="#7d96f1"/><circle cx="281" cy="268" r="69" fill="#f6ac8b"/><path d="M281 199v138m-69-69h138" stroke="#e58059" stroke-width="2"/><path d="M256 203q-65 65 0 130m50-130q65 65 0 130" stroke="#e58059" stroke-width="2" fill="none"/><path d="M-10 150h47v47H-10z" fill="#8ecab8" transform="rotate(-15 14 174)"/><path d="M335 120l18 32 36-5-24 28 15 34-33-15-28 24 5-36-32-18 36-6z" fill="#ffe578"/></g></svg>`;
  const icons = [
    '<circle cx="72" cy="60" r="40" fill="#233fc1"/><path d="M57 52q15-24 30 0q4 12-15 20v10m0 9v3" fill="none" stroke="#ffe578" stroke-width="6" stroke-linecap="round"/>',
    '<path d="M29 92V40h52v52z" fill="#233fc1"/><path d="M81 40l27-17v52L81 92z" fill="#8198ef"/><path d="M29 40l27-17h52L81 40z" fill="#b2c0f8"/><circle cx="54" cy="66" r="10" fill="#ffe578"/>',
    '<path d="M35 95V38h78v57z" fill="#233fc1"/><path d="M74 38V20" stroke="#233fc1" stroke-width="5"/><circle cx="74" cy="18" r="6" fill="#e58059"/><circle cx="58" cy="61" r="7" fill="#ffe578"/><circle cx="91" cy="61" r="7" fill="#ffe578"/><path d="M60 80h28" stroke="white" stroke-width="4"/>'
  ];
  function status(program) {
    const value = program.en.status.toLowerCase();
    if (/closed|full/.test(value)) return 'closed';
    if (/upcoming|preparation/.test(value)) return 'prep';
    return 'open';
  }
  function renderCards() {
    const t = copy[lang];
    document.querySelector('#program-cards').innerHTML = window.DEFAULT_PROGRAMS.filter(p => filter === 'all' || p.sectionType === filter).map(p => {
      const item = p[lang], state = status(p);
      return `<article class="card"><div class="card-art" aria-hidden="true"><svg viewBox="0 0 145 125">${icons[(p.id-1)%icons.length]}</svg></div><div class="card-body"><div class="meta"><span>${escape(item.area)}</span><span>${escape(item.age)}</span></div><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p><span class="status ${state}">${escape(item.status)}</span><button class="button" data-program="${p.id}" ${state !== 'open' ? 'disabled' : ''}>${t[state === 'open' ? 'detail' : state]}</button></div></article>`;
    }).join('');
  }
  function render() {
    const t = copy[lang];
    document.documentElement.lang = {sr:'sr-Cyrl',lat:'sr-Latn',en:'en'}[lang];
    document.title = t.title;
    document.querySelector('#close-detail').textContent = t.close;
    document.querySelector('#mockup').innerHTML = `
      <a class="skip" href="#main">${t.skip}</a><div class="preview">${t.preview}</div>
      <header><div class="wrap header"><a class="brand" href="#main"><img src="logo.jpg" alt="${t.center}"><div><span><strong>${t.faculty}</strong></span><span>${t.university}</span></div></a><nav class="nav"><a href="#programs">${t.programs}</a><a href="#mentors">${t.mentors}</a><a href="#about">${t.about}</a><a href="index.html#contact">${t.contact}</a></nav><div class="languages" role="group" aria-label="${t.language}">${[['sr','Ћир','Ћирилица'],['lat','Lat','Latinica'],['en','EN','English']].map(([key,label,title])=>`<button data-lang="${key}" title="${title}" aria-pressed="${lang===key}">${label}</button>`).join('')}</div></div></header>
      <main id="main"><section class="wrap hero"><div><span class="eyebrow">${t.center}</span><h1>${t.hero}<br><em>${t.accent}</em></h1><p>${t.intro}</p><div class="actions"><a class="button" href="#programs">${t.explore}</a><a class="button secondary" href="#about">${t.meet}</a></div><div class="hero-note"><i aria-hidden="true"></i>${t.note}</div></div><div class="hero-art">${art}<div class="art-label"><span class="symbol" aria-hidden="true">✳</span><div><strong>${t.artTitle}</strong><small>${t.artSub}</small></div></div></div></section>
      <div class="wrap principles">${t.principles.map((p,i)=>`<span><b aria-hidden="true">${['✳','◎','✧'][i]}</b>${p}</span>`).join('')}</div>
      <section id="programs" class="wrap section"><div class="section-head"><div><span class="eyebrow">${t.eyebrow}</span><h2>${t.programTitle}</h2><p>${t.programIntro}</p></div></div><div class="filters" role="group" aria-label="${t.programs}">${['all','education','workshop','activity'].map(key=>`<button class="filter" data-filter="${key}" aria-pressed="${filter===key}">${t[key]}</button>`).join('')}</div><div class="cards" id="program-cards" aria-live="polite"></div></section>
      <section id="about" class="about"><div class="wrap about-grid"><div><span class="eyebrow">${t.aboutEye}</span><h2>${t.aboutTitle}</h2></div><div><p>${t.aboutText}</p><p>${t.aboutText2}</p><a class="text-link" href="index.html#about">${t.meet}</a></div></div></section>
      <section id="mentors" class="wrap section"><div class="section-head"><div><span class="eyebrow">${t.mentors}</span><h2>${t.mentorTitle}</h2><p>${t.mentorIntro}</p></div></div><div class="cards" style="display:grid">${window.MENTORS_DATA.map((m,i)=>`<article class="mentor"><div class="avatar" aria-hidden="true">${['✳','◎','✧'][i%3]}</div><h3>${escape(m[lang].name)}</h3><p>${escape(m[lang].field)}</p><button data-mentor="${m.id}">${t.bio}</button></article>`).join('')}</div></section>
      <section class="wrap section"><div class="faq"><h2>${t.faq}</h2>${window.DEFAULT_FAQ.map(q=>`<details><summary>${escape(q[lang].question)}</summary><p>${escape(q[lang].answer)}</p></details>`).join('')}</div></section>
      <section class="wrap cta"><div><h2>${t.cta}</h2><p>${t.ctaSub}</p></div><a class="button" href="index.html#apply">${t.apply}</a></section></main>
      <footer><div class="wrap footer"><span>${t.footer}</span><a class="text-link" href="index.html">${t.original}</a></div></footer>`;
    renderCards();
  }
  const dialog = document.querySelector('#detail');
  dialog.addEventListener('close', () => returnFocus?.focus());
  document.querySelector('#close-detail').addEventListener('click',()=>dialog.close());
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.lang) { lang = button.dataset.lang; render(); document.querySelector(`[data-lang="${lang}"]`).focus(); }
    if (button.dataset.filter) {
      filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
      renderCards();
    }
    const t = copy[lang];
    let content;
    if (button.dataset.program) {
      const p = window.DEFAULT_PROGRAMS.find(p=>String(p.id)===button.dataset.program);
      if (status(p) !== 'open') return;
      content = `<span class="eyebrow">${escape(p[lang].area)}</span><h2 id="detail-title">${escape(p[lang].title)}</h2><p>${escape(p[lang].description)}</p><p>${escape(p[lang].age)}</p><p>${t.sample}</p><a class="button" href="index.html#programs">${t.live}</a>`;
    }
    if (button.dataset.mentor) {
      const m = window.MENTORS_DATA.find(m=>String(m.id)===button.dataset.mentor)[lang];
      content = `<span class="eyebrow">${escape(m.field)}</span><h2 id="detail-title">${escape(m.name)}</h2><p>${escape(m.role)}</p><p>${escape(m.bio)}</p>`;
    }
    if (content) { returnFocus=button; document.querySelector('#detail-content').innerHTML=content; dialog.showModal(); }
  });
  render();
})();
