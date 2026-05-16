import { useState } from "react";
import { Link } from "react-router-dom";
import shopProducts from "../data/Shop";
import "../styles/shop.css";

const tabs = [
  { name: "전체", category: "all" },
  { name: "기본", category: "color" },
  { name: "셔링", category: "shirring" },
  { name: "도트", category: "dot" },
  { name: "프릴", category: "frill" },
  { name: "스트라이프", category: "stripe" },
];

export default function ShopPage() {
  const [currentCategory, setCurrentCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredProducts =
    currentCategory === "all"
      ? shopProducts
      : shopProducts.filter((item) => item.category === currentCategory);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const handleTabClick = (category) => {
    setCurrentCategory(category);
    setVisibleCount(6);
  };

  return (
    <main className="page-main">
      <section className="shop-hero">
        <div className="inner">
          <span className="mini-title">Collection</span>
          <h2>오늘의 침실 무드</h2>
          <p>패턴, 프릴, 셔링 디테일까지 감성 있게 고른 침구 컬렉션</p>
        </div>
      </section>

      <section className="shop-section">
        <div className="inner">
          <div className="tab-menu">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.category}
                className={
                  currentCategory === tab.category
                    ? "tab-btn active"
                    : "tab-btn"
                }
                onClick={() => handleTabClick(tab.category)}
              >
                {tab.name}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((item) => (
              <Link
                to={`/detail/${item.id}`}
                className="product-card"
                key={item.id}
              >
                <figure className="product-thumb">
                  <img src={item.image} alt={item.name} />
                </figure>

                <div className="product-info">
                  <h3 className="product-name">{item.name}</h3>
                  <p className="product-price">{item.price}</p>
                </div>
              </Link>
            ))}
          </div>

          {visibleCount < filteredProducts.length && (
            <div className="more-wrap">
              <button
                type="button"
                className="more-btn"
                onClick={() => setVisibleCount(visibleCount + 6)}
              >
                더보기
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}