import { Link, useParams } from "react-router-dom";
import shopProducts from "../data/Shop";
import "../styles/detail.css";

export default function DetailPage() {
  const { id } = useParams();

  const product = shopProducts.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="site-main page-main">
        <section className="detail-section">
          <div className="inner">
            <div className="not-found">
              <h3>Not Found</h3>
              <p>해당 상품 정보를 찾을 수 없습니다.</p>
              <Link to="/shop" className="main-btn">
                목록으로 돌아가기
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="site-main page-main">
      <section className="detail-section">
        <div className="inner">
          <div className="detail-wrap">
            <div className="detail-image-box">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="detail-info">
              <span className="detail-tag">BEDDING COLLECTION</span>

              <h2 className="detail-title">{product.name}</h2>
              <p className="detail-price">{product.price}</p>

              <p className="detail-desc">
                부드러운 침실 분위기를 완성해주는 감성 침구입니다.
                패턴과 디테일이 과하지 않아 데일리 침구로 사용하기 좋습니다.
              </p>

              <div className="detail-meta">
                <dl>
                  <dt>Category</dt>
                  <dd>{product.category}</dd>

                  <dt>Material</dt>
                  <dd>Cotton</dd>

                  <dt>Size</dt>
                  <dd>Single / Queen</dd>

                  <dt>Care</dt>
                  <dd>단독 세탁 권장</dd>
                </dl>
              </div>

              <div className="detail-actions">
                <Link to="/shop" className="line-btn">
                  목록으로
                </Link>

                <Link to="/qna" className="fill-btn">
                  문의하기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}