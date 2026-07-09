/* ============================================================
   CardCraft — app.js
   Business card generator logic
   ============================================================ */

// ─── State ───────────────────────────────────────────────────
const state = {
  name:      '',
  title:     '',
  company:   '',
  email:     '',
  phone:     '',
  website:   '',
  location:  '',
  linkedin:  '',
  twitter:   '',
  github:    '',
  instagram: '',
  avatar:    null,
  template:  'midnight',
  accent:    '#7C3AED',
};

// Default placeholder avatar (inline SVG as data URL)
const DEFAULT_AVATAR = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%231e293b'/%3E%3Ccircle cx='50' cy='36' r='20' fill='%2364748b'/%3E%3Cellipse cx='50' cy='85' rx='34' ry='25' fill='%2364748b'/%3E%3C/svg%3E";

// ─── SVG Icon helpers ─────────────────────────────────────────
const Icons = {
  email:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.06 6.06l1.27-.78a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  website:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  twitter:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  github:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  instagram:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,
};

// ─── Utility: escape HTML ─────────────────────────────────────
function esc(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ─── Utility: short label for social ──────────────────────────
function socialLabel(raw) {
  if (!raw) return '';
  return raw.replace(/^https?:\/\/(www\.)?/i,'').replace(/\/$/, '').substring(0, 25);
}

// ─── Avatar source ─────────────────────────────────────────────
function avatarSrc() {
  return state.avatar || DEFAULT_AVATAR;
}

// ─── Accent helpers ─────────────────────────────────────────────
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
function accentRgba(alpha) {
  return `rgba(${hexToRgb(state.accent)},${alpha})`;
}

// ─── Template Renderers ───────────────────────────────────────

function renderMidnight() {
  const contacts = [];
  if (state.email)   contacts.push([Icons.email,   esc(state.email)]);
  if (state.phone)   contacts.push([Icons.phone,   esc(state.phone)]);
  if (state.website) contacts.push([Icons.website, esc(state.website).replace(/^https?:\/\//,'')]);

  const socials = [];
  if (state.linkedin)  socials.push(Icons.linkedin);
  if (state.twitter)   socials.push(Icons.twitter);
  if (state.github)    socials.push(Icons.github);
  if (state.instagram) socials.push(Icons.instagram);

  return `
    <div class="tpl-midnight" style="width:100%;height:100%;">
      <div class="card-accent-bar" style="background:linear-gradient(180deg,${state.accent},${accentRgba(0.4)})"></div>
      <div class="card-body">
        <img class="card-avatar" src="${avatarSrc()}" alt="avatar" crossorigin="anonymous"/>
        <div class="card-info">
          <div class="card-name">${esc(state.name) || 'Your Name'}</div>
          <div class="card-title">${esc(state.title) || 'Job Title'}</div>
          <div class="card-company">${esc(state.company) || ''}</div>
          <div class="card-divider" style="background:${state.accent};opacity:0.5"></div>
          <div class="card-contacts">
            ${contacts.slice(0,3).map(([icon,val]) => `<div class="card-contact-item">${icon}<span>${val}</span></div>`).join('')}
          </div>
        </div>
        ${socials.length ? `
        <div class="card-socials">
          ${socials.slice(0,4).map(svg => `<div class="card-social-icon" style="border-color:${accentRgba(0.3)}">${svg}</div>`).join('')}
        </div>` : ''}
        ${state.location ? `<div class="card-location">${Icons.location}<span>${esc(state.location)}</span></div>` : ''}
      </div>
    </div>
  `;
}

function renderSolar() {
  const contacts = [];
  if (state.email)   contacts.push([Icons.email,   esc(state.email)]);
  if (state.phone)   contacts.push([Icons.phone,   esc(state.phone)]);
  if (state.website) contacts.push([Icons.website, esc(state.website).replace(/^https?:\/\//,'')]);

  const initials = (state.name || 'YN').split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();

  const socialChips = [];
  if (state.linkedin)  socialChips.push('LinkedIn');
  if (state.twitter)   socialChips.push('X');
  if (state.github)    socialChips.push('GitHub');
  if (state.instagram) socialChips.push('Instagram');

  // Use accent for solar gradient colors — mapping accent to warm override
  const accentSolar = state.accent === '#D97706' || state.accent === '#D97706' ? state.accent : state.accent;

  return `
    <div class="tpl-solar" style="width:100%;height:100%;">
      <div class="solar-left" style="background:linear-gradient(160deg,${state.accent},${accentRgba(0.7)})">
        <img class="card-avatar" src="${avatarSrc()}" alt="avatar" crossorigin="anonymous"/>
        <div class="solar-monogram">${initials}</div>
      </div>
      <div class="solar-right">
        <div>
          <div class="card-name">${esc(state.name) || 'Your Name'}</div>
          <div class="card-title" style="color:${state.accent}">${esc(state.title) || 'Job Title'}</div>
          <div class="card-company">${esc(state.company) || ''}</div>
          <div class="solar-divider" style="background:${state.accent}"></div>
          <div class="card-contacts">
            ${contacts.slice(0,3).map(([icon,val]) => `<div class="card-contact-item">${icon}<span>${val}</span></div>`).join('')}
          </div>
        </div>
        <div>
          <div class="solar-socials">
            ${socialChips.slice(0,3).map(s => `<div class="solar-social-chip" style="background:${accentRgba(0.1)};border-color:${accentRgba(0.3)};color:${state.accent}">${s}</div>`).join('')}
          </div>
        </div>
        ${state.location ? `<div class="card-location">${Icons.location}<span>${esc(state.location)}</span></div>` : ''}
      </div>
    </div>
  `;
}

function renderNeon() {
  const contacts = [];
  if (state.email)   contacts.push([Icons.email,   esc(state.email)]);
  if (state.phone)   contacts.push([Icons.phone,   esc(state.phone)]);
  if (state.website) contacts.push([Icons.website, esc(state.website).replace(/^https?:\/\//,'')]);

  const socialItems = [];
  if (state.linkedin)  socialItems.push(socialLabel(state.linkedin));
  if (state.twitter)   socialItems.push(state.twitter.replace(/^@/,'@'));
  if (state.github)    socialItems.push(socialLabel(state.github));

  return `
    <div class="tpl-neon" style="width:100%;height:100%;--tpl-neon-color:${state.accent}">
      <div class="neon-scan"></div>
      <div class="neon-grid"></div>
      <div class="neon-glow-orb" style="background:radial-gradient(circle,${accentRgba(0.18)},transparent 65%)"></div>
      <div class="neon-body">
        <div class="card-avatar-wrap">
          <img class="card-avatar" src="${avatarSrc()}" alt="avatar" crossorigin="anonymous" style="border-color:${accentRgba(0.5)};box-shadow:0 0 20px ${accentRgba(0.25)},0 0 0 4px ${accentRgba(0.1)}"/>
          <div class="avatar-corner tl"></div>
          <div class="avatar-corner tr"></div>
          <div class="avatar-corner bl"></div>
          <div class="avatar-corner br"></div>
        </div>
        <div class="card-info">
          <div class="card-name">${esc(state.name) || 'YOUR NAME'}</div>
          <div class="card-title" style="color:${state.accent}">${esc(state.title) || 'JOB TITLE'}</div>
          <div class="card-company">${esc(state.company) || ''}</div>
          <div class="card-contacts">
            ${contacts.slice(0,3).map(([icon,val]) => `<div class="card-contact-item">${icon}<span>${val}</span></div>`).join('')}
          </div>
        </div>
      </div>
      <div class="neon-footer" style="border-color:${accentRgba(0.15)}">
        <span class="neon-tag">${esc(state.company) || 'CARDCRAFT'}</span>
        <div class="neon-social-row">
          ${socialItems.slice(0,3).map(s=>`<span class="neon-social-item" style="color:${state.accent}">${esc(s)}</span>`).join('<span style="color:#1f2937;margin:0 2px">·</span>')}
        </div>
      </div>
    </div>
  `;
}

function renderIvory() {
  const contacts = [];
  if (state.email)   contacts.push([Icons.email,   esc(state.email)]);
  if (state.phone)   contacts.push([Icons.phone,   esc(state.phone)]);
  if (state.website) contacts.push([Icons.website, esc(state.website).replace(/^https?:\/\//,'')]);

  const initials = (state.name || 'YN').split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();

  const socialItems = [];
  if (state.linkedin)  socialItems.push(['LinkedIn', socialLabel(state.linkedin)]);
  if (state.twitter)   socialItems.push(['X/Twitter', state.twitter]);
  if (state.github)    socialItems.push(['GitHub', socialLabel(state.github)]);
  if (state.instagram) socialItems.push(['Instagram', state.instagram]);

  return `
    <div class="tpl-ivory" style="width:100%;height:100%">
      <div class="ivory-left" style="background:${state.accent}"></div>
      <div class="ivory-inner">
        <div class="ivory-main">
          <img class="card-avatar" src="${avatarSrc()}" alt="avatar" crossorigin="anonymous" style="border-color:#e8dcc8"/>
        </div>
        <div style="flex:2">
          <div class="card-name">${esc(state.name) || 'Your Name'}</div>
          <div class="card-title" style="color:${state.accent}">${esc(state.title) || 'Job Title'}</div>
          <div class="card-company">${esc(state.company) || ''}</div>
          <div class="ivory-rule" style="background:${state.accent}"></div>
          <div class="card-contacts">
            ${contacts.slice(0,3).map(([icon,val]) => `<div class="card-contact-item" style="--tpl-accent-solid:${state.accent}">${icon}<span>${val}</span></div>`).join('')}
          </div>
        </div>
        <div class="ivory-side">
          <div class="ivory-monogram" style="color:${state.accent}">${initials}</div>
          <div class="ivory-socials">
            ${socialItems.slice(0,4).map(([net,val])=>`<div class="ivory-social-item"><strong style="color:${state.accent};font-size:0.58rem">${net}</strong><br>${esc(val)}</div>`).join('')}
          </div>
        </div>
        ${state.location ? `<div class="card-location">${Icons.location}<span>${esc(state.location)}</span></div>` : ''}
      </div>
    </div>
  `;
}

const TEMPLATES = {
  midnight: renderMidnight,
  solar:    renderSolar,
  neon:     renderNeon,
  ivory:    renderIvory,
};

// ─── Render Card ──────────────────────────────────────────────
function renderCard() {
  const card = document.getElementById('businessCard');
  if (!card) return;
  const render = TEMPLATES[state.template] || renderMidnight;
  card.innerHTML = render();
  // Re-apply size
  card.style.width  = '';
  card.style.height = '';
}

// ─── Bind Inputs ─────────────────────────────────────────────
function bindInputs() {
  const map = {
    inputName:      'name',
    inputTitle:     'title',
    inputCompany:   'company',
    inputEmail:     'email',
    inputPhone:     'phone',
    inputWebsite:   'website',
    inputLocation:  'location',
    inputLinkedIn:  'linkedin',
    inputTwitter:   'twitter',
    inputGitHub:    'github',
    inputInstagram: 'instagram',
  };
  for (const [id, key] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        state[key] = el.value.trim();
        renderCard();
      });
    }
  }
}

// ─── Template Tabs ────────────────────────────────────────────
function bindTemplateTabs() {
  document.querySelectorAll('.template-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.template-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.template = btn.dataset.template;
      const card = document.getElementById('businessCard');
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        renderCard();
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        card.style.opacity = '1';
        card.style.transform = '';
        setTimeout(() => { card.style.transition = ''; }, 350);
      }, 180);
    });
  });
}

// ─── Color Swatches ──────────────────────────────────────────
function bindColorPicker() {
  document.querySelectorAll('.color-swatch').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.accent = btn.dataset.color;
      document.getElementById('customColor').value = state.accent;
      renderCard();
    });
  });
  const customInput = document.getElementById('customColor');
  customInput.addEventListener('input', () => {
    document.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('active'));
    state.accent = customInput.value;
    renderCard();
  });
}

