import Hero from "../layouts/Hero"
import About from "../layouts/About"
import Stacks from "../layouts/Stacks"
import WorkExperience from "../layouts/WorkExperience"
import Contact from "../layouts/Contact"
import Footer from "../layouts/Footer"
import ThemeToggleButton from "../components/ThemeToggleButton"

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <WorkExperience />
      <Stacks />
      <Contact />
    </>
  )
}

export default Home
