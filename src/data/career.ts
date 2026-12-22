export interface Job {
  period: string;
  company: string;
  role: string;
  text: string;
  stack: string;
}

export const jobs: Job[] = [
  {
    period: '2025.07 ~ 현재',
    company: '라이덜리',
    role: '대표, 모바일 앱 개발',
    text: '오토바이 모임 앱 라이덜리를 개발해서 2026년 4월 Android와 iOS에 출시했습니다. 디자이너, 개발자와 함께 일하면서 작업 분배와 PR 리뷰, 출시 일정 관리도 하고 있습니다.',
    stack: 'Kotlin Multiplatform, Compose Multiplatform, Swift, Firebase',
  },
  {
    period: '2024.03 ~ 2024.08',
    company: '엑스플라이어',
    role: '프로덕트그룹 백엔드팀',
    text: '광고 송출·관리 시스템을 개발하는 9명 규모의 프로젝트에 초기부터 참여했습니다. 광고 편성표 API 서버를 설계하고 개발했으며, Kafka와 RabbitMQ를 이용한 서비스 간 통신과 AWS ECS 기반 배포 환경도 구축했습니다.',
    stack: 'Java 21, Spring Boot, JPA, QueryDSL, Kafka, RabbitMQ, Jenkins, AWS',
  },
  {
    period: '2022.05 ~ 2023.08',
    company: '이투스에듀',
    role: '진단평가개발팀, O2O개발팀',
    text: '대학 합격 예측 서비스 모지에서 이투스 통합 회원 연동과 성적 산출 로직 개선을 맡았습니다. 이후 학원 강의 영상을 스트리밍하는 현강무패 신규 개발에 참여해 API와 배치, 화면을 개발했고 3차에 걸쳐 릴리즈했습니다.',
    stack: 'Java, Spring Boot, Spring Batch, JPA, Redis, Vue 2, PostgreSQL, AWS',
  },
  {
    period: '2021.04 ~ 2022.05',
    company: '이투스교육',
    role: '공통서비스개발팀',
    text: 'Delphi로 만들어진 전국 모의고사 백오피스를 Java로 새로 개발하는 프로젝트였습니다. 인증, 예외 처리, 레이어 구조 등 프로젝트 초기 세팅을 맡았고, 엑셀 생성 코드를 어노테이션 기반 공통 모듈로 만들었습니다. 코드 리뷰가 없던 팀에 Git Flow와 코드 리뷰를 도입하는 데도 기여했습니다.',
    stack: 'Java, Spring Boot, JPA, QueryDSL, Vue 2, PostgreSQL, AWS',
  },
];

export interface Entry {
  when: string;
  what: string;
  detail: string;
  href?: string;
}

export const earlier: Entry[] = [
  {
    when: '2021',
    what: 'CODEV21',
    detail: '스터디 팀 프로젝트 공유 서비스, 게시판·투표 API 개발',
    href: 'https://github.com/KyeonghoYoo/CODEV21-BACKEND',
  },
  { when: '2020', what: '동서대학교 졸업', detail: '컴퓨터공학부 소프트웨어공학 전공' },
  { when: '2017 ~ 2020', what: 'DN Lab 학부 연구원', detail: '동서대학교 소프트웨어공학 연구실' },
  { when: '2019', what: '스몰웨딩 고객·일정 관리 시스템', detail: '산학협력 프로젝트, 백엔드 1인 개발' },
  { when: '2018', what: '식자재 유통 중개 플랫폼', detail: '산학협력 프로젝트, 중개·결제·통계 API 개발' },
  { when: '2018', what: '캡스톤디자인 경진대회 최우수상', detail: '시각장애인을 위한 자율주행 지팡이' },
  { when: '2018', what: '부산 국제 창업 아이디어 경진대회 우수상', detail: '시각장애인을 위한 자율주행 지팡이' },
  { when: '2017', what: 'ICCT Best Paper Award', detail: '위치 기반 여행 정보 챗봇' },
  { when: '2017', what: '교내 고급프로그래밍 경진대회 최우수상', detail: '알고리즘 경진대회' },
];
