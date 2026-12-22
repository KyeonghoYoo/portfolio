export interface Screen {
  /** public/screens/ 안의 파일 이름 */
  file: string;
  caption: string;
  alt: string;
  height: number;
  dark?: boolean;
}

/** 첫 화면에서 옆으로 넘기는 카드 */
export const rail: Screen[] = [
  { file: 'feed', caption: '라이딩 피드', alt: '라이딩 사진이 올라온 라이덜리 홈 피드', height: 1565 },
  { file: 'map', caption: '벙개 지도', alt: '벙개 모임이 표시된 지도와 모임 목록', height: 1545 },
  { file: 'route', caption: '경로 설정', alt: '물의정원에서 용문산까지 이어지는 경로 지도', height: 1556 },
  { file: 'chat', caption: '벙개 채팅', alt: '벙개 참여자들의 채팅방', height: 1556 },
];

export const panels: Screen[] = [
  { file: 'detail', caption: '벙개 상세', alt: '벙개 일정, 조건, 참여자 목록이 있는 상세 화면', height: 1545 },
  { file: 'voice', caption: '그룹 보이스콜', alt: '네 명이 참여 중인 보이스콜 화면', height: 1565, dark: true },
];

export const figures = [
  { value: '1.4만', label: '누적 사용자', note: 'Android 9,808 · iOS 4,693' },
  { value: '5,216', label: '최고 MAU', note: '2026년 10월' },
  { value: '1.2만', label: '가입 회원 수', note: '2026.12.18' },
  { value: '99.8%', label: 'Crash-free 사용자', note: '최근 30일, 1.0.47' },
];

export const riderly = {
  title: '라이덜리',
  period: '2025.07 ~ 현재',
  summary:
    '라이더들이 번개 모임(벙개)을 열고 같이 달릴 사람을 구하는 앱입니다. 기획부터 개발, 배포, 운영까지 맡고 있고, 모바일 앱은 전체 커밋 4,386건 중 4,105건을 직접 작업했습니다.',
  links: [
    { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.riderly' },
    { label: 'App Store', href: 'https://apps.apple.com/kr/app/id6757925878' },
  ],
  details: [
    {
      name: '아키텍처',
      text: 'Clean Architecture와 MVVM을 기반으로 상태가 단방향으로 흐르도록 설계했습니다. Gradle 모듈은 62개로 나눴고, feature 모듈 32개는 core에만 의존합니다.',
    },
    {
      name: '릴리즈',
      text: '2026년 4월 1.0.0 출시 후 약 8개월 동안 1.0.48까지 업데이트하면서 PR 약 870건을 머지했습니다. CI에서는 단위 테스트 약 13,200개를 실행하고 있습니다.',
    },
    {
      name: '배포, 운영',
      text: 'fastlane과 Xcode Cloud로 배포하고 있습니다. 앱을 법인 계정으로 이전하는 작업과 스토어 심사 대응도 직접 했습니다.',
    },
    {
      name: '사용 기술',
      text: 'Kotlin Multiplatform, Compose Multiplatform, Koin, Ktor, Ktorfit, Room, Coroutines, STOMP, NAVER 지도 SDK, Google Play Billing, StoreKit, Firebase',
    },
  ],
};
