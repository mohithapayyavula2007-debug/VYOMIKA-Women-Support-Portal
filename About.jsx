
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <nav className="about-navbar">
        <h2>🌸 Women Support Portal</h2>
        <Link to="/">Home</Link>
      </nav>

      <section className="about-hero">
        <h1>About Our Portal</h1>
        <p>Empowering Women Through Awareness and Support</p>
      </section>

      <section className="about-content">

        <div className="about-box">
          <h2>🌷 Who We Are</h2>
          <p>
            Women Support and Awareness Portal is a platform
            designed to provide useful information and support
            resources for women. Our website helps women learn
            about their rights, government schemes, helplines
            and support organizations.
          </p>
        </div>

        <div className="about-box">
          <h2>🎯 Our Mission</h2>
          <p>
            Our mission is to create awareness among women
            by providing reliable information about legal rights,
            safety, education and government support services.
          </p>
        </div>

        <div className="about-box">
          <h2>🌟 Our Vision</h2>
          <p>
            We aim to build a society where every woman is
            aware of her rights, feels safe and has access
            to the support she needs.
          </p>
        </div>

        <div className="about-box">
          <h2>💗 What We Provide</h2>
          <ul>
            <li>Women's Rights Information</li>
            <li>Government Schemes</li>
            <li>Important Helpline Numbers</li>
            <li>Women Support Organizations</li>
          </ul>
        </div>

      </section>

      <footer className="about-footer">
        <p>© 2026 Women Support and Awareness Portal</p>
        <p>Empower • Educate • Support</p>
      </footer>

    </div>
  );
}

export default About;
