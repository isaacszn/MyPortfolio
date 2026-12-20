import Hero from "../layouts/Hero"
import About from "../layouts/About"
import Skills from "../layouts/Skills"
import WorkExperience from "../layouts/WorkExperience"
import Contact from "../layouts/Contact"
import Footer from "../layouts/Footer"
import ThemeToggleButton from "../components/ThemeToggleButton"

const Home = () => {
  return (
    <>
      <div className="font-dmmono-regular text-gray-900 pr-3 w-max-screen lg:mt-20">
        <Hero />
        <About />
        <Skills />
        <WorkExperience />
        <Contact />
        <Footer />

        <ThemeToggleButton />
      </div>
    </>
  )
}

export default Home
