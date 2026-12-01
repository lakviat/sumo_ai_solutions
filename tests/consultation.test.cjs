const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const frontend = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const backend = fs.readFileSync(path.join(root, 'backend/consultation-handler.gs'), 'utf8');
const visitor = {
  first_name: 'Test', last_name: 'Visitor', email: 'visitor@example.com',
  phone: '+1 555 010 1234', project_description: 'A website inquiry', interest: 'A website'
};

// Exercise the real form submit listener, with network and ad calls replaced.
// Unrelated navigation, video, and scroll initialization are outside this unit.
function formHarness(fetchResponse) {
  const calls = { requests: [], conversions: [], resets: 0 };
  const fields = { ...visitor };
  const listeners = {};
  const classes = new Set();
  const status = {
    textContent: '',
    classList: {
      add: value => classes.add(value),
      remove: (...values) => values.forEach(value => classes.delete(value))
    }
  };
  const button = { textContent: 'Send my request', disabled: false };
  const form = {
    dataset: { endpoint: 'https://example.com/inquiry' },
    querySelector: selector => selector.startsWith('button') ? button : { files: [] },
    addEventListener: (event, listener) => { listeners[event] = listener; },
    reset: () => { calls.resets++; Object.keys(fields).forEach(key => { fields[key] = ''; }); }
  };
  const document = {
    getElementById: id => ({ consultationForm: form, consultationStatus: status }[id] || null),
    querySelectorAll: () => []
  };
  const window = {
    matchMedia: () => ({ matches: false }),
    location: { hostname: 'aqbiconsulting.com', href: 'https://aqbiconsulting.com/#contact' },
    setTimeout, clearTimeout, addEventListener() {},
    gtag: (...args) => calls.conversions.push(args)
  };
  const context = vm.createContext({
    window, document, AbortController,
    FormData: class { get(key) { return fields[key] || ''; } },
    fetch: async (url, options) => {
      calls.requests.push({ url, options });
      return fetchResponse();
    }
  });
  vm.runInContext(frontend.slice(0, frontend.lastIndexOf('  initNavigation();')) + '\n})();', context);
  return {
    calls, fields, status, classes, button,
    submit: () => listeners.submit({ preventDefault() {} })
  };
}

test('confirmed acceptance clears the form and records one conversion', async () => {
  const form = formHarness(() => ({ ok: true, json: async () => ({ success: true }) }));
  await form.submit();
  assert.equal(form.calls.requests.length, 1);
  assert.equal(form.calls.requests[0].options.mode, 'cors');
  const payload = JSON.parse(form.calls.requests[0].options.body);
  assert.equal(payload.fullName, 'Test Visitor');
  assert.equal(payload.phone, visitor.phone);
  assert.equal(payload.source, 'aqbiconsulting.com');
  assert.match(payload.message, /Interested in: A website/);
  assert.equal(form.calls.resets, 1);
  assert.equal(form.calls.conversions.length, 1);
  assert.ok(form.classes.has('is-success'));
  assert.equal(form.button.disabled, false);
});

const failures = [
  ['403 access denial', () => ({ ok: false, json: async () => { throw new SyntaxError('HTML'); } })],
  ['application rejection', () => ({ ok: true, json: async () => ({ success: false, message: 'Email unavailable.' }) })],
  ['opaque response', () => ({ ok: false, type: 'opaque', json: async () => { throw new TypeError('Unreadable'); } })],
  ['unreadable success response', () => ({ ok: true, json: async () => { throw new SyntaxError('HTML'); } })],
  ['network or CORS error', () => { throw new TypeError('Failed to fetch'); }],
  ['timeout', () => { throw Object.assign(new Error('Timed out'), { name: 'AbortError' }); }]
];
for (const [name, response] of failures) {
  test(name + ' preserves details without resending or counting a lead', async () => {
    const form = formHarness(response);
    await form.submit();
    assert.equal(form.calls.requests.length, 1);
    assert.deepEqual(form.fields, visitor);
    assert.equal(form.calls.resets, 0);
    assert.equal(form.calls.conversions.length, 0);
    assert.ok(form.classes.has('is-error'));
    assert.ok(!form.classes.has('is-success'));
    assert.doesNotMatch(form.status.textContent, /Your request was sent/);
    assert.equal(form.button.disabled, false);
    if (name !== 'application rejection') assert.match(form.status.textContent, /couldn't confirm.*WhatsApp/);
  });
}

function handlerHarness(mailError) {
  const emails = [];
  const context = vm.createContext({
    console: { error() {} },
    MailApp: { sendEmail: email => { if (mailError) throw mailError; emails.push(email); } },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: text => ({ setMimeType: () => JSON.parse(text) })
    }
  });
  vm.runInContext(backend, context);
  return { context, emails };
}

const validPayload = {
  firstName: 'Test', lastName: 'Visitor', fullName: 'Test Visitor',
  email: 'visitor@example.com', phone: visitor.phone, message: 'A website inquiry',
  source: 'aqbiconsulting.com', pageUrl: 'https://aqbiconsulting.com/#contact', attachments: []
};
const event = payload => ({ postData: { contents: JSON.stringify(payload) } });

test('public reachability check has no mail or Drive side effects', () => {
  const handler = handlerHarness();
  const result = handler.context.doGet();
  assert.equal(result.service, 'AQBI Consulting inquiries');
  assert.equal(result.version, '2026-12-01');
  assert.match(result.message, /No email has been sent/);
  assert.equal(handler.emails.length, 0);
});

test('valid inquiries go to the owner with visitor reply address and current contact fields', () => {
  const handler = handlerHarness();
  const result = handler.context.doPost(event(validPayload));
  assert.equal(result.success, true);
  assert.equal(handler.emails.length, 1);
  const mail = handler.emails[0];
  assert.equal(mail.to, 'lakviat@gmail.com');
  assert.equal(mail.replyTo, validPayload.email);
  assert.equal(mail.subject, 'New Inquiry: Test Visitor | AQBI Consulting');
  assert.ok(mail.body.includes(visitor.phone));
  assert.ok(mail.htmlBody.includes(visitor.phone));
  assert.ok(mail.body.includes(validPayload.pageUrl));
});

test('mail rejection returns failure instead of confirming acceptance', () => {
  const handler = handlerHarness(new Error('Mail permission denied'));
  const result = handler.context.doPost(event(validPayload));
  assert.equal(result.success, false);
  assert.equal(handler.emails.length, 0);
});

test('missing required contact details never send an inquiry', () => {
  const handler = handlerHarness();
  const result = handler.context.doPost(event({ ...validPayload, email: '' }));
  assert.equal(result.success, false);
  assert.equal(handler.emails.length, 0);
});
