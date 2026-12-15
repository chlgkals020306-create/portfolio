/**
 * 프로젝트 데이터.
 *
 * 새 작품 등록 방법
 *  1) public/projects/<slug>/ 폴더에 01.jpg, 02.jpg … 순서대로 이미지를 넣고, 표지 썸네일 thumb.jpg 를 넣습니다.
 *  2) 아래 목록에서 placeholder 항목 하나를 작품 정보로 바꿉니다. (pageCount = 이미지 장수)
 *
 *  folderName : 웹사이트에 표시되는 폴더 이름 (작품 파일 이름과 동일)
 *  categories : 들어갈 바탕화면 폴더 — 'uiux' | 'motion'
 *               (PROJECTS 폴더에는 모든 작품이 자동으로 들어갑니다)
 *  summary    : 작품 첫 이미지 왼쪽 하단의 Summary 문구
 */

const pages = (slug, count) =>
  Array.from({ length: count }, (_, i) => `./projects/${slug}/${String(i + 1).padStart(2, '0')}.jpg`);

const work = ({ slug, pageCount, ...rest }) => ({
  id: slug,
  thumbnail: `./projects/${slug}/thumb.jpg`,
  images: pages(slug, pageCount),
  ...rest,
});

export const projects = [
  work({
    slug: 'doodle-brew',
    folderName: 'Doodle_Brew_키오더_소개팅_카페_서비스_UIUX',
    title: 'Doodle Brew',
    subtitle: '키오더 소개팅 카페 서비스',
    field: 'UI/UX',
    categories: ['uiux'],
    summary: '키오더를 활용해 첫 만남의 어색함을 줄이고 대화를 도와주는 소개팅 카페 서비스',
    date: '26.11',
    role: ['2인 프로젝트', '기획, UI 디자인, 코딩 구현, 캐릭터 디자인'],
    pageCount: 7,
  }),
  work({
    slug: 'sos',
    folderName: 'SOS_보이스피싱_대응_서비스_UIUX',
    title: 'SOS',
    subtitle: '보이스피싱 대응 서비스',
    field: 'UI/UX',
    categories: ['uiux'],
    summary: '원터치 신고와 맞춤형 대응 가이드를 통해 피해자를 돕는 실시간 보이스피싱 예방 및 대응 서비스',
    date: '26.11',
    role: ['2인 프로젝트', '기획, UI 제작, 인터뷰 및 영상 제작'],
    pageCount: 21,
  }),
  work({
    slug: 'stranger-things',
    folderName: 'Stranger_Things_The_Signal_참여형_퍼즐_게임_UIUX3D',
    title: 'Stranger Things: The Signal',
    subtitle: '참여형 퍼즐 게임',
    field: 'UI/UX · 3D',
    categories: ['uiux', 'motion'],
    summary: '관람자가 직접 단서를 찾고 퍼즐을 해결하는 참여형 게임',
    date: '26.11',
    role: ['개인 프로젝트'],
    pageCount: 6,
  }),
  work({
    slug: 'right',
    folderName: '라잇right_저작권_확인_콘텐츠_탐색_플랫폼_UIUX',
    title: '라잇 right',
    subtitle: '저작권 확인 콘텐츠 탐색 플랫폼',
    field: 'UI/UX',
    categories: ['uiux'],
    summary: '저작권과 라이선스를 확인하고 적합한 대체 소스를 추천하는 콘텐츠 탐색 플랫폼',
    date: '24.09',
    role: ['개인 프로젝트'],
    pageCount: 10,
  }),

  // 추가 예정 작품 자리 — 작품이 준비되면 위와 같은 형식으로 교체하세요
  { id: 'folder-5', folderName: 'folder', placeholder: true, categories: [] },
  { id: 'folder-6', folderName: 'folder', placeholder: true, categories: [] },
];

export const getProject = (id) => projects.find((p) => p.id === id);

/** 'all' 이면 PROJECTS 폴더 — 모든 작품 + 빈 폴더. 그 외는 해당 분야 작품만 */
export const projectsByCategory = (category) =>
  category === 'all' ? projects : projects.filter((p) => p.categories.includes(category));

/** 창 id 규칙: 'p:<프로젝트 id>' */
export const PROJECT_PREFIX = 'p:';
export const projectWindowId = (id) => `${PROJECT_PREFIX}${id}`;
export const projectFromWindowId = (winId) =>
  winId?.startsWith(PROJECT_PREFIX) ? getProject(winId.slice(PROJECT_PREFIX.length)) : null;
