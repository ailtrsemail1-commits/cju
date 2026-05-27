import { Club, LibraryRoom, UniversityEvent, DormRoomType, LaundryMachine } from "./types";

export const CLUBS_DATA: Club[] = [
  {
    id: "club-1",
    name: "Uam Screen (우암 스크린)",
    category: "Arts",
    koreanCategory: "예술/영화",
    description: "독립예술 영화 제작 및 영화 감상 토론 동아리입니다. 연례 영화제 개최.",
    details: "영화 제작 실습, 시나리오 리딩 워크숍, 매월 명작 영화 상영회 및 청주 단편영화제 공동 개최를 진행합니다.",
    leader: "최진우 (연극영화과)",
    room: "예술대학 402호",
    memberCount: 42,
    featured: true,
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "club-2",
    name: "ALGORITHM (알고리즘)",
    category: "Academic",
    koreanCategory: "학술/IT",
    description: "컴퓨터 알고리즘 풀이 및 SW 경진대회, 해커톤 참가 연구회.",
    details: "백준/프로그래머스 기반 코딩 테스트 대비 주간 세션 및 카카오/네이버 등 현업 개발자 선배들의 멘토링 특강을 운영합니다.",
    leader: "이지민 (컴퓨터공학과)",
    room: "이공대학 501호",
    memberCount: 55,
    featured: true,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "club-3",
    name: "Cheongju FC (청주대 축구사랑)",
    category: "Sports",
    koreanCategory: "체육/축구",
    description: "학내 아마추어 축구 최강 팀, 전국 대학 리그 출전 및 정기전.",
    details: "매주 목요일 종합운동장 정기 친선전 진행 및 년 2회 충청지역 대학 리그전에 출전하여 탄탄한 유대와 피지컬을 기릅니다.",
    leader: "박민호 (스포츠의학과)",
    room: "체육관 B105호",
    memberCount: 38,
    featured: true,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "club-4",
    name: "Han-arang (한아랑 봉사단)",
    category: "Volunteer",
    koreanCategory: "사회봉사",
    description: "청주 지역 아동 및 노인 요양원 교육 재능 기부 및 주거 환경 개선 봉사.",
    details: "매주 토요일 청주시 소외계층 대상 반찬 배달 및 벽화 그리기 캠페인, 아동센터 초등생 방과 후 영어/수학 학습 지원.",
    leader: "김태희 (사회복지학과)",
    room: "학생회관 212호",
    memberCount: 64,
    featured: true,
    image: "https://images.unsplash.com/photo-1559027615-cd169c09153a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "club-5",
    name: "Acoustic Forest (소리숲)",
    category: "Arts",
    koreanCategory: "예술/음악",
    description: "통기타 어쿠스틱 버스킹 및 교내 정기 락/어쿠스틱 공연 밴드 동아리입니다.",
    details: "어쿠스틱 음악 실주, 자작곡 제작 워크숍, 보컬 트레이닝 교실, 봄/가을 우암 대동제 버스킹 무대를 주관합니다.",
    leader: "정민서 (경영학과)",
    room: "학생회관 301호",
    memberCount: 29,
    featured: false,
    image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "club-6",
    name: "Babel (바벨 외국어연구회)",
    category: "Academic",
    koreanCategory: "학술/어학",
    description: "영어, 스페인어, 중국어 원어 연극 및 외국인 교환학생 글로벌 교류.",
    details: "영어 회화 스터디 및 토픽별 끝장 토론클럽, 외국인 교환학생과의 버디 매치 제도를 통해 주 1회 언어교환 파티를 주최합니다.",
    leader: "Sofia Kim (영어영문학과)",
    room: "인문대학 303호",
    memberCount: 45,
    featured: false,
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "club-7",
    name: "Uam Smashing (우암 스매싱)",
    category: "Sports",
    koreanCategory: "체육/배드민턴",
    description: "남녀노소 누구나 즐기는 스피디한 배드민턴 동아리입니다.",
    details: "체육센터 배드민턴 코트 대관 및 주 2회 코칭 세션. 매 학기 말 복식 토너먼트 배 전국 대학 연합전 출전.",
    leader: "한우진 (행정학과)",
    room: "문화체육센터 204호",
    memberCount: 47,
    featured: false,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "club-8",
    name: "Green Horizon (그린 호라이즌)",
    category: "Volunteer",
    koreanCategory: "환경봉사",
    description: "캠퍼스 탄소 중립 및 플로깅 운동, 환경 친화적 에코 라이프 서포터즈.",
    details: "일회용품 줄이기 캠페인, 수암골 쓰레기 줍기 플로깅 챌린지, 매 주말 친환경 비누 및 에코백 제작 체험 부스 관리.",
    leader: "조윤서 (바이오메디컬학과)",
    room: "학생회관 205호",
    memberCount: 30,
    featured: false,
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80"
  }
];

