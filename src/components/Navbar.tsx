import { useTheme } from "../usetheme";
import { Sun, Moon } from "lucide-react";

const Navbar = () => {
    const { theme, toggle } = useTheme();
    const isDark = theme === "dark";

    return (
        <nav className="flex justify-around gap-30 h-16 items-center">
            <div>
                <h2 className="text-xl font-bold">
                    Aditya{" "}
                    <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                        Girawale
                    </span>
                </h2>
            </div>
            <div className="flex gap-15 text-sm">
                <a
                    href="#home"
                    className="hover:underline hover:decoration-purple-500"
                >
                    Home
                </a>
                <a
                    href="#about"
                    className="hover:underline hover:decoration-purple-500"
                >
                    About me
                </a>
                <a
                    href="#project"
                    className="hover:underline hover:decoration-purple-500"
                >
                    Projects
                </a>
                <a
                    href="#contact"
                    className="hover:underline hover:decoration-purple-500"
                >
                    Contact
                </a>
                <a
                    href="https://drive.google.com/drive/u/0/my-drive"
                    className="hover:underline hover:decoration-purple-500"
                >
                    Resume
                </a>
            </div>
            <button
                onClick={toggle}
                role="switch"
                aria-checked={isDark}
                aria-label="Toggle theme"
                className={`relative w-14 h-7 rounded-full border transition-colors duration-300 cursor-pointer
        ${
            isDark
                ? "bg-zinc-800 border-zinc-600"
                : "bg-zinc-100 border-zinc-300"
        }`}
            >
                <span
                    className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow 
                    flex items-center justify-center transition-transform duration-300
                    ${isDark ? "translate-x-7" : "translate-x-0"}`}
                >
                    {isDark ? (
                        <Moon size={13} className="text-zinc-500" />
                    ) : (
                        <Sun size={13} className="text-yellow-400" />
                    )}
                </span>
            </button>
        </nav>
    );
};

export default Navbar;
