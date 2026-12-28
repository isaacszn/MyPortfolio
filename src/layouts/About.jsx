import Image from "../assets/images/hero.svg"

const About = () => {
  return (
    <>
      <section className="mt-20 ml-5 w-[90%] lg:ml-50 lg:w-[65%]">
        <h1 className="flex items-center text-2xl text-black font-bold">
          <img src={Image} alt="My photo" className=" rotate-[25deg] w-[50px] h-[50px]" />
          Me in a nutshell
        </h1>

        <p className="mt-2">
          I'm a <span className="font-bold">front-end focused Software Developer</span> with solid 3 years of hands-on experience building responsive, visually appealing, functional and problem solving web applications and softwares with HTML, CSS, JavaScript, Python, React, TailwindCSS and FastAPI for back-end with a few other frameworks and libraries.
        </p>

        <p className="mt-5">
          I'm extremely passionate, obsessed and curious about tech, programming, software engineering and I love problem solving.
        </p>

        <p className="mt-5">
          I'm always trying to solve and alleviate real world problems through codes and software<span className="text-xl font-bold">...</span>
        </p>

        <p className="mt-5">
          <p>Explore <a href="/work" className="text-blue-700 underline font-bold hover:no-underline transition">my works</a></p>
        </p>
      </section>
    </>
  )
}

export default About
