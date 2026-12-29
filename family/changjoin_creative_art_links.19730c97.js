/* 창조인 아트·스토어 바로가기 v1.1 — 창조인 본사 회사소개(company.php) Creative 카드 전용
   - "Creative - 창조인 아트 및 창조인 기프트 소개" alt 를 가진 사진을 찾아(클래스명에 기대지 않음 —
     모바일 템플릿은 마크업 클래스가 달라도 동작) 그 사진이 들어 있는 상자에 버튼 2개를 붙인다.
   - 사진 상자 기준: 왼쪽 4.25% · 위 48.5% (안전해요 카드 버튼과 같은 자리).
   - 사진 상자가 사진보다 크면 사진의 실제 위치로 보정한다(load·resize 때).
   - 다른 페이지·이미 버튼이 있는 카드·두 번 실행된 경우에는 아무것도 하지 않는다.
   - 외부 요청 없음(스타일·마크업 자체 포함) · jQuery 불필요 · 2026-12-30 일등(이유경 전무 지시) */
(function () {
  'use strict';
  if (window.__cjdArtLinks) return;
  window.__cjdArtLinks = 1;
  var CSS = "/* 창조인 아트·스토어 바로가기 (2026-12-30) — 안전해요 카드의 '사이트 바로가기' 버튼(brand__btn)과 같은 톤·크기 */\n.brand__card--creative { container-type: inline-size; }\n.brand__creative-links {\n  position: absolute; z-index: 3; left: 4.25%; top: 48.5%;\n  display: flex; flex-wrap: wrap; align-items: center;\n  column-gap: 16px; row-gap: 10px;\n  line-height: 1;\n}\n.brand__creative-links .brand__btn {\n  position: static; z-index: auto;\n  display: inline-flex; align-items: center; justify-content: center;\n  box-sizing: border-box;\n  height: 42px; padding: 0 16px;\n  border-radius: 10px;\n  background-color: #1D8462; color: #FFFFFF;\n  font-family: Pretendard, \"Noto Sans KR\", \"Malgun Gothic\", sans-serif;\n  font-size: 15px; font-weight: 600; letter-spacing: 0; line-height: 1;\n  white-space: nowrap; text-decoration: none;\n  transition: background-color 0.2s, color 0.2s;\n}\n.brand__creative-links .brand__btn:hover,\n.brand__creative-links .brand__btn:focus-visible {\n  background-color: transparent; color: #1D8462;\n}\n.brand__creative-arrow { margin-left: 9px; }\n@supports (container-type: inline-size) {\n  .brand__creative-links { column-gap: 1.04575cqw; row-gap: 0.6536cqw; }\n  .brand__creative-links .brand__btn { height: 2.7451cqw; padding: 0 1.04575cqw; border-radius: 0.6536cqw; font-size: 0.98039cqw; }\n  .brand__creative-arrow { margin-left: 0.58824cqw; }\n}\n";
  var HTML = "<div class=\"brand__creative-links\" id=\"cjdArtLinks\"><a href=\"https://aram260-s.github.io/changjoin-art/dark/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"brand__btn brand__btn--art\">아트 바로가기<span class=\"brand__creative-arrow\" aria-hidden=\"true\">→<\/span><\/a><a href=\"https://smartstore.naver.com/changjoin_art\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"brand__btn brand__btn--artstore\">스토어 바로가기<span class=\"brand__creative-arrow\" aria-hidden=\"true\">→<\/span><\/a><\/div>";
  function boxOf(img) {
    var host = img.parentElement;
    if (!host) return null;
    if (host.tagName === 'A' && host.parentElement) host = host.parentElement;
    return host;
  }
  function refine(img, wrap, host) {
    var ir = img.getBoundingClientRect(), hr = host.getBoundingClientRect();
    if (!hr.width || !hr.height || !ir.width || !ir.height) return;
    var left = ((ir.left - hr.left) + 0.0425 * ir.width) / hr.width * 100;
    var top = ((ir.top - hr.top) + 0.485 * ir.height) / hr.height * 100;
    wrap.style.left = left.toFixed(4) + '%';
    wrap.style.top = top.toFixed(4) + '%';
  }
  function run() {
    if (document.getElementById('cjdArtLinks')) return;
    var imgs = document.querySelectorAll('img[alt^="Creative"]');
    if (!imgs.length) return;
    if (!document.getElementById('cjdArtLinksCss')) {
      var st = document.createElement('style');
      st.id = 'cjdArtLinksCss';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var done = 0;
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i], host = boxOf(img);
      if (!host) continue;
      if (host.querySelector('.brand__creative-links') || host.querySelector('a.brand__btn')) continue;
      if (!/(^|\s)brand__card--creative(\s|$)/.test(host.className)) host.className = (host.className ? host.className + ' ' : '') + 'brand__card--creative';
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      var t = document.createElement('div');
      t.innerHTML = HTML;
      var wrap = t.firstChild;
      if (done > 0) wrap.removeAttribute('id');
      host.appendChild(wrap);
      refine(img, wrap, host);
      (function (im, w, h) {
        if (!im.complete) im.addEventListener('load', function () { refine(im, w, h); });
        window.addEventListener('resize', function () { refine(im, w, h); });
      })(img, wrap, host);
      done++;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
