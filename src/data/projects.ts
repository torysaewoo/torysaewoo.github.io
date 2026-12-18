// 목록은 짧게, 자세한 설명은 description에 보존합니다. 등록 규칙: PROJECTS.md
export type Category = '학습·해석' | '데이터·분석' | '업무·생활' | '게임·실험';

export interface Project {
  id: string;
  title: string;
  /** 목록용 설명: 한 문장, 65자 이내. */
  summary: string;
  /** 자세히 펼쳤을 때 표시하는 전체 설명. */
  description: string;
  /** 상세 설명에 표시할 사용 상황. */
  useFor: string;
  category: Category;
  tech: string[];
  live?: string;
  repo?: string;
  /** public/thumbs/ 안의 파일명 */
  thumbnail: string;
  thumbnailAlt?: string;
  date: string; // YYYY-MM
  /** 상단 바로가기 순서. 최대 3개, 새 프로젝트에는 기본 생략. */
  featured?: 1 | 2 | 3;
}

export const projects: Project[] = [
  {
    id: 'letting-go',
    title: '놓아버림',
    summary: '이어폰을 끼고 눈을 감으면 목소리와 종소리가 놓아버림 연습을 1분, 5분, 10분으로 안내하는 앱.',
    description:
      '데이비드 호킨스의 놓아버림을 실제로 해 보기 위한 연습 앱. 지금 느낌과 몸의 위치, 세기를 고르고 시작하면 AI 음성이 고른 느낌과 위치에 맞춘 문장으로 안내하고, 사이사이는 침묵과 종소리로 채운다. 느낌이 올라온 순간에 쓰는 1분 세션과 앉아서 하는 5분, 10분 세션이 있고, 안내 정도는 자세히, 간단히, 종소리만 중에서 고른다. 빗소리, 파도, 낮은 지속음 같은 배경음과 종소리는 브라우저에서 바로 만들어 낸다. 끝나면 세기를 다시 적어 전후 변화를 기록하고, 자주 올라오는 느낌과 몸의 위치를 모아 보여 준다. 길잡이는 책의 목차 21장을 따라 방법, 감정의 단계, 삶에 적용하기, 질문과 답을 도해와 함께 정리했고 장마다 사전 퀴즈와 확인 퀴즈, 간격 반복 복습 카드가 있다. 기록은 기기에만 저장되고 홈 화면에 설치하면 인터넷 없이도 열린다.',
    useFor: '놓아버림을 하고 싶은데 몇 분 동안 무엇을 해야 할지 몰라 시작하지 못할 때',
    category: '업무·생활',
    tech: ['Vanilla JS', 'Web Audio', 'Soniox TTS', '간격 반복', 'PWA', 'Cloudflare Pages'],
    live: 'https://letting-go-eoh.pages.dev/',
    thumbnail: 'letting-go-cover.svg',
    thumbnailAlt: '반원 모양 그릇 위로 원 하나가 떠오르고 양옆에 소리 물결을 그린 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'fem-basics',
    title: '처음 배우는 유한요소법',
    summary: '고교 수학에서 출발해 스프링, 강성행렬, 약형, 2D 요소까지 FEM 원리를 21단원으로 익히는 앱.',
    description:
      '고체역학 유한요소법을 처음 배우는 사람을 위한 21단원 학습 앱. 스프링 하나의 훅 법칙에서 시작해 행렬, 강성행렬 조립, 경계조건과 반력, 트러스까지 FEM 전 과정을 먼저 한 번 끝낸 뒤, 응력과 변형률, 편미분과 평형방정식, 평면응력과 평면변형으로 재료의 언어를 익힌다. 이어 봉의 미분방정식, 가중잔차법과 갤러킨법, 약형, 보간함수를 거쳐 1D 봉 요소와 보 요소를 유도하고, 삼각형 요소, 사각형 요소와 등매개변수 사상, 가우스 적분, 고차 요소와 3D 요소로 넓힌다. 마지막 단원에서는 구멍 뚫린 판을 브라우저 안의 작은 해석기로 직접 풀어 응력 집중과 메시 수렴을 확인한다. 단원마다 슬라이더로 값을 바꿔 보는 도해, 사전 퀴즈와 학습 후 퀴즈가 있고, 핵심 내용과 틀린 문제는 간격 반복 카드로 쌓여 다시, 어려움, 좋음, 쉬움 평가에 따라 복습 날짜가 정해진다. 진도와 복습 일정은 기기에 저장된다.',
    useFor: '수학과 역학 기초가 없는 상태에서 FEM 프로그램이 안에서 무엇을 계산하는지 순서대로 이해하고 싶을 때',
    category: '학습·해석',
    tech: ['Vanilla JS', 'SVG', 'KaTeX', '간격 반복', 'PWA', 'Cloudflare Pages'],
    live: 'https://fem-basics.pages.dev/',
    thumbnail: 'fem-basics-cover.svg',
    thumbnailAlt: '벽에 고정된 스프링 두 개가 절점 두 개로 이어지고 끝을 화살표로 당기는 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'interior-sim',
    title: '인테리어 3D 미리보기',
    summary: '아파트 평면을 3D로 걸어 다니며 바닥, 벽, 주방, 조명 스타일을 갈아입혀 보는 앱.',
    description:
      '인테리어를 의뢰하기 전에 84㎡ 아파트를 3D로 만들어 스타일을 미리 입혀 보는 앱. 방 사이를 걸어 다니거나 위에서 내려다보며 바닥재, 벽 마감, 문과 창호, 주방 수납장과 상판, 가구 패브릭, 조명 색을 견본에서 골라 바꾼다. 화이트 우드, 재팬디, 모던 그레이 같은 스타일 샘플과 실제 시공사례를 본뜬 구성이 들어 있고, 발코니 확장과 주방 배치도 바꿔 볼 수 있다. 조명은 Blender Cycles로 낮과 실내등을 따로 구운 라이트맵을 섞어 시간대를 바꾼다. 마음에 드는 조합은 기기에 저장하고 내역을 복사해 상담에 쓸 수 있다. 폰에서는 용량을 줄인 경량 모드로 열린다. 치수와 향은 가정값이라 실제 시공 도면을 대신하지 않는다.',
    useFor: '인테리어 상담 전에 원하는 분위기와 자재 조합을 눈으로 확인하고 정리하고 싶을 때',
    category: '업무·생활',
    tech: ['React Three Fiber', 'three.js', 'Blender', '라이트맵', 'Cloudflare Pages'],
    live: 'https://interior-sim.pages.dev/',
    thumbnail: 'interior-sim-cover.svg',
    thumbnailAlt: '방이 나뉜 아파트 평면도 위에 소파, 침대와 걸어가는 경로를 그린 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'mech-anki',
    title: '재료역학 한입',
    summary: '응력, 변형률, CTE, 점탄성, 크리프 같은 해석 기초 용어를 짧은 레슨과 복습 카드로 익히는 앱.',
    description:
      '구조 해석에 필요한 재료역학 기초 용어를 열 단원으로 익히는 학습 앱. 시그마, 엡실론 같은 기호 읽기에서 시작해 응력과 변형률, 탄성, 변형 에너지, 열변형과 열응력, 소성, 점탄성, 크리프와 응력 완화, 피로와 수명, 해석 기초 용어를 다룬다. 단원은 길처럼 이어진 짧은 레슨으로 나뉘고, 한 개념을 정의, 단위, 그래프 읽기, 계산, 구분, 상황 판단의 여러 각도로 묻는다. 모어 원, 응력-변형률 곡선, 바이메탈, 스프링-대시포트 모델, 반복 하중은 슬라이더로 값을 바꿔 볼 수 있다. 단원마다 사전 퀴즈와 학습 후 퀴즈로 전후를 비교하고, 푼 문제는 간격 반복 카드로 쌓여 다시, 어려움, 좋음, 쉬움 평가에 따라 복습 날짜가 정해진다. 진도와 복습 일정은 기기에 저장된다.',
    useFor: '해석 보고서나 교재에 나오는 역학 용어와 기호를 뜻, 단위, 크기 감각까지 내 것으로 만들고 싶을 때',
    category: '학습·해석',
    tech: ['Vanilla JS', 'SVG', '간격 반복', 'PWA', 'Cloudflare Pages'],
    live: 'https://mech-anki.pages.dev/',
    thumbnail: 'mech-anki-cover.svg',
    thumbnailAlt: '겹쳐진 두 장의 카드 가운데 앞 카드에 응력-변형률 곡선이 그려진 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'warpage-ccx-learn',
    title: 'Warpage 해석 학습',
    summary: 'DDR5 패키지가 리플로 온도에서 휘는 양을 CalculiX와 Abaqus로 푸는 과정을 배우는 앱.',
    description:
      '78볼 FBGA 패키지 단품이 25~260°C에서 얼마나 휘는지를 실제로 풀어 본 해석을 여덟 단원으로 따라가는 학습 앱. warpage의 정의와 JEITA ED-7306의 크기, 부호 규칙에서 시작해 CTE 불일치가 곡률이 되는 원리, Tg와 무응력 온도, 경화 수축 같은 재료 모델, CalculiX 입력 작성, Timoshenko 식과 메시 수렴을 쓴 검증, 온도별 결과, 22개 사례 민감도, Abaqus 교차 검증까지 다룬다. 단원마다 그림과 값을 바꿔 보는 위젯, 사전 퀴즈와 학습 후 퀴즈, 간격 반복 카드가 있고 진도는 기기에 저장된다. 물성은 문헌 대표값이고 탄성 해석이라 실측과 비교한 결과는 아니다.',
    useFor: '패키지 warpage 해석을 처음부터 끝까지 한 번 따라가며 모델링 선택과 검증 방법을 익히고 싶을 때',
    category: '학습·해석',
    tech: ['CalculiX', 'Abaqus', 'Python', 'Vanilla JS', 'Cloudflare Pages'],
    live: 'https://warpage-ccx-learn.pages.dev/',
    thumbnail: 'warpage-ccx-learn-cover.svg',
    thumbnailAlt: '온도가 오르면서 warpage가 음수에서 0을 지나 양수로 바뀌는 곡선을 표현한 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'blr-ccx-learn',
    title: 'BLR 해석 학습',
    summary: 'DDR5 모듈의 솔더 접합부 온도 사이클 수명 해석을 CalculiX와 Abaqus로 배우는 앱.',
    description:
      '모듈에 실장된 78볼 FBGA DRAM의 보드 레벨 신뢰성(온도 사이클) 해석을 아홉 단원으로 따라가는 학습 앱. BLR과 온도 사이클 시험의 뜻, 솔더 크리프와 수명 모델, 유한요소법과 CalculiX 입력, 패키지와 보드 모델, 전단 셀 검증, 전체 모델, 부분 모델, 결과 검증, 같은 문제를 Abaqus로 푼 교차 검증을 순서대로 다룬다. 단원마다 그림과 값을 바꿔 보는 위젯, 사전 퀴즈와 학습 후 퀴즈, 간격 반복 카드가 있고 진도는 기기에 저장된다. 물성과 치수는 문헌 대표값이라 실제 제품의 수명 예측은 아니다.',
    useFor: '솔더 접합부 수명 해석의 흐름과 크리프, 부분 모델, 검증 방법을 실제 해석 예로 익히고 싶을 때',
    category: '학습·해석',
    tech: ['CalculiX', 'Abaqus', 'Python', 'Vanilla JS', 'Cloudflare Pages'],
    live: 'https://blr-ccx-learn.pages.dev/',
    thumbnail: 'blr-ccx-learn-cover.svg',
    thumbnailAlt: '보드 위 패키지를 잇는 솔더볼 가운데 모서리 볼이 전단으로 기울어진 모습을 표현한 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'pkg-reliability-lab',
    title: 'Package Reliability Lab',
    summary: '반도체 패키지의 휨, 솔더, 칩 크랙, 박리를 3D 시뮬레이터로 만져 보며 익히는 학습 앱.',
    description:
      '반도체 패키지 신뢰성 해석의 주요 파괴 모드를 브라우저에서 실시간 3D로 익히는 학습 사이트. Warpage, 열응력, 솔더 접합부 수명, 칩 크랙, 계면 박리와 팝콘, TSV와 마이크로범프의 여섯 모듈과 HBM, GPU 패키지 구조 해부 모듈로 이루어진다. 모듈마다 물리 원리, 슬라이더로 설계값을 바꾸는 시뮬레이터, 해석 프로세스 5단계, 퀴즈와 설계 미션의 네 탭을 따라가며, 수식마다 일상 비유 풀이가 붙어 있다. 리플로우 불량의 원인을 증거 수집과 비교 실험으로 찾아 보고서로 내는 10분 수사 체험과 인쇄용 수식 치트시트도 들어 있다. 교육용 근사 모델이라 경향은 맞지만 절대값은 실제 해석과 다를 수 있다. 진도는 기기에 저장된다.',
    useFor: '패키지 휨, 솔더 수명, 칩 강도, 박리 같은 신뢰성 개념을 설계값을 바꿔 가며 직관으로 잡고 싶을 때',
    category: '학습·해석',
    tech: ['Three.js', 'Vanilla JS', 'Classical Laminate Theory', 'Cloudflare Pages'],
    live: 'https://pkg-reliability-lab.pages.dev/',
    thumbnail: 'pkg-reliability-lab-cover.svg',
    thumbnailAlt: '두 층 패키지가 아래로 볼록하게 휘고 그 밑에 솔더볼이 놓인 모습을 표현한 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'fem-giljabi',
    title: 'FEA Casebook',
    summary: '반도체 패키지 해석 사건 6개를 먼저 예측하고 Abaqus 결과로 확인하는 학습 앱.',
    description:
      '반도체 패키지 구조해석 업무를 시작하기 전에 익히는 개인 학습 앱. 휨, TC 응력, 박리, via crack, 보드 레벨 신뢰성, 열해석의 사건 6개를 같은 가상 패키지로 다룬다. 사건마다 결과를 보기 전에 먼저 예측하고, Abaqus 2025 Learning Edition으로 실제로 푼 결과와 손계산으로 확인한 뒤, 선형 해석이 어디서 틀리는지까지 짚는다. 슬라이더로 값을 바꿔 보는 도해, 사건 종결 확인 문제, 간격 반복 카드가 들어 있고, 기초가 필요하면 재료역학과 FEM 원리, Abaqus 실습을 담은 자료실 37단원을 찾아볼 수 있다. 진도와 기록은 기기에 저장되고, 휴대폰과 데스크톱 화면을 따로 설계했으며 어두운 화면을 지원한다.',
    useFor: '패키지 구조해석 업무를 앞두고 휨, 열응력, 박리, 솔더 신뢰성, 열해석의 감을 사례로 잡고 싶을 때',
    category: '학습·해석',
    tech: ['Vanilla JS', 'SVG 도해', 'Abaqus 2025 검증', 'Service Worker', 'Cloudflare Pages'],
    live: 'https://fem-giljabi.pages.dev/',
    thumbnail: 'fem-giljabi-cover.svg',
    thumbnailAlt: '벽에 고정된 외팔보가 끝의 하중으로 휘고 요소로 나뉜 모습을 표현한 설명용 도형',
    date: '2026-12',
  },
  {
    id: 'bible-giljabi',
    title: '성경 길잡이',
    summary: '성경 66권을 읽고 1,189장 각각의 해설과 퀴즈로 익히는 학습 앱.',
    description:
      '개역한글 성경 66권의 본문과 장별 해설, 인물과 장소, 지도와 연대표를 담은 개인 학습 앱. 본문 우측 상단에서 읽고 있는 장의 해설을 열고, 구약을 이해하는 데 도움이 되는 히브리어 표현은 해당 장 해설에서 읽을 수 있다. 사전 질문과 장별 퀴즈를 풀고 간격 반복 카드로 복습한다. 진도와 기록은 기기에 저장된다.',
    useFor: '성경의 큰 흐름과 역사, 지리 배경을 읽기와 문제 풀이로 함께 익히고 싶을 때',
    category: '학습·해석',
    tech: ['Vanilla JS', 'Leaflet', 'Service Worker', 'Cloudflare Pages'],
    live: 'https://bible-giljabi.pages.dev/',
    thumbnail: 'bible-giljabi-cover.svg',
    thumbnailAlt: '펼친 책과 위치 표시, 연결된 복습 카드를 표현한 설명용 도형',
    date: '2026-11',
  },
  {
    id: 'g2-docs-ko',
    title: 'Even G2 개발자 문서',
    summary: 'Even G2 스마트 안경 개발자 문서 48쪽을 한국어로 읽고 문제로 익히는 학습판.',
    description:
      'Even Realities의 스마트 안경 Even G2용 앱을 만들 때 보는 Even Hub 공식 개발자 문서 48쪽 전체를 한국어로 옮긴 비공식 학습판. 시작하기, 화면과 기기 API, 시뮬레이터와 테스트, 패키징과 제출, CLI, 엔터프라이즈 SDK, 용어집과 FAQ까지 원문의 표와 코드, 링크를 그대로 담았다. 쪽마다 핵심 요약과 확인 문제를 붙였고, 읽은 쪽을 표시하면 진도표에 반영된다. 한국어와 영어 용어 모두 검색할 수 있고 영상 시리즈 14편도 그 자리에서 재생된다.',
    useFor: 'Even G2 앱 개발을 시작하면서 공식 문서를 한국어로 처음부터 끝까지 익히고 싶을 때',
    category: '학습·해석',
    tech: ['VitePress', 'Markdown', 'Claude Code', 'Cloudflare Pages'],
    live: 'https://g2-docs-ko.pages.dev/',
    thumbnail: 'g2-docs-ko-cover.svg',
    thumbnailAlt: '두 렌즈 안에 글줄이 떠 있는 안경을 표현한 도형',
    date: '2026-11',
  },
  {
    id: 'morocco-egypt-trip',
    title: '모로코 이집트 여행',
    summary: '열면 오늘 일정이 바로 나오는 모로코와 이집트 여행 안내 앱.',
    description:
      '여행 정보를 미리 찾아보지 못한 채 떠나는 일정에 맞춰, 날짜별로 할 일을 시간순으로 채워 넣은 모바일 여행 안내 앱. 앱을 열면 오늘 날짜의 일정과 이동편, 숙소 위치, 주의사항이 먼저 나오고 장소마다 지도 바로가기가 붙는다. 예약이 확정된 교통편과 터미널 위치, 도착 권장 시각도 확인할 수 있다. 항공권과 투어, 숙소, 준비물 체크리스트는 기기에 저장되고, 환율 계산과 기본 회화, 적정 시세, 흥정과 사기 대처법, 긴급 연락처를 함께 담았다. 한 번 열어 두면 인터넷이 끊긴 곳에서도 볼 수 있다.',
    useFor: '낯선 나라에서 오늘 무엇을 하고 어떻게 이동할지 폰으로 바로 확인하고 싶을 때',
    category: '업무·생활',
    tech: ['HTML', 'Vanilla JS', 'Service Worker', 'Cloudflare Pages'],
    live: 'https://morocco-egypt-trip.pages.dev/',
    thumbnail: 'morocco-egypt-trip-cover.svg',
    thumbnailAlt: '피라미드와 사막 지평선, 해를 표현한 도형',
    date: '2026-11',
  },
  {
    id: 'youtube-quiz',
    title: 'Recall',
    summary: '재생목록에 담은 영상을 30문제로 만들어 나눠 풀고 복습하는 퀴즈.',
    description:
      'YouTube의 Quiz 재생목록에 영상을 담으면 30분마다 확인해 자막을 읽고 4지선다 30문제를 만든다. 문제는 섞어서 10문제씩 3회차로 나누고, 다음 회차는 앞 회차를 끝낸 다음 날 열린다. 푼 문제는 1, 3, 7, 16, 35일 간격으로 복습에 다시 나오고, 틀린 문제는 오답노트에 모아 따로 연습한다. 풀이 기록은 동기화 코드로 여러 기기에서 이어 쓸 수 있다.',
    useFor: '본 영상의 내용을 흘려보내지 않고 며칠에 걸쳐 문제로 풀며 소화하고 싶을 때',
    category: '학습·해석',
    tech: ['Vanilla JS', 'yt-dlp', 'Claude Code', '간격 반복', 'Cloudflare Pages', 'Cloudflare KV'],
    live: 'https://youtube-quiz.pages.dev/',
    thumbnail: 'youtube-quiz-cover.svg',
    thumbnailAlt: 'OMR 답안지의 칠해진 표시를 표현한 도형',
    date: '2026-10',
  },
  {
    id: 'shape-index-explained',
    title: 'Shape Index',
    summary: '두 주곡률로 살펴보는 Smile·원통·Saddle의 차이.',
    description:
      'Smile·Crying·원통·Saddle은 무엇으로 구분할까? 두 방향의 곡률을 슬라이더로 바꾸며 3D 형상과 단면, Shape Index가 함께 변하는 과정을 살펴본다. 휨의 세기와 형상의 차이, Hessian과 주곡률의 관계, 완전 평면에서 지수가 정의되지 않는 이유를 쉬운 설명과 수식으로 확인한다.',
    useFor: '워페이지 형상 분류의 원리와 Shape Index 계산을 그림으로 이해하고 싶을 때',
    category: '학습·해석',
    tech: ['HTML', 'JavaScript', 'SVG', 'Shape Index', 'Cloudflare Pages'],
    live: 'https://shape-index-explained.pages.dev/',
    thumbnail: 'shape-index-explained-cover.svg',
    thumbnailAlt: 'Shape Index의 핵심 기능을 표현한 도형',
    date: '2026-10',
    featured: 2,
  },
  {
    id: 'claude-code-lab',
    title: 'Claude Code 실습',
    summary: '메일과 문서, 보고서 작성으로 익히는 Claude Code 실습.',
    description:
      'ChatGPT는 써봤지만 터미널은 처음인 관리자가 Claude Code를 업무 비서로 쓰게 돕는 실습 웹앱. 하네스·스킬·MCP 같은 용어를 "새로 온 비서" 비유와 그림으로 설명하고 퀴즈로 확인한 뒤, 복사해서 바로 붙여넣는 프롬프트로 47개 실습(모듈별 퀴즈와 복습 포함)을 따라간다. 탐색기에서 경로를 복사해 PPT·엑셀·워드를 바로 읽히는 법부터 익히고, Python(win32com)으로 Outlook 메일을 직접 읽어 아침 브리핑과 스레드 요약을 Obsidian 일일노트에 남기고, 회신은 임시보관함 초안까지만 만든다. 상사가 보낸 메일에서 보고 선호 스타일을 학습해 스타일 노트로 만든 뒤, 그 기준으로 보고서 작성 → 상사 관점 빨간펜 리뷰 → 피드백 반영까지 이어지는 학습 루프를 실습하고, Playwright를 MCP로 연결해 arXiv와 제휴 논문 DB에서 반도체 패키징 논문 원문까지 받아 동향을 조사·요약하고, 반복 업무는 /morning-brief·/paper-watch 같은 나만의 명령어로 묶는다.',
    useFor: '메일·자료 정리·보고가 주 업무인 팀장님께 Claude Code를 처음 소개하고 직접 손에 익히게 하고 싶을 때',
    category: '학습·해석',
    tech: ['Vanilla JS', 'Claude Code', 'Obsidian', 'Outlook COM (win32com)', 'Cloudflare Pages'],
    live: 'https://claude-code-lab.pages.dev/',
    thumbnail: 'claude-code-lab-cover.svg',
    thumbnailAlt: 'Claude Code 실습의 핵심 기능을 표현한 도형',
    date: '2026-10',
    featured: 3,
  },
  {
    id: 'mixlab-flx4',
    title: 'MIXLAB',
    summary: '소리의 원리부터 첫 믹스까지, 직접 조작하며 배우는 DJ 입문.',
    description:
      'DDJ-FLX4를 샀지만 조작 원리와 연습 방법이 막막한 입문자를 위한 60일 인터랙티브 DJ 교실. 매일 원리 설명 → 움직이는 시연 → 직접 조작 → 해설 문제 → 실제 장비 연습으로 배운다. 합성 하우스 루프 두 곡을 들으며 TEMPO·조그·EQ·필터·Echo·페이더·루프를 조작하고, CUE 경로와 프레이즈를 시각화해 비교한다. 공식 FLX4 배치도에서 버튼 위치를 찾고, 셋의 순서·길이를 설계하거나 자신의 녹음을 로컬로 열어 타임스탬프 메모를 남길 수 있다. 진도와 노트는 브라우저에 저장하며 백업·복원을 지원한다.',
    useFor: '버튼이 소리를 어떻게 바꾸는지 직접 체험하고, 하루씩 강의와 실습으로 첫 믹스를 만들고 싶을 때',
    category: '학습·해석',
    tech: ['React', 'TypeScript', 'Vite', 'Web Audio API', 'Cloudflare Workers'],
    live: 'https://mixlab-flx4.fourweez.workers.dev/',
    thumbnail: 'mixlab-flx4-cover.svg',
    thumbnailAlt: 'MIXLAB의 핵심 기능을 표현한 도형',
    date: '2026-10',
  },
  {
    id: 'fem-academy',
    title: 'FEM 아카데미',
    summary: '스프링부터 3D 요소까지 단계별로 실험하는 유한요소법.',
    description:
      '유한요소법(FEM)은 상용툴 버튼만 누르면 결과가 나오지만, 행렬 하나하나가 어디서 왔는지 모르면 결과를 믿을 수 없다. 형상함수 → B 행렬 → 강성행렬 → 경계조건 → 응력의 5단계를 스프링·1D 봉·트러스·보·2D 평면(CST·Q4) 순으로 반복하며, 슬라이더로 숫자를 바꾸고 경계조건을 빼서 행렬을 망가뜨려 보고 강성행렬을 손으로 채워 채점받는다. 브라우저 안에서 Pyodide로 Python·NumPy를 실행해 1D 솔버를 직접 완성하고, 다리 트러스·H형강 보를 설계해 최소 무게에 도전하고, 구멍 뚫린 판의 응력집중계수가 이론값 3으로 수렴하는 것을 확인한다. 마지막 실무 레벨에서는 특이점, 전단·체적 잠김, 모래시계 모드, 단위계 실수를 일부러 만들어 보며 결과를 의심하는 법을 익히고, 3D 솔리드(C3D8·C3D8I)·2차 요소·셸(민들린 판)로 넓힌다. 끝으로 실험실 모델을 Abaqus .inp로 내보내 실제 Abaqus 2025로 돌린 .dat를 올리면 자동 비교·원인 진단하는데, 직접 구현한 솔버(B-bar, 적분점 외삽 포함)가 솔리드·평면·보·트러스 모델에서 Abaqus와 0.03% 이내로 일치한다(셸은 요소 정식화 차이로 0.2%).',
    useFor: 'FEM을 처음 배우거나 Abaqus 결과가 왜 그렇게 나오는지 원리부터 다시 잡고 싶을 때 — 설치 없이 링크 하나로',
    category: '학습·해석',
    tech: ['React + MDX', 'KaTeX', 'Pyodide (브라우저 Python)', 'FEM 솔버 직접 구현', 'Abaqus 검증', 'Cloudflare Pages'],
    live: 'https://fem-academy.pages.dev/',
    thumbnail: 'fem-academy-cover.svg',
    thumbnailAlt: 'FEM 아카데미의 핵심 기능을 표현한 도형',
    date: '2026-10',
    featured: 1,
  },
  {
    id: 'youtube-notes',
    title: 'YouTube 학습 노트',
    summary: '유튜브 학습 노트를 읽고 옵시디언과 진도를 동기화하는 모바일 뷰어.',
    description:
      '유튜브 플레이리스트에 영상을 넣으면 AI가 옵시디언 학습 노트를 자동 생성하는 파이프라인이 있었지만, 모바일에선 옵시디언을 쓰지 않아 읽을 수 없었다. 노트 48편을 콜아웃·타임스탬프 점프 링크·회상 질문 접기까지 그대로 웹으로 변환해 채널·시리즈별로 정리하고, 학습 진행도(🌑🌗🌕)를 폰에서 탭 한 번으로 바꾸면 Cloudflare KV를 우체통 삼아 PC의 옵시디언 볼트 원본까지 왕복 반영된다. 볼트 수동 수정과 충돌하면 볼트가 이기는 규칙으로 원본을 보호한다.',
    useFor: '이동 중에 학습 노트를 복습하고 진행도를 체크하고 싶을 때 — 앱 없이 링크 하나로',
    category: '업무·생활',
    tech: ['Node.js', 'markdown-it', 'Cloudflare Pages Functions', 'Workers KV', 'PowerShell 동기화'],
    live: 'https://youtube-notes-14m.pages.dev/',
    thumbnail: 'youtube-notes-cover.svg',
    thumbnailAlt: 'YouTube 학습 노트의 핵심 기능을 표현한 도형',
    date: '2026-07',
  },
  {
    id: 'stock-chart-analysis',
    title: '반도체 주식 차트',
    summary: '반도체 3사의 주가, 수급, 기술적 지표를 비교하는 대시보드.',
    description:
      'SK하이닉스·삼성전자·마이크론 주가를 캔들차트·이동평균·볼린저·RSI·MACD·일목균형표 등 10개 기법으로 읽고, 외국인·기관·개인 수급까지 합산해 단기/중기/장기 방향을 게이지로 예측한다. 과거 250일 소급 검증한 예측 적중률과 기법별 백테스트로 신호의 신뢰도를 스스로 채점하고, 각 기법의 유래·판독법은 클릭 한 번에 팝업으로 열린다. 차트는 라이브러리 없이 캔버스로 직접 렌더링.',
    useFor: '반도체주 매매 전에 기술적 신호들을 한 화면에서 점검하고 싶을 때 — 각 지표가 왜 그렇게 읽히는지 근거까지',
    category: '데이터·분석',
    tech: ['Vanilla JS Canvas', 'Python (yfinance)', '네이버증권 수급 API', '기술적 지표 백테스트', 'Cloudflare Pages'],
    live: 'https://stock-chart-analysis.pages.dev/',
    thumbnail: 'stock-chart-analysis-cover.svg',
    thumbnailAlt: '반도체 주식 차트의 핵심 기능을 표현한 도형',
    date: '2026-07',
  },
  {
    id: 'threads-choi-archive',
    title: 'AI 뉴스 아카이브',
    summary: 'Threads에 올라온 AI 소식의 요약과 원문을 모은 아카이브.',
    description:
      '관심 있는 Threads 계정의 새 글을 매번 눌러보지 않고 한눈에 훑고 싶다는 불편에서 출발. 로그인 세션으로 프로필 글과 답글을 하루 2회 자동 수집하고, Claude Code(Sonnet)가 각 글을 GeekNews식 핵심 불릿으로 요약해 누적 대시보드로 쌓는다. 상단 날짜 칩으로 특정 날짜 글만 보기, 최신순·과거순 정렬, 본문·답글 검색을 지원한다.',
    useFor: '특정 인물의 AI 소식을 놓치지 않고 싶을 때 — 요약 불릿만 훑고 필요한 것만 원문으로',
    category: '업무·생활',
    tech: ['Python', 'Playwright', 'Claude Code (Sonnet)', 'Windows 작업 스케줄러', 'Cloudflare Pages'],
    live: 'https://threads-choi-archive.pages.dev/',
    thumbnail: 'threads-choi-archive-cover.svg',
    thumbnailAlt: 'AI 뉴스 아카이브의 핵심 기능을 표현한 도형',
    date: '2026-07',
  },
  {
    id: 'html-effectiveness-kr',
    title: 'HTML 활용 실험실',
    summary: '문서·도표·시뮬레이션으로 살펴보는 HTML 활용 예제 20선.',
    description:
      'AI 에이전트의 답변이 왜 마크다운이 아니라 HTML이어야 할까? Anthropic의 "The Unreasonable Effectiveness of HTML" 데모 사이트(Apache-2.0)를 한글로 옮긴 학습판. 슬라이드 데크, 칸반 보드, consistent hashing 시뮬레이션 등 자기완결형 HTML 데모 20종을 그대로 체험할 수 있다.',
    useFor: 'AI로 문서·리포트·프로토타입을 만들 때 마크다운 대신 HTML을 쓰는 20가지 패턴 참고서',
    category: '학습·해석',
    tech: ['HTML', 'CSS', 'Vanilla JS', 'SVG', 'Cloudflare Pages'],
    live: 'https://html-effectiveness-kr.pages.dev/',
    thumbnail: 'html-effectiveness-kr-cover.svg',
    thumbnailAlt: 'HTML 활용 실험실의 핵심 기능을 표현한 도형',
    date: '2026-07',
  },
  {
    id: 'richrichrich',
    title: '공직자 재산 탐색',
    summary: '고위공직자의 재산과 부동산 보유 내역 검색·비교.',
    description:
      '뉴스에 나온 그 의원, 부동산을 진짜 얼마나 갖고 있을까? 10년치 재산공개 6.3만 건(2016–2025)에서 인물 검색 한 번으로 재산 랭킹과 10년 추이, 매매 시그널, 카카오맵 지역 분석까지 확인할 수 있는 대시보드.',
    useFor: '부동산 투자 인사이트 — 정보에 가장 밝은 고위공직자들이 언제, 어디를 사고파는지가 곧 시장 시그널',
    category: '데이터·분석',
    tech: ['Vanilla JS', 'SVG Charts', 'Python', 'Kakao Maps', 'GitHub Pages'],
    live: 'https://richrichrich.pages.dev/',
    thumbnail: 'richrichrich-cover.svg',
    thumbnailAlt: '공직자 재산 탐색의 핵심 기능을 표현한 도형',
    date: '2026-07',
  },
  {
    id: 'earth-sim',
    title: '실시간 지구',
    summary: '강수, 지진, 태양의 위치를 함께 살펴보는 실시간 지구본.',
    description:
      '지금 지구 어디에 비가 오고, 그 물은 어디로 흐를까? 실시간 강수 레이더·지진·태양 위치 데이터를 shallow-water 물리 시뮬레이션 위에 얹어, 뉴스 속 기상 이벤트를 한 화면에서 직접 돌려보는 살아있는 지구본.',
    useFor: '태풍·폭우 등 기상 이벤트를 한눈에 파악하고, 지진 발생을 실시간으로 모니터링',
    category: '데이터·분석',
    tech: ['Three.js', 'TypeScript', 'Vite', 'RainViewer API', 'USGS'],
    live: 'https://earth-sim-cn0.pages.dev/',
    thumbnail: 'earth-sim-cover.svg',
    thumbnailAlt: '실시간 지구의 핵심 기능을 표현한 도형',
    date: '2026-07',
  },
];
