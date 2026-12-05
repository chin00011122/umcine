# UMCine

UMCine 프론트엔드입니다. Next.js App Router와 React, TanStack Query를 사용합니다.

## 실행하기

1. 의존성을 설치합니다.

   ```bash
   pnpm install
   ```

2. 프로젝트 루트에 `.env.local`을 만들고 `.env.example`의 환경 변수 이름에 값을 설정합니다. TMDB 토큰과 백엔드 주소는 서버에서만 사용하므로 `TMDB_ACCESS_TOKEN`, `BACKEND_API_BASE_URL`처럼 `NEXT_PUBLIC_`이 없는 이름으로 설정합니다.

3. 개발 서버를 실행합니다.

   ```bash
   pnpm dev
   ```

## 주요 경로

- `/`: 인기 영화 목록
- `/search?query=검색어`: 영화 검색
- `/movies/{movieId}`: 영화 상세와 평점
- `/login`, `/signup`: 로그인과 회원가입
- `/profile`, `/profile/edit`: 로그인 후 내 정보와 수정

## Next.js 실습 예제

- `/new`: 정적 페이지와 페이지별 metadata
- `/1`, `/2`: 동적 경로와 Server Component의 할 일 조회
- `/examples/client-boundary`: Server Component 안에서 Client Component 버튼 사용
- `/media`: `next/image`와 `img` 비교, Geist 폰트 적용

## 스크립트

- `pnpm dev`: 개발 서버
- `pnpm build`: 프로덕션 빌드
- `pnpm start`: 프로덕션 서버
- `pnpm lint`: ESLint 검사
