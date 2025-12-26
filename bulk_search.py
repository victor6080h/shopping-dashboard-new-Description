#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
대량 제품 최저가 검색 스크립트
"""

import requests
import json
import time
import sys
from datetime import datetime
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

# 설정
API_BASE_URL = "http://localhost:3000/api"
PLATFORMS = ['naver', 'coupang', 'gmarket', '11st']
DELAY_BETWEEN_REQUESTS = 0.5  # 초

def search_product(query):
    """모든 플랫폼에서 제품 검색"""
    all_results = []
    
    for platform in PLATFORMS:
        try:
            url = f"{API_BASE_URL}/{platform}"
            params = {'query': query, 'display': 10}
            
            response = requests.get(url, params=params, timeout=10)
            data = response.json()
            
            if data.get('success') and data.get('items'):
                all_results.extend(data['items'])
                print(f"  - {platform}: {len(data['items'])}개 발견")
            else:
                print(f"  - {platform}: 결과 없음")
                
        except Exception as e:
            print(f"  - {platform} 오류: {str(e)}")
        
        time.sleep(DELAY_BETWEEN_REQUESTS)
    
    return all_results

def find_lowest_price(products):
    """최저가 제품 찾기"""
    if not products:
        return None
    
    # 가격순 정렬
    sorted_products = sorted(products, key=lambda x: x.get('price', float('inf')))
    return sorted_products[0] if sorted_products else None

def create_excel_report(results, output_file):
    """엑셀 보고서 생성"""
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "최저가 검색 결과"
    
    # 스타일 정의
    header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
    header_font = Font(bold=True, color="FFFFFF", size=11)
    border = Border(
        left=Side(style='thin'),
        right=Side(style='thin'),
        top=Side(style='thin'),
        bottom=Side(style='thin')
    )
    
    # 헤더 작성
    headers = ['순번', '제품명', '최저가', '플랫폼', '판매처', '상품 링크', '검색 결과 수']
    ws.append(headers)
    
    # 헤더 스타일 적용
    for cell in ws[1]:
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal='center', vertical='center')
        cell.border = border
    
    # 데이터 작성
    for idx, result in enumerate(results, 1):
        product_name = result['product_name']
        lowest = result.get('lowest_price_item')
        total_results = result.get('total_results', 0)
        
        if lowest:
            row = [
                idx,
                product_name,
                lowest.get('price', 'N/A'),
                lowest.get('platformName', 'N/A'),
                lowest.get('mallName', 'N/A'),
                lowest.get('link', 'N/A'),
                total_results
            ]
        else:
            row = [idx, product_name, '검색 결과 없음', '-', '-', '-', 0]
        
        ws.append(row)
        
        # 셀 스타일 적용
        for cell in ws[idx + 1]:
            cell.border = border
            cell.alignment = Alignment(horizontal='left', vertical='center')
        
        # 가격 셀 포맷
        if lowest:
            price_cell = ws.cell(row=idx + 1, column=3)
            price_cell.number_format = '#,##0'
            price_cell.alignment = Alignment(horizontal='right', vertical='center')
    
    # 열 너비 조정
    ws.column_dimensions['A'].width = 8
    ws.column_dimensions['B'].width = 50
    ws.column_dimensions['C'].width = 15
    ws.column_dimensions['D'].width = 12
    ws.column_dimensions['E'].width = 15
    ws.column_dimensions['F'].width = 60
    ws.column_dimensions['G'].width = 12
    
    # 저장
    wb.save(output_file)
    print(f"\n✅ 엑셀 보고서 저장 완료: {output_file}")

def main():
    print("=" * 80)
    print("🔍 아이큐박스 제품 최저가 대량 검색 시스템")
    print("=" * 80)
    
    # 제품 목록 로드
    try:
        with open('/home/user/webapp/products_to_search.json', 'r', encoding='utf-8') as f:
            products = json.load(f)
    except FileNotFoundError:
        print("❌ products_to_search.json 파일을 찾을 수 없습니다.")
        return
    
    total_products = len(products)
    print(f"\n총 {total_products}개 제품을 검색합니다.\n")
    
    results = []
    
    for idx, product_name in enumerate(products, 1):
        print(f"[{idx}/{total_products}] 검색 중: {product_name}")
        
        # 검색
        search_results = search_product(product_name)
        
        # 최저가 찾기
        lowest_price_item = find_lowest_price(search_results)
        
        result = {
            'product_name': product_name,
            'total_results': len(search_results),
            'lowest_price_item': lowest_price_item,
            'all_results': search_results
        }
        
        results.append(result)
        
        if lowest_price_item:
            print(f"  ✅ 최저가: {lowest_price_item['price']:,}원 ({lowest_price_item['platformName']})")
        else:
            print(f"  ⚠️ 검색 결과 없음")
        
        print()
    
    # 결과 요약
    print("\n" + "=" * 80)
    print("📊 검색 완료!")
    print("=" * 80)
    
    found_count = sum(1 for r in results if r['lowest_price_item'])
    not_found_count = total_products - found_count
    
    print(f"총 검색: {total_products}개")
    print(f"검색 성공: {found_count}개")
    print(f"검색 실패: {not_found_count}개")
    
    # 엑셀 보고서 생성
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    output_file = f'/home/user/webapp/최저가_검색결과_{timestamp}.xlsx'
    
    create_excel_report(results, output_file)
    
    # JSON 결과도 저장
    json_file = f'/home/user/webapp/최저가_검색결과_{timestamp}.json'
    with open(json_file, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    
    print(f"✅ JSON 결과 저장 완료: {json_file}")
    print("\n검색이 완료되었습니다! 🎉")

if __name__ == '__main__':
    main()
