#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import requests
import json
import time
from datetime import datetime
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

# 설정
API_BASE_URL = "http://localhost:3000/api"
PLATFORMS = ['coupang', 'gmarket', '11st']
DELAY = 0.4  # 서버 부하 방지

def search_product(query):
    """모든 플랫폼에서 검색"""
    all_results = []
    for platform in PLATFORMS:
        try:
            url = f"{API_BASE_URL}/{platform}"
            response = requests.get(url, params={'query': query, 'display': 10}, timeout=10)
            data = response.json()
            if data.get('success') and data.get('items'):
                all_results.extend(data['items'])
        except Exception as e:
            print(f"    {platform} 오류: {str(e)[:50]}")
        time.sleep(DELAY)
    return all_results

# 제품 목록 로드
with open('/home/user/webapp/products_to_search.json', 'r', encoding='utf-8') as f:
    products = json.load(f)

total = len(products)
print(f"{'='*80}")
print(f"🔍 총 {total}개 제품 최저가 검색 시작")
print(f"{'='*80}\n")

results = []
found_count = 0
not_found_count = 0

for idx, product_name in enumerate(products, 1):
    print(f"[{idx}/{total}] {product_name[:60]}")
    
    search_results = search_product(product_name)
    
    if search_results:
        lowest = min(search_results, key=lambda x: x.get('price', float('inf')))
        platform_name = lowest.get('platformName', lowest.get('mallName', '알수없음'))
        print(f"  ✅ 최저가: {lowest.get('price', 0):,}원 ({platform_name}) - {len(search_results)}개 발견")
        results.append({
            'product_name': product_name,
            'lowest_price': lowest.get('price', 0),
            'platform': platform_name,
            'mall': lowest.get('mallName', ''),
            'link': lowest.get('link', ''),
            'title': lowest.get('title', ''),
            'total_found': len(search_results)
        })
        found_count += 1
    else:
        print(f"  ⚠️ 검색 결과 없음")
        results.append({
            'product_name': product_name,
            'lowest_price': None,
            'platform': '-',
            'mall': '-',
            'link': '-',
            'title': '-',
            'total_found': 0
        })
        not_found_count += 1
    
    # 진행률 표시
    if idx % 10 == 0:
        print(f"\n📊 진행률: {idx}/{total} ({idx/total*100:.1f}%) | 성공: {found_count} | 실패: {not_found_count}\n")

# 최종 결과
print(f"\n{'='*80}")
print(f"✅ 검색 완료!")
print(f"{'='*80}")
print(f"총 제품: {total}개")
print(f"검색 성공: {found_count}개")
print(f"검색 실패: {not_found_count}개")
print(f"성공률: {found_count/total*100:.1f}%")

# 엑셀 생성
print(f"\n📝 엑셀 파일 생성 중...")
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "최저가 검색결과"

# 스타일
header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF", size=11)
border = Border(
    left=Side(style='thin'), right=Side(style='thin'),
    top=Side(style='thin'), bottom=Side(style='thin')
)

# 헤더
headers = ['순번', '제품명', '최저가(원)', '플랫폼', '판매처', '매칭된 상품명', '링크', '검색결과수']
ws.append(headers)

for cell in ws[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal='center', vertical='center')
    cell.border = border

# 데이터
for idx, r in enumerate(results, 1):
    ws.append([
        idx,
        r['product_name'],
        r['lowest_price'] if r['lowest_price'] else '검색결과없음',
        r['platform'],
        r['mall'],
        r['title'],
        r['link'],
        r['total_found']
    ])
    
    # 가격 셀 포맷
    if r['lowest_price']:
        price_cell = ws.cell(row=idx+1, column=3)
        price_cell.number_format = '#,##0'
        price_cell.alignment = Alignment(horizontal='right')

# 열 너비
ws.column_dimensions['A'].width = 7
ws.column_dimensions['B'].width = 50
ws.column_dimensions['C'].width = 15
ws.column_dimensions['D'].width = 12
ws.column_dimensions['E'].width = 15
ws.column_dimensions['F'].width = 50
ws.column_dimensions['G'].width = 60
ws.column_dimensions['H'].width = 12

timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
output_file = f'/home/user/webapp/아이큐박스_최저가검색결과_{timestamp}.xlsx'
wb.save(output_file)

print(f"✅ 엑셀 파일 저장 완료: {output_file}")

# JSON도 저장
json_file = f'/home/user/webapp/아이큐박스_최저가검색결과_{timestamp}.json'
with open(json_file, 'w', encoding='utf-8') as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print(f"✅ JSON 파일 저장 완료: {json_file}")
print(f"\n🎉 모든 작업이 완료되었습니다!")
