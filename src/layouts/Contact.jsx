import { Mail } from "lucide-react"

const Contact = () => {
  return (
    <>
      <div className="ml-6 w-[95%] lg:ml-17">
        <h1 className="flex items-center gap-2 mt-20 text-black font-bold font-dmmono-regular text-sm w-[80%]">
          <span className="block bg-blue-700 rounded-full w-1.5 h-1.5"></span>
          contact me
        </h1>

        <h2 className="mt-5 font-dmmono-regular font-bold w-[90%] lg:w-[60%] lg:text-[20px]">Want to talk? Got something to build? Let's build —  websites, PWAs .etc.</h2>

        <p className="mt-5 w-[90%]">
          Send an e-mail to <a href="mailto:isaaczik9@gmail.com" className="font-bold text-black underline">isaaczik9@gmail.com</a>
        </p>

        <p className="mt-5 lg:text-lg w-[90%] lg:w-[80%]">
          Reach me out via <a href="https://wa.me/+2349166608124" className="font-bold text-black underline hover:scale-[105%] transition">WhatsApp</a> too.</p>

        <p className="mt-5 w-[90%] lg:text-lg">I'm open to remote roles and internships, hackathons .etc.</p>
      </div>
    </>
  )
}

export default Contact
