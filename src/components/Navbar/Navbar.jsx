import { useState } from "react"; // استيراد useState
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(!clicked); // تبديل الحالة عند الضغط
  };

  return (
    <nav className="navbar">
      <h1 className="logo">Trippy</h1>

      {/* أيقونة الموبايل */}
      <div className="menu-icons" onClick={handleClick}>
        <i className={clicked ? "fas fa-times" : "fas fa-bars"}></i>
      </div>

      {/* أضفنا كلاس متغير بناءً على الحالة */}
      <ul className={clicked ? "nav-menu active" : "nav-menu"}>
        <li>
          <Link to="/"><i className="fa-solid fa-house-user"></i> Home</Link>
        </li>
        <li>
          <Link to="/about"><i className="fa-solid fa-circle-info"></i> About</Link>
        </li>
        <li>
          <Link to="/service"><i className="fa-solid fa-briefcase"></i> Service</Link>
        </li>
        <li>
          <Link to="/contact"><i className="fa-solid fa-address-book"></i> Contact</Link>
        </li>
        <Link to="/signup" className="signup-btn-link">
          <button className="signup-btn">Sign Up</button>
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;