import serviceImg from "../../public/assets/service.jpg"
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import HeroPages from "../components/HeroPages/HeroPages"
import Trip from "../components/Trip/Trip"

const Service = () => {
  return (
    <div>
          <Navbar/>
<HeroPages
        cName="service-hero"
        heroImg={serviceImg}
        title="Our Services"
      />
      <Trip/>
      <Footer/>
    </div>
  )
}

export default Service
