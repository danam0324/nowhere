유중열 통합 웰니스 원페이지 홈페이지 — SEO / AEO / GEO 보강본
===========================================================

구성
- index.html : 원페이지 본문, 메타태그, Open Graph, Twitter Card, JSON-LD 구조화 데이터, FAQ
- style.css  : 디자인 및 반응형 레이아웃
- script.js  : 모바일 메뉴, TOP 버튼, 강의 상세 펼치기, KST 월 표시, 스크롤 효과
- assets/yoojoongyeol-hero.webp : 사용자가 지정한 히어로 영역용 프로필 이미지(원본 비율 유지)
- assets/yoo-joongyeol.webp : 대체용 원본 프로필 사진
- assets/favicon.svg : 브라우저 아이콘
- robots.txt : 검색엔진 및 AI 검색 크롤러 접근 정책
- llms.txt : AI 시스템을 위한 사이트 정보 요약(보조 자료)
- sitemap-template.xml : 실제 도메인 확정 후 sitemap.xml로 바꿔 게시할 템플릿

중요: 실제 도메인 주소가 아직 제공되지 않아 canonical URL, 절대형 Open Graph URL, 최종 sitemap.xml은 확정하지 않았습니다.

도메인 확정 후 반드시 할 일
1. index.html의 JSON-LD에 있는 이미지 경로를 절대 URL로 바꾸고, <link rel=canonical href="https://실제도메인/">를 head에 추가합니다.
2. og:image와 twitter:image를 https://실제도메인/assets/yoo-joongyeol.webp 형태의 절대 URL로 변경합니다.
3. llms.txt 맨 아래 [DOMAIN_NOT_SET]을 실제 홈페이지 주소로 변경합니다.
4. sitemap-template.xml 안의 YOUR-DOMAIN을 실제 도메인으로 바꾸고 파일명을 sitemap.xml로 변경합니다.
5. robots.txt 마지막 줄에 Sitemap: https://실제도메인/sitemap.xml 을 추가합니다.
6. 도메인 루트에 robots.txt, sitemap.xml, llms.txt가 공개 접근 가능하도록 업로드합니다.
7. HTTPS를 적용하고 www 유무 등 대표 도메인 하나로 301 리디렉션을 설정합니다.
8. 네이버 서치어드바이저와 Google Search Console에 사이트를 등록하고 소유권을 확인합니다. 사이트맵을 제출하고 색인 요청을 진행합니다.

AI 크롤러 정책
- OAI-SearchBot 허용: ChatGPT 검색 결과 노출을 위한 검색 크롤링 허용
- GPTBot 차단: OpenAI 모델 학습용 크롤링은 기본 차단
- Claude-SearchBot 및 Claude-User 허용: Claude 검색 및 사용자 요청 기반 페이지 조회 허용
- ClaudeBot 차단: Anthropic 모델 학습용 크롤링은 기본 차단
- Google-Extended 허용: Google Search와 별개로 Gemini 앱·Vertex AI의 grounding 및 관련 사용 허용
- PerplexityBot 허용: Perplexity 검색 크롤링 허용
이 설정은 해당 사업자의 크롤러 정책을 따르는 요청에 대한 지시이며, 모든 AI 서비스의 인용·노출을 보장하지 않습니다. 원하시면 robots.txt에서 학습 크롤러 정책을 바꿀 수 있습니다.

검색·AI 인용 최적화에 반영한 항목
- 구체적이고 설명적인 페이지 제목 및 메타 설명
- 한국어 페이지 언어, 작성자, SNS 미리보기 메타데이터
- Person, Organization, Book, WebSite, WebPage, Course, FAQPage JSON-LD
- 페이지 본문에 검색 질문형 FAQ 추가(자바스크립트 없이 HTML에 노출)
- 시맨틱 heading 및 접근 가능한 본문 구조 유지
- 검색엔진·AI 검색 크롤러를 robots.txt에서 구분
- AI가 읽기 쉬운 llms.txt 보조 문서

사실 확인 및 건강정보 안전성
- 강사 약력은 제공된 프로필 및 강의계획서의 표현을 기준으로 작성했습니다. 학위·자격의 공식 명칭과 상태는 증빙서류로 최종 확인해야 합니다.
- 교육 일정·장소는 기관 협의 후 확정으로 표기했습니다.
- 색채 파동 및 소자 관련 내용은 강사의 연구·실천 모델이며 확립된 임상 치료 효과처럼 표현하지 않도록 했습니다.
- 본 교육은 건강교육 및 웰니스 체험으로, 의료행위·진단·처방·치료를 제공하지 않습니다.

게시 전 주의
- 현재 문의 양식은 프런트엔드 확인용입니다. 실제 접수에는 이메일 또는 폼 서비스/서버 연결이 필요합니다.
- 검색 반영은 사이트 공개, 크롤링, 색인 및 검색엔진의 판단에 따라 달라지며 즉시 또는 반드시 노출되는 것은 아닙니다.
