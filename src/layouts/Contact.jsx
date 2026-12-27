import Footer from "../layouts/Footer"
import { Mail } from "lucide-react"

const Contact = () => {
  return (
    <>
      <section id="contact" className="bg-[url('./assets/images/contact-bg.png')] bg-cover bg-center bg-no-repeat mt-20 mb-10 border border-gray-400 flex flex-col items-center justify-center rounded-2xl pt-10 px-4 mx-auto w-[95%] md:w-[50%] lg:w-[40%]">
        <h1 className="text-black text-center text-2xl font-bold">Get in touch</h1>
        <p className="mt-3 text-lg text-center">Got a project you want to build or want to discuss?</p>

        <section className="mt-5 flex flex-wrap justify-center gap-2">
          <a href="mailto:isaaczik9@gmail.com" className="flex items-center gap-1 justify-center bg-blue-700 rounded-2xl text-white py-3 px-3 font-bold hover:bg-blue-800 cursor-pointer transition"><Mail size={18} /> Send an e-mail</a>
          <a href="https://wa.me/+234916608124" className="bg-green-700 rounded-2xl text-white py-3 px-3 font-bold hover:bg-green-800 cursor-pointer transition">Send message</a>
        </section>

        <Footer />
      </section>
    </>
  )
}

export default Contact
