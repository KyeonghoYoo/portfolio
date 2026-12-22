export const harness = {
  claim: '라이덜리 앱은 Claude Code, Codex 같은 AI 코딩 에이전트를 활용해서 개발하고 있습니다.',
  detail:
    '에이전트가 프로젝트 규칙에 맞게 작업하도록 규칙 문서 27개, 스킬 87개, 훅 35개, 정적 검사 35개, 리뷰 에이전트 19개를 만들어 쓰고 있습니다. 금지된 의존성이나 위험한 명령은 훅으로 막고, 디자인 시스템 준수 여부나 접근성 라벨 누락은 정적 검사로 확인합니다. PR은 보안, 성능, UX 등으로 나눠 에이전트 리뷰를 거친 뒤 사람이 확인하고 머지합니다.',
};

export const skills = [
  { area: '모바일', items: 'Kotlin, Kotlin Multiplatform, Compose Multiplatform, Android SDK, Swift 브리지' },
  { area: '백엔드', items: 'Java, Spring Boot, Spring Security, Spring Batch, JPA, QueryDSL' },
  { area: '데이터, 메시징', items: 'PostgreSQL, MySQL, Redis, Kafka, RabbitMQ' },
  { area: '결제, 스토어', items: 'Google Play Billing, StoreKit, Play Developer API, App Store 배포' },
  { area: '인프라, 배포', items: 'AWS(ECS, ECR, RDS), Docker, Jenkins, GitHub Actions, fastlane, Xcode Cloud' },
  { area: '웹 화면', items: 'Vue 2, Vuetify, JavaScript' },
  { area: '테스트', items: 'kotlin-test, Ktor MockEngine, Koin test, adb, Appium' },
];
