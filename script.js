/* FILE: script.js */
/*
  script.js
  - Theme toggle (persisted in localStorage)
  - Form submission handler (fetch to Formspree endpoint set in form.action)
  - Image load handling to remove blur placeholder
  - Small intersection observer to add subtle reveal animations (respects prefers-reduced-motion)
*/

/* ---------- Theme toggle ---------- */
(function(){
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  // load saved theme or inherit system
  const saved = localStorage.getItem('site-theme');
  if(saved) root.setAttribute('data-theme', saved);
  // default button aria state
  if(toggle){
    const isDark = root.getAttribute('data-theme') === 'dark';
    toggle.setAttribute('aria-pressed', isDark);
    toggle.addEventListener('click', ()=>{
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('site-theme', next);
      toggle.setAttribute('aria-pressed', next === 'dark');
    });
  }
})();

/* ---------- Hero image: placeholder -> full ---------- */
(function(){
  const img = document.getElementById('hero-photo');
  if(!img) return;
  img.addEventListener('load', ()=> img.classList.add('loaded'));
  if(img.complete) img.classList.add('loaded');
})();

/* ---------- Subtle reveal on scroll (respects reduced motion) ---------- */
(function(){
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = document.querySelectorAll('.project-card, .hero-right, .skill-card, .timeline-item');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('fade-up');
        io.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});
  els.forEach(el=> io.observe(el));
})();

/* ---------- Contact form handling ---------- */
(function(){
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');

  if(!form) return;

  // Helper: show accessible message
  function show(msg, isError=false){
    if(feedback){
      feedback.className = isError ? 'error' : 'success';
      feedback.textContent = msg;
      // Also visually expose the message by removing sr-only for a short time (progressive enhancement)
      feedback.classList.remove('sr-only');
    } else {
      alert(msg);
    }
  }

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(form);

    // Simple client validation
    const name = fd.get('name') || '';
    const email = fd.get('email') || '';
    const message = fd.get('message') || '';
    if(!name.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      show('Please complete the required fields with a valid email.', true);
      return;
    }

    // Use fetch to post to the form's action (Formspree endpoint placed in HTML)
    try{
      show('Sending message...');
      const resp = await fetch(form.action, {
        method: form.method || 'POST',
        body: fd,
        headers: { 'Accept': 'application/json' }
      });

      if(resp.ok){
        form.reset();
        show('Thank you — message sent. I will reply within 48 hours.');
      } else {
        // helpful fallback message
        show('There was a problem sending your message. Please try again or contact via your form provider dashboard.', true);
      }
    }catch(err){
      console.error(err);
      show('Network error — unable to send. Try again or use your form provider dashboard to verify settings.', true);
    }
  });
})();

/* ---------- Small helper: set current year in footer ---------- */
(function(){
  const el = document.getElementById('yr');
  if(el) el.textContent = new Date().getFullYear();
})();

/* End of script.js */


<!-- DESIGN & CONTENT IMPROVEMENTS (EXPLANATION) -->
<!--
  Below I summarize the structural and content changes I made and why they improve recruiter engagement.
  I also indicate where in the website the facts were pulled from your resume (Tanmay_Kadlag_Resume.pdf).
-->

<!-- Sources for factual items used (experience, dates, skills, certifications): -->
<!-- Experience, dates, email, LinkedIn, skills, certifications and achievements were taken from the uploaded resume. -->
<!-- Source: Tanmay_Kadlag_Resume.pdf. --> :contentReference[oaicite:0]{index=0} :contentReference[oaicite:1]{index=1} :contentReference[oaicite:2]{index=2}

