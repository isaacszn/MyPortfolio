import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"

const About = () => {
  return (
    <>
      <div className="ml-6 lg:ml-17">
        <h1 className="flex items-center gap-2 mt-20 text-black font-bold font-dmmono-regular text-sm w-[80%]">
          <span className="block bg-blue-700 rounded-full w-1.5 h-1.5"></span>
          me in a nutshell
        </h1>
        <p className="text-base mt-5 w-[90%] lg:text-lg lg:w-[80%]">
          I'm a <span className="font-dmmono-medium font-bold">front-end focused Software Developer</span> with solid 3 years of hands-on experience building responsive, visually appealing, functional and problem solving web applications and softwares with HTML, CSS, JavaScript, Python, React, TailwindCSS and FastAPI for back-end with a few other frameworks and libraries.
        </p>

        <p className="mt-2 w-[90%] lg:text-lg lg:w-[80%]">
          I'm extremely passionate, obsessed and curious about tech, programming, software engineering and I love problem solving.
        </p>

        <p className="mt-2 w-[90%] lg:text-lg lg:w-[80%]">
          I'm always trying to solve and alleviate real world problems through codes and software<span className="font-dmmono-medium font-bold text-lg">...</span>
        </p>

        <p className="mt-2 w-[90%] flex items-center flex-wrap lg:text-lg lg:w-[80%]">
          <p>Explore some</p>
          &nbsp;
          <p className="hover:scale-[105%] transition">
            <Link to="/work" className="text-sm underline text-black flex items-center lg:text-lg">
              things I've built
              <ArrowUpRight className="text-black" size={20} strokeWidth={1.6} />
            </Link>
          </p>
        </p>
      </div>
    </>
  )
}

export default About
