// Mailing-list popup: sends the address to a Google Apps Script web app, which saves it
// and adds it to the Emporium's Shopify customer list as a newsletter subscriber.
// If the script's address is not set, the button stays a plain link to the Emporium.
(function () {
  var opener = document.getElementById('newsletter-open');
  var dialog = document.getElementById('newsletter-dialog');
  if (!opener || !dialog || !dialog.showModal) return;
  var endpoint = dialog.dataset.endpoint;
  if (!endpoint) return;

  var form = document.getElementById('newsletter-form');
  var email = document.getElementById('newsletter-email');
  var status = document.getElementById('newsletter-status');
  var submit = form.querySelector('button[type="submit"]');
  function say(text, state) { status.textContent = text; status.dataset.state = state || ''; }

  opener.addEventListener('click', function (e) {
    e.preventDefault();
    form.hidden = false;
    form.classList.remove('is-done');
    say('');
    dialog.showModal();
    email.focus();
  });
  document.getElementById('newsletter-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!email.checkValidity()) { say('That email address looks wrong.', 'error'); email.focus(); return; }
    submit.disabled = true;
    say('Sending…');
    fetch(endpoint, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.ok) { form.reset(); form.classList.add('is-done'); say('Done. You’ll almost certainly regret this.'); }
        else { say(d.error || 'That did not work. Please try again.', 'error'); }
      })
      .catch(function () { say('That did not send. Please check your connection and try again.', 'error'); })
      .then(function () { submit.disabled = false; });
  });
})();
