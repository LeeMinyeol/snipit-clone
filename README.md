# 광고 레퍼런스 서비스 (snipit.im 레이아웃 참고)

Astro + Tailwind CSS v4 + Pretendard 폰트로 만든 랜딩 페이지(`/`)와
React로 만든 앱 화면(`/app`)입니다. 앱은 샘플 데이터로 동작합니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:4321  (앱: /app)
npm run build    # dist/ 에 정적 파일 생성
```

## 내 사이트로 바꿀 때 고칠 곳

| 무엇을 | 어디서 |
|---|---|
| 서비스 이름, 로고 글자, 메뉴, 푸터 회사 정보 | `src/config.ts` |
| 브랜드 색상, 폰트 | `src/styles/global.css` 의 `@theme` |
| 로고 모양 | `src/components/Logo.astro` |
| 목업 속 샘플 카드 (이미지 넣기) | `src/data/demo.ts` 의 `image` |
| 고객사 로고 | `src/components/Logos.astro` |
| 후기 (지금은 예시) | `src/components/Testimonials.astro` |
| 섹션 순서 | `src/pages/index.astro` |

## 섹션 구성

Header → Hero(앱 화면 목업) → Logos → Problem → Solution → Discover(01) → Analyze(02) → Build(03) → Testimonials → FinalCta → Footer

## 앱 화면 (`/app`)

| 화면 | 주소 | 파일 |
|---|---|---|
| 레퍼런스 검색 (검색창, 추천어, 광고/오가닉, 플랫폼·형식·게재상태·기간·업종 필터, 정렬, 더 보기) | `#/search?q=...` | `src/app/views/SearchView.tsx` |
| 상세 모달 (캐러셀/영상, 광고 정보, 대사·장면, 비슷한 레퍼런스, 보드 저장) | 아무 화면 + `?ref=r001` | `src/app/components/DetailModal.tsx` |
| 트렌드 (급상승 키워드, 오래 게재 중, 새로 시작, 반응 좋은 콘텐츠) | `#/trends` | `src/app/views/TrendsView.tsx` |
| 브랜드 아카이브 / 브랜드 상세 (지표, 플랫폼 비중, 월별 집행) | `#/brands`, `#/brand/<id>` | `src/app/views/BrandsView.tsx` |
| 보드 목록 / 보드 상세 (만들기, 이름 변경, 공유 링크, 삭제) | `#/boards`, `#/board/<id>` | `src/app/views/BoardsView.tsx` |

- 샘플 데이터: `src/app/data.ts` (가상의 브랜드 15개, 레퍼런스 100개). 실제 서비스에서는 API 응답으로 바꾸면 됩니다.
- 검색: `src/app/search.ts` 는 키워드 + 동의어 점수로 의미 검색을 흉내 냅니다. 실제로는 이미지·텍스트 임베딩 + 벡터 DB 검색으로 바꿉니다.
- 보드: `src/app/store.tsx` 가 브라우저 localStorage 에 저장합니다. 실제로는 서버 DB에 저장합니다.
- 썸네일: `Thumb` (`src/app/components/ui.tsx`) 이 색 그라디언트로 이미지를 대신합니다.

## 주의

- 문구, 로고, 이미지, 후기는 모두 자리표시용입니다. 원본 사이트의 것을 쓰지 않았습니다.
- 예시 후기와 고객사 로고는 실제로 받은 후기와 사용 허락을 받은 로고로만 바꾸세요.
