import { ArrowUpRight } from "lucide-react"

const Project = (props) => {
  return (
    <>
      <div className="mt-20 font-dmmono-regular text-gray-900 border border-gray-400 bg-gray-100 w-[90%] h-fit rounded-2xl lg:w-[350px]">
        <a href={props.live_link} target="_blank">
          <img src={props.image} alt="Project Image" className="w-[100%] h-[40%] rounded-t-2xl hover:brightness-[90%] transition" />
        </a>

        <div className="p-5">
            <p className="font-dmmono-medium text-black text-2xl font-bold lg:text-3xl">{props.name}</p>
            <p className="mt-5 text-gray-800 text-md lg:text-lg">
              {props.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 items-center w-[95%]">
              { props.stacks.map((stack, index) => (
                <span key={index} className="border border-gray-300 bg-gray-100 rounded-2xl px-4 py-1 hover:border-blue-300 hover:bg-blue-50 cursor-pointer">{stack}</span>
              )) }
            </div>
            <div className="mt-5 flex items-center flex-wrap justify-between">
              <p className="flex items-center flex-wrap">
                <a href={props.live_link} className="underline text-black hover:text-gray-900 hover:scale-[105%] transition" target="_blank">View Live</a>
                <ArrowUpRight className="text-black" size={20} strokeWidth={1.6} />
              </p>
              <p>
                <a href={props.github_link} className="hover:text-gray-900 hover:scale-[105%] transition" target="_blank">Source Code</a>
              </p>
            </div>
        </div>
      </div>
    </>
  )
}

export default Project
