(function () {
  var grid = document.getElementById("worksGrid");
  if (!grid) return;
  var filters = document.getElementById("worksFilters");
  var moreBtn = document.getElementById("worksMore");
  var PAGE = 24, shown = PAGE, current = "همه", all = [], list = [], idx = 0;

  function fix(p) { return /^https?:/.test(p) ? p : String(p || "").replace(/^\/+/, ""); }

  fetch("data/portfolio.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var items = (d && d.works) || [];
      var dated = items.filter(function (w) { return w.date; })
        .sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
      var undated = items.filter(function (w) { return !w.date; });
      all = dated.concat(undated).filter(function (w) { return w.image; });
      buildFilters(); render();
    })
    .catch(function () {
      grid.innerHTML = '<p class="works-empty">نمونه‌کارها بارگذاری نشد. اگر فایل را مستقیم از روی کامپیوتر باز کرده‌ای، از لینک گیت‌هاب استفاده کن (مرورگر اجازه خواندن فایل داده را نمی‌دهد).</p>';
    });

  function buildFilters() {
    var cats = [];
    all.forEach(function (w) { if (w.category && cats.indexOf(w.category) < 0) cats.push(w.category); });
    if (cats.length < 2) return;
    filters.hidden = false;
    ["همه"].concat(cats).forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = c;
      if (c === current) b.className = "on";
      b.onclick = function () {
        current = c; shown = PAGE;
        [].forEach.call(filters.children, function (x) { x.className = x === b ? "on" : ""; });
        render();
      };
      filters.appendChild(b);
    });
  }

  function render() {
    list = all.filter(function (w) { return current === "همه" || w.category === current; });
    grid.innerHTML = "";
    if (!list.length) { grid.innerHTML = '<p class="works-empty">هنوز نمونه‌کاری اضافه نشده است.</p>'; moreBtn.hidden = true; return; }
    list.slice(0, shown).forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "work";
      var img = document.createElement("img");
      img.draggable = false; img.oncontextmenu = function () { return false; };
      img.src = fix(w.image); img.loading = "lazy"; img.decoding = "async"; img.alt = w.title || "نمونه‌کار";
      b.appendChild(img);
      if (w.title) { var s = document.createElement("span"); s.textContent = w.title; b.appendChild(s); }
      b.onclick = function () { open(i); };
      grid.appendChild(b);
    });
    moreBtn.hidden = list.length <= shown;
  }
  moreBtn.onclick = function () { shown += PAGE; render(); };

  var lb = document.getElementById("lb"), lbImg = document.getElementById("lbImg"), lbCap = document.getElementById("lbCap");
  lbImg.draggable = false; lbImg.oncontextmenu = function () { return false; };
  function show() { var w = list[idx]; lbImg.src = fix(w.image); lbImg.alt = w.title || ""; lbCap.textContent = w.title || ""; }
  function open(i) { idx = i; show(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function close() { lb.hidden = true; document.body.style.overflow = ""; }
  function step(d) { idx = (idx + d + list.length) % list.length; show(); }
  document.getElementById("lbX").onclick = close;
  document.getElementById("lbN").onclick = function () { step(1); };
  document.getElementById("lbP").onclick = function () { step(-1); };
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(1);
    if (e.key === "ArrowRight") step(-1);
  });
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });
})();
