# 진행 상황 (2026-12-05 기준)

## 완료
- 초기 설정 커밋 `082b21e`, GitHub `duck0919/linknamu` main에 push 완료
- 프로필: `src/components/ProfileHeader.tsx` (이름/소개/사진)
- 링크 카드: `src/components/LinkCard.tsx` (클릭 시 sendBeacon → `/api/clicks/[id]` POST, 가운데 클릭도 집계)
- 데이터: `src/data/profile.ts` (프로필·링크 목록은 여기서 수정)
- 클릭 API: `src/app/api/clicks/route.ts`, `src/app/api/clicks/[id]/route.ts`
- DB: `src/lib/mongodb.ts`, `src/lib/clicks.ts`

## 남은 일 (우선순위 순)
1. `.env.local` 생성 후 MongoDB Atlas 연결 문자열 입력 (`.env.example` 참고), 로컬에서 클릭 저장 확인
2. 클릭 수 표시 화면 (현재 저장만 하고 보여주는 곳 없음)
3. Vercel 배포 (환경변수 등록 포함)
4. `profile.ts`의 블로그 URL이 임시값 `https://velog.io` → 실제 주소로 교체
5. `README.md`가 Next.js 기본 템플릿 그대로 → 프로젝트 소개로 교체

## 참고
- Next.js 16은 API가 바뀌었으니 코드 작성 전 `node_modules/next/dist/docs/` 확인 (AGENTS.md)
