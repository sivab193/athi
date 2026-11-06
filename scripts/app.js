async function loadJson(path) {
  // ⚡ Bolt: Cache JSON fetch results in sessionStorage to avoid redundant network requests during navigation
  const cached = sessionStorage.getItem(path);
  if (cached) {
    return JSON.parse(cached);
  }

  const response = await fetch(path);
  if (!response.ok) throw new Error(`Failed to load ${path}`);
  const data = await response.json();
  sessionStorage.setItem(path, JSON.stringify(data));
  return data;
}

function renderHeroBadges(badges) {
  const container = document.getElementById('heroBadges');
  container.innerHTML = badges.map(text => `
    <span class="badge"><span class="badge-dot"></span>${text}</span>
  `).join('');
}

function renderExpertise(items) {
  const container = document.getElementById('expertiseGrid');
  container.innerHTML = items.map(item => `
    <div class="expertise-card">
      <span class="expertise-icon">${item.icon}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
  `).join('');
}

function renderTips(intro, tips) {
  document.getElementById('tipsIntro').textContent = intro;
  const container = document.getElementById('tipsGrid');
  container.innerHTML = tips.map((tip, index) => `
    <div class="tip-card">
      <span class="tip-number">${String(index + 1).padStart(2, '0')}</span>
      <h3>${tip.title}</h3>
      <p>${tip.description}</p>
    </div>
  `).join('');
}

function renderTalks(note, talks) {
  document.getElementById('talksNote').textContent = note;
  const container = document.getElementById('talksList');
  container.innerHTML = talks.map(talk => {
    const videoButton = talk.youtubeId ? `
      <a class="talk-video-link" href="video.html?video=${encodeURIComponent(talk.youtubeId)}" aria-label="Watch video for ${talk.title}">
        <span class="youtube-icon">▶</span>
        <span>Watch Talk</span>
      </a>
    ` : '';

    return `
      <div class="talk-item">
        <div class="talk-date">${talk.date}</div>
        <div>
          <div class="talk-title">${talk.title}</div>
          <div class="talk-venue">${talk.venue}</div>
        </div>
        <div class="talk-actions">
          ${videoButton}
          <span class="talk-tag">${talk.tag}</span>
        </div>
      </div>
    `;
  }).join('');
}

async function renderAbout(about) {
  const container = document.getElementById('aboutDetails');
  container.innerHTML = `
    <div class="about-detail-section">
      <div>
        <h3>Education</h3>
        <ul>
          ${about.education.map(item => `<li><strong>${item.degree}</strong> at ${item.institution} — ${item.year}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h3>Experience</h3>
        <ul>
          ${about.experience.map(item => `<li><strong>${item.title}</strong> — ${item.duration}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h3>Works Worth Mentioning</h3>
        <ul>
          ${about.works.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

async function init() {
  try {
    const [heroData, expertiseData, tipsData, talksData, aboutData] = await Promise.all([
      loadJson('data/hero-badges.json'),
      loadJson('data/expertise.json'),
      loadJson('data/tips.json'),
      loadJson('data/talks.json'),
      loadJson('data/about.json'),
    ]);

    renderHeroBadges(heroData.badges);
    renderExpertise(expertiseData.expertise);
    renderTips(tipsData.intro, tipsData.tips);
    renderTalks(talksData.note, talksData.talks);
    renderAbout(aboutData);
    initPhilosophyToggle();
    initHamburger();
  } catch (error) {
    console.error(error);
    const fallback = document.createElement('div');
    fallback.style.margin = '2rem';
    fallback.style.color = '#b8852a';
    fallback.textContent = 'Unable to load dynamic content. Please check the JSON files or serve this site from a web server.';
    document.body.prepend(fallback);
  }
}

function initPhilosophyToggle() {
  const buttons = document.querySelectorAll('.philosophy-toggle');
  const copies = document.querySelectorAll('.philosophy-copy');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(btn => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
      copies.forEach(copy => {
        copy.classList.toggle('active', copy.dataset.lang === button.dataset.lang);
      });
    });
  });
}

function initHamburger() {
  const btn = document.getElementById('hamburgerBtn');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

init();
