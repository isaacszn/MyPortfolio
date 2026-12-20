import Socials from "../components/Socials"

const Footer = () => {
  return (
    <>
      <div className="ml-6 mt-20 lg:ml-17 w-[90%]">
        <Socials />

        <footer className="mb-20 font-dmmono-medium mt-5 flex flex-wrap w-[90%]">
            <p className="text-sm text-black font-bold  lg:text-base">&copy; U. Isaac, 2026</p>
            &nbsp;&nbsp;
            <p className="text-sm text-gray-600 lg:text-base">All rights reserved.</p>
        </footer>
      </div>
    </>
  )
}

export default Footer
