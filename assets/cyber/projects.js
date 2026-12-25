'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const projects = Array.from(document.querySelectorAll('[data-project]'));
  const choices = Array.from(document.querySelectorAll('.choices a'));
  function selectProject() {
    const key = location.hash.slice(1);
    const current = projects.find(p => p.dataset.project === key) || projects[0];
    projects.forEach(p => { p.hidden = p !== current; });
    choices.forEach(a => {
      if (a.hash === '#' + current.dataset.project) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', selectProject);
  selectProject();

  const headers = byId('header-review');
  const output = document.querySelector('.review');
  const fields = byId('response');
  const log = byId('log-review');
  const logOutput = document.querySelector('.log-output');
  const feedback = document.querySelector('.log-feedback');
  function checkHeaders(event) {
    event?.preventDefault();
    const data = new Map();
    fields.value.split(/\r?\n/).forEach(line => {
      const colon = line.indexOf(':');
      if (colon <= 0) return;
      const name = line.slice(0, colon).trim().toLowerCase();
      const val = line.slice(colon + 1).trim().toLowerCase();
      if (!data.has(name)) data.set(name, []);
      data.get(name).push(val);
    });
    output.replaceChildren();
    if (!data.size) {
      output.textContent = 'Enter one response header per line, with a colon between its name and value.';
      return;
    }
    const checks = [
      ['Strict-Transport-Security', value => {
        const age = value.match(/(?:^|;)\s*max-age\s*=\s*([0-9]+)\s*(?:;|$)/);
        if (!age) return ['Review', 'Look for a numeric max-age in seconds.'];
        return Number(age[1]) === 0 ? ['Review', 'A zero lifetime removes this host’s HSTS policy.'] :
          ['Present', 'The header sets a positive HSTS lifetime for HTTPS responses.'];
      }],
      ['Content-Security-Policy', value => {
        const sources = value.toLowerCase().split(';').map(s => s.trim()).find(s => s.split(/\s+/)[0] === 'frame-ancestors');
        if (!sources) return ['Review', 'This policy has no frame-ancestors directive. The default-src rule does not cover framing.'];
        if (sources === "frame-ancestors 'self'" || sources === "frame-ancestors 'none'") return ['Present', 'This directive limits which sites may embed the page. Other CSP directives need separate review.'];
        return ['Review', 'Review the allowed framing origins against your application’s needs.'];
      }],
      ['X-Content-Type-Options', value => value === 'nosniff' ?
        ['Present', 'The browser is asked to respect the declared MIME type.'] :
        ['Review', 'The expected value is nosniff.']],
      ['Referrer-Policy', value => ['same-origin','no-referrer','strict-origin','strict-origin-when-cross-origin'].includes(value) ?
        ['Present', 'This policy limits referrer details on cross-origin requests.'] :
        ['Review', 'Check how much URL information this policy shares.']]
    ];
    checks.forEach(([name, evaluate]) => {
      const entries = data.get(name.toLowerCase());
      let result;
      if (!entries) result = ['Missing', name === 'Referrer-Policy' ? 'No explicit policy. The browser applies its own default.' : 'This header is absent from the sample.'];
      else if (entries.length > 1) result = ['Review', 'Multiple values found. Review how the browser combines these headers.'];
      else result = evaluate(entries[0]);
      const row = document.createElement('div');
      const heading = document.createElement('strong');
      const status = document.createElement('span');
      const note = document.createElement('p');
      heading.textContent = name;
      status.textContent = result[0];
      status.dataset.result = result[0];
      note.textContent = result[1];
      row.append(heading, status, note);
      output.append(row);
    });
  }
  headers.addEventListener('submit', checkHeaders);
  headers.addEventListener('reset', () => output.replaceChildren());
  fields.addEventListener('input', () => output.replaceChildren());

  const sensitive = new Set(['authorization','proxyauthorization','cookie','setcookie','password','passwd','passphrase','apikey','xapikey','token','accesstoken','refreshtoken','idtoken','secret','clientsecret','session','sessionid','email','emailaddress','phone','phonenumber','creditcard','cardnumber','privatekey','ip','ipaddress','xforwardedfor','otp','pin','auth','authtoken','bearertoken','cvv']);
  function resetOutput() {
    feedback.textContent = '';
    logOutput.textContent = '';
    logOutput.hidden = true;
  }
  function redact(event) {
    event.preventDefault();
    resetOutput();
    let count = 0;
    try {
      const input = JSON.parse(byId('log-data').value);
      if (!input || typeof input !== 'object') throw new Error();
      const result = JSON.stringify(input, (key, value) => {
        const norm = key.toLowerCase().replace(/[^a-z0-9]/g,'');
        if (!sensitive.has(norm)) return value;
        count++;
        return '[REDACTED]';
      }, 2);
      logOutput.textContent = result;
      logOutput.hidden = false;
      feedback.textContent = count ? count + (count === 1 ? ' field masked' : ' fields masked') : 'No matching keys. Review the remaining values manually.';
    } catch {
      feedback.textContent = 'Enter a valid JSON object or array with double-quoted field names.';
    }
  }
  log.addEventListener('submit', redact);
  log.addEventListener('reset', resetOutput);
  byId('log-data').addEventListener('input', resetOutput);
})();
