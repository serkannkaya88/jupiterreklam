/* Jüpiter Reklam – küçük sayfa motoru.
   Sayfa önceden HTML olarak üretilir; bu dosya yalnızca etkileşimli parçaları (filtre, SSS, form adımları vb.)
   sayfanın kendi mantığına göre günceller. Harici kütüphane kullanmaz. */
(function () {
  'use strict';
  function get(obj, path) {
    var parts = path.split('.');
    for (var i = 0; i < parts.length && obj != null; i++) obj = obj[parts[i]];
    return obj;
  }
  function fill(tpl, vals) {
    return tpl.replace(/\{\{([^}]+)\}\}/g, function (_, p) { var v = get(vals, p.trim()); return v == null ? '' : String(v); });
  }
  var BOOL = { hidden: 1, disabled: 1, checked: 1 };

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (o) {
    var next = typeof o === 'function' ? o(this.state) : o;
    for (var k in next) if (Object.prototype.hasOwnProperty.call(next, k)) this.state[k] = next[k];
    if (this.__update) this.__update();
  };
  DCLogic.prototype.forceUpdate = function () { if (this.__update) this.__update(); };
  window.DCLogic = DCLogic;

  window.DC = {
    mount: function (Component, root) {
      root = root || document;
      var comp = new Component({});
      var vals = comp.renderVals();
      var texts = root.querySelectorAll('[data-t]');
      var attrs = Array.prototype.map.call(root.querySelectorAll('[data-a]'), function (el) {
        return { el: el, spec: JSON.parse(el.getAttribute('data-a')) };
      });
      var ifs = root.querySelectorAll('[data-if]');
      function update() {
        vals = comp.renderVals();
        Array.prototype.forEach.call(texts, function (el) {
          var v = get(vals, el.getAttribute('data-t')); v = v == null ? '' : String(v);
          if (el.textContent !== v) el.textContent = v;
        });
        attrs.forEach(function (a) {
          for (var name in a.spec) {
            var tpl = a.spec[name], el = a.el;
            if (tpl.charAt(0) === '?') {
              var on = !!get(vals, tpl.slice(1));
              if (name === 'checked') { el.checked = on; continue; }
              if (on) { if (!el.hasAttribute(name)) el.setAttribute(name, ''); } else if (el.hasAttribute(name)) el.removeAttribute(name);
              continue;
            }
            var v = fill(tpl, vals);
            if (name === 'value') { if (el.value !== v && document.activeElement !== el) el.value = v; continue; }
            if (el.getAttribute(name) !== v) el.setAttribute(name, v);
          }
        });
        Array.prototype.forEach.call(ifs, function (el) {
          var show = !!get(vals, el.getAttribute('data-if'));
          if (el.hidden === show) el.hidden = !show;
        });
      }
      comp.__update = update;
      Array.prototype.forEach.call(root.querySelectorAll('[data-on]'), function (el) {
        el.getAttribute('data-on').split(' ').forEach(function (pair) {
          var i = pair.indexOf(':'), ev = pair.slice(0, i), path = pair.slice(i + 1);
          el.addEventListener(ev, function (e) { var fn = get(vals, path); if (typeof fn === 'function') fn(e); });
        });
      });
      update();
      if (comp.componentDidMount) comp.componentDidMount();
      return comp;
    }
  };
})();
