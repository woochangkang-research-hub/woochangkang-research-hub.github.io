// 탭 전환. JS가 없으면 탭은 앵커 링크이고 모든 패널이 보인다.
(function () {
  var tabs = [].slice.call(document.querySelectorAll('[data-tab]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.hash.slice(1)); });
  // 예전 절 앵커(#data 등)는 공개 사이트 탭으로 연다.
  var OLD = { data: 'public', research: 'public', practice: 'public', us: 'public' };

  tabs[0].parentNode.setAttribute('role', 'tablist');
  tabs.forEach(function (t, i) {
    t.setAttribute('role', 'tab');
    t.id = 'tab-' + panels[i].id;
    t.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', t.id);
  });

  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  }

  function fromHash() {
    var id = location.hash.slice(1);
    id = OLD[id] || id;
    var i = panels.findIndex(function (p) { return p.id === id; });
    select(i < 0 ? 0 : i, false);
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      history.replaceState(null, '', t.hash);
      select(i, false);
    });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, k = e.key, j = null;
      if (k === 'ArrowRight') j = (i + 1) % n;
      else if (k === 'ArrowLeft') j = (i - 1 + n) % n;
      else if (k === 'Home') j = 0;
      else if (k === 'End') j = n - 1;
      if (j === null) return;
      e.preventDefault();
      history.replaceState(null, '', tabs[j].hash);
      select(j, true);
    });
  });

  window.addEventListener('hashchange', fromHash);
  fromHash();
  // 해시로 열었을 때 패널이 아니라 머리글부터 보이게 한다.
  if (location.hash) window.scrollTo(0, 0);
})();
