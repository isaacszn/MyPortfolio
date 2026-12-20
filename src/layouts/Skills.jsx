const Skills = () => {
  return (
    <>
      <div className="ml-6 lg:ml-17">
        <h1 className="flex items-center gap-2 mt-20 text-black font-bold font-dmmono-regular text-sm w-[80%]">
          <span className="block bg-blue-700 rounded-full w-1.5 h-1.5"></span>
          stacks
        </h1>

        <div className="w-[90%] mt-5 lg:w-[60%] lg:text-lg">

          <div className="">
            <p className="mb-2">Languages</p>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">JavaScript</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">Python</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">HTML</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">CSS</span>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-2">Libraries & Frameworks</p>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">React</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">TailwindCSS</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">Bootstrap</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">FastAPI</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">Kivy</span>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-2">Tools</p>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">GitHub</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">Git</span>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-2">Deployment / Infrastructure</p>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">Vercel</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">Railway</span>
              <span className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">Render</span>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Skills
