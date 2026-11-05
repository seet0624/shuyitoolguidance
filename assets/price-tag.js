// price-tag.js — price + PV line for a product, with a currency picker shared across the site.
// Data comes from pricing-data.js. The chosen currency is remembered per browser.
(function () {
  var KEY = 'shuyi:currency';
  var listeners = [];
  function stored() {
    try {
      var c = localStorage.getItem(KEY);
      if (c && window.CURRENCIES.indexOf(c) >= 0) return c;
    } catch (e) {}
    return 'USD';
  }
  function choose(c) {
    try { localStorage.setItem(KEY, c); } catch (e) {}
    listeners.slice().forEach(function (f) { f(c); });
  }
  function useCurrency() {
    var s = React.useState(stored);
    React.useEffect(function () {
      listeners.push(s[1]);
      return function () { listeners.splice(listeners.indexOf(s[1]), 1); };
    }, []);
    return s[0];
  }
  function num(n) { return n.toLocaleString('en', { maximumFractionDigits: 2 }); }
  var el = React.createElement;

  // compact: product cards (no picker, since cards are links).
  window.PriceTag = function (props) {
    var cur = useCurrency();
    var info = window.PRICING && window.PRICING[props.product.id];
    if (!info) return null;
    var amt = info.price[cur];
    var note = info.note && info.note[cur];
    return el('div', { className: 'price-tag' + (props.compact ? ' is-compact' : '') },
      el('span', { className: 'price-amt' }, amt == null ? cur + ' —' : cur + ' ' + num(amt)),
      el('span', { className: 'price-pv' }, num(info.pv) + ' PV'),
      props.compact ? null : el('select', {
        className: 'price-cur', value: cur, 'aria-label': 'Currency',
        onChange: function (e) { choose(e.target.value); }
      }, window.CURRENCIES.map(function (c) { return el('option', { key: c, value: c }, c); })),
      note && !props.compact ? el('span', { className: 'price-note' }, note) : null);
  };
})();
