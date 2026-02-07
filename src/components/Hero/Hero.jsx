import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <img 
        className="hero-img" 
        src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b" 
        alt="HeroImg" 
      />
      <div className="hero-text">
        <h1>Your Journey Your Story</h1>
        <p>Choose Your Favourite Destination.</p>
        <button className="hero-btn">Travel Now</button>
      </div>
    </div>
  );
};

export default Hero;