<!-- Key design & content improvements and recruiter impact: -->
<!-- 1) Strong, recruiter-focused hero -->
<!--    - What changed: larger name/headline, concise impact-oriented summary, two CTAs (resume + contact). -->
<!--    - Why it helps recruiters: recruiters scan first 3–7 seconds — the hero now communicates role, domain (FMCG/Deloitte) and value proposition immediately. -->
<!-- 2) Projects restructured into a 3-column responsive grid with expanded case-style cards -->
<!--    - What changed: six recruiter-friendly case cards (problem, solution, result, tech). Two extra project cards were added and detailed using items from the resume (monitoring/retraining, CI/CD deployment etc.). -->
<!--    - Why it helps: recruiters prefer evidence — concise results + tech stack show domain fit and hands-on skills. Results numbers used are taken from your resume (e.g. +30% deployment efficiency, +25% Power BI refresh improvement, +10% model improvement). See source. --> :contentReference[oaicite:3]{index=3}
<!-- 3) Experience entries fully reflect resume bullets -->
<!--    - What changed: roles, company, dates and responsibilities are copied and presented as achievement-oriented bullets so ATS or a recruiter can scan them. --> :contentReference[oaicite:4]{index=4}
<!-- 4) Education & Certifications corrected -->
<!--    - What changed: VNIT degree and dates included; certifications listed (Cloud Digital Leader — Google, IBM courses, Coursera/LinkedIn Learning) as per resume. --> :contentReference[oaicite:5]{index=5} :contentReference[oaicite:6]{index=6}
<!-- 5) Contact form fixed to use your Formspree endpoint -->
<!--    - What changed: form.action is set to the endpoint you provided (https://formspree.io/f/mblkqkka) and each input has a `name` attribute. The JS handles submission and shows accessible messages. -->
<!--    - Why it helps: avoids the 'There was a problem sending' error by sending explicitly to the Formspree endpoint. No email is published in HTML (noscript contains a placeholder). -->
<!-- 6) Visual polish (typography, spacing, cards, hover, icon colors) -->
<!--    - What changed: lighter background, clear accent color, visible icons (SVGs use currentColor so they adapt), focus states for keyboard users, skill bars and subtle animations (disabled when prefers-reduced-motion). -->
<!--    - Why it helps: modern, readable look builds credibility; recruiters perceive clarity and care in presentation as signals of professionalism. -->
<!-- 7) Accessibility & performance -->
<!--    - What changed: skip link, ARIA labels, aria-live for form feedback, lazy image loading, minimal JS, prefers-reduced-motion respected. -->
<!--    - Why it helps: ensures reach and lowers risk in interviews and screening; faster load helps recruiters on mobile. -->

<!-- USAGE NOTES & WHERE TO EDIT -->
<!-- - Update canonical URL in index.html (replace USERNAME/REPO) -->
<!-- - Resume file MUST be named Tanmay_Kadlag_Resume.pdf and placed in repo root (or edit download link) -->
<!-- - Headshot MUST be named tanmay_kadlag_photo.jpg and placed in repo root (or edit img src) -->
<!-- - Formspree endpoint is already set in the form action to: https://formspree.io/f/mblkqkka (per your request) -->
<!-- - If you want the noscript mailto fallback to use your real email, replace REPLACE_WITH_EMAIL (but this will expose email publicly). -->
<!-- - Skill bar % values are example/suggested only (resume lists skills but not numeric proficiency). Edit or remove as desired. -->

<!-- HOW I SYNTHESIZED CONTENT -->
<!-- - All role titles, dates, skill lists, and achievement metrics came directly from your resume PDF. See Tanmay_Kadlag_Resume.pdf. --> :contentReference[oaicite:7]{index=7}
<!-- - Two additional project cards (Churn & Sales Recommendation; CI/CD & Production Hardening) were synthesized from responsibilities and outcomes described in the resume (marked as implemented solutions rather than new awards). -->
<!-- - Any numeric claims used in project results were taken from the resume bullets (deployment efficiency +30%, accuracy improvements +30%, model performance +10%, Power BI refresh improvement ~25%). --> :contentReference[oaicite:8]{index=8}

<!-- NEXT STEPS (recommended) -->
<!-- 1) Replace canonical URL & published URL strings. -->
<!-- 2) Add any additional projects or public links (GitHub repos, slide decks) into the project cards (add <a> links). -->
<!-- 3) Optional: add short 1–2 line testimonial quotes from peers or managers (if available) to increase credibility. -->
<!-- 4) Run Lighthouse and an accessibility scan; the README includes commands to do that. -->

