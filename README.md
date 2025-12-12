# (주)플레이지 - 최저가 검색 시스템

## 🎯 프로젝트 소개

(주)플레이지에서 사용하는 최저가 검색 웹사이트입니다.  
제품명 또는 제품번호를 입력하면 모든 주요 온라인 플랫폼에서 최저가를 검색하고 비교할 수 있습니다.

## ✨ 주요 기능

- 🔍 **통합 검색**: 제품명 또는 제품번호로 한 번에 검색
- 💰 **최저가 비교**: 모든 플랫폼의 가격을 실시간 비교
- 🏪 **다중 플랫폼 지원**:
  - 네이버쇼핑
  - 쿠팡
  - G마켓
  - 11번가
- 📊 **정렬 및 필터링**: 가격순, 플랫폼별 필터링
- 📥 **엑셀 다운로드**: 검색 결과를 CSV로 저장
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원

## 🚀 시작하기

### 필수 요구사항

- Node.js 18.x 이상
- npm 또는 yarn

### 설치 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 서버 실행
npm start
```

### 환경변수 설정

`.env` 파일을 생성하고 다음 환경변수를 설정하세요:

```env
# 네이버 쇼핑 API
NAVER_CLIENT_ID=your_naver_client_id
NAVER_CLIENT_SECRET=your_naver_client_secret

# 쿠팡 파트너스 API (선택)
COUPANG_ACCESS_KEY=your_coupang_access_key
COUPANG_SECRET_KEY=your_coupang_secret_key

# G마켓 API (선택)
GMARKET_API_KEY=your_gmarket_api_key

# 11번가 API (선택)
ELEVENST_API_KEY=your_11st_api_key
```

**참고**: API 키가 설정되지 않은 플랫폼은 테스트 데이터를 반환합니다.

## 📁 프로젝트 구조

```
shopping-dashboard/
├── api/                    # API 엔드포인트
│   ├── naver.js           # 네이버쇼핑 API
│   ├── coupang.js         # 쿠팡 API
│   ├── gmarket.js         # G마켓 API
│   └── 11st.js            # 11번가 API
├── public/                 # 정적 파일
│   ├── index.html         # 메인 페이지
│   ├── style.css          # 스타일시트
│   └── script.js          # 클라이언트 스크립트
├── server.js              # Node.js 서버
├── package.json           # 프로젝트 설정
└── README.md             # 프로젝트 문서
```

## 🔌 API 엔드포인트

### 네이버쇼핑 검색
```
GET /api/naver?query={검색어}&display={개수}
```

### 쿠팡 검색
```
GET /api/coupang?query={검색어}&display={개수}
```

### G마켓 검색
```
GET /api/gmarket?query={검색어}&display={개수}
```

### 11번가 검색
```
GET /api/11st?query={검색어}&display={개수}
```

## 💻 사용 방법

1. **검색하기**: 상단 검색창에 제품명 또는 제품번호 입력
2. **결과 확인**: 모든 플랫폼의 검색 결과와 최저가 정보 확인
3. **필터링**: 원하는 플랫폼만 선택하여 보기
4. **정렬**: 낮은 가격순, 높은 가격순, 플랫폼별 정렬
5. **다운로드**: 엑셀 다운로드 버튼으로 결과 저장

## 🌐 배포

### Vercel 배포

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel

# 환경변수 설정
vercel env add NAVER_CLIENT_ID
vercel env add NAVER_CLIENT_SECRET
```

### 기타 플랫폼

- **Netlify**: `vercel.json` 대신 `netlify.toml` 사용
- **AWS/Azure**: Node.js 서버로 직접 배포

## 🛠 기술 스택

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js, Express-style handlers
- **APIs**: 
  - 네이버 쇼핑 검색 API
  - 쿠팡 파트너스 API
  - G마켓 Open API
  - 11번가 Open API
- **Deployment**: Vercel (Serverless Functions)

## 📝 API 키 발급 방법

### 네이버 쇼핑 API
1. [네이버 개발자 센터](https://developers.naver.com/) 접속
2. 애플리케이션 등록
3. 쇼핑 검색 API 활성화
4. Client ID, Client Secret 복사

### 쿠팡 파트너스 API
1. [쿠팡 파트너스](https://partners.coupang.com/) 가입
2. API 키 신청
3. Access Key, Secret Key 발급

### G마켓 API
1. [G마켓 개발자 센터](http://developer.gmarket.co.kr/) 접속
2. API 신청 및 승인
3. API Key 발급

### 11번가 API
1. [11번가 개발자 센터](http://openapi.11st.co.kr/) 접속
2. 회원가입 및 API 신청
3. API Key 발급

## 🔒 보안 주의사항

- API 키는 절대 클라이언트 사이드에 노출하지 마세요
- 환경변수는 `.env` 파일에 저장하고 `.gitignore`에 추가하세요
- 프로덕션 환경에서는 반드시 HTTPS를 사용하세요

## 📄 라이선스

Copyright (c) 2024 (주)플레이지. All rights reserved.

## 👥 개발자

- **(주)플레이지 개발팀**

## 📞 문의

기술 지원이 필요하시면 개발팀에 문의해주세요.

---

**Made with ❤️ by (주)플레이지**
