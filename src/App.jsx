import React, { useRef } from 'react'
import Header from './Components/Header.jsx'
import Hero from './Components/Hero.jsx'
import About from './Components/About.jsx'
import SkillExperience from './Components/SkillExperience.jsx'
import Projects from './Components/Projects.jsx'
import Contact from './Components/Contact.jsx'
import Footer from './Components/Footer.jsx'

const App = () => {
  const aboutRef = useRef(null);

  const handleScroll = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
      <Header />
      <Hero onScrollToAbout={() => handleScroll(aboutRef)} />
      <About ref={aboutRef} />
      <SkillExperience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App