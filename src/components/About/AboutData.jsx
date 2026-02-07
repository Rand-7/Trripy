// AboutData.jsx
import "./About.css";

const AboutData = (props) => {
  return (
    <div className="about-col">
      <h2>{props.heading}</h2>
      <p>{props.text}</p>
    </div>
  );
};

export default AboutData;