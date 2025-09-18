import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <Link to="/">
        <img src="/logo.png" alt="Logo" className="logo" />
      </Link>
      <nav>
        <Link to="/profile">Profile</Link>
      </nav>
    </header>
  );
};

export default Header;
