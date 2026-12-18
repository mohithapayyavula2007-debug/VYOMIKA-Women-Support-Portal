
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AddResource from './pages/AddResource'
import EditResource from './pages/EditResource'
import Resources from './pages/Resources'
import ResourceDetails from './pages/ResourceDetails'
import About from './pages/About'
import Contact from './pages/contact'
import ProtectedRoute from './pages/ProtectedRoute'

function Home() {
  const categories = [
    {
      icon: '⚖️',
      title: "Women's Rights",
      description: 'Learn about your rights, equality and legal protection.'
    },
    {
      icon: '🏛️',
      title: 'Government Schemes',
      description: 'Discover government schemes and benefits for women.'
    },
    {
      icon: '📞',
      title: 'Helplines',
      description: 'Find important helpline numbers for emergency support.'
    },
    {
      icon: '🤝',
      title: 'Support Organizations',
      description: 'Connect with organizations that support women.'
    }
  ]

  return (
    <div className="website">
      <nav className="navbar">
        <h2>💜 VYOMIKA</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin" className="login-btn">Admin Login</Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="tagline">
          HER SAFETY. HER RIGHTS. HER FUTURE.
        </p>

        <h1>
          VYOMIKA
          <br />
          <span>A Safe Space. A Stronger Tomorrow.</span>
        </h1>

        <p className="hero-description">
          Empowering women through awareness, protection,
          equality and trusted support.
        </p>

        <Link to="/resources" className="explore-btn">
          Explore Resources →
        </Link>
      </section>

      <section className="resources" id="resources">
        <h2>Explore Our Resources</h2>
        <p>Find the information and support you need.</p>

        <div className="category-container">
          {categories.map((category, index) => (
            <div className="category-card" key={index}>
              <div className="category-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <Link to="/resources">Learn More →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <h2>About VYOMIKA</h2>
        <p>
          Our mission is to provide women with easy access to
          trusted information, awareness and support resources.
          Knowledge is the first step towards empowerment.
        </p>
        <Link to="/about">Read More →</Link>
      </section>

      <footer>
        <h3>VYOMIKA</h3>
        <p>Her Safety. Her Rights. Her Future.</p>
        <p>A Safe Space. A Stronger Tomorrow.</p>
        <p>© 2026 VYOMIKA. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resource/:title" element={<ResourceDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-resource"
          element={
            <ProtectedRoute>
              <AddResource />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/edit-resource/:id"
          element={
            <ProtectedRoute>
              <EditResource />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
