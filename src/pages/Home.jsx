import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Destination from "../components/Destination/Destination";
import Trip from "../components/Trip/Trip";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Destination/>
      <Trip/>
      <Footer/>
    </>
  );
}

export default Home;