// ─── Avatar Upload ────────────────────────────────────────────
function bindAvatarUpload() {
  const input = document.getElementById('avatarInput');
  input.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      state.avatar = ev.target.result;
      document.getElementById('avatarPreview').src = state.avatar;
      renderCard();
    };
    reader.readAsDataURL(file);
  });
}

// ─── Toast ───────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => { toast.className = 'toast'; }, 3000);
}

// ─── Wait for images ─────────────────────────────────────────
function waitForImages(container) {
  const imgs = container.querySelectorAll('img');
  const proms = Array.from(imgs).map(img => {
    if (img.complete && img.naturalHeight !== 0) return Promise.resolve();
    return new Promise(res => {
      img.onload = res;
      img.onerror = res;
    });
  });
  return Promise.all(proms);
}

// ─── Capture card as canvas ───────────────────────────────────
async function captureCard(scale = 3) {
  const card = document.getElementById('businessCard');
  await waitForImages(card);

  // Temporarily remove hover transform for clean capture
  const prevTransform = card.style.transform;
  const prevTransition = card.style.transition;
  card.style.transform = 'none';
  card.style.transition = 'none';

  const canvas = await html2canvas(card, {
    scale,
    useCORS: true,
    allowTaint: false,
    backgroundColor: null,
    logging: false,
    imageTimeout: 15000,
  });

  card.style.transform = prevTransform;
  card.style.transition = prevTransition;
  return canvas;
}

