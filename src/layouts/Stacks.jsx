import { CodeXml } from "lucide-react"

const Skills = () => {
  return (
    <>
      <section className="mt-20 ml-5 w-[90%] lg:ml-50 lg:w-[65%]">
        <h1 className="flex items-center gap-2 text-2xl text-black font-bold">
          <CodeXml className="text-gray-800" size={40} strokeWidth={1.5} />
          Stacks
        </h1>

        <section className="mt-2">

          <div className="">
            <h2 className="text-black font-bold">Languages</h2>
            <div className="flex flex-wrap gap-2">
              <span className="">JavaScript</span>
              <span className="">Python</span>
              <span className="">HTML</span>
              <span className="">CSS</span>
            </div>
          </div>

          <div className="mt-5">
            <h2 className="text-black font-bold">Libraries & Frameworks</h2>
            <div className="flex flex-wrap gap-2">
              <span className="">React</span>
              <span className="">TailwindCSS</span>
              <span className="">Bootstrap</span>
              <span className="">FastAPI</span>
              <span className="">Kivy</span>
            </div>
          </div>

          <div className="mt-5">
            <h2 className="text-black font-bold">Tools</h2>
            <div className="flex flex-wrap gap-2">
              <span className="">GitHub</span>
              <span className="">Git</span>
            </div>
          </div>

          <div className="mt-5">
            <h2 className="text-black font-bold">Deployment / Infrastructure</h2>
            <div className="flex flex-wrap gap-2">
              <span className="">Vercel</span>
              <span className="">Railway</span>
              <span className="">Render</span>
            </div>
          </div>

        </section>
      </section>
    </>
  )
}

export default Skills
