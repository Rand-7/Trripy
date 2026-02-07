// HeroPages.jsx
import "./HeroPages.css";

const HeroPages = (props) => {
  return (
    <div className={props.cName}>
      <img src={props.heroImg} alt="HeroImg" />
      <div className="hero-text">
        <h1>{props.title}</h1>
      </div>
    </div>
  );
};

export default HeroPages;