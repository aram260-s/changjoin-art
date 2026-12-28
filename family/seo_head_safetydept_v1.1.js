/*!
 * (주)안전백화점 xn--3h3b79n97bob892j.com — 즉시 SEO 응급 패치 v1.1 (2026-12-28 2단계 적용)
 * v1.0(2026-12-28 설계) 대비 수정:
 *  - 상품 대표 이미지 선택자 교정(#sit_pvi_big .visible img), 제조자를 상품 정보 고시에서 읽기
 *  - 목록 ItemList 중복 제거, 카테고리 title/description에 '안전' 키워드 보강
 *  - Organization(OnlineStore)에 knowsAbout·slogan·brand(체험관닥터 포함) 보강, 대표번호 02-6933-8119 확정 반영
 *  - 장바구니·주문서·마이페이지·로그인·/adm/ 등 비공개 페이지 noindex
 * 적용: 영카트 /adm/ → 기본환경설정 → 추가 script(cf_add_script) 끝에 <script>…</script>로 append.
 * 한계: JS 주입은 구글 렌더링 기준 응급안. 네이버·AI 크롤러·SNS 스크래퍼는 JS 실행 전 HTML을 보므로
 *       최종은 서버 템플릿 적용(11_상세페이지_템플릿_수정.md B절)이 필요하다.
 */
