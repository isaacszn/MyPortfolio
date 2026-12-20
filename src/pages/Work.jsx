import Footer from "../layouts/Footer"
import Project from "../components/Project"
import ThemeToggleButton from "../components/ThemeToggleButton"
import Quotr from "../assets/project-mockups/quotr-mockup.png"
import Opsis from "../assets/project-mockups/opsis-mockup.png"
import { ArrowUpRight } from "lucide-react"

const Work = () => {
  return (
    <>
      <div className="mt-15 mb-20 font-dmmono-regular text-gray-900 max-w-[100%]">
      <h1 className="ml-6 flex items-center gap-2 mt-10 text-black font-bold font-dmmono-regular text-xl w-[80%] lg:ml-17">
          <span className="block bg-blue-700 rounded-full w-1.5 h-1.5"></span>
          my works
        </h1>
        <p className="ml-6 font-dmmono-regular mt-5 w-[80%] lg:ml-17 lg:text-xl">These are my few personal or side projects.</p>

        <div className="flex flex-col items-center justify-center lg:flex-row lg:gap-15 lg:flex-wrap lg:justify-start lg:ml-17">
          <Project image={Quotr} name="Quotr" description="A web application that helps you find relevant Bible passages or Scriptures connected to what you're experiencing" stacks={["React.js", "TailwindCSS"]} live_link="https://usequotr.vercel.app" github_link="https://github.com/isaacszn/Quotr" />

          <Project image={Opsis} name="Opsis" description="A web application that analyzes and describes things you snap with camera or by upload" stacks={["React.js", "TailwindCSS", "FastAPI", "Gemini"]} live_link="https://opsis-app.vercel.app" github_link="https://github.com/isaacszn/Opsis" />

          <section className="mt-20 flex justify-center items-center gap-1 underline w-[90%]">
            <a href="https://github.com/isaacszn?tab=repositories" className="text-black text-lg hover:text-gray-900 hover:scale-[105%] transition" target="_blank">Checkout more on GitHub</a>
            <ArrowUpRight className="text-black" size={20} strokeWidth={1.6} />
          </section>

          <ThemeToggleButton />
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Work
