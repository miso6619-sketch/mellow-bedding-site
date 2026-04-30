import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function LoginPage() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!userId || !password) {
      alert("아이디와 비밀번호를 입력해주세요.");
      return;
    }

    localStorage.setItem(
      "mellowUser",
      JSON.stringify({
        userId,
        login: true,
      })
    );

    alert("로그인되었습니다.");
    navigate("/");
  };

  return (
    <main className="site-main login-main">
      <section className="login-section">
        <div className="inner login-inner">
          <div className="login-box">
            <span className="page-label">Login</span>
            <h2>Mellow</h2>
            <p>간단한 로그인 후 서비스를 이용해보세요.</p>

            <form className="login-form" onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="아이디"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />

              <input
                type="password"
                placeholder="비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button type="submit" className="page-button">
                로그인
              </button>
            </form>

            <p className="login-guide">
              테스트용 페이지라 입력한 정보로 바로 로그인됩니다.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}