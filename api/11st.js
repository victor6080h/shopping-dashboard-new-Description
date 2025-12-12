const axios = require('axios');

module.exports.default = async function handler(req, res) {
  // CORS 헤더 설정
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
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
}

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
      brand: 'Samsung'
    },
    {
      rank: 2,
      title: '필립스 전동칫솔 소닉케어 9900',
      price: 279000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/3456789/B.jpg',
      link: 'http://www.11st.co.kr/products/3456789',
      mallName: '11번가',
      category: 'beauty',
      brand: 'Philips'
    },
    {
      rank: 3,
      title: '락앤락 밀폐용기 세트 20개',
      price: 35900,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/4567890/C.jpg',
      link: 'http://www.11st.co.kr/products/4567890',
      mallName: '11번가',
      category: 'home',
      brand: 'Lock&Lock'
    },
    {
      rank: 4,
      title: '아디다스 슈퍼스타 운동화 화이트',
      price: 99000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/5678901/D.jpg',
      link: 'http://www.11st.co.kr/products/5678901',
      mallName: '11번가',
      category: 'fashion',
      brand: 'Adidas'
    },
    {
      rank: 5,
      title: '샤오미 공기청정기 4 프로',
      price: 249000,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/6789012/E.jpg',
      link: 'http://www.11st.co.kr/products/6789012',
      mallName: '11번가',
      category: 'electronics',
      brand: 'Xiaomi'
    },
    {
      rank: 6,
      title: '곰곰 김치 1kg 국내산',
      price: 12900,
      image: 'https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/product/7890123/F.jpg',
      link: 'http://www.11st.co.kr/products/7890123',
      mallName: '11번가',
      category: 'food',
      brand: '곰곰'
    }
  ];

  // 검색어로 필터링 (간단한 매칭)
  let filteredData = testData;
  if (query) {
    const searchTerm = query.toLowerCase();
    filteredData = testData.filter(item => 
      item.title.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm) ||
      (item.brand && item.brand.toLowerCase().includes(searchTerm))
    );
  }

  res.status(200).json({
    success: true,
    items: filteredData.slice(0, parseInt(display)),
    total: filteredData.length,
    query: query,
    source: 'test_data',
    message: '11번가 API 키가 설정되지 않아 테스트 데이터를 반환합니다.'
  });
};
