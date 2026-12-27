import { Sun, Moon } from "lucide-react"

const ThemeToggleButton = () => {
    return (
        <>
        <button className="flex items-center justify-center fixed z-100 top-[89%] right-[8%] bg-blue-700 rounded-full w-[35px] h-[35px] text-white cursor-pointer hover:scale-[108%] transition">
                {/*<Sun strokeWidth={2} />
                <Moon strokeWidth={2} />*/}
                <Moon size={20} strokeWidth={2} fill="white" />
            </button>
        </>
    )
}

export default ThemeToggleButton
