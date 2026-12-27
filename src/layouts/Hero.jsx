import { useState, useEffect } from "react"
import Image from "../assets/images/avatar.png"
import { FileText } from "lucide-react"

const Hero = () => {
  const titles = ["Software Developer", "Front-End Developer", "Programmer", "Problem Solver"]

  // "titles" array not in use yet (ignore for now)

  return (
    <>
      <img src={Image} alt="My avatar" className="mt-20 border border-gray-400 rounded-full w-[150px] h-[150px] mx-auto hover:scale-[105%] transition" title="My avatar" />

      <header className="mt-2 flex flex-col items-center justify-center">
        <p className="text-4xl text-black font-bold text-center">Hey, I'm Ugochukwu Isaac</p>
        <p className="text-2xl text-gray text-center">Software Developer</p>
        <p className="mt-1 text-lg text-center">I build websites, web apps, and a few other types of softwares.</p>

        <section className="mt-5 flex items-center gap-5">
          <a href="#contact" className="mt-5 flex gap-1 border border-blue-700 bg-blue-700 rounded-2xl px-5 py-3.5 font-bold text-white hover:bg-blue-800 hover:border-blue-800 transition cursor-pointer">Hire me!</a>
          <a href="/Ugochukwu-Isaac-Resume.pdf" target="_blank" className="mt-5 flex items-center gap-1 border border-gray-400 bg-blue-white rounded-2xl px-5 py-3.5 font-bold text-black transition cursor-pointer"><FileText size={20} /> My resume</a>
          {/*<a href="/Ugochukwu-Isaac-Resume.pdf" className="text-center text-blue-700 font-bold underline hover:no-underline transition">Hire me!</a>
          <a href="/Ugochukwu-Isaac-Resume.pdf" className="text-center text-black font-bold underline hover:no-underline transition">My resume</a>*/}
        </section>
      </header>
    </>
  )
}

export default Hero
