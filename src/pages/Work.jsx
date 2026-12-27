import Footer from "../layouts/Footer"
import Project from "../components/Project"
import ThemeToggleButton from "../components/ThemeToggleButton"
import Quotr from "../assets/project-mockups/quotr-mockup.png"
import Opsis from "../assets/project-mockups/opsis-mockup.png"

const Work = () => {
  return (
    <>
      <section className="mt-20 w-[90%] lg:ml-50">
        <h1 className="text-2xl text-black font-bold">
          My Works
        </h1>
        <p className="mt-5">These are my few personal or side projects.</p>

        <div className="lg:flex gap-5 lg:flex-wrap mx-auto">
          <Project image={Quotr} name="Quotr" description="A web app that helps you find Scriptures connected to what you're experiencing" stacks={["React.js", "TailwindCSS"]} live_link="https://usequotr.vercel.app" github_link="https://github.com/isaacszn/Quotr" />

          <Project image={Opsis} name="Opsis" description="A web app that analyzes and describes images" stacks={["React.js", "TailwindCSS", "FastAPI", "Gemini"]} live_link="https://opsis-app.vercel.app" github_link="https://github.com/isaacszn/Opsis" />
        </div>

        <section className="m-20 mx-auto">
            <a href="https://github.com/isaacszn?tab=repositories" className="block text-black underline font-bold hover:no-underline transition text-center" target="_blank">See more on GitHub</a>
        </section>
      </section>

      <Footer />
    </>
  )
}

export default Work
