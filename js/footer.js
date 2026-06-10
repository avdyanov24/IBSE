/* footer.js — the dark side bars and big wordmark that slide in when you
   scroll down to the footer. Loaded by every page that has a footer. */
(function() {
  const seam = document.querySelector('.footerSeam');
  const wm   = document.querySelector('.footerWordmark');
  if (!seam) return;

  const lb = document.createElement('div');
  const rb = document.createElement('div');
  lb.className = 'footerSideBar footerSideBar--left';
  rb.className = 'footerSideBar footerSideBar--right';
  document.body.appendChild(lb);
  document.body.appendChild(rb);

  let wmTriggered = false;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function(entries) {
      const isIn = entries[0].isIntersecting;
      lb.classList.toggle('active', isIn);
      rb.classList.toggle('active', isIn);
      if (isIn && !wmTriggered) {
        wmTriggered = true;
        if (wm) wm.classList.add('wm-in');
      }
    }, { threshold: 0 }).observe(seam);
  } else {
    lb.classList.add('active');
    rb.classList.add('active');
    if (wm) wm.classList.add('wm-in');
  }
}());

/* ---- newsletter signup ---------------------------------- */
/* When someone enters their email, EmailJS sends them our welcome issue
   (the designed image) right away. The email itself is a template saved
   in the EmailJS dashboard — no server, no database. */
(function() {
  // Our EmailJS account — the public key is meant to be visible in site code
  const EMAILJS_SERVICE  = 'service_v8ylwoi';
  const EMAILJS_TEMPLATE = 'template_iqx7fd4';
  const EMAILJS_KEY      = 'zGJ9yiZqrI4-H3KJP';

  const form = document.querySelector('.footerNewsletterForm');
  if (!form) return;

  const input = form.querySelector('.footerNewsletterInput');

  // status line that appears under the strip after submitting
  const msg = document.createElement('p');
  msg.className = 'footerNewsletterMsg';
  form.insertAdjacentElement('afterend', msg);

  function show(text, ok) {
    msg.textContent = text;
    msg.classList.toggle('ok', !!ok);
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = (input.value || '').trim();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      show('Please enter a valid email address.', false);
      return;
    }

    show('Sending your welcome issue…', true);
    fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id:  EMAILJS_SERVICE,
        template_id: EMAILJS_TEMPLATE,
        user_id:     EMAILJS_KEY,
        template_params: { to_email: email }
      })
    }).then(function(res) {
      if (res.ok) {
        input.value = '';
        show('Sent — check your inbox!', true);
      } else {
        show('Could not send — please try again later.', false);
      }
    }).catch(function() {
      show('Could not send — are you online?', false);
    });
  });
}());
