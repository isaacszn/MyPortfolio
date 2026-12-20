const Experience = (props) => {
    return (
        <>
          <div className="mt-5 w-[90%]">
            <p className="flex justify-between items-center lg:w-[70%]">
              <span className="text-black font-bold text-lg lg:text-2xl">
                {props.name} <span>({props.type})</span>
              </span>
              <span className="text-sm flex flex-wrap lg:text-md">
                {props.duration}
              </span>
            </p>
            <p className="text-lg lg:text-xl">{props.role}</p>
            <p className="mt-5 text-sm text-gray-800 lg:text-[16px] lg:w-[80%]">{props.things_i_did}</p>
          </div>
        </>
    )
}

export default Experience
