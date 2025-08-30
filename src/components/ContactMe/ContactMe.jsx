import React from "react";
import ContactInfoCard from "./ContactInfoCard/ContactInfoCard";
import './ContactMe.css'
import ContactForm from "./ContactForm/ContactForm";

function ContactMe() {
  return (
    <section className="contact-container" id="contact">
      <h2 className="contact-heading">Contact Me</h2>

      <div className="contact-content">
        <div style={{ flex: 1 }}>
            
            <ContactInfoCard iconUrl={'./assets/images/mail.png'} text={'Khizarali.dev@gmail.com'} />

            <ContactInfoCard iconUrl={'./assets/images/github.png'} text={'Github'} linkto={'https://github.com/KhizarAli-Dev'}/>
            
            </div>
        <div style={{ flex: 1 }}>

          <ContactForm/>
        </div>
      </div>
    </section>
  );
}

export default ContactMe;
