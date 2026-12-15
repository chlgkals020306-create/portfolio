/**
 * 개인 정보 — 사이트 전체에서 쓰이는 이름·브랜드·연락처·이력.
 * 텍스트만 바꾸면 메뉴바, 로그인 화면, ABOUT ME · RESUME · CONTACT 창, 모바일 화면에 모두 반영됩니다.
 * 사진: public/ 폴더의 파일을 교체하세요 (경로는 그대로).
 */
export const profile = {
  name: 'Hamin',
  koreanName: '최하민',
  fullName: '최하민',
  brand: 'hamin.os', // 메뉴바 좌측 브랜드 표기
  role: 'Visual & Motion Designer',
  location: 'Seoul, KR',
  year: 2026,

  photo: './profile.jpg', // ABOUT ME 큰 사진
  avatar: './profile-avatar.jpg', // 로그인 화면 · 작은 프로필

  intro:
    '화면 속의 작은 움직임과 구조로 이야기를 만드는 디자이너입니다. 영상, 3D, 인터랙션을 오가며 "써보고 싶은" 경험을 설계합니다.',

  // ABOUT ME 상단 오른쪽에 나열되는 분야
  fields: ['UI/UX', '3D & Motion', 'Video', 'Interaction'],

  phone: '010-2548-5303',
  email: 'chlgkals020306@gmail.com',
  links: [
    { label: 'Instagram', href: 'https://instagram.com/' }, // TODO
    { label: 'Behance', href: 'https://www.behance.net/' }, // TODO
  ],

  education: [
    { title: '문정여자고등학교 졸업', date: '22.02' },
    { title: '건국대학교 글로컬캠퍼스 시각영상디자인학과 졸업 예정', date: '27.02' },
  ],

  experience: [
    { title: '우하오 문화교류 동아리 디자인팀', date: '24.03' },
    { title: '충북 MBC CG팀 [슈퍼 마스코트 대전], [체리는 여름에 익는다]', date: '24.06' },
    { title: '충북 MBC [해녀 SAFE BUDDY 공익 캠페인]', date: '25.01' },
    { title: '주식회사 아정네트웍스 아정당 영상편집팀 인턴', date: '25.04' },
    { title: '시각영상디자인학과 영상디지털트랙 졸업전시위원회 디자인팀', date: '26.03' },
  ],

  // 수상 내역이 생기면 { title, date } 로 추가 — 비어 있으면 섹션이 숨겨집니다
  awards: [{ title: '시각영상디자인학과 우수졸업작품상', date: '26.11' }],

  skills: [
    { title: 'Illustrator, Figma, After Effects, Premier Pro, Coding', level: '상' },
    { title: 'Photoshop, Cinema 4D, Octane', level: '중' },
  ],

  resume: {
    file: '', // PDF 를 public/resume.pdf 로 넣고 './resume.pdf' 로 지정하면 RESUME 창에 '열기' 버튼이 생깁니다
  },
};