(function () {
  'use strict';
  var ORIGIN = 'https://www.xn--3h3b79n97bob892j.com';
  var path = location.pathname.replace(/\/+$/, '') || '/';
  var qs = new URLSearchParams(location.search);
  var itId = qs.get('it_id');
  var caId = qs.get('ca_id');

  function removeAll(sel) { document.querySelectorAll(sel).forEach(function (n) { n.remove(); }); }
  function meta(attr, key, content) { var m = document.createElement('meta'); m.setAttribute(attr, key); m.setAttribute('content', content); document.head.appendChild(m); }
  function setCanonical(url) { removeAll('link[rel="canonical"]'); var l = document.createElement('link'); l.rel = 'canonical'; l.href = url; document.head.appendChild(l); }

  var ORG = {
    '@type': 'OnlineStore', '@id': ORIGIN + '/#organization', name: '안전백화점', legalName: '(주)안전백화점',
    alternateName: ['Safety Department Store Co., Ltd.', '안전백화점.com'],
    description: '(주)안전백화점은 안전·환경 용품과 안전교육 교구·기자재·안전체험장비를 판매하는 안전 종합 쇼핑몰입니다. ㈜창조인의 안전체험관 종합관리서비스 체험관닥터와 함께 안전 현장을 지원합니다.',
    url: ORIGIN, logo: ORIGIN + '/imgs/favicon/ms-icon-144x144.png',
    slogan: '안전 종합 쇼핑몰',
    knowsAbout: ['안전', '안전용품', '안전교육 교구', '안전기자재', '안전체험장비', '소방안전용품', 'CPR·응급처치 교구', '화재·지진 안전교육', '교통안전 교구', '체험관닥터'],
    address: {'@type': 'PostalAddress', streetAddress: '대학로 61, 302-1호 (양호동)', addressLocality: '구미시', addressRegion: '경상북도', addressCountry: 'KR'},
    contactPoint: [{'@type': 'ContactPoint', telephone: '+82-2-6933-8119', contactType: 'customer service', availableLanguage: ['Korean'], areaServed: 'KR'}],
    brand: [
      {'@type': 'Brand', 'name': '안전백화점', 'url': ORIGIN},
      {'@type': 'Brand', 'name': '체험관닥터', 'description': '안전체험관 종합관리서비스'}
    ],
    sameAs: ['https://www.instagram.com/changjoin119', 'https://blog.naver.com/changjoinkorea', 'https://www.youtube.com/@안전백화점']
  };
  var WEBSITE = {'@type': 'WebSite', '@id': ORIGIN + '/#website', name: '안전백화점 — 안전 종합 쇼핑몰', url: ORIGIN, publisher: {'@id': ORIGIN + '/#organization'}, inLanguage: 'ko-KR'};

  function putJsonLd(graph) {
    removeAll('script[type="application/ld+json"]');
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify({'@context': 'https://schema.org', '@graph': graph});
    document.head.appendChild(s);
  }

  function applyCommon(title, desc, url, image) {
    document.title = title;
    removeAll('meta[name="description"]');
    removeAll('meta[name="keywords"]');
    removeAll('meta[property^="og:"]');
    removeAll('meta[name^="twitter:"]');
    meta('name', 'description', desc);
    meta('name', 'keywords', '안전, 안전백화점, 안전용품, 안전교육 교구, 안전기자재, 안전체험장비, 소방안전용품, CPR 교구, 화재 안전교육, 지진 안전교육, 교통안전 교구, 체험관닥터');
    meta('property', 'og:title', title);
    meta('property', 'og:description', desc);
    meta('property', 'og:url', url);
    meta('property', 'og:type', 'website');
    meta('property', 'og:site_name', '안전백화점');
    meta('property', 'og:locale', 'ko_KR');
    if (image) meta('property', 'og:image', image);
    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:title', title);
    meta('name', 'twitter:description', desc);
    if (image) meta('name', 'twitter:image', image);
    meta('name', 'robots', 'index, follow, max-image-preview:large');
    setCanonical(url);
  }

  function firstProductImage() {
    var sels = ['#sit_pvi_big .visible img', '#sit_pvi_big img', '#sit_pvi img', '.sit_pvi_img', '.item_photo img', '.item-img img', 'main img[src*="data/item"]'];
    for (var i = 0; i < sels.length; i++) {
      var el = document.querySelector(sels[i]);
      if (el && el.src) return el.src;
    }
    return ORIGIN + '/imgs/sns_banner.png';
  }

  function findPrice() {
    var els = document.querySelectorAll('strong, .price, [class*="price"]');
    for (var i = 0; i < els.length; i++) {
      var t = (els[i].innerText || '').trim();
      var m = t.match(/^([\d,]{4,})원$/);
      if (m) return m[1].replace(/,/g, '');
    }
    return null;
  }

  function findRowValue(label) {
    var ths = document.querySelectorAll('th, .rowheader');
    for (var i = 0; i < ths.length; i++) {
      if ((ths[i].innerText || '').indexOf(label) > -1) {
        var td = ths[i].nextElementSibling;
        if (td) return (td.innerText || '').trim();
      }
    }
    return '';
  }

  function findSku() {
    var v = findRowValue('상품코드');
    return v || itId || null;
  }

  function isSoldOut() {
    var box = document.querySelector('#sit_ov_wrap, .item_detail, .item-detail');
    var t = box ? box.innerText : document.body.innerText.slice(0, 6000);
    return /품절|일시품절/.test(t);
  }

  function fixAlts() {
    var raw = (document.title || '').split(' | ')[0];
    var pname = raw.indexOf(' > ') > -1 ? raw.split(' > ')[0].trim() : '';
    document.querySelectorAll('img').forEach(function (img) {
      var a = img.getAttribute('alt');
      if (a === '안전화백점') { img.setAttribute('alt', '안전백화점 로고'); return; }
      if (a && a.trim()) return;
      var src = img.getAttribute('src') || '';
      if (/\/imgs\/ico\/|\.svg(\?|$)/i.test(src)) return;
      var t = pname;
      if (!t) {
        var box = img.closest('a, li, figure, div');
        if (box) {
          var el = box.querySelector('h3, h2, h4, strong, p');
          if (el) t = el.innerText.trim().split('\n')[0];
        }
      }
      if (!t) t = '안전백화점';
      img.setAttribute('alt', t.slice(0, 80));
    });
  }

  function run() {
    // 0) 비공개·거래 페이지는 색인 제외
    var PRIVATE_PATHS = ['/shop/cart.php', '/shop/orderform.php', '/shop/orderinquiry.php', '/shop/orderinquiryview.php', '/shop/orderconfirm.php', '/shop/mypage.php', '/bbs/login.php', '/bbs/register.php', '/bbs/register_form.php', '/bbs/password.php', '/bbs/member_confirm.php'];
    if (PRIVATE_PATHS.indexOf(path) > -1 || path.indexOf('/adm/') === 0) {
      removeAll('meta[name="robots"]');
      meta('name', 'robots', 'noindex, nofollow');
      return;
    }
    // 1) 홈
    if (path === '/' || path === '/index.php') {
      applyCommon(
        '안전백화점 — 안전교육 교구·안전기자재·안전용품 종합 쇼핑몰 | ㈜안전백화점',
        '안전백화점은 ㈜안전백화점이 운영하는 안전 종합 쇼핑몰입니다. 안전·환경 용품, 안전교육 교구·안전기자재, 안전체험장비를 판매하며, 안전체험관 종합관리서비스 체험관닥터와 함께 안전 현장을 지원합니다. 이동식 물소화기, 완강기 교육 세트, CPR·화재·지진·교통 안전 교구를 만나보세요.',
        ORIGIN + '/',
        ORIGIN + '/imgs/sns_banner.png'
      );
      putJsonLd([ORG, WEBSITE, {'@type': 'WebPage', '@id': ORIGIN + '/#webpage', url: ORIGIN + '/', name: document.title, description: '안전백화점은 ㈜안전백화점이 운영하는 안전 종합 쇼핑몰입니다.', isPartOf: {'@id': ORIGIN + '/#website'}, about: {'@id': ORIGIN + '/#organization'}, inLanguage: 'ko-KR'}]);
      fixAlts();
      return;
    }
    // 2) 상품 상세
    if (path.indexOf('/shop/item.php') === 0 && itId) {
      var raw = document.title.split(' | ')[0] || '안전 상품';
      var parts = raw.split(' > ');
      var name = parts[0].trim();
      var cat = parts.length > 1 ? parts[1].trim() : '안전용품';
      var url = ORIGIN + '/shop/item.php?it_id=' + encodeURIComponent(itId);
      var img = firstProductImage();
      var desc = name + ' — ' + cat + ' | ㈜안전백화점 안전 종합 쇼핑몰. 안전교육·안전체험에 필요한 교구·기자재의 규격·구성·인증·배송·단체구매 견적을 안내합니다.';
      applyCommon(name + ' > ' + cat + ' | (주)안전백화점', desc, url, img);
      var prod = {
        '@type': 'Product',
        '@id': url + '#product',
        name: name,
        sku: findSku() || itId,
        mpn: itId,
        image: [img],
        description: desc,
        brand: {'@type': 'Brand', name: '안전백화점'},
        category: cat,
        url: url
      };
      var mfr = findRowValue('제조자');
      if (mfr) prod.manufacturer = {'@type': 'Organization', name: mfr};
      var price = findPrice();
      if (price) {
        prod.offers = {
          '@type': 'Offer', price: price, priceCurrency: 'KRW',
          availability: isSoldOut() ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
          url: url, seller: {'@type': 'Organization', name: '(주)안전백화점'}
        };
      }
      putJsonLd([ORG, WEBSITE, prod, {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: '홈', item: ORIGIN + '/'},
        {'@type': 'ListItem', position: 2, name: cat, item: ORIGIN + '/shop/list.php'},
        {'@type': 'ListItem', position: 3, name: name, item: url}
      ]}]);
      fixAlts();
      return;
    }
    // 3) 카테고리 목록
    if (path.indexOf('/shop/list.php') === 0) {
      var t = (document.title.split(' | ')[0] || '').trim();
      var catName = t.replace(/\s*>\s*/g, ' · ').trim();
      var listUrl = ORIGIN + path + (caId ? '?ca_id=' + caId : '');
      var listTitle, listDesc;
      if (!catName || catName === '전체' || catName === '전체 상품') {
        listTitle = '안전백화점 — 안전교육 교구·안전기자재·안전용품 종합 쇼핑몰 | ㈜안전백화점';
        listDesc = '안전백화점 전체 상품 — 안전교육 교구·안전기자재·안전용품·안전체험장비를 한 곳에서 확인하세요. ㈜안전백화점 안전 종합 쇼핑몰.';
      } else if (/안전/.test(catName)) {
        listTitle = catName + ' | 안전백화점 안전 종합 쇼핑몰';
        listDesc = catName + ' 카테고리의 안전교육 교구·안전기자재·안전용품을 안전백화점에서 확인하세요. ㈜안전백화점 안전 종합 쇼핑몰.';
      } else {
        listTitle = catName + ' 안전교육 교구·안전용품 | 안전백화점';
        listDesc = catName + ' 관련 안전교육 교구·안전기자재·안전용품을 안전백화점에서 확인하세요. ㈜안전백화점 안전 종합 쇼핑몰.';
      }
      applyCommon(listTitle, listDesc, listUrl, ORIGIN + '/imgs/sns_banner.png');
      var items = [];
      var seen = {};
      document.querySelectorAll('a[href*="it_id="]').forEach(function (a) {
        if (items.length >= 20) return;
        var u = (a.href || '').split('#')[0];
        if (!u || seen[u]) return;
        seen[u] = 1;
        var im = a.querySelector('img');
        var nm = (im && im.alt ? im.alt : (a.innerText || '')).replace(/\s+/g, ' ').trim().split('\n')[0];
        if (!nm) return;
        items.push({'@type': 'ListItem', position: items.length + 1, url: u, name: nm.slice(0, 80)});
      });
      putJsonLd([ORG, WEBSITE, {'@type': 'CollectionPage', '@id': listUrl, url: listUrl, name: document.title, description: listDesc, isPartOf: {'@id': ORIGIN + '/#website'}, mainEntity: {'@type': 'ItemList', itemListElement: items}}]);
      fixAlts();
      return;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
