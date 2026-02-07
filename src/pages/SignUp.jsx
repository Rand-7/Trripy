import AuthForm from "../components/AuthForm/AuthForm";
import HeroPages from "../components/HeroPages/HeroPages";
import Navbar from "../components/Navbar/Navbar";
import signupImg from '../../public/assets/one.jpg'
import Footer from "../components/Footer/Footer";

const SignUp = () => {
  return (
    <>
    <Navbar/>
    <HeroPages
      cName="about-hero"
            heroImg={signupImg}
            title="SignUp"
            />
    <AuthForm 
      title="Create an account" 
      btnText="Register"
      footerText="Have already an account?"
      linkText="Login here"
      linkPath="/signin"
    >
      <input type="text" placeholder="Your Name" />
      <input type="email" placeholder="Your Email" />
      <input type="password" placeholder="Password" />
      <input type="password" placeholder="Repeat your password" />
    </AuthForm>
     <Footer/>
    </>
  );
}

export default SignUp
