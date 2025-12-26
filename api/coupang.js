const crypto = require('crypto');
const axios = require('axios');

module.exports.default = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    return res.end();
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
      title: '삼성전자 갤럭시 S24 울트라 5G 256GB',
      price: 1450000,
      image: 'https://thumbnail6.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/01/13/16/0/a86c1e5d-4c8e-4d5d-8b2c-9a7f8c3d2e1f.jpg',
      link: 'https://www.coupang.com/vp/products/12345',
      mallName: '쿠팡',
      category: 'electronics',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', 's24', '스마트폰', '폰', '휴대폰']
    },
    {
      rank: 2,
      title: '삼성전자 갤럭시 버즈2 프로 무선 이어폰',
      price: 189000,
      image: 'https://thumbnail8.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/03/15/10/0/c08e2g7f-6e0f-5g7g-0d4e-1c9g0e5g4h3i.jpg',
      link: 'https://www.coupang.com/vp/products/34567',
      mallName: '쿠팡',
      category: 'electronics',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', 'buds', '버즈', '이어폰', '무선이어폰']
    },
    {
      rank: 3,
      title: '애플 Apple 아이폰 15 Pro 256GB 티타늄',
      price: 1550000,
      image: 'https://thumbnail7.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/02/20/14/2/b97d2f6e-5d9e-4e6d-9c3d-0b8f9d4e3f2g.jpg',
      link: 'https://www.coupang.com/vp/products/23456',
      mallName: '쿠팡',
      category: 'electronics',
      keywords: ['iphone', '아이폰', 'apple', '애플', '15', '프로', 'pro', '스마트폰', '폰']
    },
    {
      rank: 4,
      title: '애플 Apple 에어팟 프로 2세대',
      price: 359000,
      image: 'https://thumbnail9.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/04/10/11/0/d09f3h8g-7f1g-6h8h-1e5f-2d0h1f6h5i4j.jpg',
      link: 'https://www.coupang.com/vp/products/45678',
      mallName: '쿠팡',
      category: 'electronics',
      keywords: ['airpods', '에어팟', 'apple', '애플', '이어폰', '무선이어폰', 'pro', '프로']
    },
    {
      rank: 5,
      title: 'LG전자 그램 17 노트북 i7 16GB 512GB',
      price: 1890000,
      image: 'https://thumbnail10.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/05/12/12/0/e10g4i9h-8g2h-7i9i-2f6g-3e1i2g7i6j5k.jpg',
      link: 'https://www.coupang.com/vp/products/56789',
      mallName: '쿠팡',
      category: 'electronics',
      keywords: ['gram', '그램', 'lg', '엘지', '노트북', '랩탑', 'laptop', '컴퓨터']
    },
    {
      rank: 6,
      title: '소니 WH-1000XM5 노이즈컨슬링 헤드폰',
      price: 429000,
      image: 'https://thumbnail11.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/2023/06/13/13/0/f11h5j0i-9h3i-8j0j-3g7h-4f2j3h8j7k6l.jpg',
      link: 'https://www.coupang.com/vp/products/67890',
      mallName: '쿠팡',
      category: 'electronics',
      keywords: ['sony', '소니', '헤드폰', '헤드셋', '노이즈컨슬링', 'wh1000xm5']
    }
  ];

  // 유사 검색어로 필터링
  let filteredData = testData;
  if (query) {
    const searchTerm = query.toLowerCase().trim();
    filteredData = testData.filter(item => {
      // 제목 매칭
      if (item.title.toLowerCase().includes(searchTerm)) return true;
      
      // 카테고리 매칭
      if (item.category && item.category.toLowerCase().includes(searchTerm)) return true;
      
      // 키워드 매칭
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
    message: '쿠팡 API 키가 설정되지 않아 테스트 데이터를 반환합니다.'
  }));
};
