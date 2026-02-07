import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import HeroPages from '../components/HeroPages/HeroPages'
import contactImg from '../../public/assets/four.jpg'
import Footer from '../components/Footer/Footer'
import ContactForm from '../components/Contact/ContactForm'

function Contact() {
  return (
    <>
      <Navbar/>
      <HeroPages
           cName="contact-hero"
              heroImg={contactImg}
              title="Our Contact"
            />
            <ContactForm/>
            <Footer/>
    </>
  )
}

export default Contact
