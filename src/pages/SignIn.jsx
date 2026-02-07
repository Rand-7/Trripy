import AuthForm from '../components/AuthForm/AuthForm';
import Footer from '../components/Footer/Footer';
import HeroPages from '../components/HeroPages/HeroPages';
import Navbar from '../components/Navbar/Navbar';
import signinImg from '../../public/assets/three.jpg'

const SignIn = () => {
    return (
    <>
    <Navbar/>
    <HeroPages
            cName="about-hero"
            heroImg={signinImg}
            title="Sign In"/>
    
        <AuthForm 
        title="Log in my account" 
        btnText="Log In"
        >
        <input type="email" placeholder="Your Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Repeat your password" />
        </AuthForm>
        <Footer/>
        </>
    );
}

export default SignIn
