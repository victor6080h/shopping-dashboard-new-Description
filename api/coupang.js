const crypto = require('crypto');
const axios = require('axios');

module.exports.default = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { query, category = 'all', display = 20 } = req.query;
  
  const accessKey = process.env.COUPANG_ACCESS_KEY;
  const secretKey = process.env.COUPANG_SECRET_KEY;

  if (!accessKey || !secretKey) {
    console.log('쿠팡 API 키가 없어 테스트 데이터를 반환합니다.');
    return getCoupangTestData(res, query, display);
  }

  try {
    // 쿠팡 API 인증 및 호출 로직
    // (실제 구현은 쿠팡 파트너스 API 문서 참조)
    
    console.log('쿠팡 API 호출 시도...');
    // 여기에 실제 쿠팡 API 호출 코드 구현
    
    // 임시로 테스트 데이터 반환
    return getCoupangTestData(res, query, display);

  } catch (error) {
    console.error('쿠팡 API 오류:', error.message);
    return getCoupangTestData(res, query, display);
  }
}

function getCoupangTestData(res, query, display) {
  // 검색어 기반 쿠팡 테스트 데이터
  const testData = [
    {
      rank: 1,
      title: '샌디스크 USB 3.0 플래시드라이브 128GB',
      price: 15900,
      image: 'https://thumbnail6.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/01/13/16/0/a86c1e5d-4c8e-4d5d-8b2c-9a7f8c3d2e1f.jpg',
      link: 'https://www.coupang.com/vp/products/12345',
      mallName: '쿠팡',
      category: 'electronics'
    },
    {
      rank: 2,
      title: '베오베 밀크쉐이크 프로틴파우더 초콜릿맛',
      price: 29900,
      image: 'https://thumbnail7.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/02/20/14/2/b97d2f6e-5d9e-4e6d-9c3d-0b8f9d4e3f2g.jpg',
      link: 'https://www.coupang.com/vp/products/23456',
      mallName: '쿠팡',
      category: 'food'
    },
    {
      rank: 3,
      title: '삼성전자 갤럭시 버즈2 프로 무선 이어폰',
      price: 189000,
      image: 'https://thumbnail8.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/03/15/10/0/c08e2g7f-6e0f-5g7g-0d4e-1c9g0e5g4h3i.jpg',
      link: 'https://www.coupang.com/vp/products/34567',
      mallName: '쿠팡',
      category: 'electronics'
    }
  ];

  // 검색어로 필터링 (간단한 매칭)
  let filteredData = testData;
  if (query) {
    const searchTerm = query.toLowerCase();
    filteredData = testData.filter(item => 
      item.title.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm)
    );
  }

  res.status(200).json({
    success: true,
    items: filteredData.slice(0, parseInt(display)),
    total: filteredData.length,
    query: query,
    source: 'test_data',
    message: '쿠팡 API 키가 설정되지 않아 테스트 데이터를 반환합니다.'
  });
};
