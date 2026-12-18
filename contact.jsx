
import { Link } from "react-router-dom";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <nav className="contact-navbar">
        <h2>🌸 Women Support Portal</h2>
        <Link to="/">Home</Link>
      </nav>

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>Get in touch with our project developers.</p>
      </section>

      <section className="contact-content">
        <div className="contact-card">

          <h2>👩‍💻 Website Developers</h2>

          <div className="developer">
            <h3>Payyavula Mohitha</h3>
            <p>Project Developer</p>

            <p>
              📞 Phone:
              <a href="tel:7893997046"> 7893997046</a>
            </p>

            <p>
              📧 Email:
              <a href="mailto:mohithapayyavula2007@gmail.com">
                {" "}mohithapayyavula2007@gmail.com
              </a>
            </p>
          </div>

          <div className="developer">
            <h3>Nallavadla Venkata Meghana</h3>
            <p>Project Developer</p>

            <p>
              📞 Phone:
              <a href="tel:9989686164"> 9989686164</a>
            </p>

            <p>
              📧 Email:
              <a href="mailto:nmeghanreddy92@gmail.com">
                {" "}nmeghanreddy92@gmail.com
              </a>
            </p>
          </div>

          <h3>Project Information</h3>
          <p>
            <strong>Project:</strong> Women Support and Awareness Portal
          </p>
          <p>
            <strong>Purpose:</strong> Empower • Educate • Support
          </p>

        </div>
      </section>

      <footer className="contact-footer">
        <p>© 2026 Women Support and Awareness Portal</p>
        <p>Empower • Educate • Support</p>
      </footer>

    </div>
  );
}

export default Contact;
