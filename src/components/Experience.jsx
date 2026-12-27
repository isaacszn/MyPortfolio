const Experience = (props) => {
    return (
        <>
          <div className="mt-5 flex flex-col flex-wrap">
            <h2 className="text-black font-bold">
              {props.name}
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span className="font-normal">({props.type})</span>
            </h2>
            <p className="text-black">{props.role}</p>
            <span className="font-light text-black text-[13px]">{props.duration}</span>
            <p className="">{props.things_i_did}</p>
          </div>
        </>
    )
}

export default Experience
