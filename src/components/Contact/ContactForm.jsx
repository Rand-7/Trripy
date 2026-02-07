import AuthForm from '../AuthForm/AuthForm';

const ContactForm = () => {
    return (
        <AuthForm title="Send a message to us!" btnText="Send Message">
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Subject" />
        <textarea placeholder="Message" rows="4"></textarea>
        </AuthForm>
    );
}

export default ContactForm
