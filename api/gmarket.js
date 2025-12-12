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
};

function getGmarketTestData(res, query, display) {
  // 검색어 기반 G마켓 테스트 데이터
  const testData = [
    {
      rank: 1,
      title: '삼성전자 갤럭시 Z 플립5 5G 512GB',
      price: 1350000,
      image: 'https://image.gmarket.co.kr/hanbando/202/308/130/8308130.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2583081300',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'Samsung',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', '플립', 'flip', 'z', '폴더블', '스마트폰']
    },
    {
      rank: 2,
      title: '애플 Apple 아이폰 15 플러스 128GB',
      price: 1350000,
      image: 'https://image.gmarket.co.kr/hanbando/202/309/141/9309141.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2593091410',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'Apple',
      keywords: ['iphone', '아이폰', 'apple', '애플', '15', '플러스', 'plus', '스마트폰']
    },
    {
      rank: 3,
      title: 'LG전자 그램 16 노트북 i7 32GB 1TB',
      price: 2190000,
      image: 'https://image.gmarket.co.kr/hanbando/202/310/152/0310152.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2603101520',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'LG',
      keywords: ['gram', '그램', 'lg', '엘지', '노트북', '랩탑', 'laptop', '컴퓨터', '16']
    },
    {
      rank: 4,
      title: '삼성전자 갤럭시 워치6 클래식 47mm 블랙',
      price: 389000,
      image: 'https://image.gmarket.co.kr/hanbando/202/311/163/1311163.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2613111630',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'Samsung',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', '워치', 'watch', '스마트워치', '6']
    },
    {
      rank: 5,
      title: '애플 Apple 에어팟 프로 2세대 USB-C',
      price: 289000,
      image: 'https://image.gmarket.co.kr/hanbando/202/312/174/2312174.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2623121740',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'Apple',
      keywords: ['airpods', '에어팟', 'apple', '애플', '이어폰', '무선이어폰', 'pro', '프로', '2']
    },
    {
      rank: 6,
      title: '삼성전자 갤럭시 S23 FE 5G 256GB',
      price: 690000,
      image: 'https://image.gmarket.co.kr/hanbando/202/313/185/3313185.jpg',
      link: 'http://item.gmarket.co.kr/Item?goodscode=2633131850',
      mallName: 'G마켓',
      category: 'electronics',
      brand: 'Samsung',
      keywords: ['galaxy', '갤럭시', '삼성', 'samsung', 's23', 'fe', '스마트폰']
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
    message: 'G마켓 API 키가 설정되지 않아 테스트 데이터를 반환합니다.'
  }));
}
