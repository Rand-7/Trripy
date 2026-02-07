import HeroPages from "../components/HeroPages/HeroPages";
import aboutImg from "../../public/assets/about.jpg"; // أو رابط مباشر
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import AboutUs from "../components/About/AboutUs";
const About = () => {
  return (
    <div>
        <Navbar/>
            <HeroPages
        cName="about-hero"
        heroImg={aboutImg}
        title="About Us"
      />
      <AboutUs/>
      <Footer/>
    </div>
  )
}

export default About
