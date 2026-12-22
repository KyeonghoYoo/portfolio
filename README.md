# 유경호 포트폴리오

https://kyeonghoyoo.github.io/portfolio

Astro와 TypeScript로 만든 정적 사이트입니다. 첫 화면의 움직임은 CSS로 만들었고, 자바스크립트는 메뉴, 화면 줄 넘기기, 문제 해결 전환, 스크롤 효과에만 씁니다. 스크립트를 끄거나 기기에서 움직임 줄이기를 켜도 내용은 모두 보입니다.

## 내용 고치기

글과 숫자는 전부 `src/data/`에 있습니다.

| 파일 | 내용 |
| --- | --- |
| `profile.ts` | 이름, 소개, 링크 |
| `riderly.ts` | 라이덜리 앱 화면 설명, 수치, 기술 |
| `cases.ts` | 문제 해결 사례 |
| `career.ts` | 경력, 이전 프로젝트, 학력, 수상 |
| `skills.ts` | 기술 스택, AI 개발 환경 |

앱 화면은 `public/screens/`에 있습니다. 라이덜리 피그마의 스토어 이미지에서 가져왔고, 바꿀 때는 같은 이름으로 덮어쓰면 됩니다.

## 실행

```sh
npm install
npm run dev
```

`master`에 합치면 GitHub Actions가 빌드해서 배포합니다. 저장소 Settings > Pages의 Source가 "GitHub Actions"여야 합니다.
