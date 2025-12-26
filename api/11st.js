const axios = require('axios');

module.exports.default = async function handler(req, res) {
  // CORS 헤더 설정
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    return res.end();
  }

  const { query, display = 20 } = req.query;
  
  // 11번가 API 키 (환경변수)
  const apiKey = process.env.ELEVENST_API_KEY;

  if (!apiKey) {
    console.log('11번가 API 키가 없어 테스트 데이터를 반환합니다.');
    return get11stTestData(res, query, display);
  }

  try {
    // 11번가 API 호출 로직
    // 실제 11번가 Open API 구현은 11번가 개발자 센터 참조
    
    console.log('11번가 API 호출 시도...');
    // 여기에 실제 11번가 API 호출 코드 구현
    
    // 임시로 테스트 데이터 반환
    return get11stTestData(res, query, display);

  } catch (error) {
    console.error('11번가 API 오류:', error.message);
    return get11stTestData(res, query, display);
  }
};

function get11stTestData(res, query, display) {
  // 검색어 기반 11번가 테스트 데이터
  const testData = [
    {
      rank: 1,
      title: '삼성 갤럭시 버즈2 프로 그라파이트',
      price: 159000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/2345678/A.jpg',
      link: 'http://www.11st.co.kr/products/2345678',
      mallName: '11번가',
      category: 'electronics',
      brand: 'Samsung',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', 'buds', '버즈', '이어폰', '무선이어폰', '2', 'pro', '프로']
    },
    {
      rank: 2,
      title: '애플 아이폰 14 Pro Max 256GB 딥퍼플',
      price: 1650000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/3456789/B.jpg',
      link: 'http://www.11st.co.kr/products/3456789',
      mallName: '11번가',
      brand: 'Apple',
      category: 'electronics',
      keywords: ['iphone', '아이폰', 'apple', '애플', '14', 'pro', '프로', 'max', '맥스', '스마트폰']
    },
    {
      rank: 3,
      title: '삼성전자 갤럭시 탭 S9 11인치 256GB',
      price: 990000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/4567890/C.jpg',
      link: 'http://www.11st.co.kr/products/4567890',
      mallName: '11번가',
      category: 'electronics',
      brand: 'Samsung',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', 'tab', '탭', '태블릿', 's9', '11인치']
    },
    {
      rank: 4,
      title: 'LG전자 그램 17인치 노트북 2023 i7',
      price: 2290000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/5678901/D.jpg',
      link: 'http://www.11st.co.kr/products/5678901',
      mallName: '11번가',
      category: 'electronics',
      brand: 'LG',
      keywords: ['gram', '그램', 'lg', '엘지', '노트북', '랩탑', 'laptop', '17', '17인치', '2023']
    },
    {
      rank: 5,
      title: '삼성전자 갤럭시 S24 울트라 256GB 티타늄 그레이',
      price: 1590000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/6789012/E.jpg',
      link: 'http://www.11st.co.kr/products/6789012',
      mallName: '11번가',
      category: 'electronics',
      brand: 'Samsung',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', 's24', 'ultra', '울트라', '스마트폰', '티타늄']
    },
    {
      rank: 6,
      title: '애플 에어팟 맥스 실버',
      price: 769000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/7890123/F.jpg',
      link: 'http://www.11st.co.kr/products/7890123',
      mallName: '11번가',
      category: 'electronics',
      brand: 'Apple',
      keywords: ['airpods', '에어팟', 'apple', '애플', 'max', '맥스', '헤드폰', '무선헤드폰']
    }
  ];

  // 유사 검색어로 필터링
  let filteredData = testData;
  if (query) {
    const searchTerm = query.toLowerCase().trim();
    filteredData = testData.filter(item => {
      if (item.title.toLowerCase().includes(searchTerm)) return true;
      if (item.category && item.category.toLowerCase().includes(searchTerm)) return true;
      if (item.brand && item.brand.toLowerCase().includes(searchTerm)) return true;
      
      if (item.keywords) {
        for (const keyword of item.keywords) {
          if (keyword.toLowerCase().includes(searchTerm) || 
              searchTerm.includes(keyword.toLowerCase())) {
            return true;
          }
        }
      }
      
      return false;
    });
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    success: true,
    items: filteredData.slice(0, parseInt(display)),
    total: filteredData.length,
    query: query,
    source: 'test_data',
    message: '11번가 API 키가 설정되지 않아 테스트 데이터를 반환합니다.'
  }));
}
