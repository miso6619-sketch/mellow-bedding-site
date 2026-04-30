import post1 from "../assets/image/post1.jfif";
import post2 from "../assets/image/post2.jfif";
import post3 from "../assets/image/post3.jpg";
import post4 from "../assets/image/post4.jfif";

const boardPosts = [
  {
    id: 1,
    category: "styling",
    categoryName: "스타일링",
    title: "도트 패턴이 침실에 주는 감각적인 변화",
    summary:
      "단조로운 침실에 리듬감을 더해주는 도트 패턴 침구. 패턴 크기와 컬러에 따라 사랑스럽거나 세련된 분위기를 연출하는 스타일링 팁을 소개합니다.",
    image: post1,
    date: "2026.04.01",
  },
  {
    id: 2,
    category: "care",
    categoryName: "관리팁",
    title: "침구 오래 쓰는 세탁법과 올바른 빨래 방법",
    summary:
      "이불 소재별 세탁 온도, 건조 방법, 세제 선택까지. 포근함은 오래 유지하고 손상은 줄이는 실용적인 침구 관리법을 정리했습니다.",
    image: post2,
    date: "2026.04.03",
  },
  {
    id: 3,
    category: "fabric",
    categoryName: "소재정보",
    title: "이불 솜 종류별 특징과 계절별 선택 가이드",
    summary:
      "마이크로화이버, 구스, 코튼 충전재까지. 보온성, 무게감, 관리 편의성을 기준으로 나에게 맞는 이불 솜을 고르는 방법을 알려드립니다.",
    image: post3,
    date: "2026.04.05",
  },
  {
    id: 4,
    category: "notice",
    categoryName: "공지",
    title: "계절이 바뀔 때 필요한 침구 교체 체크리스트",
    summary:
      "봄, 여름, 가을, 겨울 각 계절에 맞는 침구 두께와 소재를 점검해보세요. 더 쾌적하고 감성적인 침실을 위한 시즌별 교체 가이드입니다.",
    image: post4,
    date: "2026.04.08",
  },
];

export default boardPosts;