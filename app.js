const CASE_STUDIES = [
  {
    id: 'meridian-fintech',
    title: 'Meridian Treasury Launch',
    pillar: 'Marketing',
    outcome: '3.1x qualified enterprise demos in 90 days',
    challenge: 'Technical product positioning struggled to differentiate against legacy banks.',
    strategy: 'Rebuilt category narrative around CFO settlement speed and CFO-led proof assets.',
    execution: 'Sequenced launch webinars, comparison pages, and lifecycle nurture triggers.'
  },
  {
    id: 'kora-logistics',
    title: 'Kora Freight Pipeline Engine',
    pillar: 'Sales',
    outcome: '-38% cost per sales-accepted opportunity',
    challenge: 'Inbound leads were unqualified and SDR follow-up lacked structured hooks.',
    strategy: 'Segmented lane-specific calculators and routed high-intent shippers directly.',
    execution: 'Paired targeted scripts with automated qualification stages and CRM handoffs.'
  },
  {
    id: 'solis-commerce',
    title: 'Solis Home Brand & Ads',
    pillar: 'Branding',
    outcome: '4.4x blended ROAS across peak quarters',
    challenge: 'Discount-heavy creatives eroded margins and repeat purchase rates.',
    strategy: 'Elevated visual identity with editorial art direction and bundle architecture.',
    execution: 'Rotated modular paid-social hooks while cutting underperforming ad sets weekly.'
  },
  {
    id: 'verve-health',
    title: 'Verve Diagnostics Acquisition',
    pillar: 'Advertising',
    outcome: '+64% booked screenings with flat spend',
    challenge: 'Ad fatigue raised acquisition costs across primary metro zones.',
    strategy: 'Shifted creative testing from static promos to clinician-led explainers.',
    execution: 'Reallocated budget dynamically toward top-converting regional cohorts.'
  }
];

const state = {
  filter: 'All',
  activeCase: null,
  lastTrigger: null
};

const gridEl = document.getElementById('case-grid');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const drawerEl = document.getElementById('case-drawer');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const drawerClose = document.getElementById('drawer-close');
const drawerPillar = document.getElementById('drawer-pillar');
const drawerTitle = document.getElementById('drawer-title');
const drawerBody = document.getElementById('drawer-body');
const drawerRequestBtn = document.getElementById('drawer-request-btn');

function renderCases() {
  const items = state.filter === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((c) => c.pillar === state.filter);

  gridEl.innerHTML = items
    .map(
      (item) => `
      <article class="bg-ivory border border-ink/15 p-6 flex flex-col justify-between">
        <div>
          <p class="text-[11px] uppercase tracking-[0.18em] text-brass font-semibold">${item.pillar}</p>
          <h3 class="mt-2 font-serif text-2xl text-emeraldNight">${item.title}</h3>
          <p class="mt-3 text-sm font-medium text-emeraldDeep">${item.outcome}</p>
        </div>
        <button
          type="button"
          data-case-id="${item.id}"
          class="open-case-btn mt-6 self-start text-xs uppercase tracking-[0.14em] font-semibold underline underline-offset-4 text-ink hover:text-emeraldDeep"
        >
          Read Dossier
        </button>
      </article>
    `
    )
    .join('');

  gridEl.querySelectorAll('.open-case-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => openDrawer(btn.dataset.caseId, e.currentTarget));
  });
}

function setFilter(nextFilter) {
  state.filter = nextFilter;
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === nextFilter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderCases();
}

function openDrawer(caseId, trigger) {
  const record = CASE_STUDIES.find((c) => c.id === caseId);
  if (!record) return;

  state.activeCase = record;
  state.lastTrigger = trigger || null;

  drawerPillar.textContent = record.pillar;
  drawerTitle.textContent = record.title;
  drawerBody.innerHTML = `
    <div><h4 class="font-semibold text-ink">Outcome</h4><p class="mt-1">${record.outcome}</p></div>
    <div><h4 class="font-semibold text-ink">Challenge</h4><p class="mt-1">${record.challenge}</p></div>
    <div><h4 class="font-semibold text-ink">Strategy</h4><p class="mt-1">${record.strategy}</p></div>
    <div><h4 class="font-semibold text-ink">Execution</h4><p class="mt-1">${record.execution}</p></div>
  `;

  drawerEl.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  drawerClose.focus();
}

function closeDrawer() {
  drawerEl.classList.add('hidden');
  document.body.style.overflow = '';
  if (state.lastTrigger) state.lastTrigger.focus();
}

filterButtons.forEach((btn) => btn.addEventListener('click', () => setFilter(btn.dataset.filter)));
drawerClose.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);

drawerRequestBtn.addEventListener('click', () => {
  if (!state.activeCase) return;
  const scopeSelect = document.getElementById('scope-select');
  const notesEl = document.getElementById('brief-notes');
  if (scopeSelect) scopeSelect.value = state.activeCase.pillar;
  if (notesEl) notesEl.value = `Interested in a scope similar to "${state.activeCase.title}".`;
  closeDrawer();
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !drawerEl.classList.contains('hidden')) {
    closeDrawer();
  }
});

const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
mobileBtn?.addEventListener('click', () => {
  const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
  mobileBtn.setAttribute('aria-expanded', String(!expanded));
  mobileNav?.classList.toggle('hidden', expanded);
});

const copyBtn = document.getElementById('copy-gbn-link');
const joinLink = document.getElementById('whatsapp-join-link');
const gbnStatus = document.getElementById('gbn-status');
copyBtn?.addEventListener('click', async () => {
  const url = joinLink?.href || '';
  try {
    await navigator.clipboard.writeText(url);
    if (gbnStatus) gbnStatus.textContent = 'Invite link copied.';
  } catch {
    if (gbnStatus) gbnStatus.textContent = 'Copy failed—use the Join button.';
  }
});

const form = document.getElementById('brief-form');
const formStatus = document.getElementById('form-status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('work-email');
  const scopeInput = document.getElementById('scope-select');
  const notesInput = document.getElementById('brief-notes');
  const errName = document.getElementById('err-full-name');
  const errEmail = document.getElementById('err-work-email');

  const name = nameInput?.value.trim() || '';
  const email = emailInput?.value.trim() || '';
  const scope = scopeInput?.value || 'General Inquiry';
  const notes = notesInput?.value.trim() || '';

  const nameValid = Boolean(name);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  errName?.classList.toggle('hidden', nameValid);
  errEmail?.classList.toggle('hidden', emailValid);
  nameInput?.setAttribute('aria-invalid', String(!nameValid));
  emailInput?.setAttribute('aria-invalid', String(!emailValid));

  if (!nameValid || !emailValid) {
    if (formStatus) formStatus.textContent = 'Fix the highlighted fields.';
    return;
  }

  const subject = encodeURIComponent(`New ${scope} Brief from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nReply Email: ${email}\nPrimary Focus: ${scope}\n\nProject Notes:\n${notes}`
  );

  window.location.href = `mailto:oedohenuniversity@gmail.com?subject=${subject}&body=${body}`;

  if (formStatus) {
    formStatus.textContent = 'Opening your email app addressed to oedohenuniversity@gmail.com...';
  }
  form.reset();
});

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

renderCases();