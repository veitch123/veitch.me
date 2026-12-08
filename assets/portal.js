// Customer Remediation Portal: sends the form to a Google Apps Script web app,
// which checks the password and adds a row to the Google Sheet.
(function () {
  var form = document.getElementById('portal-form');
  if (!form) return;
  var status = document.getElementById('portal-status');
  var button = form.querySelector('button[type="submit"]');
  function say(text, state) { status.textContent = text; status.dataset.state = state || ''; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var endpoint = form.dataset.endpoint;
    if (!endpoint) { say('This form is not switched on yet.', 'error'); return; }
    button.disabled = true;
    say('Sending…');
    fetch(endpoint, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.ok) { form.reset(); say('Thank you. Received.'); }
        else { say(d.error || 'That did not work. Please try again.', 'error'); }
      })
      .catch(function () { say('That did not send. Please check your connection and try again.', 'error'); })
      .then(function () { button.disabled = false; });
  });
})();
