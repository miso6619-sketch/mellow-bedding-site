import { Link } from "react-router-dom";
import heroImage from "../assets/image/hero.jpg";
import "../styles/home.css";

function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-media">
          <img src={heroImage} alt="포근한 침실 무드 이미지" />
        </div>

        <div className="home-hero-overlay">
          <div className="home-hero-text">
            <span className="home-label">SOFT HOME COLLECTION</span>

            <h2>
              포근한 무드가 머무는
              <br />
              침실
            </h2>

            <p>하루의 끝을 가장 부드럽게 감싸는 이불 컬렉션</p>

            <Link to="/shop" className="home-main-btn">
              쇼핑하러 가기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;