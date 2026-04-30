import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="inner header-inner">
        <h1 className="logo">
          <Link to="/">Mellow</Link>
        </h1>

        <nav className="gnb">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/board">Board</NavLink>
          <NavLink to="/qna">Q&A</NavLink>
        </nav>

        <div className="auth-menu">
          <Link to="/login" className="auth-link">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;