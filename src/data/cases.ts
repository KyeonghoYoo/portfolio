export interface Case {
  title: string;
  where: string;
  /** 결과를 먼저 */
  result: string;
  detail: string;
  link?: { label: string; href: string };
}

export const cases: Case[] = [
  {
    title: '페이징 쿼리 튜닝으로 조회 속도 개선',
    where: '전국 모의고사 플랫폼 MIS',
    result: '평균 응답 시간 6.19초 → 0.48초',
    detail: '조회 API가 느린 원인을 확인해 보니 1:N 관계를 페이징하는 쿼리에 문제가 있었습니다. 이 부분의 QueryDSL 쿼리를 다시 작성해서 해결했습니다.',
  },
  {
    title: '성적 산출 로직 리팩터링',
    where: '대학 합격 예측 서비스 모지',
    result: '10,488줄짜리 파일 분리, 산출 시간 약 12% 단축',
    detail:
      '매년 입시 규칙이 바뀔 때마다 파일 하나에 몰려 있는 로직을 수정해야 했습니다. 정시 유형, 대학, 모집 단위별로 추상화해서 파일을 분리했고, 리플렉션으로 호출하던 메서드는 스프링 빈으로 등록해 관리하도록 바꿨습니다.',
  },
  {
    title: '구독 결제 서버 검증 연동',
    where: '라이덜리',
    result: 'Android, iOS 이용 권한을 서버 기준으로 통일',
    detail:
      '앱에서만 결제 여부를 확인하면 위·변조에 취약하기 때문에 서버 검증을 추가했습니다. 앱이 스토어에서 받은 토큰을 보내면 서버에서 구매 내역을 조회한 다음 이용 권한을 내려주고, 무료 체험 대상인지도 서버에서 판단합니다.',
  },
  {
    title: '라이딩 기록 유실 방지',
    where: '라이덜리',
    result: '앱이 강제 종료돼도 주행 기록 복구',
    detail:
      '라이딩 중에 OS가 앱을 종료하면 기록이 끊기는 문제가 있었습니다. 기록 상태를 저널로 남겨 두었다가 앱을 다시 켜면 복구하도록 했고, 종료 원인도 이벤트로 수집해서 어떤 유형이 많은지 확인하고 있습니다.',
  },
  {
    title: 'Spring Framework 메모리 이슈 제보',
    where: '전국 모의고사 플랫폼 MIS',
    result: '정식 버그로 채택, 5.3.19 버전에서 수정',
    detail:
      '통계 데이터를 XML로 내려주는 API에서 힙 메모리가 계속 쌓이는 문제가 있었습니다. 팀원들과 원인을 추적하다가 Spring이 응답 객체의 참조를 캐시에 계속 들고 있는 것을 발견했고, 이 내용을 Spring 쪽에 이슈로 제보했습니다.',
    link: {
      label: 'spring-framework 28232',
      href: 'https://github.com/spring-projects/spring-framework/issues/28232',
    },
  },
];
