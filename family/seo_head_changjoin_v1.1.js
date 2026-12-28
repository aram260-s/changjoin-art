/*!
 * (주)창조인 changjoinkorea.kr — 즉시 SEO 응급 패치 v1.1 (2026-12-28 2단계 적용)
 * v1.0(2026-12-28 설계) 대비 수정:
 *  - 상세페이지 제목 선택자를 실제 DOM(h2.porduct-detail__title)에 맞게 교정, link_params의 ca_id 파싱
 *  - canonical 호스트를 비(www) 도메인 https://changjoinkorea.kr 로 통일
 *  - title/description/Organization JSON-LD에 '안전' 대표 키워드·knowsAbout·brand(체험관닥터 포함) 보강
 *  - 이미지 alt(빈 값 포함) 보완, 로고 alt 오타(CHANGHOIN→창조인) 교정
 * 적용: 그누보드 /adm/ → 기본환경설정 → 추가 script(cf_add_script) 끝에 <script>…</script>로 append.
 * 한계: JS 주입은 구글 렌더링 기준 응급안. 네이버 Yeti·AI 크롤러·SNS 스크래퍼는 JS 실행 전 HTML을 보므로
 *       최종은 서버 템플릿 적용(11_상세페이지_템플릿_수정.md)이 필요하다.
 * ※ 기존 서버 JSON-LD(FAQPage 포함)는 이 패치가 교체한다 → FAQPage는 서버 템플릿 적용 시 홈에 재삽입.
 */