// ─── Download ─────────────────────────────────────────────────
async function downloadCard(format) {
  const btnId = format === 'png' ? 'btnDownloadPNG' : 'btnDownloadPDF';
  const btn = document.getElementById(btnId);

  // Disable + show spinner
  btn.disabled = true;
  const originalContent = btn.innerHTML;
  btn.innerHTML = '<div class="spinner"></div> Generating…';

  try {
    const canvas = await captureCard(3);
    const filename = (state.name || 'business-card').replace(/[^a-z0-9]/gi,'_').toLowerCase();

    if (format === 'png') {
      const link = document.createElement('a');
      link.download = `${filename}_card.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('✓ PNG downloaded successfully!');

    } else if (format === 'pdf') {
      const { jsPDF } = window.jspdf;
      // Standard credit card ratio: 85.6mm × 54mm (3.375" × 2.125")
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [85.6, 54],
      });
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, 85.6, 54, '', 'FAST');
      pdf.save(`${filename}_card.pdf`);
      showToast('✓ PDF downloaded successfully!');
    }
  } catch (err) {
    console.error('Download error:', err);
    showToast('✗ Failed to generate. Please try again.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = originalContent;
  }
}

// ─── Seed demo data ──────────────────────────────────────────
function seedDemo() {
  const demos = {
    inputName:      'Alex Johnson',
    inputTitle:     'Senior Product Designer',
    inputCompany:   'PixelForge Studio',
    inputEmail:     'alex@pixelforge.io',
    inputPhone:     '+1 (415) 555-0192',
    inputWebsite:   'https://alexjohnson.design',
    inputLocation:  'San Francisco, CA',
    inputLinkedIn:  'linkedin.com/in/alexjohnson',
    inputTwitter:   '@alexjdesign',
    inputGitHub:    'github.com/alexjohnson',
    inputInstagram: '@alexj.design',
  };
  for (const [id, val] of Object.entries(demos)) {
    const el = document.getElementById(id);
    if (el) {
      el.value = val;
      const key = {
        inputName:'name',inputTitle:'title',inputCompany:'company',
        inputEmail:'email',inputPhone:'phone',inputWebsite:'website',
        inputLocation:'location',inputLinkedIn:'linkedin',
        inputTwitter:'twitter',inputGitHub:'github',inputInstagram:'instagram',
      }[id];
      if (key) state[key] = val;
    }
  }
}

// ─── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  bindInputs();
  bindTemplateTabs();
  bindColorPicker();
  bindAvatarUpload();
  seedDemo();
  renderCard();
});
