import Experience from "../components/Experience"

const WorkExperience = () => {
  return (
    <>
      <div className="ml-6 lg:ml-17">
        <h1 className="flex items-center gap-2 mt-20 text-black font-bold font-dmmono-regular text-sm w-[80%]">
          <span className="block bg-blue-700 rounded-full w-1.5 h-1.5"></span>
          work experience
        </h1>

        <section>
          <Experience name="Bluqq" type="Startup" role="Lead Font-End Developer" things_i_did="Implemented API integrations between front-end application and back-end services, ensuring reliable data flow and error handling. Collaborated with back-end and product teams to translate product requirements into performant, production-ready interfaces. Led the front-end deployment, managing pushes and updates across GitHub and Vercel." duration="March 2025 - Present" />

          <Experience name="MicroTech Africa" type="Contract" role="Tutor" things_i_did="Introduced 20+ students to front-end development. Tutored students on how to build front-end web interfaces and pages with HTML/CSS/JavaScript. Led students on a hands-on coding session building a basic front-end web interface from scratch. Examined the students on what they’ve learned so far and 90% passed the assignments and examinations." duration="January 2026 - March 2026" />
        </section>
      </div>
    </>
  )
}

export default WorkExperience