export const EVENTS_DATA: UniversityEvent[] = [
  {
    id: "event-1",
    title: "Spring Festival",
    koreanTitle: "Spring Festival (우암대동제)",
    description: "캠퍼스 전체에서 열리는 연례 봄 축제. 다양한 공연과 학생 부스 운영, 초대가수 축하공연.",
    date: "2026-05-15",
    day: "15",
    month: "MAY",
    category: "Festival",
    location: "청주대학교 대운동장 및 소운동장",
    time: "10:00 - 22:00",
    featured: true
  },
  {
    id: "event-2",
    title: "Career Fair 2024",
    koreanTitle: "Career Fair 2026",
    description: "주요 중견-대기업 채용 설명회 및 현장 실전 모의면접, 맞춤형 멘토링 프로그램 진행.",
    date: "2026-05-22",
    day: "22",
    month: "MAY",
    category: "Career",
    location: "우암마을 다목적 체육관 및 실내강당",
    time: "09:00 - 18:00",
    featured: true
  },
  {
    id: "event-3",
    title: "Global Culture Exchange",
    koreanTitle: "Global Culture Exchange",
    description: "해외 교환학생들과 청주대 학생들이 직접 팀을 꾸려 자국의 다문화 전통 요리 및 문화 예술 공연.",
    date: "2026-06-05",
    day: "05",
    month: "JUN",
    category: "Cultural",
    location: "학생회관 앞 전용 광장",
    time: "11:00 - 17:00",
    featured: true
  },
  {
    id: "event-4",
    title: "CJU Hackathon 2026",
    koreanTitle: "청주대 청년창업 해커톤",
    description: "지역 사회 문제를 SW 및 AI 구동 앱으로 해결하는 24시간 연속 아이디어 경진대회.",
    date: "2026-06-12",
    day: "12",
    month: "JUN",
    category: "Academic",
    location: "중앙도서관 1층 미디어 테크룸",
    time: "화요일 13:00 - 수요일 18:00 (무박2일)",
    featured: false
  },
  {
    id: "event-5",
    title: "Dormitory BBQ Night",
    koreanTitle: "기숙사 우암가족 삼겹살 바비큐 파티",
    description: "생활관 사생들을 위한 야외 네트워킹 한마당, 무제한 가든 바비큐 및 오락 동아리 찬조 공연.",
    date: "2026-06-18",
    day: "18",
    month: "JUN",
    category: "Housing",
    location: "우암마을 잔디정원 특설 무대",
    time: "18:00 - 21:00",
    featured: false
  }
];

export const LIBRARY_ROOMS: LibraryRoom[] = [
  {
    id: "lib-1",
    name: "제1일반열람실 (정독실)",
    totalSeats: 250,
    occupiedSeats: 184,
    floor: "중앙도서관 2층"
  },
  {
    id: "lib-2",
    name: "제2일반열람실 (집중학습실)",
    totalSeats: 300,
    occupiedSeats: 245,
    floor: "중앙도서관 3층"
  },
  {
    id: "lib-3",
    name: "U-Lounge (스터디&협업존)",
    totalSeats: 150,
    occupiedSeats: 112,
    floor: "중앙도서관 1층"
  },
  {
    id: "lib-4",
    name: "노트북전용석 (ICT 파크)",
    totalSeats: 180,
    occupiedSeats: 145,
    floor: "중앙도서관 4층"
  }
];

export const HOUSING_ROOM_TYPES: DormRoomType[] = [
  {
    id: "room-quad",
    name: "4인실 (기본형)",
    capacity: 4,
    costSemester: 650000,
    available: true,
    description: "가성비가 우수한 표준 4인 1실. 개인 침대, 일체형 책상, 공용 화장실 및 욕실 구비."
  },
  {
    id: "room-double",
    name: "2인실 (오피스텔형)",
    capacity: 2,
    costSemester: 1100000,
    available: true,
    description: "편안한 수면과 학습 밸런스. 내부 세면장/샤워실 및 독립 에어컨 개별 제어 지원."
  },
  {
    id: "room-single",
    name: "1인실 (프리미엄형)",
    capacity: 1,
    costSemester: 1850000,
    available: false,
    description: "완벽한 개인 프라이버시가 확보된 프리미엄 1인 주거 스페이스. 개인 냉장고 포함."
  }
];

export const LAUNDRY_MACHINES: LaundryMachine[] = [
  { id: "W1", type: "Washer", status: "Available", timeLeft: 0 },
  { id: "W2", type: "Washer", status: "In Use", timeLeft: 18 },
  { id: "W3", type: "Washer", status: "In Use", timeLeft: 35 },
  { id: "W4", type: "Washer", status: "Out of Order", timeLeft: 0 },
  { id: "D1", type: "Dryer", status: "Available", timeLeft: 0 },
  { id: "D2", type: "Dryer", status: "In Use", timeLeft: 22 },
  { id: "D3", type: "Dryer", status: "Available", timeLeft: 0 }
];
