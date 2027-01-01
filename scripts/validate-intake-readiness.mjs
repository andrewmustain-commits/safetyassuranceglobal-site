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
class Input extends Element { value = ''; }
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
  querySelectorAll() { return []; }
  addEventListener(name, callback) { this.handlers[name] = callback; }
  getAttribute(name) { return name === 'data-form-type' ? 'proposal' : null; }
  checkValidity() { return true; }
}

const types = { HTMLElement: Element, HTMLFormElement: Form, HTMLInputElement: Input, HTMLTextAreaElement: TextArea, HTMLSelectElement: Select, HTMLButtonElement: Button };
function runtime({ delivery = true, pendingConfig = false, preloadedTurnstile = true } = {}) {
  const form = new Form();
  const timers = new Map();
  const requests = [];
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
    dispatchEvent() { throw new Error('No success event is expected during initialization.'); }
  };
  const fetch = (url, options) => {
    requests.push({ url, method: options.method });
    assert.equal(options.method, 'GET');
    if (pendingConfig) return new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(new Error('aborted'))));
    return Promise.resolve({ ok: true, json: async () => ({ ok: true, delivery: { configured: delivery }, turnstile: { enabled: true, siteKey: 'local-fixture' } }) });
  };
  vm.runInNewContext(intakeSource, { ...types, window, document, fetch, AbortController, console });
  return { form, requests, timers, get widget() { return widget; } };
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

console.log('Intake readiness regression checks passed: pending verification, token rejection, expiry/error, unavailable delivery, configuration timeout, script timeout and lossless prefill. No live requests sent.');
