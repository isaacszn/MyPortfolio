import Experience from "../components/Experience"
import { Briefcase } from "lucide-react"

const WorkExperience = () => {
  return (
    <>
      <section className="mt-20 ml-5 w-[90%] lg:ml-50 lg:w-[65%]">
        <h1 className="flex items-center gap-2 text-2xl text-black font-bold">
          <Briefcase className="text-gray-800" size={40} strokeWidth={1.5} />
          Work Experience
        </h1>

        <section>
          <Experience name="Bluqq" type="Startup" role="Lead Font-End Developer" things_i_did="Implemented API integrations between front-end application and back-end services, ensuring reliable data flow and error handling. Collaborated with back-end and product teams to translate product requirements into performant, production-ready interfaces. Led the front-end deployment, managing pushes and updates across GitHub and Vercel." duration="March 2025 - Present" />

          <Experience name="MicroTech Africa" type="Contract" role="Tutor" things_i_did="Introduced 20+ students to front-end development. Tutored students on how to build front-end web interfaces and pages with HTML/CSS/JavaScript. Led students on a hands-on coding session building a basic front-end web interface from scratch. Examined the students on what they’ve learned so far and 90% passed the assignments and examinations." duration="January 2026 - March 2026" />
        </section>
      </section>
    </>
  )
}

export default WorkExperience
