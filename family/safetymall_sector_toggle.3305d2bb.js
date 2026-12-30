/* 안전백화점 분야 전환 탭(안전분야 | 서비스분야) v1.0 — 2026-12-30 일등(이유경 전무 지시)
   - 헤더 .gnb-ca 탭에 활성 표시(창조인 민트 #1D8462). 비활성은 회색(#9B9C9A), hover 시 진한 회색.
   - 탭 클릭 시 하단 카테고리 바(#gnb 첫 .gnb__list)를 그 분야의 1단 분류로 즉시 교체.
     카테고리 이름·링크는 페이지에 이미 있는 전체카테고리 레이어(.box-category-layer)의
     .category__item(안전분야 / 서비스분야)에서 그대로 읽는다 — 새 링크를 만들지 않는다.
   - 상태: URL의 ca_id(10*(안전) / 20*(서비스)) 우선 → sessionStorage(cjd_sf_sector) → 기본 안전분야.
   - 접근성: role=tablist/tab, aria-selected, aria-controls, 좌우 화살표 전환.
   - 중복 실행 가드 window.__cjdSectorToggle · 외부 요청 없음 · jQuery 불필요. */
(function () {
  'use strict';
  if (window.__cjdSectorToggle) return;
  window.__cjdSectorToggle = 1;

  var CSS = "/* 안전백화점 분야 전환(안전분야 | 서비스분야) — 활성 탭 = 창조인 민트 #1D8462 · 2026-12-30 */\n.header .gnb-ca .gnb-ca__link{color:#9B9C9A;cursor:pointer}\n.header .gnb-ca .gnb-ca__link:hover{color:#5E6764}\n.header .gnb-ca .gnb-ca__link.gnb-ca__link--active,\n.header .gnb-ca .gnb-ca__link.gnb-ca__link--active:hover,\n.header .gnb-ca .gnb-ca__link[aria-selected=\"true\"],\n.header .gnb-ca .gnb-ca__link[aria-selected=\"true\"]:hover{color:#1D8462;font-weight:900}\n.header .gnb-ca .gnb-ca__link:focus-visible{outline:2px solid #1D8462;outline-offset:3px;border-radius:2px}\n";
  var STORE = 'cjd_sf_sector';

  function readStore() {
    try { var v = sessionStorage.getItem(STORE); return (v === "service" || v === "safety") ? v : null; }
    catch (e) { return null; }
  }
  function writeStore(v) { try { sessionStorage.setItem(STORE, v); } catch (e) {} }

  function caIdOf(href) {
    if (!href) return "";
    var m = /[?&]ca_id=([0-9a-zA-Z]+)/.exec(href);
    return m ? m[1] : "";
  }
  function sectorFromCa(ca) {
    if (!ca) return null;
    if (ca === "20" || ca.charAt(0) === "2") return "service";
    if (ca === "10" || ca.charAt(0) === "1") return "safety";
    return null;
  }
  function urlCa() {
    var m = /[?&]ca_id=([0-9a-zA-Z]+)/.exec(location.search);
    return m ? m[1] : "";
  }

  /* 전체카테고리 레이어에서 분야별 1단 분류(이름·href)를 읽는다 */
  function readSectors() {
    var layer = document.querySelector(".box-category-layer");
    if (!layer) layer = document;
    var out = { safety: null, service: null };
    var blocks = layer.querySelectorAll(".category__item");
    for (var i = 0; i < blocks.length; i++) {
      var t = blocks[i].querySelector(".category__item__title");
      var name = t ? t.textContent.replace(/\s+/g, "") : "";
      var key = name === "안전분야" ? "safety" : (name === "서비스분야" ? "service" : null);
      if (!key || out[key]) continue;
      var arr = [], links = blocks[i].querySelectorAll(".category__1dept__link");
      for (var j = 0; j < links.length; j++) {
        var a = links[j];
        var label = a.textContent.replace(/\s+/g, " ").trim();
        var href = a.getAttribute("href") || "";
        if (!label || !href) continue;
        arr.push({ label: label, href: href, ca: caIdOf(href) });
      }
      out[key] = arr;
    }
    return out;
  }

  function findBar() {
    var lists = document.querySelectorAll("#gnb .gnb__list");
    for (var i = 0; i < lists.length; i++) {
      if (!/(^|\s)gnb__list--right(\s|$)/.test(lists[i].className)) return lists[i];
    }
    return null;
  }

  function barSector(bar) {
    var a = bar.querySelector(".gnb__link");
    return a ? sectorFromCa(caIdOf(a.getAttribute("href"))) : null;
  }

  /* 분야 카테고리 바로 다시 그리기 — 현재 ca_id 와 가장 길게 맞는 항목에 --active */
  function buildBar(bar, sec, data, tabHref) {
    var items = [{ label: "전체상품", href: tabHref, ca: caIdOf(tabHref) }].concat(data[sec] || []);
    var cur = urlCa(), activeIdx = -1, best = -1;
    for (var i = 0; i < items.length; i++) {
      var c = items[i].ca;
      if (!c || !cur) continue;
      if (cur === c || (cur.length > c.length && cur.indexOf(c) === 0)) {
        if (c.length > best) { best = c.length; activeIdx = i; }
      }
    }
    var frag = document.createDocumentFragment();
    for (var k = 0; k < items.length; k++) {
      var li = document.createElement("li");
      li.className = "gnb__item" + (k === activeIdx ? " gnb__item--active" : "");
      var a = document.createElement("a");
      a.className = "gnb__link";
      a.setAttribute("href", items[k].href);
      a.textContent = items[k].label;
      li.appendChild(a);
      frag.appendChild(li);
    }
    while (bar.firstChild) bar.removeChild(bar.firstChild);
    bar.appendChild(frag);
  }

  function run() {
    var wrap = document.querySelector(".header .gnb-ca");
    var bar = findBar();
    if (!wrap || !bar) return;
    var links = wrap.querySelectorAll(".gnb-ca__link");
    var tabs = { safety: null, service: null };
    for (var i = 0; i < links.length; i++) {
      var txt = links[i].textContent.replace(/\s+/g, "");
      if (txt === "안전분야") tabs.safety = links[i];
      else if (txt === "서비스분야") tabs.service = links[i];
    }
    if (!tabs.safety || !tabs.service) return;

    if (!document.getElementById("cjdSectorToggleCss")) {
      var st = document.createElement("style");
      st.id = "cjdSectorToggleCss";
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    var data = readSectors();
    if (!data.safety || !data.service) return;

    var list = tabs.safety.parentElement && tabs.safety.parentElement.parentElement;
    if (list && list.tagName === "UL") {
      list.setAttribute("role", "tablist");
      list.setAttribute("aria-label", "분야 선택");
    }
    if (!bar.id) bar.id = "cjdSectorBar";
    ["safety", "service"].forEach(function (k) {
      tabs[k].setAttribute("role", "tab");
      tabs[k].setAttribute("aria-controls", bar.id);
      tabs[k].setAttribute("data-cjd-sector", k);
    });

    function apply(sec, save) {
      ["safety", "service"].forEach(function (k) {
        var on = k === sec, a = tabs[k];
        if (on) a.classList.add("gnb-ca__link--active");
        else a.classList.remove("gnb-ca__link--active");
        a.setAttribute("aria-selected", on ? "true" : "false");
      });
      if (barSector(bar) !== sec) {
        var href = tabs[sec].getAttribute("href") || ("/shop/list.php?ca_id=" + (sec === "service" ? "20" : "10"));
        buildBar(bar, sec, data, href);
      }
      wrap.setAttribute("data-cjd-sector-active", sec);
      if (save) writeStore(sec);
    }

    /* 초기 상태: URL ca_id → sessionStorage → 서버가 그린 바 → 기본 안전분야 */
    var sec = sectorFromCa(urlCa()) || readStore() || barSector(bar) || "safety";
    apply(sec, true);

    ["safety", "service"].forEach(function (k) {
      var a = tabs[k];
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        apply(k, true);
        return false;
      });
      a.addEventListener("keydown", function (ev) {
        var key = ev.key;
        if (key === "ArrowLeft" || key === "ArrowRight" || key === "Left" || key === "Right") {
          ev.preventDefault();
          var other = (k === "safety") ? "service" : "safety";
          apply(other, true);
          tabs[other].focus();
        }
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
