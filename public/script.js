// 전역 변수
let allProducts = [];
let currentFilter = 'all';
let currentSort = 'price-low';

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    console.log('플레이지 최저가 검색 시스템 시작');
    
    // Enter 키 이벤트 리스너 추가
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchProduct();
            }
        });
        
        // 포커스
        searchInput.focus();
    }
});

// 상품 검색 함수
async function searchProduct() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (!query) {
        alert('검색어를 입력해주세요');
        searchInput.focus();
        return;
    }
    
    console.log('검색 시작:', query);
    
    // UI 상태 변경
    showSearchStatus(true, `"${query}" 검색 중...`);
    hideAllSections();
    
    try {
        // 여러 플랫폼에서 동시에 검색
        const results = await Promise.allSettled([
            searchNaver(query),
            searchCoupang(query),
            searchGmarket(query),
            search11st(query)
        ]);
        
        // 모든 결과 합치기
        allProducts = [];
        
        results.forEach((result, index) => {
            if (result.status === 'fulfilled' && result.value) {
                allProducts = allProducts.concat(result.value);
            } else {
                console.warn(`플랫폼 ${index} 검색 실패:`, result.reason);
            }
        });
        
        console.log('총 검색 결과:', allProducts.length);
        
        // 검색 결과 표시
        if (allProducts.length > 0) {
            showResults();
        } else {
            showNoResults(query);
        }
        
    } catch (error) {
        console.error('검색 오류:', error);
        showError('검색 중 오류가 발생했습니다: ' + error.message);
    } finally {
        showSearchStatus(false);
    }
}

// 네이버 쇼핑 검색
async function searchNaver(query) {
    try {
        const response = await fetch(`/api/naver?query=${encodeURIComponent(query)}&display=20`);
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || '네이버 API 호출 실패');
        }
        
        return data.items.map(item => ({
            ...item,
            platform: 'naver',
            platformName: '네이버쇼핑'
        }));
    } catch (error) {
        console.error('네이버 검색 오류:', error);
        return [];
    }
}

// 쿠팡 검색 (API 엔드포인트 호출)
async function searchCoupang(query) {
    try {
        const response = await fetch(`/api/coupang?query=${encodeURIComponent(query)}&display=20`);
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || '쿠팡 API 호출 실패');
        }
        
        return data.items.map(item => ({
            ...item,
            platform: 'coupang',
            platformName: '쿠팡'
        }));
    } catch (error) {
        console.error('쿠팡 검색 오류:', error);
        return [];
    }
}

// G마켓 검색
async function searchGmarket(query) {
    try {
        const response = await fetch(`/api/gmarket?query=${encodeURIComponent(query)}&display=20`);
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || 'G마켓 API 호출 실패');
        }
        
        return data.items.map(item => ({
            ...item,
            platform: 'gmarket',
            platformName: 'G마켓'
        }));
    } catch (error) {
        console.error('G마켓 검색 오류:', error);
        return [];
    }
}

// 11번가 검색
async function search11st(query) {
    try {
        const response = await fetch(`/api/11st?query=${encodeURIComponent(query)}&display=20`);
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || '11번가 API 호출 실패');
        }
        
        return data.items.map(item => ({
            ...item,
            platform: '11st',
            platformName: '11번가'
        }));
    } catch (error) {
        console.error('11번가 검색 오류:', error);
        return [];
    }
}

// 검색 상태 표시
function showSearchStatus(show, text = '검색 중...') {
    const statusDiv = document.getElementById('searchStatus');
    const statusText = document.getElementById('statusText');
    
    if (show) {
        statusDiv.style.display = 'block';
        statusText.textContent = text;
    } else {
        statusDiv.style.display = 'none';
    }
}

// 모든 섹션 숨기기
function hideAllSections() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('lowestPriceCard').style.display = 'none';
    document.getElementById('resultsContainer').style.display = 'none';
}

// 결과 표시
function showResults() {
    hideAllSections();
    
    // 최저가 정보 표시
    updateLowestPriceCard();
    
    // 플랫폼별 카운트 업데이트
    updatePlatformCounts();
    
    // 결과 컨테이너 표시
    document.getElementById('resultsContainer').style.display = 'block';
    
    // 상품 렌더링
    renderProducts();
}

// 최저가 카드 업데이트
function updateLowestPriceCard() {
    const lowestPriceCard = document.getElementById('lowestPriceCard');
    
    if (allProducts.length === 0) {
        lowestPriceCard.style.display = 'none';
        return;
    }
    
    // 가격 순으로 정렬하여 최저가 찾기
    const sortedByPrice = [...allProducts].sort((a, b) => a.price - b.price);
    const lowest = sortedByPrice[0];
    const highest = sortedByPrice[sortedByPrice.length - 1];
    
    document.getElementById('lowestPrice').textContent = formatPrice(lowest.price);
    document.getElementById('lowestPlatform').textContent = lowest.platformName;
    document.getElementById('priceRange').textContent = 
        `${formatPrice(lowest.price)} ~ ${formatPrice(highest.price)}`;
    
    lowestPriceCard.style.display = 'block';
}

