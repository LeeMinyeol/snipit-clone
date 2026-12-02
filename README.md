# 랜딩 페이지 (snipit.im 레이아웃 참고)

Astro + Tailwind CSS v4 + Pretendard 폰트로 만든 정적 랜딩 페이지입니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:4321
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

## 주의

- 문구, 로고, 이미지, 후기는 모두 자리표시용입니다. 원본 사이트의 것을 쓰지 않았습니다.
- 예시 후기와 고객사 로고는 실제로 받은 후기와 사용 허락을 받은 로고로만 바꾸세요.
