import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"

const NotFound = () => {
    return (
        <>
            <main className="mt-50 flex flex-col justify-center items-center w-[90%] mx-auto">
                <h1 className="font-dmmono-regular text-6xl text-black font-bold text-center lg:text-8xl">404</h1>
                <p className="mt-10 text-lg text-center">The page you're looking for is currently not available</p>

                <a href="/" className="block mt-2 text-black underline font-bold hover:no-underline transition text-center">
                    Go to home
                </a>
            </main>
        </>
    )
}

export default NotFound
