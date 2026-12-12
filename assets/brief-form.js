/* Contact "brief" form — shared by all static pages (cases.html, cases/*.html).
   index.html has the same logic inside its React <Contact> component — keep both in sync.
   Sends to Google Apps Script (workspace/google-apps-script/brief-to-sheet.gs):
   each brief is added to the "Briefs" Google Sheet + emailed to iana6035@gmail.com.
   text/plain body = no CORS preflight (Apps Script can't answer one). */
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwibw1wvZ8Rzuyqv_veOduloSLFrVit9ar8qACSUvQ2q4ntVSOHVqoZ-ekhvLWuoHzY/exec';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  document.querySelectorAll('form[data-brief]').forEach(init);

  function init(form) {
    var status = form.querySelector('[data-brief-status]');
    var btn = form.querySelector('.btn--send');
    var btnLabel = btn.querySelector('span');
    var btnArr = btn.querySelector('.arr');
    var errBox = form.querySelector('[data-brief-error]');
    var hp = form.querySelector('input[name="_honey"]');
    var name = form.querySelector('[name="name"]');
    var email = form.querySelector('[name="email"]');
    var msg = form.querySelector('[name="message"]');
    var sel = { project: '', budget: '' };
    var resetTimer;

    // chips: single choice per group
    form.querySelectorAll('.chips[data-group]').forEach(function (group) {
      group.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () {
          group.querySelectorAll('button').forEach(function (x) {
            x.classList.remove('chip--on');
            x.setAttribute('aria-pressed', 'false');
          });
          b.classList.add('chip--on');
          b.setAttribute('aria-pressed', 'true');
          sel[group.dataset.group] = b.dataset.val;
          progress();
        });
      });
    });

    [name, email, msg].forEach(function (el) {
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') === 'true') check(el);
        progress();
      });
      el.addEventListener('focus', function () { el.closest('.field').classList.add('field--focus'); });
      el.addEventListener('blur', function () { el.closest('.field').classList.remove('field--focus'); });
    });

    function setErr(el, text) {
      var wrap = el.closest('.field');
      var p = wrap.querySelector('.field__err');
      wrap.classList.toggle('field--error', !!text);
      if (text) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      p.textContent = text || '';
      p.hidden = !text;
    }

    function check(el) {
      var v = el.value.trim();
      if (el === name) { setErr(el, v ? '' : 'Please add your name'); return !!v; }
      if (el === email) {
        if (!v) { setErr(el, 'Please add your email'); return false; }
        if (!EMAIL_RE.test(v)) { setErr(el, "This email doesn't look right"); return false; }
        setErr(el, ''); return true;
      }
      return true;
    }

    function progress() {
      var n = [name.value.trim(), email.value.trim(), sel.project, sel.budget, msg.value.trim()]
        .filter(Boolean).length;
      status.textContent = '0' + n + ' / 05';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errBox.hidden = true;
      var okName = check(name), okEmail = check(email);
      if (!okName || !okEmail) { (okName ? email : name).focus(); return; }
      if (hp && hp.value) { done(); return; } // bot

      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btnLabel.textContent = 'Sending…';

      var ctrl = new AbortController();
      var abortTimer = setTimeout(function () { ctrl.abort(); }, 20000);
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        signal: ctrl.signal,
        body: JSON.stringify({
          name: name.value.trim(),
          email: email.value.trim(),
          project: sel.project || '—',
          budget: sel.budget || '—',
          message: msg.value.trim() || '—',
          page: location.href
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (String(data.success) !== 'true') throw new Error(data.message || 'failed');
          done();
        })
        .catch(function () {
          btnLabel.textContent = 'Send the brief';
          errBox.hidden = false;
        })
        .finally(function () {
          clearTimeout(abortTimer);
          btn.disabled = false;
          btn.removeAttribute('aria-busy');
        });
    });

    function done() {
      form.reset();
      sel.project = sel.budget = '';
      form.querySelectorAll('.chip--on').forEach(function (b) {
        b.classList.remove('chip--on');
        b.setAttribute('aria-pressed', 'false');
      });
      status.textContent = '✓ SENT';
      btnLabel.textContent = 'Thanks — talk soon';
      btnArr.textContent = '✓';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        btnLabel.textContent = 'Send the brief';
        btnArr.textContent = '→';
        progress();
      }, 6000);
    }
  }
})();
