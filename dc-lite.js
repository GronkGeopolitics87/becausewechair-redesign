/* Tiny template runtime: renders the page template (sc-for / sc-if / {{holes}}) and keeps it in sync with component state. */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p) { if (typeof p === 'function') p = p(this.state); Object.assign(this.state, p); this._schedule(); }
    forceUpdate() { this._schedule(); }
    _schedule() { if (this._q) return; this._q = true; Promise.resolve().then(() => { this._q = false; if (this._render) this._render(); }); }
  }
  window.DCLogic = DCLogic;
  const HOLE = /\{\{([^}]*)\}\}/g, WHOLE = /^\s*\{\{([^}]*)\}\}\s*$/;
  const strip = (s) => s.replace(/^\s*\{\{/, '').replace(/\}\}\s*$/, '').trim();
  function get(scope, path) {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  }
  const interp = (s, scope) => s.replace(HOLE, (m, p) => { const v = get(scope, p); return v == null ? '' : v; });
  function loop(node, listPath, as, scope, out) {
    const list = get(scope, strip(listPath)) || [];
    list.forEach((item, i) => {
      const sc = Object.create(scope); sc[as] = item; sc.$index = i;
      if (node.localName === 'sc-for') node.childNodes.forEach((c) => build(c, sc, out));
      else buildEl(node, sc, out);
    });
  }
  function build(node, scope, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'sc-for') return loop(node, node.getAttribute('list'), node.getAttribute('as'), scope, out);
    if (tag === 'sc-if') { if (get(scope, strip(node.getAttribute('value')))) node.childNodes.forEach((c) => build(c, scope, out)); return; }
    if (node.hasAttribute('data-dc-for')) return loop(node, node.getAttribute('data-dc-for'), node.getAttribute('data-as') || 'item', scope, out);
    buildEl(node, scope, out);
  }
  function buildEl(node, scope, out) {
    const tag = node.localName;
    const el = document.createElementNS(node.namespaceURI, tag);
    const handlers = {};
    for (const a of Array.from(node.attributes)) {
      const name = a.name, val = a.value;
      if (name.startsWith('hint-') || name === 'data-dc-for' || name === 'data-as') continue;
      const m = val.match(WHOLE);
      if (/^on/.test(name) && m) { const f = get(scope, m[1]); if (typeof f === 'function') handlers[name.slice(2)] = f; continue; }
      const v = m ? get(scope, m[1]) : interp(val, scope);
      if (name === 'value' && /^(input|textarea|select)$/.test(tag)) { el.__val = v == null ? '' : String(v); continue; }
      if (v === false || v == null) continue;
      el.setAttribute(name, v === true ? '' : String(v));
    }
    el.__handlers = handlers;
    if (tag !== 'textarea') { const kids = []; node.childNodes.forEach((c) => build(c, scope, kids)); kids.forEach((k) => el.appendChild(k)); }
    if (el.__val !== undefined) el.value = el.__val;
    out.push(el);
  }
  function bind(el) {
    const h = el.__handlers; if (!h) return;
    el.__bound = el.__bound || {};
    for (const t in h) if (!el.__bound[t]) { el.__bound[t] = true; el.addEventListener(t, (e) => { const f = el.__handlers[t]; if (f) f(e); }); }
  }
  function bindTree(n) { if (n.nodeType !== 1) return; bind(n); n.childNodes.forEach(bindTree); }
  function morph(o, n) {
    for (const a of Array.from(o.attributes)) if (!n.hasAttribute(a.name) && !(o.localName === 'details' && a.name === 'open')) o.removeAttribute(a.name);
    for (const a of Array.from(n.attributes)) if (o.getAttribute(a.name) !== a.value && !(o.localName === 'details' && a.name === 'open')) o.setAttribute(a.name, a.value);
    o.__handlers = n.__handlers || {}; bind(o);
    const oc = Array.from(o.childNodes), nc = Array.from(n.childNodes);
    if (o.localName !== 'textarea') {
      nc.forEach((b, i) => {
        const a = oc[i];
        if (!a) { o.appendChild(b); bindTree(b); }
        else if (a.nodeType !== b.nodeType || (a.nodeType === 1 && (a.localName !== b.localName || a.namespaceURI !== b.namespaceURI))) { o.replaceChild(b, a); bindTree(b); }
        else if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; }
        else morph(a, b);
      });
      while (o.childNodes.length > nc.length) o.removeChild(o.lastChild);
    }
    if (n.__val !== undefined && o.value !== n.__val) o.value = n.__val;
  }
  function start() {
    const tplText = document.getElementById('dc-template').textContent;
    const tpl = new DOMParser().parseFromString(tplText, 'text/html').body;
    const code = document.querySelector('script[data-dc-script]').textContent;
    const Component = new Function('DCLogic', code + '\nreturn Component;')(DCLogic);
    const comp = new Component({});
    const app = document.getElementById('app');
    let first = true;
    comp._render = function () {
      const kids = [], vals = comp.renderVals(); tpl.childNodes.forEach((c) => build(c, vals, kids));
      const root = document.createElement('div'); kids.forEach((k) => root.appendChild(k));
      if (first) { first = false; while (root.firstChild) app.appendChild(root.firstChild); app.childNodes.forEach(bindTree);
        if (comp.componentDidMount) comp.componentDidMount();
        if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); } }
      else morph(app, root);
    };
    comp._render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
