// Footer.jsx
import "./Footer.css";
import FooterLinks from "./FooterLinks";

const Footer = () => {
  return (
    <div className="footer">
      <div className="container">
        {/* الجزء العلوي: اللوجو والسوشيال ميديا */}
        <div className="top">
          <div>
            <h1>Trippy</h1>
            <p>Choose your favourite destination.</p>
          </div>
          <div className="social-icons">
            <a href="/"><i className="fa-brands fa-facebook-square"></i></a>
            <a href="/"><i className="fa-brands fa-instagram-square"></i></a>
            <a href="/"><i className="fa-brands fa-behance-square"></i></a>
            <a href="/"><i className="fa-brands fa-twitter-square"></i></a>
          </div>
        </div>

        {/* الجزء السفلي: أعمدة الروابط باستخدام الـ Props */}
        <div className="bottom">
          <FooterLinks 
            title="Project" 
            links={["Changelog", "Status", "License", "All Versions"]} 
          />
          <FooterLinks 
            title="Community" 
            links={["GitHub", "Issues", "Project", "Twitter"]} 
          />
          <FooterLinks 
            title="Help" 
            links={["Support", "Troubleshooting", "Contact us"]} 
          />
          <FooterLinks 
            title="Others" 
            links={["Terms of Service", "Privacy Policy", "License"]} 
          />
        </div>
      </div>
    </div>
  );
};

export default Footer;