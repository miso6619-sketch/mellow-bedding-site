import { useState } from "react";
import boardPosts from "../data/boardPosts";
import "../styles/board.css";

const filters = [
  { name: "전체", category: "all" },
  { name: "공지", category: "notice" },
  { name: "스타일링", category: "styling" },
  { name: "관리팁", category: "care" },
  { name: "소재정보", category: "fabric" },
];

export default function BoardPage() {
  const [currentCategory, setCurrentCategory] = useState("all");

  const filteredPosts =
    currentCategory === "all"
      ? boardPosts
      : boardPosts.filter((post) => post.category === currentCategory);

  return (
    <main className="site-main page-main">
      <section className="board-hero">
        <div className="inner">
          <span className="mini-title">Mellow Journal</span>
          <h2>침실을 더 좋아하게 만드는 이야기</h2>
          <p>침구 관리법, 스타일링 팁, 계절별 추천 정보를 한눈에 모아봤어요.</p>
        </div>
      </section>

      <section className="board-section">
        <div className="inner">
          <div className="board-filter">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.category}
                className={
                  currentCategory === filter.category
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setCurrentCategory(filter.category)}
              >
                {filter.name}
              </button>
            ))}
          </div>

          <div className="board-grid">
            {filteredPosts.length === 0 ? (
              <div className="board-empty">등록된 게시글이 없습니다.</div>
            ) : (
              filteredPosts.map((post) => (
                <article className="board-card" key={post.id}>
                  <figure className="board-thumb">
                    <img src={post.image} alt={post.title} />
                  </figure>

                  <div className="board-info">
                    <span className="board-category">{post.categoryName}</span>
                    <h3 className="board-title">{post.title}</h3>
                    <p className="board-summary">{post.summary}</p>
                    <span className="board-date">{post.date}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}