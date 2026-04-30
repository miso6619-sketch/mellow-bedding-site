import { useEffect, useState } from "react";
import "../styles/qna.css";

const faqList = [
  {
    id: 1,
    question: "주문 후 배송은 얼마나 걸리나요?",
    answer:
      "평일 기준 2일에서 5일 정도 소요됩니다. 주문량이 많은 기간에는 조금 더 지연될 수 있어요.",
  },
  {
    id: 2,
    question: "세탁은 어떻게 해야 하나요?",
    answer:
      "찬물 단독 세탁을 권장하며 건조기 사용은 줄여주세요. 프릴이나 셔링 디테일이 있는 제품은 세탁망 사용이 좋아요.",
  },
  {
    id: 3,
    question: "교환 및 반품이 가능한가요?",
    answer:
      "수령 후 7일 이내 가능하며 사용 흔적이나 세탁 흔적이 있는 경우는 제한될 수 있습니다.",
  },
  {
    id: 4,
    question: "베개 커버와 이불 커버를 따로 구매할 수 있나요?",
    answer:
      "상품에 따라 단품 구매가 가능한 제품이 있고 세트 구성만 가능한 제품도 있어요. 상세 페이지에서 확인해주세요.",
  },
];

export default function QnaPage() {
  const [qnaList, setQnaList] = useState([]);
  const [title, setTitle] = useState("");
  const [writer, setWriter] = useState("");
  const [content, setContent] = useState("");
  const [openFaqId, setOpenFaqId] = useState(null);

  useEffect(() => {
    const savedQna = localStorage.getItem("qnaList");

    if (savedQna) {
      setQnaList(JSON.parse(savedQna));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("qnaList", JSON.stringify(qnaList));
  }, [qnaList]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newQna = {
      id: Date.now(),
      title,
      writer,
      content,
      date: new Date().toLocaleDateString("ko-KR"),
    };

    setQnaList([newQna, ...qnaList]);
    setTitle("");
    setWriter("");
    setContent("");
  };

  const handleDelete = (id) => {
    setQnaList(qnaList.filter((item) => item.id !== id));
  };

  const handleFaqClick = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <main className="site-main qna-main">
      <section className="qna-hero">
        <div className="inner">
          <span className="page-label">Q&A</span>
          <h2>궁금한 내용을 남겨주세요</h2>
          <p>상품, 배송, 교환 관련 문의를 자유롭게 작성할 수 있습니다.</p>
        </div>
      </section>

      <section className="qna-section">
        <div className="inner qna-inner">
          <form className="qna-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="작성자"
              value={writer}
              onChange={(e) => setWriter(e.target.value)}
              required
            />

            <textarea
              placeholder="문의 내용을 입력하세요"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />

            <button type="submit" className="page-button">
              문의 등록
            </button>
          </form>

          <div className="qna-list">
            {qnaList.length === 0 ? (
              <p className="qna-empty">아직 등록된 문의가 없습니다.</p>
            ) : (
              qnaList.map((item) => (
                <article className="qna-item" key={item.id}>
                  <div className="qna-top">
                    <div>
                      <h3>{item.title}</h3>
                      <p>
                        {item.writer} · {item.date}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="qna-delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      삭제
                    </button>
                  </div>

                  <p className="qna-content">{item.content}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="inner qna-inner">
          <div className="faq-title">
            <span className="page-label">Help</span>
            <h2>자주 묻는 질문</h2>
            <p>주문, 배송, 교환 및 관리 방법을 확인해보세요.</p>
          </div>

          <div className="faq-list">
            {faqList.map((faq) => (
              <div
                className={
                  openFaqId === faq.id ? "faq-item active" : "faq-item"
                }
                key={faq.id}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => handleFaqClick(faq.id)}
                >
                  {faq.question}
                  <span>+</span>
                </button>

                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}