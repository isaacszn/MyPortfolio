import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"

const NotFound = () => {
    return (
        <>
            <section className="font-dmmono-regular text-gray-900 flex flex-col justify-center items-center mt-50">
                <h1 className="font-dmmono-medium  text-black text-5xl lg:text-8xl">404</h1>
                <p className="text-md mt-5 lg:text-lg">This page is not found</p>

                <Link to="/" className="text-md flex items-center font-dmmono-medium underline flex text-black mt-20 lg:text-lg">
                    Go to home
                    <ArrowUpRight className="text-black" size={20} strokeWidth={1.6} />
                </Link>
            </section>
        </>
    )
}

export default NotFound
