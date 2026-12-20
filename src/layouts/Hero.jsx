import { useState, useEffect } from "react"
import Image from "../assets/images/avatar.png"
import { FileUser } from "lucide-react"

const Hero = () => {
  const titles = ["Software Developer", "Front-End Developer", "Programmer", "Problem Solver"]

  // "titles" array not in use yet (ignore for now)

  return (
    <>
      <header className="w-[90%] mt-60 ml-6 lg:ml-17">

        <div className="flex items-center justify-between w-[90%] lg:w-[70%]">
            <img src={Image} alt="My pic" className="rounded-2xl border border-gray-500 h-[60px] w-[60px] hover:scale-[105%] transition lg:h-[150px] lg:w-[150px]" />

            <span className="text-[12px] flex items-center gap-2 border border-gray-300 bg-gray-100 rounded-2xl px-1">
              <span className="glower bg-green-100 rounded-full w-2 h-2 transition"></span>
              Open to remote roles
            </span>
        </div>

        <h1 className="font-dmmono-regular mt-10">
          <p className="text-[30px] font-bold text-black lg:text-6xl">Hi! I'm Ugochukwu Isaac</p>
          <p className="text-base text-gray-900 lg:text-xl">Software Developer</p>
        </h1>

        <div className="text-md flex items-center underline mt-5 gap-1 hover:scale-y-[105%] transition lg:text-lg">
            <FileUser size={20} />
            <span><a href="Ugochukwu-Isaac-Resume.pdf" target="_blank">My Resume</a></span>
        </div>
      </header>
    </>
  )
}

export default Hero