(function () {
  'use strict';
  var ORIGIN = 'https://changjoinkorea.kr';
  var WWW = 'https://www.changjoinkorea.kr';
  var path = location.pathname.replace(/\/+$/, '') || '/';
  var qs = new URLSearchParams(location.search);
  var ca = qs.get('ca_id') || '';
  var bo = qs.get('bo_no') || '';

  var CAT = {
    '01': '안전체험관 설계·시공', '0101': '설계·디자인', '0102': '시공·리모델링',
    '02': '안전체험장비', '0201': '화재진압·대피체험', '0202': '소방시설체험', '0203': 'CPR체험',
    '0204': '지진안전체험', '0205': '교통안전체험', '0206': '생활안전체험', '0207': '산업안전체험',
    '03': '안전체험행사·교육', '0301': '안전한국훈련', '0302': '안전체험행사', '0303': '생애주기별 안전교육',
    '0304': '안전체험캠프', '0305': '안전체험훈련', '0306': '맞춤형 안전체험교육', '0308': '안전공연', '0309': '기타안전교육',
    '04': '안전콘텐츠·디자인', '0401': 'VR·AR·미디어 연출', '0402': '영상', '0403': '인쇄물', '0404': '웹이미지', '0405': '기타·맞춤제작'
  };
  var STATIC = {
    '/open_content/company/company.php': {
      title: '회사소개 | 안전체험 전문기업 ㈜창조인',
      desc: '2017년 설립, 서울 금천구 본사·직영공장, 경북본사. 안전체험관 시공·안전체험장비 제조·안전교육·안전 컨설팅을 아우르는 ㈜창조인의 연혁과 조직을 소개합니다.'
    },
    '/open_content/board/construction_strategy.php': {
      title: '안전체험관 설계·시공 | ㈜창조인',
      desc: '소방서·지자체·학교·기업 안전체험관을 기획·설계부터 제작·시공까지 원스톱으로 구축합니다. 맞춤 설계, 자체 제조 안전체험장비, 시공 실적을 확인하세요.'
    },
    '/open_content/board/experience_strategy.php': {
      title: '안전체험행사·교육 | 찾아가는 안전교육 ㈜창조인',
      desc: '안전한국훈련, 찾아가는 안전체험교육, 생애주기별 안전교육, 안전체험캠프·행사 운영과 안전체험장비 대여를 제공합니다.'
    },
    '/open_content/board/experience_life_cycle.php': {
      title: '생애주기별 찾아가는 안전체험교육 | ㈜창조인',
      desc: '행정안전부 5대 안전 주제(일상생활·교통·재난·범죄·보건)에 맞춘 생애주기별 찾아가는 안전체험교육을 운영합니다.'
    },
    '/open_content/board/education_strategy.php': {
      title: '안전교육 프로그램 | ㈜창조인',
      desc: '대상별·주제별 안전교육 프로그램과 안전교구를 활용한 체험형 안전교육 과정을 안내합니다.'
    },
    '/open_content/board/safety_manager.php': {
      title: '안전관리자 교육·안전체험교육사 | ㈜창조인',
      desc: '안전체험교육사 자격 발급과 안전관리자 대상 안전체험 교수법 교육을 운영합니다.'
    },
    '/open_content/board/special_education.php': {
      title: '특수교육 대상 안전교육 | ㈜창조인',
      desc: '특수학교·발달장애 학생을 위한 맞춤형 안전체험교육 프로그램을 안내합니다.'
    },
    '/open_content/board/safety_content_strategy.php': {
      title: '안전콘텐츠·디자인 | ㈜창조인',
      desc: 'VR·AR·미디어 연출, 영상, 인쇄물, 웹이미지까지 안전 전문 콘텐츠를 기획·제작합니다.'
    },
    '/open_content/customer/customer.php': {
      title: '고객센터·견적문의 | 안전체험 전문기업 ㈜창조인',
      desc: '안전체험관 시공·안전교육·안전체험장비 대여 견적과 상담을 접수합니다.'
    },
    '/open_content/etc/privacy.php': {
      title: '개인정보처리방침 | ㈜창조인',
      desc: '㈜창조인 개인정보처리방침입니다.'
    }
  };

  function caFromParams() {
    if (ca) return ca;
    var lp = qs.get('link_params') || '';
    try { lp = decodeURIComponent(lp); } catch (e) { /* noop */ }
    var m = lp.match(/(?:^|[?&])ca_id=(\d+)/);
    return m ? m[1] : '';
  }

  function detailTitle() {
    var h = document.querySelector('h2.porduct-detail__title, .porduct-detail__title, .porduct__items h3, .product__title, h2 + h3');
    if (h && h.innerText && h.innerText.trim()) return h.innerText.trim().split('\n')[0].trim();
    var h2 = document.querySelector('.porduct-detail h2, main h2');
    if (h2 && h2.innerText && h2.innerText.trim()) return h2.innerText.trim().split('\n')[0].trim();
    return '';
  }

  function pageInfo() {
    if (path === '/' || path === '/index.php') {
      return {
        title: '안전체험 전문기업 ㈜창조인 | 안전체험관 시공·안전교육·안전체험장비',
        desc: '안전체험 전문기업 ㈜창조인은 2017년 설립되어 안전체험관 설계·시공, 안전체험장비 제조·대여, 찾아가는 안전교육·안전체험행사, 중대재해예방 컨설팅, 안전체험관 종합관리서비스 체험관닥터를 제공합니다.',
        canonical: ORIGIN + '/',
        type: 'website'
      };
    }
    if (path === '/open_content/board/product_list.php' && CAT[ca]) {
      var name = CAT[ca];
      return {
        title: name + ' | 안전체험 전문기업 ㈜창조인',
        desc: '㈜창조인의 ' + name + ' 페이지입니다. 안전체험관 시공·안전체험장비·안전교육 사례와 제품을 확인하고 견적을 문의하세요.',
        canonical: ORIGIN + path + '?ca_id=' + ca,
        type: 'website'
      };
    }
    if (path === '/open_content/board/product_detail.php') {
      var nameH = detailTitle() || '안전체험 시공·운영 사례';
      var caEff = caFromParams();
      var catName = CAT[caEff] || '안전체험 사례';
      return {
        title: nameH + ' | ' + catName + ' | ㈜창조인',
        desc: nameH + ' — ㈜창조인이 수행한 ' + catName + ' 사례입니다. 안전체험관 기획·설계·제작·시공을 한 번에 구축하는 안전체험 전문기업 ㈜창조인.',
        canonical: ORIGIN + path + '?bo_no=' + bo,
        type: 'article'
      };
    }
    if (STATIC[path]) {
      return {
        title: STATIC[path].title,
        desc: STATIC[path].desc,
        canonical: ORIGIN + path,
        type: 'website'
      };
    }
    return null;
  }

  function removeAll(sel) { document.querySelectorAll(sel).forEach(function (n) { n.remove(); }); }

  function meta(attr, key, content) {
    var m = document.createElement('meta');
    m.setAttribute(attr, key);
    m.setAttribute('content', content);
    document.head.appendChild(m);
  }

  function applyMeta(info) {
    document.title = info.title;
    removeAll('meta[name="description"]');
    removeAll('meta[name="keywords"]');
    removeAll('meta[property^="og:"]');
    removeAll('meta[name^="twitter:"]');
    removeAll('link[rel="canonical"]');

    meta('name', 'description', info.desc);
    meta('name', 'keywords', '안전, 안전체험, 안전교육, 안전체험관 시공, 안전체험관 설계, 안전체험장비, 찾아가는 안전체험교육, 안전체험행사, 중대재해예방 컨설팅, 안전체험교육사, 체험관닥터, ㈜창조인');
    meta('property', 'og:title', info.title);
    meta('property', 'og:description', info.desc);
    meta('property', 'og:url', info.canonical);
    meta('property', 'og:type', info.type);
    meta('property', 'og:site_name', '창조인 - 안전체험 전문기업');
    meta('property', 'og:image', 'https://www.changjoinkorea.kr/images/og-image.jpg');
    meta('property', 'og:image:width', '1200');
    meta('property', 'og:image:height', '630');
    meta('property', 'og:locale', 'ko_KR');
    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:title', info.title);
    meta('name', 'twitter:description', info.desc);
    meta('name', 'twitter:image', 'https://www.changjoinkorea.kr/images/og-image.jpg');

    var link = document.createElement('link');
    link.rel = 'canonical';
    link.href = info.canonical;
    document.head.appendChild(link);
  }

  function applyJsonLd(info) {
    removeAll('script[type="application/ld+json"]');
    var orgId = ORIGIN + '/#organization';
    var graph = [
      {
        '@type': 'Organization', '@id': orgId, name: '창조인', legalName: '(주)창조인',
        alternateName: ['Changjoin', 'Changjoin Co., Ltd.', '창조인코리아'],
        description: '㈜창조인은 2017년 설립된 대한민국 안전체험 전문기업으로, 안전체험관 설계·시공, 안전체험장비 제조·대여, 안전체험행사·교육, 안전콘텐츠·디자인, 중대재해예방 컨설팅, 안전체험관 종합관리서비스 체험관닥터를 제공합니다.',
        url: WWW, logo: 'https://www.changjoinkorea.kr/imgs/common/logo.svg', image: 'https://www.changjoinkorea.kr/images/og-image.jpg',
        foundingDate: '2017', slogan: '안전체험 전문기업',
        knowsAbout: ['안전', '안전교육', '안전체험', '안전체험관 시공', '안전체험관 설계', '안전체험장비 제조', '찾아가는 안전체험교육', '안전체험행사', '중대재해예방 컨설팅', '안전체험교육사 자격증', '소방안전교육', '산업안전교육', '생애주기별 안전교육', '안전콘텐츠 디자인', '체험관닥터'],
        address: {'@type': 'PostalAddress', streetAddress: '범안로 1126 대륭테크노타운21차 911, 912호', addressLocality: '금천구', addressRegion: '서울특별시', postalCode: '08595', addressCountry: 'KR'},
        contactPoint: [{'@type': 'ContactPoint', telephone: '+82-2-6933-8119', contactType: 'customer service', availableLanguage: ['Korean'], areaServed: 'KR'}],
        brand: [
          {'@type': 'Brand', 'name': '창조인'},
          {'@type': 'Brand', 'name': '안전해요', 'url': 'https://safe-edu-test.changjoin-dev.workers.dev'},
          {'@type': 'Brand', 'name': '안전백화점', 'url': 'https://www.xn--3h3b79n97bob892j.com'},
          {'@type': 'Brand', 'name': '창조인 아트', 'url': 'https://aram260-s.github.io/changjoin-art/dark/'},
          {'@type': 'Brand', 'name': '체험관닥터', 'description': '안전체험관 종합관리서비스'}
        ],
        sameAs: ['https://blog.naver.com/changjoinkorea', 'https://www.youtube.com/@안전백화점', 'https://www.instagram.com/changjoin119', 'https://naver.me/F169NkVA']
      },
      {
        '@type': 'LocalBusiness', '@id': ORIGIN + '/#headquarters', name: '창조인 본사', parentOrganization: {'@id': orgId},
        description: '안전체험 전문기업 ㈜창조인 본사 — 서울특별시 금천구.',
        url: WWW, telephone: '+82-2-6933-8119', priceRange: '₩₩₩',
        address: {'@type': 'PostalAddress', streetAddress: '범안로 1126 대륭테크노타운21차 911, 912호', addressLocality: '금천구', addressRegion: '서울특별시', postalCode: '08595', addressCountry: 'KR'},
        geo: {'@type': 'GeoCoordinates', latitude: 37.4563, longitude: 126.8956},
        openingHoursSpecification: [{'@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00'}]
      },
      {'@type': 'WebSite', '@id': ORIGIN + '/#website', name: '창조인 — 안전체험 전문기업', url: WWW, publisher: {'@id': orgId}, inLanguage: 'ko-KR'}
    ];
    if (info.canonical !== ORIGIN + '/') {
      graph.push({'@type': 'WebPage', '@id': info.canonical, url: info.canonical, name: info.title, description: info.desc, isPartOf: {'@id': ORIGIN + '/#website'}, about: {'@id': orgId}, inLanguage: 'ko-KR'});
    } else {
      graph.push({'@type': 'WebPage', '@id': ORIGIN + '/#webpage', url: ORIGIN + '/', name: info.title, description: info.desc, isPartOf: {'@id': ORIGIN + '/#website'}, about: {'@id': orgId}, inLanguage: 'ko-KR'});
      graph.push({
        '@type': 'Service', name: '안전체험관 설계·시공', serviceType: '안전체험관 시공',
        description: '맞춤형 안전체험관 설계부터 시공, 안전체험기자재 납품까지 원스톱 서비스.',
        url: ORIGIN + '/open_content/board/construction_strategy.php', provider: {'@id': orgId}, areaServed: '대한민국'
      });
    }
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify({'@context': 'https://schema.org', '@graph': graph});
    document.head.appendChild(s);
  }

  function fixAlts() {
    var prodName = detailTitle();
    document.querySelectorAll('img').forEach(function (img) {
      var a = img.getAttribute('alt');
      if (img.getAttribute('alt') === 'CHANGHOIN') { img.setAttribute('alt', '창조인 로고'); return; }
      if (a && a.trim()) return;
      var src = img.getAttribute('src') || '';
      if (/\/imgs\/ico\/|\.svg(\?|$)/i.test(src)) return; // 장식용 아이콘은 건드리지 않음
      var t = '';
      if (prodName) t = prodName;
      if (!t) {
        var box = img.closest('a, li, figure, div');
        if (box) {
          var el = box.querySelector('h3, h2, h4, strong, p');
          if (el) t = el.innerText.trim().split('\n')[0];
        }
      }
      if (!t) t = document.title.replace(/\s*\|.*$/, '').replace(/^안전체험 전문기업\s*/, '');
      img.setAttribute('alt', (t || '창조인 안전체험').slice(0, 80));
    });
  }

  function run() {
    var info = pageInfo();
    if (!info) return;
    applyMeta(info);
    applyJsonLd(info);
    fixAlts();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
