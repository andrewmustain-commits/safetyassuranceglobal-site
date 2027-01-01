import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Execute the shipped client code with an isolated DOM and transport. No live
// endpoints, CAPTCHA services, mail clients or mailboxes are used by these cases.
const intakeSource = fs.readFileSync('public/scripts/intake-form.js', 'utf8');
const prefillSource = fs.readFileSync('public/scripts/proposal-prefill.js', 'utf8');
const flush = async () => { for (let i = 0; i < 12; i += 1) await Promise.resolve(); };

class Element {
  constructor() { this.dataset = {}; this.textContent = ''; this.hidden = true; }
  classList = { remove() {}, add() {} };
}
class Input extends Element {
  value = '';
  count = new Element();
  attributes = {};
  addEventListener() {}
  setCustomValidity(message) { this.validationMessage = message; }
  setAttribute(name, value) { this.attributes[name] = value; }
  closest() { return { querySelector: () => this.count }; }
}
class TextArea extends Input {}
class Select extends Input { options = [{ value: 'Maritime' }]; }
class Button extends Element { disabled = false; }
class Form extends Element {
  handlers = {};
  status = new Element();
  button = new Button();
  container = new Element();
  fields = new Map();
  elements = { namedItem: (name) => this.fields.get(name) };
  querySelector(selector) {
    if (selector === '[data-form-status]' || selector === '[data-prefill-status]') return this.status;
    if (selector === 'button[type="submit"]') return this.button;
    if (selector === '[data-turnstile-container]') return this.container;
    return null;
  }
  querySelectorAll() { return [...this.fields.values()].filter((field) => field.dataset.maxLength); }
  addEventListener(name, callback) { this.handlers[name] = callback; }
  formType = 'proposal';
  getAttribute(name) { return name === 'data-form-type' ? this.formType : null; }
  checkValidity() { return true; }
  reset() { for (const field of this.fields.values()) field.value = ''; }
}

const types = { HTMLElement: Element, HTMLFormElement: Form, HTMLInputElement: Input, HTMLTextAreaElement: TextArea, HTMLSelectElement: Select, HTMLButtonElement: Button };
function runtime({ delivery = true, pendingConfig = false, preloadedTurnstile = true, success = false, formType = 'proposal', limitedFields = [] } = {}) {
  const form = new Form();
  form.formType = formType;
  for (const name of limitedFields) {
    const field = new TextArea();
    field.name = name;
    field.dataset.maxLength = '3000';
    field.value = 'Authorized isolated delivery fixture';
    form.fields.set(name, field);
  }
  const timers = new Map();
  const requests = [];
  const events = [];
  let timerId = 0;
  let widget;
  const window = {
    setTimeout(callback) { const id = ++timerId; timers.set(id, callback); return id; },
    clearTimeout(id) { timers.delete(id); },
    ...(preloadedTurnstile ? { turnstile: { render(_container, options) { widget = options; } } } : {})
  };
  const document = {
    querySelectorAll: () => [form],
    createElement: () => new Element(),
    head: { appendChild() {} },
    dispatchEvent(event) { events.push(event.detail.name); }
  };
  const fetch = (url, options) => {
    requests.push({ url, method: options.method });
    if (options.method === 'POST') {
      assert.equal(success, true, 'POSTs are permitted only in the isolated success fixture.');
      return Promise.resolve({ ok: true, json: async () => ({ ok: true }) });
    }
    assert.equal(options.method, 'GET');
    if (pendingConfig) return new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(new Error('aborted'))));
    return Promise.resolve({ ok: true, json: async () => ({ ok: true, delivery: { configured: delivery }, turnstile: { enabled: true, siteKey: 'local-fixture' } }) });
  };
  class FixtureFormData {
    constructor(target) { this.values = new Map([...target.fields].map(([name, field]) => [name, field.value])); }
    entries() { return this.values.entries(); }
    get(name) { return this.values.get(name); }
  }
  class FixtureEvent { constructor(_name, options) { this.detail = options.detail; } }
  vm.runInNewContext(intakeSource, { ...types, window, document, fetch, AbortController, console, FormData: FixtureFormData, CustomEvent: FixtureEvent, navigator: { userAgent: 'isolated-fixture' } });
  return { form, requests, timers, events, get widget() { return widget; } };
}

