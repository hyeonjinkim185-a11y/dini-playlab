/*
  사진 목록 (사진 인덱스)
  - 모든 사진은 데스크탑 '노벨랜드' 폴더의 원본을 잘라내거나 크기를 줄인 가공본입니다.
  - 원칙: 두 교구(트위스트 비즈로드, 리히트바우 아크릴블록)만 나온 사진만 써요. 다른 블록·인형·종이가 보이면 빼요.
  - 원본은 그대로 두고, 가공본만 images/edited/ 에 있습니다.
  - 사진을 바꾸고 싶으면 images/edited/ 에 같은 이름으로 넣거나, 아래 src 를 바꾸세요.
*/
window.IMAGES = {
  /* ---- 우리 집 놀이 사진 (노벨랜드 폴더 1·2번의 아이 활용 사진) ---- */
  "b-dom-hands": { src: "images/edited/b-dom-hands.webp", cap: "사각도미노를 하나씩 세우는 손", from: "1.트위스트비즈로드/IMG_0533.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "b-dom-rainbow": { src: "images/edited/b-dom-rainbow.webp", cap: "판 위에 사각도미노를 한 줄로 세우는 아이", from: "1.트위스트비즈로드/IMG_0532.jpg", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "b-dom-board-top": { src: "images/edited/b-dom-board-top.webp", cap: "위에서 본 모습 — 판 위에 사각도미노를 굽은 줄로 놓고, 사람도미노를 옆에 두었어요.", from: "1.트위스트비즈로드/IMG_0535.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "b-dom-top": { src: "images/edited/b-dom-top.webp", cap: "판 위에 사각도미노를 한 줄로 세우고, 사람도미노와 남은 도미노를 바닥에 펼쳐둔 모습", from: "1.트위스트비즈로드/IMG_0578.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "b-people-tower": { src: "images/edited/b-people-tower.webp", cap: "사람도미노를 서로 끼워 위로 쌓는 아이", from: "1.트위스트비즈로드/IMG_0574.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "b-people-dom": { src: "images/edited/b-people-dom.webp", cap: "사각도미노 줄 위로 사람도미노 탑을 쌓는 아이", from: "1.트위스트비즈로드/IMG_0579.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "b-people-pyramid": { src: "images/edited/b-people-pyramid.webp", cap: "사각도미노 줄과 사람도미노 탑으로 만든 장면", from: "1.트위스트비즈로드/IMG_0581.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "b-round-table": { src: "images/edited/b-round-table.webp", cap: "아이 책상 위에 사람도미노와 사각도미노를 둥글게 펼친 모습", from: "1.트위스트비즈로드/IMG_0585.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "b-track-race": { src: "images/edited/b-track-race.webp", cap: "트위스트길 두 개를 나란히 놓고 구슬을 굴리는 모습", from: "1.트위스트비즈로드/IMG_0588.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "b-dom-stack": { src: "images/edited/b-dom-stack.webp", cap: "판 위에 사각도미노를 다시 세우는 아이", from: "1.트위스트비즈로드/IMG_0589.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "b-dom-look": { src: "images/edited/b-dom-look.webp", cap: "색 도미노를 눈앞에 들어 올려 보는 아이", from: "1.트위스트비즈로드/IMG_0591.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "b-flower": { src: "images/edited/b-flower.webp", cap: "사각도미노를 바닥에 눕혀 가운데에서 바깥으로 펼치는 손", from: "1.트위스트비즈로드/IMG_0593.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "b-flower-close": { src: "images/edited/b-flower-close.webp", cap: "가운데를 중심으로 돌아가며 놓은 사각도미노 — 꽃 모양이 되어가요.", from: "1.트위스트비즈로드/IMG_0593.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "b-dom-rows": { src: "images/edited/b-dom-rows.webp", cap: "사각도미노 한 줄, 사람도미노 한 줄 — 두 줄로 세운 모습", from: "1.트위스트비즈로드/IMG_0597.JPG", edit: "다른 교구가 보이는 윗부분만 빼고, 도미노 줄 전체가 보이게 가로로 잘라냄 (얼굴·색 보정 없음)", child: false },
  "b-shelf": { src: "images/edited/b-shelf.webp", cap: "교구장 위, 트레이째 놓인 트위스트 비즈로드", from: "1.트위스트비즈로드/IMG_0518.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-build-table": { src: "images/edited/a-build-table.webp", cap: "책상에서 아크릴 블록으로 집을 짓는 아이", from: "2.아크릴 파스텔 도형블럭/IMG_0467.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "a-build-table2": { src: "images/edited/a-build-table2.webp", cap: "자기가 지은 집을 다시 고쳐 쌓는 아이", from: "2.아크릴 파스텔 도형블럭/IMG_0475.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "a-hand-clear": { src: "images/edited/a-hand-clear.webp", cap: "투명한 기둥 블록을 손에 올려 들여다보는 모습", from: "2.아크릴 파스텔 도형블럭/IMG_0537.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-hand-colors": { src: "images/edited/a-hand-colors.webp", cap: "핑크·블루 블록을 겹쳐 들어보는 손", from: "2.아크릴 파스텔 도형블럭/IMG_0538.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-hand-combine": { src: "images/edited/a-hand-combine.webp", cap: "아치와 기둥 블록을 맞대어 보는 손", from: "2.아크릴 파스텔 도형블럭/IMG_0539.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-table-few": { src: "images/edited/a-table-few.webp", cap: "케이스에서 블록 몇 개만 꺼내 놓은 모습", from: "2.아크릴 파스텔 도형블럭/IMG_0540.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-sun-shadow": { src: "images/edited/a-sun-shadow.webp", cap: "햇빛을 받아 바닥에 생긴 블록의 색 그림자", from: "2.아크릴 파스텔 도형블럭/IMG_0541.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-sun-top": { src: "images/edited/a-sun-top.webp", cap: "햇살 드는 책상 위, 케이스와 꺼낸 블록들", from: "2.아크릴 파스텔 도형블럭/IMG_0542.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-sun-long": { src: "images/edited/a-sun-long.webp", cap: "오후 햇빛에 길게 늘어난 블록 그림자", from: "2.아크릴 파스텔 도형블럭/IMG_0543.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-tower-window": { src: "images/edited/a-tower-window.webp", cap: "창가에서 기둥 블록 위로 층층이 쌓은 탑", from: "2.아크릴 파스텔 도형블럭/IMG_0544.jpg", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-wall-castle": { src: "images/edited/a-wall-castle.webp", cap: "벽에 비친 블록 성의 그림자", from: "2.아크릴 파스텔 도형블럭/IMG_0554.jpg", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-wall-castle2": { src: "images/edited/a-wall-castle2.webp", cap: "블록 성 그림자가 벽에 한 장면처럼 비친 모습", from: "2.아크릴 파스텔 도형블럭/IMG_0555.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "cover-two": { src: "images/edited/cover-two.webp", cap: "왼쪽 트위스트 비즈로드 놀이 · 오른쪽 아크릴블록 놀이", from: "1.트위스트비즈로드/IMG_0597.JPG + 2.아크릴 파스텔 도형블럭/IMG_0558.jpg", edit: "두 사진을 자르지 않고 나란히 붙임. 0597만 사진 전체를 자연광 느낌으로 밝기·색온도 보정 (얼굴 따로 보정 없음)", child: true },
  "a-girl-castle": { src: "images/edited/a-girl-castle.webp", cap: "직접 지은 아크릴 성 앞에서 웃는 아이", from: "2.아크릴 파스텔 도형블럭/IMG_0558.jpg", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "a-girl-castle2": { src: "images/edited/a-girl-castle2.webp", cap: "완성한 성을 보여주는 아이", from: "2.아크릴 파스텔 도형블럭/IMG_0559.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "a-hand-triangle": { src: "images/edited/a-hand-triangle.webp", cap: "삼각 블록을 이어 새 모양을 만드는 손", from: "2.아크릴 파스텔 도형블럭/IMG_0560.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: false },
  "a-wall-play": { src: "images/edited/a-wall-play.webp", cap: "블록을 들고 햇빛에 비춰 벽에 그림자를 만드는 아이", from: "2.아크릴 파스텔 도형블럭/IMG_0561.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "a-wall-play2": { src: "images/edited/a-wall-play2.webp", cap: "팔을 뻗어 블록 높이를 바꾸며 벽 그림자를 보는 아이", from: "2.아크릴 파스텔 도형블럭/IMG_0562.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  "a-wall-play3": { src: "images/edited/a-wall-play3.webp", cap: "햇빛 든 벽 앞에서 다음 블록을 고르는 아이", from: "2.아크릴 파스텔 도형블럭/IMG_0563.JPG", edit: "자르지 않고 원본 비율 그대로 크기만 줄임 (얼굴·색 보정 없음)", child: true },
  /* ---- 제조사 상세페이지 사진 ---- */
  "bead-set-tray":      { src: "images/edited/bead-set-tray.webp",      cap: "트위스트 비즈로드 전체 구성 — 원목 트레이에 모두 들어가요.", from: "1.트위스트비즈로드/1.jpg", edit: "크기 변환만" },
  "bead-expansion": { src: "images/edited/bead-expansion.webp", cap: "트위스트 비즈로드 확장팩", from: "운영자가 보내준 확장팩 이미지 (3.jpg)", edit: "크기만 줄임" },
  "bead-components":    { src: "images/edited/bead-components.webp",    cap: "구성품: 원형판 1, 트위스트길 2, 사람도미노 26, 사각도미노 24, 유리구슬이 든 이전 구성 사진 (새 세트는 원목 큰구슬 15·작은구슬 15)", from: "1.트위스트비즈로드/2.jpg", edit: "구성품 사진 전체가 보이게 잘라냄 (위아래 여유 포함)" },
  "bead-spiral-pillars":{ src: "images/edited/bead-spiral-pillars.webp",cap: "사각도미노 기둥 위에 원형판을 올리고, 앞에는 사람도미노·사각도미노를 줄 세운 모습", from: "1.트위스트비즈로드/2.jpg", edit: "활용 이미지 한 장만 잘라냄" },
  "bead-track-marbles": { src: "images/edited/bead-track-marbles.webp", cap: "트위스트길 두 개를 이어 경사를 만들고 구슬을 굴린 모습", from: "1.트위스트비즈로드/2.jpg", edit: "활용 이미지 한 장만 잘라냄" },
  "bead-pieces-spread": { src: "images/edited/bead-pieces-spread.webp", cap: "트레이에서 모두 꺼내 펼친 구성품", from: "1.트위스트비즈로드/2.jpg", edit: "잘라냄" },
  "bead-people-stack":  { src: "images/edited/bead-people-stack.webp",  cap: "사람도미노는 서로 끼워 세로로 쌓을 수도 있어요.", from: "1.트위스트비즈로드/2.jpg", edit: "잘라냄" },
  "bead-domino-curve":  { src: "images/edited/bead-domino-curve.webp",  cap: "사람도미노로 만든 곡선 줄과 구슬 길", from: "1.트위스트비즈로드/2.jpg", edit: "4컷 중 1컷만 잘라냄" },
  "bead-marbles-close": { src: "images/edited/bead-marbles-close.webp", cap: "유리구슬이 섞인 이전 구성의 구슬 (새 세트는 원목 큰구슬 15·작은구슬 15)", from: "1.트위스트비즈로드/2.jpg", edit: "4컷 중 1컷만 잘라냄" },
  "bead-bridge":        { src: "images/edited/bead-bridge.webp",        cap: "트위스트길을 도미노 기둥 위에 얹어 다리처럼 만든 활용 예 (상세페이지 고객 활용 사진)", from: "1.트위스트비즈로드/2.jpg", edit: "리뷰 4컷 중 1컷만 잘라냄" },
  "bead-tray-top":      { src: "images/edited/bead-tray-top.webp",      cap: "트레이에 정리된 모습 — 정리 위치가 한눈에 보여요.", from: "1.트위스트비즈로드/2.jpg", edit: "잘라냄" },
  "acr-castle":         { src: "images/edited/acr-castle.webp",         cap: "리히트바우 아크릴 파스텔 도형블록으로 만든 성", from: "2.아크릴 파스텔 도형블럭/1.png", edit: "형식 변환만" },
  "acr-castle-white":   { src: "images/edited/acr-castle-white.webp",   cap: "기둥·아치·삼각·원기둥 블록으로 지은 구조물", from: "2.아크릴 파스텔 도형블럭/2.jpg", edit: "제목 글씨 아래 사진만 잘라냄" },
  "acr-starter-30":     { src: "images/edited/acr-starter-30.webp",     cap: "STARTER SET 30pcs 구성", from: "2.아크릴 파스텔 도형블럭/2.jpg", edit: "잘라냄" },
  "acr-full-49":        { src: "images/edited/acr-full-49.webp",        cap: "FULL SET 49pcs 구성", from: "2.아크릴 파스텔 도형블럭/2.jpg", edit: "잘라냄" },
  "acr-desk-tray":      { src: "images/edited/acr-desk-tray.webp",      cap: "케이스에 정리된 블록 — 한눈에 보이는 구성", from: "2.아크릴 파스텔 도형블럭/2.jpg", edit: "광고 문구 부분을 잘라냄" },
  "acr-color-shadow":   { src: "images/edited/acr-color-shadow.webp",   cap: "햇빛을 받으면 바닥에 색 그림자가 생겨요.", from: "2.아크릴 파스텔 도형블럭/4.jpg", edit: "광고 문구 부분을 잘라냄" },
  "acr-outdoor-castle": { src: "images/edited/acr-outdoor-castle.webp", cap: "기둥·아치·삼각·원기둥으로 만든 구조물과 색 그림자", from: "2.아크릴 파스텔 도형블럭/4.jpg", edit: "잘라냄" },
  "acr-shapes-light":   { src: "images/edited/acr-shapes-light.webp",   cap: "블록을 하나씩 흩어 놓으면 도형마다 다른 그림자가 생겨요.", from: "2.아크릴 파스텔 도형블럭/4.jpg", edit: "잘라냄" }
};

/* 사용하지 않기로 한 원본 사진 (이유 기록) */
window.IMAGES_EXCLUDED = [
  {"from":"1.트위스트비즈로드/IMG_0509~0515, IMG_0530, IMG_0531","why":"장난감 매장 사진 — 다른 회사 교구가 가득해서 이 교구로 오해될 수 있음"},
  {"from":"1.트위스트비즈로드/IMG_0516","why":"은색 거울 블록 — 리히트바우 아크릴 파스텔 블록이 아님"},
  {"from":"1.트위스트비즈로드/IMG_0536, IMG_0546~0553, IMG_0573","why":"일자 홈 레일·구멍 블록·집 모양 블록·나무 인형 등 다른 교구가 중심인 사진"},
  {"from":"1.트위스트비즈로드/IMG_0550, 0571, 0572, 0580, 0583, 0587, 0594, 0595, 0596, 0598, 0599","why":"'두 교구만 나온 사진' 원칙: 받침으로 쓴 다른 원목 블록·상자가 함께 보여서 제외"},
  {"from":"1.트위스트비즈로드/IMG_0517, 0534, 0577, 0592","why":"다른 원목 큐브·판이 함께 보여서 제외"},
  {"from":"1.트위스트비즈로드/IMG_0569, 2.아크릴/IMG_0570","why":"나무 인형·장식 인형이 함께 보여서 제외"},
  {"from":"2.아크릴/IMG_0564~0566","why":"종이·연필·붓을 쓰는 장면이라, 두 교구만 쓰는 이번 가이드와 맞지 않아 제외"},
  {"from":"1.트위스트비즈로드/IMG_0582, 0586, 0590, IMG_0518 2 / 2.아크릴/IMG_0567, 0568","why":"비슷한 장면 사진이 이미 쓰여서 이번에는 쓰지 않음"},
  {"from":"2.아크릴 파스텔 도형블럭/5.jpg (중간, 더 많은 다양한 아크릴 블럭 사진)","why":"이 세트에 없는 주황색 블록·다른 모양이 섞여 있음"},
  {"from":"2.아크릴 파스텔 도형블럭/3.jpg, 5.jpg 상단(체험단 아이 사진)","why":"디니테라스 아이가 아닌 아이 사진"},
  {"from":"1.트위스트비즈로드/2.jpg 중 인형의 집이 크게 보이는 사진","why":"판매 제품이 아닌 다른 장난감이 크게 나옴"}
];
