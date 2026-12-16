/* 같이가멍 v0.2 — 공공데이터 실연동 목록 (자동 생성: build-public-data.py)
   한국관광공사 반려동물 동반여행 API(KorPetTourService2) + 한국문화정보원 파일데이터 · 연동 기준일 2026-12-17
   총 178곳 (관광공사 163 · 문화정보원 15) */
window.PUBLIC_DATA_META = {
 "version": "v0.2",
 "syncedAt": "2026-12-17",
 "total": 178,
 "sources": [
  {
   "name": "한국관광공사",
   "dataset": "반려동물 동반여행 정보",
   "api": "KorPetTourService2",
   "url": "https://www.data.go.kr/data/15135102/openapi.do",
   "note": "areaBasedList2 목록 · detailPetTour2 동반조건 · detailIntro2 운영시간",
   "count": 163,
   "asof": "2026-12-17"
  },
  {
   "name": "한국문화정보원",
   "dataset": "전국 반려동물 동반 가능 문화시설 위치 데이터",
   "url": "https://www.data.go.kr/data/15111389/fileData.do",
   "note": "파일데이터(2025-03-24 배포) · 행별 기준일 표시",
   "rows": 70650,
   "count": 15,
   "asof": null
  }
 ],
 "counts": {
  "bySource": {
   "한국관광공사": 163,
   "한국문화정보원": 15
  },
  "byCat": {
   "숙소": 30,
   "카페": 44,
   "식당": 28,
   "여행": 76
  },
  "byRegion": {
   "순천·여수": 29,
   "서울": 26,
   "경기·가평": 19,
   "부산·경남": 19,
   "기타 전국": 85
  },
  "withImage": 112
 },
 "source": "한국관광공사 · 한국문화정보원",
 "dataset": "반려동물 동반여행 정보 + 전국 반려동물 동반 가능 문화시설",
 "fileDate": "2025-03-24",
 "url": "https://www.data.go.kr/data/15135102/openapi.do",
 "rows": 70650,
 "picked": 178
};
window.PUBLIC_PLACES = [
 {
  "id": "t3101971",
  "name": "나모:온",
  "cat": "숙소",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 호남길 140 (저전동)",
  "tel": "0507-1319-4205, https://blog.naver.com/namo_on",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "확인 전",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-06-30",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 가능 견종: 불가 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3101971"
 },
 {
  "id": "k5",
  "name": "느낌 스파펜션",
  "cat": "숙소",
  "private": true,
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전라남도 여수시",
  "addr": "전라남도 여수시 돌산읍 계동로 536",
  "tel": "050-5765-0699",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "tags": [
   "공공데이터",
   "실내동반",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내·야외",
   "large": "불가",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 15:00~11:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 소형"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 18.8,
  "my": 68.0,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t3533123",
  "name": "두언27",
  "cat": "숙소",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 율촌면 두언길 27",
  "tel": "0507-1494-2211",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-06-30",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 두언D"
   }
  ],
  "cautions": [
   "반려견의 배변은 보호자가",
   "반드시 처리해야 함"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533123"
 },
 {
  "id": "k1",
  "name": "순천 노을펜션",
  "cat": "숙소",
  "private": true,
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전라남도 순천시",
  "addr": "전라남도 순천시 별량면 일출길 322-6",
  "tel": "0507-1425-8609",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내·야외",
   "large": "실내·야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 14:00~11:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 5kg 미만"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 30.5,
  "my": 79.6,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t2621735",
  "name": "자연담은(자연담은펜션)",
  "cat": "숙소",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 돌산읍 돌산로 3086",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": true,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-06-30",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 10kg미만 소형견 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 매너벨트 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2621735"
 },
 {
  "id": "k4",
  "name": "곰발이네 애견카페",
  "cat": "카페",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전라남도 순천시",
  "addr": "전라남도 순천시 상사면 상사호길 409",
  "tel": "0507-1382-2082",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내·야외",
   "large": "실내·야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "금~수 10:00~18:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 15kg 이하"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 매주 목요일"
  ],
  "revs": [],
  "reports": [],
  "mx": 8.2,
  "my": 73.1,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t2718743",
  "name": "브루웍스",
  "cat": "카페",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 역전길 61 (조곡동)",
  "tel": "0507-1334-2545",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-30",
  "kind": "public",
  "hours": "10:00~22:00 (마지막 주문 21:50) · 설·추석 당일은 13:00부터 영업",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 이동장(켄넬)에 들어가는 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "반려견의 몸체가 땅에 닿으면 동반 불가",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2718743"
 },
 {
  "id": "t3444492",
  "name": "최대감벌교꼬막",
  "cat": "식당",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 낙안면 삼일로 63",
  "tel": "0507-1359-3262",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "월~금 09:00~20:00 · 휴무 매주 2번째 수요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 이동장(켄넬)사용,기타"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/10/3444310_image2_1.jpg",
  "contentId": "3444492"
 },
 {
  "id": "k6",
  "name": "거북선공원",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전라남도 여수시",
  "addr": "전라남도 여수시 거북선공원2길 10",
  "tel": "061-659-4627",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "tags": [
   "공공데이터",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "야외",
   "large": "야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 00:00~24:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "warn",
    "t": "목줄, 배변봉투"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 29.6,
  "my": 72.8,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t2795458",
  "name": "기적의놀이터 3호 시가모노",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 서면 선평리 818-23",
  "tel": "순천시청 공원녹지과 061-749-6334",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/74/3495974_image2_1.jpg",
  "contentId": "2795458"
 },
 {
  "id": "k2",
  "name": "낙안읍성민속마을",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전라남도 순천시",
  "addr": "전라남도 순천시 낙안면 충민길 30",
  "tel": "061-749-8831",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "tags": [
   "공공데이터",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "야외",
   "large": "야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 2~4월, 10월 09:00~18:00, 5~9월 08:30~18:30, 1, 11, 12월 09:00~17:30",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "warn",
    "t": "목줄"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 21.1,
  "my": 85.9,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t2647847",
  "name": "낭만포차거리",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 하멜로 102",
  "tel": "061-659-5699",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-26",
  "kind": "public",
  "hours": "[동,하절기 동일] 18:00~01:00 · 휴무 매월 첫째 주 수요일 · 연휴에 포함된 경우와 4~6월/8~10월 제외",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "매장별 정책이 상이하므로 개별 문의 필요",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/47/3422947_image2_1.png",
  "contentId": "2647847"
 },
 {
  "id": "t128755",
  "name": "돌산공원",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 돌산읍 우두리 산 1",
  "tel": "061-659-4628",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-02",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/54/3534454_image2_1.jpg",
  "contentId": "128755"
 },
 {
  "id": "t127547",
  "name": "만성리 검은모래해변",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 만성리길 15-1",
  "tel": "061-651-4525",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "해수욕장 개장 기간에는 혼잡도에 따라 동반이 불가할 수 있음",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/64/3306364_image2_1.jpg",
  "contentId": "127547"
 },
 {
  "id": "k3",
  "name": "송광사",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전라남도 순천시",
  "addr": "전라남도 순천시 송광면 송광사안길 100",
  "tel": "061-755-0107",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "tags": [
   "공공데이터",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "야외",
   "large": "야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 하절기 06:00~19:00, 동절기 07:00~18:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "warn",
    "t": "목줄, 배변봉투"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 9.4,
  "my": 82.4,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t126850",
  "name": "순천 검단산성",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 해룡면 성산리 산84",
  "tel": "순천시청 문화유산과 061-749-6810",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-04",
  "kind": "public",
  "hours": "07:00~18:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/85/4001785_image2_1.jpg",
  "contentId": "126850"
 },
 {
  "id": "t126317",
  "name": "순천 고인돌 공원",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 송광면 고인돌길 543 (송광면)",
  "tel": "061-755-8363",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-10",
  "kind": "public",
  "hours": "[3~10월]- 09:00~18:00 / 입장 마감 17:00 · [11~2월]- 09:00~17:00 / 입장 마감 16:00 · 휴무 설·추석",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 일부 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "10kg 이하 출입 가능",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/01/4151601_image2_1.jpg",
  "contentId": "126317"
 },
 {
  "id": "t127931",
  "name": "순천 낙안읍성",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 낙안면 충민길 30",
  "tel": "061-749-8831",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "1월/11월~12월 09:00~17:30~2월~4월/10월 09:00~18:00~5월~9월 08:30~18:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "목줄은 2m미터 이내로 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/81/4099881_image2_1.jpg",
  "contentId": "127931"
 },
 {
  "id": "t2469439",
  "name": "순천 드라마촬영장",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 비례골길 24 (조례동)",
  "tel": "061-749-4540",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "09:00~18:00 (입장 마감 17:00)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 맹견 제외 생후 6개월 이상 반려동물등록 및 종합예방접종이 완료된 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "어두운 실내는 동반 불가(순양극장, 추억의 고고장, 88노래방, 시간여행, 영화속으로 등)",
   "공격성을 보이는 반려동물은 시설 이용 중에도 퇴장 조치",
   "목줄 2m 이내 유지 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/26/4066426_image2_1.jpg",
  "contentId": "2469439"
 },
 {
  "id": "t2792555",
  "name": "순천 문화의거리",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 영동길 18 (행동)",
  "tel": "순천시청 문화예술과 061-749-6802",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/24/4121524_image2_1.jpg",
  "contentId": "2792555"
 },
 {
  "id": "t126730",
  "name": "순천만습지",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 순천만길 513-25",
  "tel": "061-749-3114",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "[3월~4월/9월~10월]08:00~18:00 · [5월~8월]08:00~19:00 · [11월~2월]08:00~17:00 · 관람 시간은 입장마감으로부터 1시간까지 가능 · 야간천문대 이용은 계절별 탄력 운영/사전 인터넷 접수(프로그램시작 30분 전부터 출구를 통해 입장 가능) · 휴무 매월 마지막 주 월요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 주차장 인근 반려동물 놀이터"
   }
  ],
  "cautions": [
   "순천만습지는 동반 불가",
   "주차장 인근 반려견 놀이터 동반 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/14/4088614_image2_1.jpg",
  "contentId": "126730"
 },
 {
  "id": "t126749",
  "name": "순천왜성",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 해룡면 신성리",
  "tel": "국가유산과 061-749-3813",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-10-22",
  "kind": "public",
  "hours": "운영시간 정보 없음",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/51/3557751_image2_1.jpg",
  "contentId": "126749"
 },
 {
  "id": "t1997202",
  "name": "여수 해상케이블카",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 돌산읍 돌산로 3600-1 (돌산읍)",
  "tel": "061-664-7301",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "09:30~21:30(매표마감 21:00) · 운행시간 및 매표시간은 상황에 따라 변경될 수 있음",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 이동장(켄넬)에 들어가는 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "몸 전체가 이동장(켄넬) 안에 들어가야 동반 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/64/3422964_image2_1.png",
  "contentId": "1997202"
 },
 {
  "id": "t2650064",
  "name": "예술의 섬 장도",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 웅천동",
  "tel": "안내 센터 061-692-0503",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "하절기(3월~10월) 06:00~21:00 / 동절기(11월~2월) 07:00~20:00 · 진섬다리 이용 제한 시간 안내 홈페이지 참조",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/00/4124800_image2_1.jpg",
  "contentId": "2650064"
 },
 {
  "id": "t2612869",
  "name": "이순신광장",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 중앙로 74 (중앙동)",
  "tel": "061-661-1746",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/07/3351107_image2_1.jpg",
  "contentId": "2612869"
 },
 {
  "id": "t2737298",
  "name": "조례호수공원",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 조례동 1867",
  "tel": "순천역 관광안내소 061-749-3107",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/18/4101618_image2_1.jpg",
  "contentId": "2737298"
 },
 {
  "id": "t126330",
  "name": "죽도봉공원",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 죽도봉길 81 (조곡동)",
  "tel": "순청시청 공원녹지과 061-749-6333",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/90/3495690_image2_1.jpg",
  "contentId": "126330"
 },
 {
  "id": "t2612863",
  "name": "하멜등대",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 여수시",
  "addr": "전남광주통합특별시 여수시 종화동 458-7",
  "tel": "하멜전시관 061-659-5706",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "하멜전시관 내부는 동반 불가",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource_photo/96/3544296_image2_1.JPG",
  "contentId": "2612863"
 },
 {
  "id": "t2792592",
  "name": "화포해변",
  "cat": "여행",
  "region": "suncheon",
  "regionName": "순천·여수",
  "area": "전남 순천시",
  "addr": "전남광주통합특별시 순천시 별량면 학산리",
  "tel": "순천시청 관광과 061-749-5794",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-10",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/38/3496238_image2_1.jpg",
  "contentId": "2792592"
 },
 {
  "id": "t3438659",
  "name": "그루브하우스",
  "cat": "숙소",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 동대문구",
  "addr": "서울특별시 동대문구 서울시립대로25길 10 (전농동) B101호",
  "tel": "010-7656-3228",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2024-12-18",
  "kind": "public",
  "hours": "입실 16:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 시각 장애인 안내견 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3438659"
 },
 {
  "id": "t3438431",
  "name": "사월 한옥",
  "cat": "숙소",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 성북구",
  "addr": "서울특별시 성북구 성북로 76-11 (성북동)",
  "tel": "0504-0904-2789",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2024-12-18",
  "kind": "public",
  "hours": "입실 17:00 · 퇴실 12:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 시각 장애인 안내견 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3438431"
 },
 {
  "id": "t3533146",
  "name": "준하우스3",
  "cat": "숙소",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 마포구",
  "addr": "서울특별시 마포구 월드컵북로6길 84 (동교동) 5층",
  "tel": "010-5652-4485",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-09-22",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 5kg 이하 숙박가능한 견종 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 자유이용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533146"
 },
 {
  "id": "k8",
  "name": "딩가 케이크",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울특별시 마포구",
  "addr": "서울특별시 마포구 동교로29길 68",
  "tel": "0303-8888-8889",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내",
   "large": "실내",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 11:30~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 81.5,
  "my": 30.6,
  "img": "",
  "contentId": ""
 },
 {
  "id": "k9",
  "name": "망원 휴개소",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울특별시 마포구",
  "addr": "서울특별시 마포구 희우정로 77",
  "tel": "0507-1322-0735",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내",
   "large": "실내",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "목~화 12:00~20:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 매주 수요일"
  ],
  "revs": [],
  "reports": [],
  "mx": 72.1,
  "my": 36.9,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t2938669",
  "name": "맥파이앤타이거 성수티룸",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 성동구",
  "addr": "서울특별시 성동구 성수이로 97 (성수동2가)",
  "tel": "0507-1306-1629",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-08-18",
  "kind": "public",
  "hours": "11:00~21:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "가능 (단, 반려동물 출입을 케이지에 한해서만 허용, 배설물 처리를 위한 비닐봉지 등을 구비한 이용객에 한하여 허용)"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2938669"
 },
 {
  "id": "k10",
  "name": "빙하기",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울특별시 마포구",
  "addr": "서울특별시 마포구 포은로 86-1",
  "tel": "0507-1372-6021",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내",
   "large": "실내",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "수~월 12:00~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 매주 화요일"
  ],
  "revs": [],
  "reports": [],
  "mx": 60.4,
  "my": 33.4,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t3075321",
  "name": "새들러하우스(SADDLER HAUS)",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 강남구",
  "addr": "서울특별시 강남구 도산대로17길 10 (신사동) B1",
  "tel": "070-8265-5541",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-04-14",
  "kind": "public",
  "hours": "09:30~18:30 (마지막 주문 17:00)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3075321"
 },
 {
  "id": "t2783352",
  "name": "스태픽스",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 종로구",
  "addr": "서울특별시 종로구 사직로9길 22 (필운동)",
  "tel": "0507-1345-2712",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-18",
  "kind": "public",
  "hours": "10:00~20:30 (주문마감 20:00) · 휴무 매월 마지막 주 월요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 맹견 제외 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/84/2790084_image2_1.jpg",
  "contentId": "2783352"
 },
 {
  "id": "t3444152",
  "name": "카페 아래로",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 관악구",
  "addr": "서울특별시 관악구 난곡로10길 10 (신림동)",
  "tel": "0507-1386-8655",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:00~22:00 (21:30 라스트오더)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 보조견 동반 입장 가능. 야외 좌석과 내부 1층만 허용됨. (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/30/3444230_image2_1.jpg",
  "contentId": "3444152"
 },
 {
  "id": "t3450526",
  "name": "카페우리",
  "cat": "카페",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 은평구",
  "addr": "서울특별시 은평구 녹번로1길 13 (녹번동) 1층",
  "tel": "070-4659-6570",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "월~금 08:30~17:30 (17:00 라스트오더) · 휴무 매주 토요일, 일요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 보조견 동반 입장 가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/38/3450438_image2_1.jpg",
  "contentId": "3450526"
 },
 {
  "id": "t2894951",
  "name": "유어네이키드치즈",
  "cat": "식당",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 성동구",
  "addr": "서울특별시 성동구 왕십리로10길 6 (성수동1가)",
  "tel": "02-2124-0924",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-03",
  "kind": "public",
  "hours": "[수요일~토요일]- 14:00~23:00 · [일요일]- 14:00~22:00 · 휴무 매주 월요일, 화요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/41/2894941_image2_1.jpg",
  "contentId": "2894951"
 },
 {
  "id": "t129501",
  "name": "낙산공원",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 종로구",
  "addr": "서울특별시 종로구 낙산길 41 (동숭동)",
  "tel": "02-743-7985~6",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-13",
  "kind": "public",
  "hours": "상시 개방 · 낙산 전시관 09:00~17:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/28/3506728_image2_1.jpg",
  "contentId": "129501"
 },
 {
  "id": "t2470006",
  "name": "동대문디자인플라자(DDP)",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 중구",
  "addr": "서울특별시 중구 을지로 281 (을지로7가)",
  "tel": "02-2153-0000",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-24",
  "kind": "public",
  "hours": "10:00~20:00 · 프로그램에 따라 일부공간 탄력운영 · 휴무 1월 1일 / 설·추석 당일 · 시설 별로 상이하므로 자세한 사항은 홈페이지 참조",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "안내견 제외 이동장 또는 이동가방으로만 실내 동반 가능 (*전시·행사 종류에 따라 변동 가능성 有)",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수",
   "목줄 1m 이내 길이로 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/06/3539606_image2_1.jpg",
  "contentId": "2470006"
 },
 {
  "id": "t264311",
  "name": "명동",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 중구",
  "addr": "서울특별시 중구 명동2가",
  "tel": "명동관광정보센터 02-778-0333",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "거리 내 매장은 개별 정책이 상이하므로 개별 문의 필요",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/96/3548996_image2_1.jpg",
  "contentId": "264311"
 },
 {
  "id": "t729167",
  "name": "반포대교 달빛무지개분수",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 서초구",
  "addr": "서울특별시 서초구 반포동 647",
  "tel": "무지개분수 운영사무실 02-3780-0578~9",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "[비수기(3월 15일~6월, 9~10월)] 12:00 / 19:30 / 20:00 / 20:30 / 21:00 · [성수기(7월~8월)] 12:00 / 19:30 / 20:00 / 20:30 / 21:00 / 21:30 · 매회 20분 가동 · 휴무 1월~3월 14일 / 11~12월 · 기상상황에 따라 분수 가동 중지될 수 있음",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/46/3515046_image2_1.jpg",
  "contentId": "729167"
 },
 {
  "id": "t822384",
  "name": "북서울꿈의숲",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 강북구",
  "addr": "서울특별시 강북구 월계로 173 (번동)",
  "tel": "02-2289-4000",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 입마개 착용,목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 강북구 운영 반려견 놀이터(우측 산 내부)"
   }
  ],
  "cautions": [
   "잔디광장 반려견 출입불가",
   "청운답원은 동반 불가",
   "맹견 및 대형견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/44/3540144_image2_1.jpg",
  "contentId": "822384"
 },
 {
  "id": "t126943",
  "name": "북악스카이 팔각정",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 종로구",
  "addr": "서울특별시 종로구 북악산로 267 (평창동)",
  "tel": "02-725-6602",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/33/2667333_image2_1.jpg",
  "contentId": "126943"
 },
 {
  "id": "t128611",
  "name": "서울숲",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 성동구",
  "addr": "서울특별시 성동구 뚝섬로 273",
  "tel": "02-460-2905~6",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-13",
  "kind": "public",
  "hours": "상시 개방 · 시설별 이용시간 상이하므로 홈페이지 참조",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 입마개 착용,목줄 착용"
   }
  ],
  "cautions": [
   "실내시설 동반불가",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource_photo/99/3580599_image2_1.jpg",
  "contentId": "128611"
 },
 {
  "id": "t754052",
  "name": "석촌호수",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 송파구",
  "addr": "서울특별시 송파구 잠실동",
  "tel": "서울 송파구청 공원녹지과 02-2147-3380",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,반려동물 유모차 탑승,이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource_photo/10/2907610_image2_1.jpg",
  "contentId": "754052"
 },
 {
  "id": "t970052",
  "name": "세빛섬",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 서초구",
  "addr": "서울특별시 서초구 올림픽대로 2085-14 (반포동)",
  "tel": "1566-3433",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "시설 별로 상이함 · 휴무 시설 별로 상이함",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "매장별 정책이 상이하므로 동반 가능 여부 개별 문의 필요",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/10/3515810_image2_1.jpg",
  "contentId": "970052"
 },
 {
  "id": "t1019041",
  "name": "와룡공원",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 종로구",
  "addr": "서울특별시 종로구 와룡공원길 192",
  "tel": "종로구청 도시녹지과 02-2148-2836",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-16",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/81/4152281_image2_1.jpg",
  "contentId": "1019041"
 },
 {
  "id": "t126499",
  "name": "용산가족공원",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 용산구",
  "addr": "서울특별시 용산구 서빙고로 137 (용산동6가)",
  "tel": "02-792-5661",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 입마개 착용,목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 반려견 목줄 거치대(공원 내 화장실 앞)"
   }
  ],
  "cautions": [
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/49/3507949_image2_1.jpg",
  "contentId": "126499"
 },
 {
  "id": "t128021",
  "name": "월드컵공원",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 마포구",
  "addr": "서울특별시 마포구 월드컵로 243-60 (성산동)",
  "tel": "02-300-5500",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-02",
  "kind": "public",
  "hours": "월별 이용시간 상이하므로 홈페이지 참조",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "유아·어린이 놀이터, 유아숲체험원, 노을캠핑장, 노을파크골프장, 난지천 및 계류 지역은 동반 금지",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/91/3500991_image2_1.jpg",
  "contentId": "128021"
 },
 {
  "id": "t970636",
  "name": "이촌한강공원",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 용산구",
  "addr": "서울특별시 용산구 이촌로72길 62 (이촌동)",
  "tel": "02-3780-0551~4",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/62/4123162_image2_1.jpg",
  "contentId": "970636"
 },
 {
  "id": "t264353",
  "name": "인사동",
  "cat": "여행",
  "region": "seoul",
  "regionName": "서울",
  "area": "서울 종로구",
  "addr": "서울특별시 종로구 인사동",
  "tel": "02-737-7890~1",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-30",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/03/3412103_image2_1.JPG",
  "contentId": "264353"
 },
 {
  "id": "k14",
  "name": "가원별장 펜션",
  "cat": "숙소",
  "private": true,
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기도 양평군",
  "addr": "경기도 양평군 단월면 명성길 176-1",
  "tel": "0507-1317-2027",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내·야외",
   "large": "실내·야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 15:00~11:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 7kg 이하"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 67.2,
  "my": 64.1,
  "img": "",
  "contentId": ""
 },
 {
  "id": "k12",
  "name": "개가사는그집 펜션",
  "cat": "숙소",
  "private": true,
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기도 가평군",
  "addr": "경기도 가평군 가평읍 복장포길 85",
  "tel": "0507-1410-1734",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내·야외",
   "large": "실내·야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2022-11-30",
  "kind": "public",
  "hours": "매일 15:00~11:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "제한사항 없음"
   }
  ],
  "cautions": [
   "원본 기준일 2022-11-30 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 80.1,
  "my": 76.9,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t3532734",
  "name": "메리도그하우스",
  "cat": "숙소",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 청운면 가현길 440-1",
  "tel": "010-2560-7286",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 애견 운동장, 드라이룸"
   }
  ],
  "cautions": [
   "반려견 견종과 무게 사전 고지 필요"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3532734"
 },
 {
  "id": "t3532732",
  "name": "온유랑",
  "cat": "숙소",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 청운면 몰운고갯길 306-11",
  "tel": "0507-1478-9021",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 소형견~중형견(15kg 이하) 가능, 대형견(15kg 이상)은 사전 문의 필수* 맹견, 털이 많이 빠지는견은 불가 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 매너벨트 착용"
   }
  ],
  "cautions": [
   "실외에서 실내로 들어올 시 발세정제 사용 부탁드립니다."
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3532732"
 },
 {
  "id": "k11",
  "name": "파트라슈",
  "cat": "숙소",
  "private": true,
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기도 가평군",
  "addr": "경기도 가평군 상면 축령로70번길 53",
  "tel": "031-584-6640",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "tags": [
   "공공데이터",
   "실내동반",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내·야외",
   "large": "실내·야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2025-03-24",
  "kind": "public",
  "hours": "매일 15:00~11:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "객실당 최대 4마리"
   }
  ],
  "cautions": [
   "원본 기준일 2025-03-24 · 방문 전 전화 확인을 권장합니다",
   "휴무: 연중무휴"
  ],
  "revs": [],
  "reports": [],
  "mx": 89.5,
  "my": 70.6,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t3445749",
  "name": "007 양평점",
  "cat": "카페",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 양평읍 물안개공원길 5-1",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "8:00~02:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 애견동반 가능 (원본 표기)"
   }
  ],
  "cautions": [
   "*실내 애견동반은 어렵습니다!",
   "(식품위생법상 안됩니다!)",
   "야외테라스 이용은가능하십니다!!(애견동반가능)"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/54/3445454_image2_1.jpg",
  "contentId": "3445749"
 },
 {
  "id": "t3083766",
  "name": "가평카페109",
  "cat": "카페",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 가평군",
  "addr": "경기도 가평군 상면 축령로 109",
  "tel": "0507-1303-3771",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-04-21",
  "kind": "public",
  "hours": "10:00~17:00 · 휴무 매주 월요일~금요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "동반가능(단, 개목줄 착용, 배설물 처리를 위한 비닐봉지 등을 구비한 이용객에 한하여 허용) 야외 테라스존만 허용"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/44/3083744_image2_1.JPG",
  "contentId": "3083766"
 },
 {
  "id": "k15",
  "name": "구하우스",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기도 양평군",
  "addr": "경기도 양평군 서종면 무내미길 49-12",
  "tel": "031-774-7460",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "tags": [
   "공공데이터",
   "실내동반",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "실내·야외",
   "large": "불가",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2025-03-24",
  "kind": "public",
  "hours": "수~일 10:30~18:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 소형"
   },
   {
    "k": "ok",
    "t": "실내 동반 가능 (원본 표기)"
   },
   {
    "k": "warn",
    "t": "유모차 필수"
   }
  ],
  "cautions": [
   "원본 기준일 2025-03-24 · 방문 전 전화 확인을 권장합니다",
   "휴무: 매주 월, 화"
  ],
  "revs": [],
  "reports": [],
  "mx": 77.8,
  "my": 59.0,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t127171",
  "name": "국립산음자연휴양림",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 단월면 고북길 347",
  "tel": "031-774-8133",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "[일일개장]09:00~18:00 · [숙박시설]- 입실 15:00 / 퇴실 11:00 · [야영장]- 입실 14:00 / 퇴실 11:00 · 휴무 매주 화요일 / 동절기(11월~3월)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 맹견 제외 15kg 이하 예방 접종 완료한 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 입마개 착용,목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 반려견 놀이터"
   }
  ],
  "cautions": [
   "산음휴향림 반려견지구 별도로 있음(네비에 반려견지구로 검색후 방문요망)",
   "11.3일까지만 운영",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/18/4130418_image2_1.jpg",
  "contentId": "127171"
 },
 {
  "id": "k13",
  "name": "남송미술관",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기도 가평군",
  "addr": "경기도 가평군 북면 백둔로 322",
  "tel": "031-581-0772",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "tags": [
   "공공데이터",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "야외",
   "large": "야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2025-03-24",
  "kind": "public",
  "hours": "화~일 10:00~18:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "warn",
    "t": "야외만 반려동물 동반 가능"
   }
  ],
  "cautions": [
   "원본 기준일 2025-03-24 · 방문 전 전화 확인을 권장합니다",
   "휴무: 매주 월요일"
  ],
  "revs": [],
  "reports": [],
  "mx": 68.4,
  "my": 73.4,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t3079601",
  "name": "더스테이힐링파크",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 가평군",
  "addr": "경기도 가평군 설악면 한서로268번길 157",
  "tel": "0507-1485-3800",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-04",
  "kind": "public",
  "hours": "[와일드 가든 / 힐링산책로 / 알파와 앵무]- 하절기(3월~10월) 09:00~19:00 / 동절기(11월~2월) 09:00~18:00 · [별빛정원]18:00~22:00 · 기타 자세한 내용은 홈페이지 참조",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,반려동물 유모차 탑승,이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "펫룸 2객실운영, 10Kg이하 동반투숙 가능",
   "산책로는 25Kg이하 목출착용 이용가능",
   "카페등 실내시설은 유모차 및 이동장 사용 필수",
   "식당가 동반 불가"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/81/3079581_image2_1.JPG",
  "contentId": "3079601"
 },
 {
  "id": "k16",
  "name": "몽양기념관",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기도 양평군",
  "addr": "경기도 양평군 양서면 몽양길 66",
  "tel": "031-775-5600",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "tags": [
   "공공데이터",
   "대형견 OK",
   "원본 확인"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "야외",
   "large": "야외",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국문화정보원",
  "asof": "2025-03-24",
  "kind": "public",
  "hours": "화~일 하절기 09:00~18:00, 동절기 09:00~17:00",
  "rules": [
   {
    "k": "ok",
    "t": "공공데이터에 반려동물 동반 가능(Y)으로 등록된 곳"
   },
   {
    "k": "ok",
    "t": "입장 가능 크기: 모두 가능"
   },
   {
    "k": "warn",
    "t": "야외만 반려동물 동반 가능"
   }
  ],
  "cautions": [
   "원본 기준일 2025-03-24 · 방문 전 전화 확인을 권장합니다",
   "휴무: 1월1일, 설, 추석 당일, 매주 월요일"
  ],
  "revs": [],
  "reports": [],
  "mx": 88.6,
  "my": 63.8,
  "img": "",
  "contentId": ""
 },
 {
  "id": "t1807162",
  "name": "수미마을",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 단월면 곱다니길 55-2",
  "tel": "0507-1320-5205",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "매일 09:00~17:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/78/3577778_image2_1.jpg",
  "contentId": "1807162"
 },
 {
  "id": "t1889094",
  "name": "수풀로 삼회리",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 가평군",
  "addr": "경기도 가평군 청평면 북한강로 2047",
  "tel": "- 일반문의 031-584-8541 - 장소 대관 문의 02-3407-1517",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-10",
  "kind": "public",
  "hours": "매일 09:00~18:00 / 교육시간 1회 10:00/ 2회 13:00 · 휴무 주말 / 공휴일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "동반가능(단, 개목줄 착용, 배설물 처리를 위한 비닐봉지 등을 구비한 이용객에 한하여 허용)"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/95/3077295_image2_1.jpg",
  "contentId": "1889094"
 },
 {
  "id": "t128918",
  "name": "양평 두물머리",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 양서면 두물머리길 145",
  "tel": "두물머리 관광안내소 031-775-8700",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/60/4122260_image2_1.jpg",
  "contentId": "128918"
 },
 {
  "id": "t753619",
  "name": "양평 황순원문학촌 소나기마을",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 서종면 소나기마을길 24",
  "tel": "031-773-2299",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-11",
  "kind": "public",
  "hours": "[하절기(3월~10월)]09:30~18:00 (입장 마감 17:30) · [동절기(11월~2월)]09:30~17:00 (입장 마감 16:30) · 휴무 매주 월요일 (단, 월요일이 공휴일인 경우 다음날 휴관) / 1월 1일 / 설·추석 당일 / 그 밖에 군수가 필요하여 정하는 날",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "문학관 내부는 동반 불가",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/42/4112742_image2_1.jpg",
  "contentId": "753619"
 },
 {
  "id": "t2948028",
  "name": "이함캠퍼스",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 양평군",
  "addr": "경기도 양평군 강하면 강남로 370-10",
  "tel": "0507-1328-7916",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "동절기(11월~3월) 10:00~18:00 (입장 마감 17:30) / 하절기(4월~10월) 10:30~19:00 (입장 마감 18:30) · 휴무 매주 월요일 (단, 월요일이 법정공휴일일 시 개관)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "전시장내, 전시관람 동반불가",
   "카페실내 이동장 또는 안고있어야함",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/68/2948068_image2_1.jpg",
  "contentId": "2948028"
 },
 {
  "id": "t1437418",
  "name": "자라섬",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 가평군",
  "addr": "경기도 가평군 가평읍 자라섬로 60",
  "tel": "031-8078-8028",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 입마개 착용,목줄 착용"
   }
  ],
  "cautions": [
   "중도 이외지역이나 캠핑장은 동반불가",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/69/3512869_image2_1.jpg",
  "contentId": "1437418"
 },
 {
  "id": "t603727",
  "name": "호명호수공원",
  "cat": "여행",
  "region": "gapyeong",
  "regionName": "경기·가평",
  "area": "경기 가평군",
  "addr": "경기도 가평군 청평면 상천리 일원",
  "tel": "호명호수 관광안내소 031-580-2062",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "버스시간표 확인 요망 · 휴무 · 버스시간표 확인 요망",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/25/3520225_image2_1.jpg",
  "contentId": "603727"
 },
 {
  "id": "t3438936",
  "name": "빅토리아 베이커리 가든",
  "cat": "카페",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "부산 서구",
  "addr": "부산광역시 서구 엄광산로 33 (서대신동3가) 빅토리아 베이커리 가든",
  "tel": "070-4414-1177",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "08:00~20:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,기타"
   }
  ],
  "cautions": [
   "개 목줄 착용, 배설물 처리를 위한 비닐봉지 등을 구비한 이용객에 한하여 허용"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/54/3438854_image2_1.jpg",
  "contentId": "3438936"
 },
 {
  "id": "t3443614",
  "name": "원시학",
  "cat": "카페",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "부산 해운대구",
  "addr": "부산광역시 해운대구 우동1로20번가길 31 (우동)",
  "tel": "0507-1333-6043",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "월~일 11:00~21:00 · 휴무 매주 목요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/89/3443589_image2_1.jpeg",
  "contentId": "3443614"
 },
 {
  "id": "t3447737",
  "name": "카페 플랜비",
  "cat": "카페",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 창원시",
  "addr": "경상남도 창원시 진해구 진희로 146 (경화동) 휴게소 2층휴게소 2층",
  "tel": "0507-1353-4058",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-24",
  "kind": "public",
  "hours": "10:00~22:20, 라스트오더 22:00까지",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 / 보조견 동반 가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/01/3447601_image2_1.JPG",
  "contentId": "3447737"
 },
 {
  "id": "t3350880",
  "name": "카페윤",
  "cat": "카페",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "부산 기장군",
  "addr": "부산광역시 기장군 기장읍 기장해안로 34-16 시랑리 631 카페윤",
  "tel": "0507-1367-0631",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "09:30~21:30 (마지막 주문 21:00)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "1층 야외석만 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/93/3350893_image2_1.jpg",
  "contentId": "3350880"
 },
 {
  "id": "t4234475",
  "name": "황매산식당",
  "cat": "식당",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 합천군",
  "addr": "경상남도 합천군 가회면 황매산로 625",
  "tel": "055-932-3883",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-10",
  "kind": "public",
  "hours": "11:00~19:00 · 휴무 비수기(겨울철 등)에는 휴무일 발생 가능",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "4234475"
 },
 {
  "id": "t753306",
  "name": "동피랑마을",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 통영시",
  "addr": "경상남도 통영시 동피랑1길 6-18 (동호동)",
  "tel": "055-650-0580, 2570",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-14",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/77/3332977_image2_1.jpg",
  "contentId": "753306"
 },
 {
  "id": "t128889",
  "name": "사명대사 생가지",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 무안면 사명대사생가로 642",
  "tel": "사명대사유적지관리소 055-356-8710",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-30",
  "kind": "public",
  "hours": "[연꽃놀이터]- 하절기 10:00~18:00 / 동절기 10:00~17:00 · 휴무 매주 월요일 / 1월 1일 / 설·추석",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/38/3582638_image2_1.jpg",
  "contentId": "128889"
 },
 {
  "id": "t1955399",
  "name": "산청 단성향교",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 산청군",
  "addr": "경상남도 산청군 단성면 교동길 13-15",
  "tel": "산청군청 문화스포츠산업과 055-970-6413",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-09",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/25/3532425_image2_1.JPG",
  "contentId": "1955399"
 },
 {
  "id": "t3302874",
  "name": "선샤인밀양테마파크",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 단장면 관광단지로 78",
  "tel": "055-359-2900",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-27",
  "kind": "public",
  "hours": "10:00~17:30 · 휴무 매주 월요일 (단, 월요일이 공휴일인 경우 정상운영 후 다음 평일 휴무) / 1월 1일 / 설·추석 당일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 맹견 제외 40cm 이하 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 자유이용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: - 반려견 지원센터 운영 - 반려견 시설 완비(유치원, 독트레이닝, 수영장, 반려견 동반 가능 바베큐장 등)"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/00/3515000_image2_1.jpg",
  "contentId": "3302874"
 },
 {
  "id": "t2557807",
  "name": "송도 구름산책로",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "부산 서구",
  "addr": "부산광역시 서구 암남동 129-4",
  "tel": "부산광역시 서구관광안내소 051-231-0252",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-15",
  "kind": "public",
  "hours": "06:00~23:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/75/2687375_image2_1.jpg",
  "contentId": "2557807"
 },
 {
  "id": "t1959867",
  "name": "신남서원",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 무안면 판정로 125-13",
  "tel": "055-356-1355",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-03",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/12/3499512_image2_1.jpg",
  "contentId": "1959867"
 },
 {
  "id": "t2744501",
  "name": "신소양체육공원",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 합천군",
  "addr": "경상남도 합천군 합천읍 영창리 898",
  "tel": "합천군청 산림과 055-930-3544",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-15",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/73/3565873_image2_1.jpg",
  "contentId": "2744501"
 },
 {
  "id": "t1959911",
  "name": "예림서원",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 부북면 예림서원로 128",
  "tel": "055-359-5639",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-10",
  "kind": "public",
  "hours": "자세한 사항은 전화문의 요망",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/69/3499669_image2_1.jpg",
  "contentId": "1959911"
 },
 {
  "id": "t2774854",
  "name": "옥포중앙공원",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 거제시",
  "addr": "경상남도 거제시 옥포동 산71-21 (옥포동)",
  "tel": "거제관광안내소 055-639-4178",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-09",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/23/3519523_image2_1.jpg",
  "contentId": "2774854"
 },
 {
  "id": "t2994660",
  "name": "진장문화예술플랫폼 미리미동국",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 밀양대로 1908 (내이동)",
  "tel": "070-7705-4832",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-10",
  "kind": "public",
  "hours": "10:00~18:00 (휴게시간 12:00~13:00) · 휴무 매주 월요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/77/4002777_image2_1.jpg",
  "contentId": "2994660"
 },
 {
  "id": "t3015170",
  "name": "참샘허브나라",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 초동면 방동길 129",
  "tel": "0507-1412-3825",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-27",
  "kind": "public",
  "hours": "09:00~17:00 · 휴무 매주 월요일 · 강풍 및 우천 시, 안전 상의 이유로 휴장",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/69/3533869_image2_1.jpg",
  "contentId": "3015170"
 },
 {
  "id": "t2793017",
  "name": "추화산성",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 교동",
  "tel": "밀양시청 문화예술과 055-359-5638",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-07",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/05/3499805_image2_1.jpg",
  "contentId": "2793017"
 },
 {
  "id": "t1960063",
  "name": "칠탄서원",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 단장면 활성로 313-1",
  "tel": "밀양시청 문화예술과 055-359-5640",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-04",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/01/3522001_image2_1.jpg",
  "contentId": "1960063"
 },
 {
  "id": "t2744494",
  "name": "하남체육공원",
  "cat": "여행",
  "region": "busan",
  "regionName": "부산·경남",
  "area": "경남 밀양시",
  "addr": "경상남도 밀양시 하남읍 수산리 434",
  "tel": "밀양시청 공원관리팀 055-359-5360",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-27",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/72/3519372_image2_1.jpg",
  "contentId": "2744494"
 },
 {
  "id": "t2569003",
  "name": "게스트하우스 play at home(플레이앳홈)",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경북 안동시",
  "addr": "경상북도 안동시 금곡길 21-8 (금곡동)",
  "tel": "010-3538-0785",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-09-19",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 소형견 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/72/2566872_image2_1.jpg",
  "contentId": "2569003"
 },
 {
  "id": "t3511367",
  "name": "골드마운틴하우스 (유한회사진도휴식)",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전남 진도군",
  "addr": "전남광주통합특별시 진도군 고군면 원포길 226",
  "tel": "010-5069-2110",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-06-30",
  "kind": "public",
  "hours": "입실 15시 · 퇴실 11시",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3511367"
 },
 {
  "id": "t3533003",
  "name": "글림풀빌라",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 양양군",
  "addr": "강원특별자치도 양양군 현남면 동산큰길 11",
  "tel": "0507-1462-5537",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 10kg 이하 반려견 한마리 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533003"
 },
 {
  "id": "t3533113",
  "name": "금천재",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전남 나주시",
  "addr": "전남광주통합특별시 나주시 금천면 금영로 954-14",
  "tel": "0507-1357-2655",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-06-30",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 8kg 미만의 중, 소형견 (원본 표기)"
   }
  ],
  "cautions": [
   "(배변 패드, 물티슈)주인이 직접 준비",
   "남아 매너 벨트 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533113"
 },
 {
  "id": "t3532731",
  "name": "루이하우스",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 하남시",
  "addr": "경기도 하남시 산곡남로 208 (상산곡동)",
  "tel": "0507-1484-5700",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 (원본 표기)"
   }
  ],
  "cautions": [
   "반려견 마리당 3만원 추가요금"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3532731"
 },
 {
  "id": "t3533157",
  "name": "미미몽몽",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전북 전주시",
  "addr": "전북특별자치도 전주시 완산구 관선1길 83-1 (남노송동)",
  "tel": "0507-1376-4495",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 자유이용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533157"
 },
 {
  "id": "t138900",
  "name": "보노펜션",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 양양군",
  "addr": "강원특별자치도 양양군 손양면 선사유적로 240-29",
  "tel": "070-4376-6405",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": true,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-09-22",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 부주의로 인한 사고 발생 시 견주 책임입니다. (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 반려견 운동장, 개별 바베큐장, 선상 바다 낚시"
   }
  ],
  "cautions": [
   "반려견 동반 가능하나 사전 문의 필요합니다. / 소형견(5kg미만) 1마리만 동반 가능합니다. / 5kg 이상 중,대형견은 입실 제한됩니다. / 닥스훈트, 불독, 웰시코기 등 은 입실 불가합니다. / 배변패드, 반려견 식기는 제공되며, 이외 기타 용품은 직접 가지고 오셔야 합니다. / 체크인 시 반려 동물 확인 필수, 산책 시 리드줄 착용 필수 및 관리 필수입니다. / 반려동물에 의한 침구류 세탁이 필요한 경우 세탁 비용이 청구 될 수 있습니다.",
   "*반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/31/2920131_image2_1.jpg",
  "contentId": "138900"
 },
 {
  "id": "t3533154",
  "name": "빨간대문",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "대전 동구",
  "addr": "대전광역시 동구 계족로 194-1 (대동)",
  "tel": "0507-1497-3658",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-09-21",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 자유이용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533154"
 },
 {
  "id": "t3533166",
  "name": "아담게스트하우스",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경북 경주시",
  "addr": "경상북도 경주시 첨성로49번길 24-4 (사정동)",
  "tel": "0507-1490-7170",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-09-22",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533166"
 },
 {
  "id": "t1883135",
  "name": "안동고택 이상루",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경북 안동시",
  "addr": "경상북도 안동시 서후면 풍산태사로 3193-6 (서후면)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2024-12-20",
  "kind": "public",
  "hours": "입실 16:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/94/2993094_image2_1.jpg",
  "contentId": "1883135"
 },
 {
  "id": "t2575180",
  "name": "유원게스트하우스",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "대구 남구",
  "addr": "대구광역시 남구 앞산순환로93길 48 (대명동)",
  "tel": "0507-1318-2343",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 12:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 소형견 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/79/2575079_image2_1.JPG",
  "contentId": "2575180"
 },
 {
  "id": "t3532762",
  "name": "전망대펜션",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전북 무주군",
  "addr": "전북특별자치도 무주군 적상면 개안길 21",
  "tel": "063-324-3301",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": true,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 10kg이하 1마리까지 가능. 단 1마리당 2만원 추가비용. (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3532762"
 },
 {
  "id": "t2570728",
  "name": "주식회사 더 오래뜰(게스트하우스 오래뜰)",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전남 목포시",
  "addr": "전남광주통합특별시 목포시 북교길 27 (북교동)",
  "tel": "0507-1413-1137",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-06-30",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려견 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/13/2568913_image2_1.jpg",
  "contentId": "2570728"
 },
 {
  "id": "t2697881",
  "name": "콩쥐팥쥐 관광 한옥리조트",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전북 완주군",
  "addr": "전북특별자치도 완주군 이서면 신지앵곡길 237-10",
  "tel": "010-2532-6500",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "확인 전",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2024-12-24",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 가능 견종: 맹인 안내견 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2697881"
 },
 {
  "id": "t3536898",
  "name": "페리아902",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 사천면 해안로 902",
  "tel": "010-5566-6122",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-09-16",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3536898"
 },
 {
  "id": "t2668426",
  "name": "학림재",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "세종 장군면",
  "addr": "세종특별자치시 장군면 태산길 75-3",
  "tel": "010-3478-1004",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-05-20",
  "kind": "public",
  "hours": "입실 15:00 · 퇴실 11:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 중/소형견 10kg 미만만 입실 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,매너벨트 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2668426"
 },
 {
  "id": "t3532750",
  "name": "해우당",
  "cat": "숙소",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 용인시",
  "addr": "경기도 용인시 수지구 고기로377번길 51-21 (고기동)",
  "tel": "010-5309-1506",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-10-23",
  "kind": "public",
  "hours": "입실 14:00 · 퇴실 10:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 사전 협의 필요 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3532750"
 },
 {
  "id": "t2807380",
  "name": "감자밭",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 춘천시",
  "addr": "강원특별자치도 춘천시 신북읍 신샘밭로 674",
  "tel": "1566-3756",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-10-28",
  "kind": "public",
  "hours": "10:00~21:00 (마지막 주문 20:30)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 정원"
   }
  ],
  "cautions": [
   "10kg 미만 리드줄 착용 시 입장 가능합니다. 빵 구매 시 반려견은 안아주세요. 배설물 처리 깔끔하게 부탁드립니다. 1층과 야외 정원만 이용 가능합니다. 입질이 심한 반려견은 출입 제한이 될 수 있습니다. 테이블 위에 반려견을 두지 말아주세요.*반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/06/4135606_image2_1.jpg",
  "contentId": "2807380"
 },
 {
  "id": "t3537206",
  "name": "강릉 중화짬뽕빵",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 금성로13번길 17 (성남동)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2025-09-15",
  "kind": "public",
  "hours": "12:00~20:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3537206"
 },
 {
  "id": "t2848931",
  "name": "개떼놀이터 인천점",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "인천 계양구",
  "addr": "인천광역시 계양구 다남로 278 (목상동)",
  "tel": "032-551-1950",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-19",
  "kind": "public",
  "hours": "11:00~익일 01:00 / 마지막 주문 21:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 17kg 이하 또는 6개월 미만 대형견 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 수영장, 샤워실, 놀이터"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/76/2848776_image2_1.jpg",
  "contentId": "2848931"
 },
 {
  "id": "t3447080",
  "name": "그란스 다산",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 남양주시",
  "addr": "경기도 남양주시 다산중앙로82번안길 156 (다산동) 정행법조빌딩 1층",
  "tel": "070-4035-1888",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "월~금 11시~18시30분 / 토,일 12:00~19:30 · 휴무 매달 1일 휴무",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/79/3447079_image2_1.jpg",
  "contentId": "3447080"
 },
 {
  "id": "t2782917",
  "name": "글라스하우스",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 고성군",
  "addr": "강원특별자치도 고성군 토성면 천진해변길 43",
  "tel": "0507-1405-0046",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-09",
  "kind": "public",
  "hours": "10:00~20:00 (마지막 주문 19:30)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 야외 공간"
   }
  ],
  "cautions": [
   "리드줄, 배변 봉투 지참 부탁 드립니다.*반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/71/2793071_image2_1.jpg",
  "contentId": "2782917"
 },
 {
  "id": "t3443072",
  "name": "더스크커피랩",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 안산시",
  "addr": "경기도 안산시 상록구 성안길 76 (사동) 1층",
  "tel": "0507-1374-7496",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "11:00~23:00 (22:30 라스트오더)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/52/3442852_image2_1.jpg",
  "contentId": "3443072"
 },
 {
  "id": "t2820641",
  "name": "도깨비젤라또",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 주문진읍 해안로 1605",
  "tel": "0507-1356-0079",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-08-06",
  "kind": "public",
  "hours": "11:00~21:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/41/3586741_image2_1.jpg",
  "contentId": "2820641"
 },
 {
  "id": "t3335782",
  "name": "동양염전베이커리카페",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "인천 영종구",
  "addr": "인천광역시 영종구 용유서로 32 (남북동)",
  "tel": "032-751-0901",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:00~21:00 / 마지막 주문 20:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 베이커리존 제외갤러리&스튜디오동&야외테라스만 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/74/3335774_image2_1.jpg",
  "contentId": "3335782"
 },
 {
  "id": "t3078282",
  "name": "비비하우스",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 고양시",
  "addr": "경기도 고양시 일산동구 백마로 508 (풍동) 1-2층",
  "tel": "0508-9599-0784",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-18",
  "kind": "public",
  "hours": "10:00~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "동반가능 (단, 개목줄 착용, 배설물 처리를 위한 비닐봉지 등을 구비한 이용객에 한하여 허용), 불가(안내견만 가능) 등 기재"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3078282"
 },
 {
  "id": "t2834224",
  "name": "뻘다방",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "인천 옹진군",
  "addr": "인천광역시 옹진군 선재로 55 뻘다방",
  "tel": "032-889-8300",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-07-08",
  "kind": "public",
  "hours": "[평일] - 10:00~18:30 / 마지막 주문 18:00 · [주말] - 10:00~19:30 / 마지막 주문 19:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려동물 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/74/3537474_image2_1.jpg",
  "contentId": "2834224"
 },
 {
  "id": "t2946493",
  "name": "쁘띠샹들리에",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "충북 제천시",
  "addr": "충청북도 제천시 신월동 220-10",
  "tel": "043-652-9955",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "11:00~21:00 / 마지막 주문 20:45",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려동물 동반 가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/18/2947618_image2_1.jpg",
  "contentId": "2946493"
 },
 {
  "id": "t2665662",
  "name": "사니다카페",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 원주시",
  "addr": "강원특별자치도 원주시 호저면 칠봉로 109-127",
  "tel": "0507-1498-4422",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-09",
  "kind": "public",
  "hours": "[카페] 10:00~20:00마지막 주문 19:30 · [레스토랑]평일 11:00~15:00주말 11:00~17:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 넓은 잔디밭, 산책로, 야외 테라스"
   }
  ],
  "cautions": [
   "사니다카페는 반려동물 동반 가능한 카페로 야외 공간만 이용 가능합니다. 반려견은 카페 실내 공간 및 레스토랑 실내 출입 어려운 점 양해 부탁드립니다. 이용 시 리드줄을 반드시 착용해주셔야 하며, 배변을 깨끗이 처리해 주셔야 합니다. 사니다카페는 애견 카페가 아닌 애견 동반 카페로 모두에게 안전하고 쾌적한 환경을 위해 에티켓을 지켜주시길 바랍니다.*반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/15/2665615_image2_1.jpg",
  "contentId": "2665662"
 },
 {
  "id": "t2951541",
  "name": "시모네",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 평택시",
  "addr": "경기도 평택시 현덕면 장수길 31",
  "tel": "0507-1480-9093",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-07-31",
  "kind": "public",
  "hours": "11:00~21:00 (마지막 주문 20:30)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 반려동물 유모차 탑승,이동장(켄넬)사용,매너벨트 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2951541"
 },
 {
  "id": "t3443636",
  "name": "아리아1968",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 파주시",
  "addr": "경기도 파주시 조리읍 등원로391번길 40",
  "tel": "031-942-1968",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "평일 10:00~21:00 (20:30 라스트오더)주말 10:00~22:00 (21:30 라스트오더)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "반려동물은 1층 테라스, 야외 카페존만 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/63/3443663_image2_1.jpg",
  "contentId": "3443636"
 },
 {
  "id": "t3444764",
  "name": "액션커피앤브런치",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 평택시",
  "addr": "경기도 평택시 현덕면 서해로 255",
  "tel": "0507-1395-5672",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "매일 10:00~19:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 자유이용,이동장(켄넬)사용,기타"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/19/3444719_image2_1.jpg",
  "contentId": "3444764"
 },
 {
  "id": "t3022891",
  "name": "어울놀이패밀리카페 식사점",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 고양시",
  "addr": "경기도 고양시 일산동구 동국로 148 (식사동)",
  "tel": "0507-1348-2170",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-08-03",
  "kind": "public",
  "hours": "10:00~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "동반가능 (단, 개목줄 착용, 배설물 처리를 위한 비닐봉지 등을 구비한 이용객에 한하여 허용)"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/73/3022873_image2_1.jpg",
  "contentId": "3022891"
 },
 {
  "id": "t3534103",
  "name": "에이엠브레드앤커피",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 창해로14번길 24 (견소동)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "09:00~22:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3534103"
 },
 {
  "id": "t3446220",
  "name": "원리73",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경북 청도군",
  "addr": "경상북도 청도군 청도읍 새마을로 904 원리73",
  "tel": "054-371-6394",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "월, 수~금 11:00~19:00/ 화 11:00~18:00/ 토,일 11:00~20:00 (라스트오더 마감 1시간 전)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려동물 동반 가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/99/3446099_image2_1.JPG",
  "contentId": "3446220"
 },
 {
  "id": "t2676217",
  "name": "유기농카페",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 춘천시",
  "addr": "강원특별자치도 춘천시 신북읍 지내고탄로 184",
  "tel": "0507-1424-3406",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-18",
  "kind": "public",
  "hours": "10:00~21:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,매너벨트 착용,기타"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 단체석, 주차장, 야외테이블, 야외정원"
   }
  ],
  "cautions": [
   "실내 반려견 동반 불가, 야외 테이블 가능합니다. 반려견 리드줄, 매너벨트, 배변봉투 지참 해주시기 바랍니다.(카페에서 대여 및 구매 가능)* 반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/61/4164761_image2_1.jpg",
  "contentId": "2676217"
 },
 {
  "id": "t3533668",
  "name": "초당맷돌젤라또",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 초당순두부길 71 (초당동)",
  "tel": "033-652-8885",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "09:00~19:00 · 휴무 매주 금요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3533668"
 },
 {
  "id": "t3458390",
  "name": "카페 264",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 원주시",
  "addr": "강원특별자치도 원주시 서원대로 264 (단계동)",
  "tel": "033-745-0264",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "매일 11:00~22:00 (21:00 라스트오더)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/16/3458316_image2_1.jpg",
  "contentId": "3458390"
 },
 {
  "id": "t3548869",
  "name": "카페 가배초당",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 난설헌로 228-35 (초당동) 1층",
  "tel": "033-655-5877",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:00~20:00 · 휴무 매주 수요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3548869"
 },
 {
  "id": "t3401751",
  "name": "카페에벤에셀",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "제주 제주시",
  "addr": "제주특별자치도 제주시 1100로 3198-20 (노형동)",
  "tel": "0507-1484-1998",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-03-31",
  "kind": "public",
  "hours": "10:00~18:00 (마지막 주문 17:30) · 휴무 매주 일요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 12kg 이하 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 매너벨트 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 안전문, 울타리"
   }
  ],
  "cautions": [
   "3마리까지 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3401751"
 },
 {
  "id": "t3535809",
  "name": "크림브리즈",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 옥계면 헌화로 467 1층",
  "tel": "010-3426-0899",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:30~20:30 · 휴무 매주 수요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3535809"
 },
 {
  "id": "t3443259",
  "name": "티크닉 앨리웨이 광교점",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 수원시",
  "addr": "경기도 수원시 영통구 광교호수공원로 80 (원천동, 광교아이파크) 광교아이파크 판매지동 2층 242호",
  "tel": "0507-1489-7116",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "11:00~21:00 (20:30 라스트오더) · 휴무 설날 추석 당일 휴무",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/10/3442910_image2_1.jpeg",
  "contentId": "3443259"
 },
 {
  "id": "t3444369",
  "name": "파라안 안강",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경북 경주시",
  "addr": "경상북도 경주시 안강읍 안강중앙로 32",
  "tel": "054-763-7063",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:00~22:00 (21:30 라스트오더)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/35/3444135_image2_1.JPG",
  "contentId": "3444369"
 },
 {
  "id": "t3443019",
  "name": "팜바라기 cafe",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "충북 괴산군",
  "addr": "충청북도 괴산군 괴산읍 자연식품길 31 (스트리트몰) 팜바라기 카페",
  "tel": "0507-1468-0306",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-26",
  "kind": "public",
  "hours": "09:00~19:00 · 휴무 매주 화요일, 수요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/26/3442826_image2_1.jpg",
  "contentId": "3443019"
 },
 {
  "id": "t3443160",
  "name": "홍라드 인계나혜석점",
  "cat": "카페",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 수원시",
  "addr": "경기도 수원시 팔달구 효원로291번길 49-7 (인계동) 4층",
  "tel": "빨간 이국적 카페트가 예쁜 카페!",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "12:00~23:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 반려동물동반 가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/85/3443185_image2_1.jpg",
  "contentId": "3443160"
 },
 {
  "id": "t3535508",
  "name": "HEOD(해옫) 카페",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 주문진읍 주문로 102 1~2층",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:00~20:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3535508"
 },
 {
  "id": "t3536570",
  "name": "강릉 한우타운",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 창해로 283 (강문동)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3536570"
 },
 {
  "id": "t3544073",
  "name": "강릉김군박군횟집",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 난설헌로 203-18 (초당동)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "12:00~22:00 · 휴무 매주 월요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3544073"
 },
 {
  "id": "t2558052",
  "name": "고목",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 춘천시",
  "addr": "강원특별자치도 춘천시 남산면 남이섬길 1 남이섬 내 중앙잣나무길 중간",
  "tel": "0507-1313-8053",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-24",
  "kind": "public",
  "hours": "월요일~목요일 09:00~19:00 / 금요일~일요일/공휴일 09:00~19:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "실내 공간은 반드시 반려견을 보호자가 품에 안고 입장 및 이동해 주시고, 고객용 식기 및 아기의자 등은 반려견 사용이 제한 돼오니 양해 해주시기 바랍니다. 반려견 용품은 나미스토어, 고목, 스윙까페, 북까페 등 매장에서 구매 가능합니다. *반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2558052"
 },
 {
  "id": "t3535266",
  "name": "고씨네 동해막국수 강문본점",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 창해로350번길 25 (강문동) 1층~3층",
  "tel": "0507-1421-5458",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "09:30~20:30 · 휴무 명절연휴 다음날",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3535266"
 },
 {
  "id": "t3352037",
  "name": "금오산해물탕찜",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경북 구미시",
  "addr": "경상북도 구미시 백산로 91 (송정동)",
  "tel": "054-452-2209",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "11:00~21:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3352037"
 },
 {
  "id": "t3532895",
  "name": "꿀꺽",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 해안로 292 (강문동) 6호",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "14:00~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3532895"
 },
 {
  "id": "t3536590",
  "name": "난설헌메밀촌",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 난설헌로 105 (포남동) 라동",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:30~18:00 · 휴무 매월 첫째, 셋째 수요일 휴무",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3536590"
 },
 {
  "id": "t3536831",
  "name": "다경횟집",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 주문진읍 신리천로 11-1",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "11:00~19:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3536831"
 },
 {
  "id": "t3536440",
  "name": "다이닝조개",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 해안로 280 (강문동) 4호",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "12:00~00:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3536440"
 },
 {
  "id": "t2938671",
  "name": "도깨비셀프바베큐",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 이천시",
  "addr": "경기도 이천시 증신로 336 (송정동)",
  "tel": "0507-1421-7975",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-05-21",
  "kind": "public",
  "hours": "12:00~22:00 (마지막 주문 21:00) · 휴무 매주 화요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 모든견종 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 안전문, 울타리, 전용 샤워장 등"
   }
  ],
  "cautions": [
   "배변봉투 지참, 실외만 동반 가능, 외부음식물 반입은 불가능하지만 반려동물 간식은 반입 가능잔디밭과 공터가 있어 반려동물이 뛰놀수 있음"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2938671"
 },
 {
  "id": "t2445137",
  "name": "문차이나",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "인천 제물포구",
  "addr": "인천광역시 제물포구 차이나타운로 20",
  "tel": "0507-1405-4096",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-02",
  "kind": "public",
  "hours": "10:00~21:00 (마지막 주문 20:00) · 휴무 매주 월요일 (단, 월요일이 공휴일인 경우 정상영업 후 그 다음날 휴무)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 크기나 견종 상관업이 출입 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 침대, 반려동물 유모차, 텐트"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/08/2445108_image2_1.jpg",
  "contentId": "2445137"
 },
 {
  "id": "t3535427",
  "name": "배니닭강정",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 금성로13번길 3-1 (성남동)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "09:00~21:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3535427"
 },
 {
  "id": "t2558084",
  "name": "섬향기",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 춘천시",
  "addr": "강원특별자치도 춘천시 남산면 남이섬길 1",
  "tel": "0507-1311-8054",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-25",
  "kind": "public",
  "hours": "11:00~19:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: - 실내공간: 고목(레스토랑&까페) - 야외테라스: 스윙까페&베이커리, 북까페, 소나타까페, 숲속까페, 딴지펌, 섬향기, 한식당 남문, 고목, 호텔정관루 아일래나라운지 - 호텔정관루: 콘도별장(아네모네 후리지아), 투투별장(청설모, 타조)/단, 숙박은 10kg 미만의 반려견에 한함 - 반려견 놀이터: 투개더파크/ 단, 이용은 10kg 미만의 반려견에 한함 - 반려견 용품 판매처: 나미스토어, 고목, 스윙까페, 북까페 등 매장"
   }
  ],
  "cautions": [
   "PETIQUETTE반려견 동반 이용수칙 (동의사항)고객의 안전과 올바른 반려견 문화 정착을 위하여 아래와 같이 이용수칙(반려견주 동의사항)을 안내하여 드립니다.1. 리드 줄(목줄)을 착용한 15kg 미만의 반려견에 한하여 입장이 가능합니다.단, 법적 기준 맹견으로 지정된 견종(동물보호법 시행규칙 제1조의2)은 다른 고객의 안전을 위하여 출입이 제한됩니다.① 도사견과 그 잡종의 개 ② 아메리칸 핏불테리어와 그 잡종의개 ③아메리칸 스태퍼드셔 테리어와 그잡종의개 ④ 스태퍼드셔 불 테리어와그 잡종의 개 ⑤ 로트와일러와 그 잡종의개 반려견 외 다양한 반려동물은 고객의 안전 및 야생동물 보호를 위하여 입장이 제한될 수 있으니 직원에게 별도로 문의하여 주시기 바랍니다.2. 장애인복지법 제40조③에 의거하여 시각장애인 안내견의 경우 보조견 표지를 부착하여야 하며, 이때 보조견은 무게의 제한 없이 입장이 가능합니다.3. 반려견은 반드시 리드 줄을 착용(케이지 또는 유모차 이용 포함)하여야 하며,다른 고객의 안전과 반려견의 사고 예방을 위하여 리드 줄의 길이는 1.5m이내로 유지하여 주시기 바랍니다.단, 투개더파크 내에서는 리드 줄을 착용하지 않아도 무방합니다.4. 남이섬은 청설모, 다람쥐, 공작, 토끼 등 다양한 야생동물이 서식함에 따라 반려견이 야생동물 또는다른 반려견으로 인해 놀라거나 자극되지 않도록 보호자의 주의가 필요합니다.또한 어린이, 임산부, 노약자 등 배려가 필요한 다른 고객에게 위협을 주거나 불쾌한 행동을 하지 않도록 지켜봐 주시기 바랍니다.5. 선박 이용 시 리드 줄을 착용한 반려견은 반드시 보호자가 품에 안고 승하선하여 주시기 바라며,선박의 실외공간 또는 실내공간의 가장자리를 이용해 주시기 바랍니다.'짚와이어'의 경우 반려견 및 반려동물 동반 탑승이 제한되므로 보호자와 함께 선박을 이용하여 주시기 바랍니다.6. 공격적인 성향의 반려견은 안전을 위해 입마개를 착용해 주시기 바랍니다. 아울러 10kg 이상 반려견의 경우 가까운 거리에 타 고객이나 야생동물이 있을 경우 입마개를 착용해 주시기 바랍니다.7. 영역표시(마킹)가 심한 반려견은 매너밸트를 착용해 주시고, 배변 봉투를 지참하여 반려견의 배설물은 보호자가 즉시 처리하는 펫티켓을 지켜주시기 바랍니다.8. 자전거는 반려견과 동반 이용이 어려우나 스토리투어버스, 나눔열차는 반려견을 케이지에 넣을 시 동반 탑승이 가능합니다.9. 남이섬은 소량의 유박비료를 땅에 묻어 수목을 관리하고 있으니 반려견이 먹지 않도록 주의해 주시기 바랍니다. 반려견이 이를 섭취하여 문제가 발생될 경우 책임을 지지 않습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/73/2919973_image2_1.jpg",
  "contentId": "2558084"
 },
 {
  "id": "t3538157",
  "name": "송천휴게소식당",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 연곡면 진고개로 781-1",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:00~20:00 · 휴무 명절",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3538157"
 },
 {
  "id": "t623279",
  "name": "옛날초당순두부",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 운정길 141",
  "tel": "033-645-0557",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-19",
  "kind": "public",
  "hours": "07:00~21:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "반려견 동반 시 리드줄 필수입니다. 식당 내부에서는 가방, 켄넬 안에 넣어주세요.*반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/12/2376212_image2_1.jpg",
  "contentId": "623279"
 },
 {
  "id": "t2781472",
  "name": "우야우야 대패삼겹살",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 고양시",
  "addr": "경기도 고양시 일산동구 무궁화로 43-50 (장항동)",
  "tel": "031-929-5592",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-09",
  "kind": "public",
  "hours": "12:00~익일 01:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2781472"
 },
 {
  "id": "t856258",
  "name": "임꺽정한우마을",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 파주시",
  "addr": "경기도 파주시 파평면 화석정로 98 1, 2동",
  "tel": "010-6563-9871",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-03-17",
  "kind": "public",
  "hours": "10:00~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 출입 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 자유이용"
   }
  ],
  "cautions": [
   "단독룸 사전예약 이후, 다른 고객과 분리된 공간에서 자유롭게 이용 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "856258"
 },
 {
  "id": "t3536819",
  "name": "찜대감",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 해안로 292 (강문동)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "11:00~22:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3536819"
 },
 {
  "id": "t3536274",
  "name": "초당본가짬뽕순두부",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 초당순두부길 97 (초당동)",
  "tel": "0507-1365-4014",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "06:30~20:00 · 휴무 매주 수요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3536274"
 },
 {
  "id": "t3440184",
  "name": "캠프다운",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경북 고령군",
  "addr": "경상북도 고령군 다산면 좌학길 106 2동 캠프다운",
  "tel": "0507-1371-2134",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "월요일~토요일 10:30~20:30 (마지막 주문 20:00) / 일요일 10:35~19:30 (마지막 주문 19:00) · 휴무 매주 월요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "야외 좌석 동반 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/82/3440082_image2_1.jpg",
  "contentId": "3440184"
 },
 {
  "id": "t2938673",
  "name": "태조밥상",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전북 전주시",
  "addr": "전북특별자치도 전주시 완산구 경기전길 122",
  "tel": "063-288-4004",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "10:30~21:00 · 휴무 매주 월요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 모든견종 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 반려동물 전용 별실"
   }
  ],
  "cautions": [
   "실내‧외 전체 동반 가능, 다른 반려동물과 싸우지 않도로 반려인의 주의 필요, 식사 중 배변이나 짖음 등 피해줄 수 있는 행동은 빠르게 조치필요"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "2938673"
 },
 {
  "id": "t736117",
  "name": "풀내음",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 평창군",
  "addr": "강원특별자치도 평창군 봉평면 메밀꽃길 13",
  "tel": "033-335-0034",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-10",
  "kind": "public",
  "hours": "10:00~19:30 / 준비시간 15:00~16:00 / 마지막 주문 19:00 · 휴무 매주 월요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: - 대형견은 여름에만 동반 가능합니다.(야외테이블 이용 가능 계절, 보호자의 각별한 주의를 요청드립니다.)- 고양이나 다른 반려동물도 입장 가능하나, 동물에 따라 필요한 경우 케이지를 이용해야 합니다. (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 이동장(켄넬)사용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 야외 테이블"
   }
  ],
  "cautions": [
   "반려견 동반 시 야외 테이블 이용 부탁 드립니다. 겨울철 실내 이용 시 켄넬 필수 입니다. 짖음이 심하거나 예민한 반려견은 이용이 어렵습니다. 야외 좌석에서는 마킹하지 않도록 주의해주세요. 민감한 강아지는 켄넬 이용 등 조치 부탁드립니다. 여름에는 야외좌석을 이용, 겨울에는 켄넬 사용 시 실내도 입장 가능합니다.*반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/53/2919153_image2_1.jpg",
  "contentId": "736117"
 },
 {
  "id": "t3538108",
  "name": "해안로라운지",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 강릉시",
  "addr": "강원특별자치도 강릉시 해안로 298-4 (강문동)",
  "tel": "",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": false,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-11-11",
  "kind": "public",
  "hours": "[평일] 18:00~03:00 · [주말] 18:00~04:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   }
  ],
  "cautions": [
   "원본에 별도 유의사항 표기가 없습니다. 방문 전 전화 확인을 권장합니다"
  ],
  "revs": [],
  "reports": [],
  "img": "",
  "contentId": "3538108"
 },
 {
  "id": "t2603467",
  "name": "헤세의 정원",
  "cat": "식당",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 양주시",
  "addr": "경기도 양주시 장흥면 호국로550번길 111",
  "tel": "031-877-5111",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "대형견 OK",
   "yard": "있음"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-16",
  "kind": "public",
  "hours": "레스토랑 11:00~21:30 / 카페 10:30~20 / 애견카페 11:00~19:00 · 주문마감(레스토랑) 20:30",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 맹견 제외 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 운동장(네이처독), 수영장, 전용 샤워장"
   }
  ],
  "cautions": [
   "동반가능 / 네이처독은 전용 놀이시설",
   "그릴휘바, 카페휘바 야외테라스에서 동반식사 가능",
   "네이처독(애견카페) 매장 이용객에 한하여 산책은 입장료 지불 후 가능",
   "네이처독(애견카페) 매장 이용객에 한하여 샤워시설 입장료 지불 후 가능",
   "헤세의정원에서 반려견과 내부산책은 불가하고 매장 이용객들에 한하여 매장간 이동 가능",
   "목줄 필수 착용",
   "견주의 보호 하 이용 가능"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/68/2603468_image2_1.jpg",
  "contentId": "2603467"
 },
 {
  "id": "t126669",
  "name": "광양 매화마을",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전남 광양시",
  "addr": "전남광주통합특별시 광양시 다압면 섬진강매화로 1563-1",
  "tel": "061-772-9494",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-14",
  "kind": "public",
  "hours": "09:00~18:00 · 휴무 주말",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/19/3546319_image2_1.jpg",
  "contentId": "126669"
 },
 {
  "id": "t2564158",
  "name": "광치기해변",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "제주 서귀포시",
  "addr": "제주특별자치도 서귀포시 성산읍 고성리 224-33",
  "tel": "제주관광정보센터 064-740-6000",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-16",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/00/4098400_image2_1.JPG",
  "contentId": "2564158"
 },
 {
  "id": "t129699",
  "name": "금오름",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "제주 제주시",
  "addr": "제주특별자치도 제주시 한림읍 금악리 산1-1",
  "tel": "064-740-6000",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-14",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/35/3352435_image2_1.jpg",
  "contentId": "129699"
 },
 {
  "id": "t2704456",
  "name": "노리매공원",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "제주 서귀포시",
  "addr": "제주특별자치도 서귀포시 대정읍 중산간서로 2260-15",
  "tel": "064-792-8211",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-16",
  "kind": "public",
  "hours": "09:00~18:00 (입장마감 17:00)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/86/3390386_image2_1.jpg",
  "contentId": "2704456"
 },
 {
  "id": "t2676837",
  "name": "단양 보발재",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "충북 단양군",
  "addr": "충청북도 단양군 영춘면 백자리 산 26-1",
  "tel": "단양군 관광안내소 043-420-3035",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-16",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/08/3536008_image2_1.jpg",
  "contentId": "2676837"
 },
 {
  "id": "t2728939",
  "name": "대왕암공원 출렁다리",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "울산 동구",
  "addr": "울산광역시 동구 등대로 95 (일산동)",
  "tel": "052-209-3738",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-15",
  "kind": "public",
  "hours": "09:00~18:00 (입장마감 17:40) · 휴무 매월 둘째 주 화요일 / 설·추석 당일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "반려동물 유모차는 다리에 바퀴에 걸리므로 이용 불가"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/69/3583469_image2_1.jpg",
  "contentId": "2728939"
 },
 {
  "id": "t750804",
  "name": "마장호수",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "경기 파주시",
  "addr": "경기도 파주시 광탄면 기산리",
  "tel": "031-950-1941",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-14",
  "kind": "public",
  "hours": "[3월~4월]- 09:00~18:00 · [5월~10월]- 09:00~20:00 · [11월~2월]- 09:00~17:00",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/76/3332576_image2_1.jpg",
  "contentId": "750804"
 },
 {
  "id": "t125842",
  "name": "만리포해수욕장",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "충남 태안군",
  "addr": "충청남도 태안군 소원면 만리포2길 138",
  "tel": "041-672-9662",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-14",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 야외샤워시설"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/35/2653435_image2_1.jpg",
  "contentId": "125842"
 },
 {
  "id": "t1945438",
  "name": "삼척 해양레일바이크",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 삼척시",
  "addr": "강원특별자치도 삼척시 근덕면 공양왕길 2",
  "tel": "033-576-0656~8",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-11",
  "kind": "public",
  "hours": "09:00~16:00 · 휴무 매월 둘째, 넷째주 수요일 · 자세한 사항은 홈페이지 참조",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 1마리 동반 가능(이동장 이용 필수) (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "이동장이 클경우 놓을 공간 협소",
   "2인승이상 자리의 한자리를 차지할수 있음",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/00/4085000_image2_1.jpg",
  "contentId": "1945438"
 },
 {
  "id": "t129457",
  "name": "신성리 갈대밭",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "충남 서천군",
  "addr": "충청남도 서천군 한산면 신성리 125-1 일원",
  "tel": "서천종합관광안내소 041-952-9525",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-14",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/64/3533664_image2_1.jpg",
  "contentId": "129457"
 },
 {
  "id": "t130474",
  "name": "제주민속촌",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "제주 서귀포시",
  "addr": "제주특별자치도 서귀포시 표선면 민속해안로 631-34",
  "tel": "0507-1457-4502",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "중소형까지",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-14",
  "kind": "public",
  "hours": "09:00~18:00 (매표마감 17:00)",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 9kg 이하 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용,이동장(켄넬)사용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/43/3534943_image2_1.jpg",
  "contentId": "130474"
 },
 {
  "id": "t2738669",
  "name": "천개의향나무숲",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전남 구례군",
  "addr": "전남광주통합특별시 구례군 광의면 천변길 12",
  "tel": "0507-1441-1376",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": true,
  "large": true,
  "private": false,
  "tags": [
   "실내동반",
   "전구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "전구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-15",
  "kind": "public",
  "hours": "10:00~17:00 · 휴무 매주 화요일",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 전구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/58/3552858_image2_1.jpg",
  "contentId": "2738669"
 },
 {
  "id": "t2650824",
  "name": "천사대교",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "전남 신안군",
  "addr": "전남광주통합특별시 신안군 암태면 신석리",
  "tel": "암태면사무소 061-240-4014",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-16",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   }
  ],
  "cautions": [
   "대교 위는 도보 이동이 불가하므로 동반 불가",
   "대교를 관람할 수 있는 전망대는 동반 가능",
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/07/3559007_image2_1.jpg",
  "contentId": "2650824"
 },
 {
  "id": "t2674762",
  "name": "하이원 하늘길 트레킹",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "강원 정선군",
  "addr": "강원특별자치도 정선군 고한읍 하이원길 265-1",
  "tel": "하이원리조트 1588-7789",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": false,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "확인 전",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-15",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 입마개 착용,목줄 착용,기타"
   },
   {
    "k": "ok",
    "t": "반려동물 시설: 고원숲길 1~3코스, 운탄고도길, 둘레길 1~2코스, 무릉도원길 1~2코스"
   }
  ],
  "cautions": [
   "반려견 인식표 및 리드 줄, 입마개 필수입니다. 반려견 배변 시 보호자가 배변봉투, 물티슈 등 지참 후 즉시 처리하여야 합니다.*반려견 동반 운영 정책은 현지 사정에 따라 변동 될 수 있습니다."
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/24/2674824_image2_1.JPG",
  "contentId": "2674762"
 },
 {
  "id": "t128204",
  "name": "홍류폭포",
  "cat": "여행",
  "region": "etc",
  "regionName": "기타 전국",
  "area": "울산 울주군",
  "addr": "울산광역시 울주군 상북면 등억알프스리 산186",
  "tel": "울주군 건설과 052-204-2346",
  "rating": null,
  "reviews": 0,
  "verified": false,
  "indoor": false,
  "large": true,
  "private": false,
  "tags": [
   "야외동반",
   "일부구역 동반",
   "대형견 OK",
   "주차 가능"
  ],
  "confirm": 0,
  "confirmAgo": "",
  "cond": {
   "small": "일부구역",
   "large": "전 견종",
   "yard": "확인 전"
  },
  "verify": null,
  "src": "한국관광공사",
  "dataset": "반려동물 동반여행 정보",
  "asof": "2026-12-15",
  "kind": "public",
  "hours": "상시 개방",
  "rules": [
   {
    "k": "ok",
    "t": "동반 구역: 일부구역 동반가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 가능 견종: 전 견종 동반 가능 (원본 표기)"
   },
   {
    "k": "ok",
    "t": "동반 시 필요사항: 목줄 착용"
   }
  ],
  "cautions": [
   "맹견의 경우, 입마개 착용 필수",
   "배변봉투 지참 및 배변처리 필수"
  ],
  "revs": [],
  "reports": [],
  "img": "https://tong.visitkorea.or.kr/cms/resource/07/3049207_image2_1.jpg",
  "contentId": "128204"
 }
];
