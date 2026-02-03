import "../styles/contact.css";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <>
      <header className="header-contacts">
        <h1>Contact Us</h1>
      </header>

      <main>
        <h2>We'd love to hear from you!</h2>

        <form id="contactForm">
          <label for="name" className="contact-label">Name:</label>
          <input type="text" id="name" className="contact-input" required  />

          <label for="email" className="contact-label">Email:</label>
          <input type="email" id="email" className="contact-input" required />

          <label for="subject" className="contact-label">Subject:</label>
          <input type="text" id="subject" className="contact-input" required />

          <label for="message" className="contact-label">Message:</label>
          <textarea id="message" rows="5" className="contact-input" required></textarea>

          <button type="submit" className="contact-btn">Send Message</button>
          <div class="message" id="formMessage"></div>
        </form>

        <div class="social-links">
          <h3>Connect with us</h3>
          <Link to="" activeclassname="active-link">
            {" "}
            <i class="fab fa-instagram"></i>Instagram
          </Link>
          <Link to="" activeclassname="active-link">
            {" "}
            <i class="fas fa-envelope"></i>Email
          </Link>
          <Link to="" activeclassname="active-link">
            {" "}
            <i class="fab fa-linkedin"></i>LinkedIn
          </Link>
          {/* <a href="" target="_blank">
      <i class="fab fa-instagram"></i>Instagram
    </a>
    <a href="">
      <i class="fas fa-envelope"></i>Email
    </a>
    <a href="" target="_blank">
      <i class="fab fa-linkedin"></i>LinkedIn
    </a> */}
        </div>
      </main>
    </>
  );
}
export default Contact;
