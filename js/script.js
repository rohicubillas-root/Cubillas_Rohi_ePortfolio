document.addEventListener('DOMContentLoaded', () => {
  const ld = document.getElementById('loadingOverlay'), err = document.getElementById('errorMessage');
  fetch('data/portfolio.json')
    .then(r => { if (!r.ok) throw new Error('HTTP'); return r.json(); })
    .then(d => {
      if (ld) { ld.style.opacity = '0'; setTimeout(() => ld.style.display = 'none', 300); }
      render(d); init(d);
    })
    .catch(e => { console.error(e); if (ld) ld.style.display = 'none'; if (err) err.style.display = 'block'; });
});

function render(d) {
  const p = d.personalInfo;
  document.getElementById('heroContent').innerHTML = `
    <p class="hero-greeting">${p.greeting}</p><h1 class="hero-name">${p.fullName}</h1><h2 class="hero-title">${p.title}</h2>
    <p class="hero-description">${p.tagline}</p>
    <div class="hero-cta"><a href="#projects" class="btn btn-primary">View My Work</a><a href="#contact" class="btn btn-secondary">Contact Me</a></div>
    <div class="hero-socials">${d.socialLinks.map(s => `<a href="${s.url}" class="social-link" aria-label="${s.ariaLabel}" target="_blank" rel="noopener noreferrer">${s.name}</a>`).join('')}</div>
  `;
  document.getElementById('heroImage').innerHTML = `<img src="${p.profileImage}" alt="Profile photo of ${p.fullName}" />`;

  document.getElementById('aboutHeader').innerHTML = `<p class="section-subtitle">${d.about.motto}</p>`;
  document.getElementById('aboutText').innerHTML = `
    ${d.about.paragraphs.map(par => `<p>${par}</p>`).join('')}
    <div class="about-info">${d.about.details.map(x => `<div class="info-item"><span class="info-label">${x.label}</span><span class="info-value">${x.value}</span></div>`).join('')}</div>
    <a href="${p.cvLink}" class="btn btn-primary" download target="_blank" rel="noopener noreferrer">Download CV</a>
  `;

  document.getElementById('skillsContent').innerHTML = d.skills.map(c => `
    <div class="skills-category"><h3 class="category-title">${c.category}</h3>
      <div class="skills-grid">${c.items.map(i => `<div class="skill-card"><img src="${i.icon}" alt="${i.alt}" class="skill-icon" /><span class="skill-name">${i.name}</span></div>`).join('')}</div>
    </div>
  `).join('');

  document.getElementById('projectsGrid').innerHTML = d.projects.map(pr => `
    <article class="project-card" data-category="${pr.category}">
      <div class="project-image"><img src="${pr.image}" alt="${pr.title}" />
        <div class="project-overlay">${pr.link ? `<a href="${pr.link}" class="overlay-link" target="_blank" rel="noopener noreferrer">View</a>` : ''}</div>
      </div>
      <div class="project-info"><h3 class="project-title">${pr.title}</h3><p class="project-description">${pr.description}</p>
        <div class="project-tags">${pr.technologies.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </article>
  `).join('');

  document.getElementById('workTimeline').innerHTML = d.experience.map(x => `
    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-body">
      <span class="timeline-date">${x.date}</span><h3 class="timeline-role">${x.role}</h3><h4 class="timeline-company">${x.company}</h4>
      <p class="timeline-desc">${x.description.map(dt => `• ${dt}<br>`).join('')}</p>
    </div></div>
  `).join('');

  document.getElementById('educationTimeline').innerHTML = d.education.map(ed => `
    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-body">
      <span class="timeline-date">${ed.dates}</span><h3 class="timeline-role">${ed.degree}</h3><h4 class="timeline-company">${ed.institution}</h4>
      <p class="timeline-desc">${ed.description}</p>
    </div></div>
  `).join('');

  document.getElementById('certificationsGrid').innerHTML = d.certifications.map(ct => `
    <div class="cert-card"><img src="${ct.image}" alt="${ct.alt}" class="cert-image" />
      <div class="cert-info"><h3 class="cert-title">${ct.title}</h3><p class="cert-issuer">${ct.issuer}</p><span class="cert-date">${ct.date}</span></div>
    </div>
  `).join('');

  document.getElementById('contactInfo').innerHTML = `
    <div class="contact-item"><span class="contact-icon" aria-hidden="true">📍</span><div><h4>Location</h4><p>${d.contact.location}</p></div></div>
    <div class="contact-item"><span class="contact-icon" aria-hidden="true">📧</span><div><h4>Email</h4><p><a href="mailto:${d.contact.email}">${d.contact.email}</a></p></div></div>
    <div class="contact-item"><span class="contact-icon" aria-hidden="true">📱</span><div><h4>Phone</h4><p><a href="tel:${d.contact.phone.replace(/[^+\d]/g, '')}">${d.contact.phone}</a></p></div></div>
    <div class="contact-socials">${d.socialLinks.map(s => `<a href="${s.url}" class="social-btn" aria-label="${s.ariaLabel}" target="_blank" rel="noopener noreferrer">${s.name}</a>`).join('')}</div>
  `;

  document.getElementById('footerContent').innerHTML = `
    <p class="footer-logo">${d.footer.name}</p><p class="footer-tagline">${d.footer.tagline}</p>
    <ul class="footer-nav"><li><a href="#home">Home</a></li><li><a href="#about">About</a></li><li><a href="#skills">Skills</a></li><li><a href="#projects">Projects</a></li><li><a href="#contact">Contact</a></li></ul>
    <div class="footer-socials">${d.socialLinks.map(s => `<a href="${s.url}" aria-label="${s.ariaLabel}" target="_blank" rel="noopener noreferrer">${s.name}</a>`).join('')}</div>
  `;

  const cy = document.getElementById('currentYear');
  if (cy) cy.innerText = new Date().getFullYear();
}


