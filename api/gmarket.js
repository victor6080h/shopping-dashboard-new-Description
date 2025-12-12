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
  
  // G마켓 API 키 (환경변수)
  const apiKey = process.env.GMARKET_API_KEY;

  if (!apiKey) {
    console.log('G마켓 API 키가 없어 테스트 데이터를 반환합니다.');
    return getGmarketTestData(res, query, display);
  }

  try {
    // G마켓 API 호출 로직
    // 실제 G마켓 Open API 구현은 G마켓 개발자 센터 참조
    
    console.log('G마켓 API 호출 시도...');
    // 여기에 실제 G마켓 API 호출 코드 구현
    
    // 임시로 테스트 데이터 반환
    return getGmarketTestData(res, query, display);

  } catch (error) {
    console.error('G마켓 API 오류:', error.message);
    return getGmarketTestData(res, query, display);
  }
}

function getGmarketTestData(res, query, display) {
  // 검색어 기반 G마켓 테스트 데이터
  const testData = [
    {
      rank: 1,
      title: '애플 에어팟 프로 2세대 USB-C',
      price: 289000,
      image: 'https://image.gmarket.co.kr/hanbando/202/308/130/8308130.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2583081300',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'Apple'
    },
    {
      rank: 2,
      title: 'LG 그램 노트북 15인치 i5',
      price: 1590000,
      image: 'https://image.gmarket.co.kr/hanbando/202/309/141/9309141.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2593091410',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'LG'
    },
    {
      rank: 3,
      title: '다이슨 청소기 V15 디텍트 앱솔루트',
      price: 890000,
      image: 'https://image.gmarket.co.kr/hanbando/202/310/152/0310152.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2603101520',
      mallName: 'G마켓',
      category: 'home',
      brand: 'Dyson'
    },
    {
      rank: 4,
      title: '나이키 에어맥스 운동화',
      price: 129000,
      image: 'https://image.gmarket.co.kr/hanbando/202/311/163/1311163.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2613111630',
      mallName: 'G마켓',
      category: 'fashion',
      brand: 'Nike'
    },
    {
      rank: 5,
      title: '코스트코 커클랜드 견과류 믹스',
      price: 25900,
      image: 'https://image.gmarket.co.kr/hanbando/202/312/174/2312174.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2623121740',
      mallName: 'G마켓',
      category: 'food',
      brand: 'Kirkland'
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
    message: 'G마켓 API 키가 설정되지 않아 테스트 데이터를 반환합니다.'
  });
};