// 플랫폼별 카운트 업데이트
function updatePlatformCounts() {
    const counts = {
        all: allProducts.length,
        naver: allProducts.filter(p => p.platform === 'naver').length,
        coupang: allProducts.filter(p => p.platform === 'coupang').length,
        gmarket: allProducts.filter(p => p.platform === 'gmarket').length,
        '11st': allProducts.filter(p => p.platform === '11st').length
    };
    
    Object.keys(counts).forEach(key => {
        const countElement = document.getElementById(`count-${key}`);
        if (countElement) {
            countElement.textContent = counts[key];
        }
    });
}

// 상품 렌더링
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    
    // 필터링
    let filteredProducts = currentFilter === 'all' 
        ? allProducts 
        : allProducts.filter(p => p.platform === currentFilter);
    
    // 정렬
    filteredProducts = sortProducts(filteredProducts, currentSort);
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1;">
                <div class="no-results-icon">📦</div>
                <h3>검색 결과가 없습니다</h3>
                <p>다른 플랫폼을 선택해보세요</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

// 상품 카드 생성
function createProductCard(product) {
    return `
        <div class="product-card" onclick="window.open('${product.link}', '_blank')">
            <img src="${product.image}" alt="${product.title}" class="product-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 200%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22300%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23999%22 font-size=%2220%22%3E이미지 없음%3C/text%3E%3C/svg%3E'">
            <span class="platform-badge ${product.platform}">${product.platformName}</span>
            <div class="product-title">${product.title}</div>
            <div class="product-price">${formatPrice(product.price)}</div>
            <div class="product-mall">${product.mallName || product.platformName}</div>
            <a href="${product.link}" target="_blank" class="product-link" onclick="event.stopPropagation()">
                상품 보기
            </a>
        </div>
    `;
}

// 가격 포맷팅
function formatPrice(price) {
    if (!price || price === 0) return '가격 정보 없음';
    return price.toLocaleString('ko-KR') + '원';
}

// 플랫폼 필터링
function filterPlatform(platform) {
    currentFilter = platform;
    
    // 탭 활성화 상태 변경
    document.querySelectorAll('.platform-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // 상품 다시 렌더링
    renderProducts();
}

// 정렬
function sortResults() {
    const sortSelect = document.getElementById('sortSelect');
    currentSort = sortSelect.value;
    renderProducts();
}

// 상품 정렬 함수
function sortProducts(products, sortType) {
    const sorted = [...products];
    
    switch (sortType) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'platform':
            return sorted.sort((a, b) => a.platformName.localeCompare(b.platformName));
        default:
            return sorted;
    }
}

// 검색 결과 없음 표시
function showNoResults(query) {
    hideAllSections();
    
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = `
        <div class="no-results" style="grid-column: 1/-1;">
            <div class="no-results-icon">🔍</div>
            <h3>"${query}"에 대한 검색 결과가 없습니다</h3>
            <p>다른 검색어를 시도해보세요<br>정확한 제품명이나 모델번호를 입력하면 더 좋은 결과를 얻을 수 있습니다</p>
        </div>
    `;
    
    document.getElementById('resultsContainer').style.display = 'block';
}

// 오류 표시
function showError(message) {
    hideAllSections();
    
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = `
        <div class="no-results" style="grid-column: 1/-1;">
            <div class="no-results-icon">⚠️</div>
            <h3>오류가 발생했습니다</h3>
            <p>${message}</p>
        </div>
    `;
    
    document.getElementById('resultsContainer').style.display = 'block';
}

// 엑셀 다운로드
function downloadExcel() {
    if (allProducts.length === 0) {
        alert('다운로드할 데이터가 없습니다');
        return;
    }
    
    // CSV 형식으로 변환
    const headers = ['순위', '플랫폼', '상품명', '가격', '판매처', '링크'];
    const rows = allProducts.map((product, index) => [
        index + 1,
        product.platformName,
        product.title.replace(/,/g, ' '), // 쉼표 제거
        product.price,
        product.mallName || product.platformName,
        product.link
    ]);
    
    let csvContent = '\uFEFF'; // UTF-8 BOM
    csvContent += headers.join(',') + '\n';
    csvContent += rows.map(row => row.join(',')).join('\n');
    
    // 다운로드
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const date = new Date().toISOString().split('T')[0];
    link.setAttribute('href', url);
    link.setAttribute('download', `플레이지_최저가검색_${date}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('엑셀 다운로드 완료');
}

// 디버깅용 콘솔 로그
console.log('Script loaded successfully');
