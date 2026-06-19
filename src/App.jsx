import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar          from './components/Navbar'
import Footer          from './components/Footer'
import PageTransition  from './components/PageTransition'
import ParticleBackground from './components/ParticleBackground'
import LoadingScreen   from './components/LoadingScreen'
import Home            from './pages/Home'
import About           from './pages/About'
import Skills          from './pages/Skills'
import Projects        from './pages/Projects'
import Blog            from './pages/Blog'
import BlogPost        from './pages/BlogPost'
import Certifications  from './pages/Certifications'
import Contact         from './pages/Contact'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      <Router>
        <div className="min-h-screen bg-tok-black text-tok-white relative">
          <ParticleBackground />
          <Navbar />
          <main className="relative z-10">
            <PageTransition>
              <Routes>
                <Route path="/"              element={<Home />} />
                <Route path="/about"         element={<About />} />
                <Route path="/skills"        element={<Skills />} />
                <Route path="/projects"      element={<Projects />} />
                <Route path="/certifications"element={<Certifications />} />
                <Route path="/blog"          element={<Blog />} />
                <Route path="/blog/:id"      element={<BlogPost />} />
                <Route path="/contact"       element={<Contact />} />
              </Routes>
            </PageTransition>
          </main>
          <Footer />
        </div>
      </Router>
    </>
  )
}