function init(d) {
  const ham = document.querySelector('.hamburger'), nav = document.querySelector('.nav-links'), items = document.querySelectorAll('.nav-link');
  if (ham && nav) {
    ham.addEventListener('click', () => { ham.classList.toggle('active'); nav.classList.toggle('active'); document.body.classList.toggle('no-scroll'); });
    items.forEach(i => i.addEventListener('click', () => { ham.classList.remove('active'); nav.classList.remove('active'); document.body.classList.remove('no-scroll'); }));
  }

  const hdr = document.getElementById('header'), topBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 50);
    if (topBtn) topBtn.classList.toggle('visible', window.scrollY > 400);
    highlight();
  });

  if (topBtn) topBtn.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  const secs = document.querySelectorAll('section[id]');
  function highlight() {
    const pos = window.scrollY + 200;
    secs.forEach(s => {
      const top = s.offsetTop, h = s.offsetHeight, id = s.getAttribute('id');
      const lk = document.querySelector(`.nav-link[href="#${id}"]`);
      if (lk && pos >= top && pos < top + h) { items.forEach(i => i.classList.remove('active')); lk.classList.add('active'); }
    });
  }

  document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    b.classList.add('active');
    const tc = document.getElementById(`tab-${b.getAttribute('data-tab')}`);
    if (tc) tc.classList.add('active');
  }));

  document.querySelectorAll('.filter-btn').forEach(fb => fb.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('active')); fb.classList.add('active');
    const fl = fb.getAttribute('data-filter');
    document.querySelectorAll('.project-card').forEach(card => {
      card.style.display = (fl === 'all' || card.getAttribute('data-category') === fl) ? 'flex' : 'none';
    });
  }));

  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name'), btn = form.querySelector('button[type="submit"]'), orig = btn ? btn.innerText : 'Send';
      if (btn) { btn.innerText = 'Sending...'; btn.disabled = true; }
      setTimeout(() => {
        alert(`Thank you, ${name ? name.value : 'there'}! Your message has been sent successfully.`);
        form.reset();
        if (btn) { btn.innerText = orig; btn.disabled = false; }
      }, 800);
    });
  }
}
