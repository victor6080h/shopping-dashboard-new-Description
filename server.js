const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// API 핸들러 로드 (Vercel 스타일 핸들러)
const naverHandler = require('./api/naver.js').default;
const coupangHandler = require('./api/coupang.js').default;
const gmarketHandler = require('./api/gmarket.js').default;
const elevenStHandler = require('./api/11st.js').default;

const PORT = process.env.PORT || 3000;

// MIME 타입 매핑
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// HTTP 서버 생성
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  console.log(`${req.method} ${pathname}`);

  // API 라우팅
  if (pathname.startsWith('/api/')) {
    // query string을 req.query로 변환
    req.query = query;

    try {
      if (pathname === '/api/naver') {
        await naverHandler(req, res);
      } else if (pathname === '/api/coupang') {
        await coupangHandler(req, res);
      } else if (pathname === '/api/gmarket') {
        await gmarketHandler(req, res);
      } else if (pathname === '/api/11st') {
        await elevenStHandler(req, res);
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'API endpoint not found' }));
      }
    } catch (error) {
      console.error('API Error:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Internal server error', message: error.message }));
    }
    return;
  }

  // 정적 파일 서빙
  let filePath = path.join(__dirname, 'public', pathname === '/' ? 'index.html' : pathname);
  const extname = path.extname(filePath);
  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // 404 에러
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Page Not Found</h1>', 'utf-8');
      } else {
        // 서버 에러
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`, 'utf-8');
      }
    } else {
      // 파일 전송 성공
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// 서버 시작
server.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(50));
  console.log('🎉 (주)플레이지 최저가 검색 시스템 서버 시작');
  console.log('='.repeat(50));
  console.log(`🌐 서버 주소: http://localhost:${PORT}`);
  console.log(`📁 정적 파일: ./public`);
  console.log(`🔌 API 엔드포인트:`);
  console.log(`   - /api/naver   (네이버쇼핑)`);
  console.log(`   - /api/coupang (쿠팡)`);
  console.log(`   - /api/gmarket (G마켓)`);
  console.log(`   - /api/11st    (11번가)`);
  console.log('='.repeat(50));
  console.log('💡 환경변수 설정 안내:');
  console.log('   NAVER_CLIENT_ID, NAVER_CLIENT_SECRET');
  console.log('   COUPANG_ACCESS_KEY, COUPANG_SECRET_KEY');
  console.log('   GMARKET_API_KEY, ELEVENST_API_KEY');
  console.log('='.repeat(50));
  console.log('✅ 서버가 정상적으로 실행 중입니다!');
  console.log('');
});

// 에러 핸들링
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ 포트 ${PORT}가 이미 사용 중입니다.`);
    process.exit(1);
  } else {
    console.error('❌ 서버 오류:', error);
    throw error;
  }
});

// 프로세스 종료 처리
process.on('SIGTERM', () => {
  console.log('\n서버를 종료합니다...');
  server.close(() => {
    console.log('✅ 서버가 정상적으로 종료되었습니다.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n서버를 종료합니다...');
  server.close(() => {
    console.log('✅ 서버가 정상적으로 종료되었습니다.');
    process.exit(0);
  });
});