const ready = runtime();
await flush();
assert.equal(ready.form.button.disabled, false);
assert.match(ready.form.status.textContent, /Complete spam verification/);
assert.doesNotMatch(ready.form.status.textContent, /Checking secure inquiry/);
await ready.form.handlers.submit({ preventDefault() {} });
assert.equal(ready.requests.length, 1, 'A missing token must never produce a POST.');
assert.match(ready.form.status.textContent, /complete the spam verification/);

ready.widget.callback('local-token');
assert.match(ready.form.status.textContent, /verification complete/);
ready.widget['expired-callback']();
assert.equal(ready.form.dataset.turnstileToken, '');
assert.match(ready.form.status.textContent, /expired/);
ready.widget['error-callback']();
assert.match(ready.form.status.textContent, /could not be completed/);

const unavailable = runtime({ delivery: false });
await flush();
assert.equal(unavailable.form.dataset.deliveryConfigured, 'false');
assert.equal(unavailable.form.button.disabled, false);
assert.match(unavailable.form.status.textContent, /email draft/);

const configTimeout = runtime({ pendingConfig: true });
assert.equal(configTimeout.form.button.disabled, true);
for (const callback of [...configTimeout.timers.values()]) callback();
await flush();
assert.equal(configTimeout.form.dataset.deliveryConfigured, 'false');
assert.equal(configTimeout.form.button.disabled, false);
assert.match(configTimeout.form.status.textContent, /Online delivery could not be verified/);

const scriptTimeout = runtime({ preloadedTurnstile: false });
await flush();
for (const callback of [...scriptTimeout.timers.values()]) callback();
await flush();
assert.equal(scriptTimeout.form.dataset.deliveryConfigured, 'false');
assert.equal(scriptTimeout.form.button.disabled, false);
assert.match(scriptTimeout.form.status.textContent, /email draft/);

// The real January 1 browser tests exposed stale counts after a successful
// form reset. Exercise both shipped success paths with a stubbed response.
for (const [formType, limitedFields] of [['contact', ['message']], ['proposal', ['briefScope', 'procurementContext']]]) {
  const accepted = runtime({ success: true, formType, limitedFields });
  await flush();
  for (const field of accepted.form.fields.values()) assert.notEqual(field.count.textContent, '0');
  accepted.widget.callback('isolated-token');
  await accepted.form.handlers.submit({ preventDefault() {} });
  assert.equal(accepted.requests.filter((request) => request.method === 'POST').length, 1);
  assert.match(accepted.form.status.textContent, /Submission received/);
  for (const field of accepted.form.fields.values()) {
    assert.equal(field.value, '');
    assert.equal(field.count.textContent, '0', 'A cleared field must announce zero characters after acceptance.');
    assert.equal(field.attributes['aria-invalid'], 'false');
  }
  assert.equal(accepted.form.dataset.turnstileToken, '');
  assert.equal(accepted.form.button.disabled, false);
  assert.equal(accepted.events.at(-1), formType === 'proposal' ? 'proposal_success' : 'inquiry_success');
}

const prefillForm = new Form();
const scope = new TextArea();
const context = new TextArea();
const project = new Select();
prefillForm.fields.set('briefScope', scope);
prefillForm.fields.set('procurementContext', context);
prefillForm.fields.set('projectType', project);
const fullScope = 's'.repeat(4200);
const fullContext = 'c'.repeat(3100);
vm.runInNewContext(prefillSource, {
  ...types, URLSearchParams,
  window: { location: { search: '?' + new URLSearchParams({ briefScope: fullScope, procurementContext: fullContext, projectType: 'unapproved-value' }) } },
  document: { getElementById: () => prefillForm }
});
assert.equal(scope.value, fullScope, 'Prefill must preserve all scope text for the shared length validator.');
assert.equal(context.value, fullContext);
assert.equal(project.value, '', 'Unrecognized select values must not be carried forward.');
assert.equal(prefillForm.status.hidden, false);

console.log('Intake readiness regression checks passed: pending verification, token rejection, expiry/error, unavailable delivery, configuration timeout, script timeout, lossless prefill and successful-form counter reset. No live requests sent.');
