import { useState } from "react";
import { useTheme } from "../usetheme";
import { Sun, Moon, Menu, X } from "lucide-react";

const Navbar = () => {
    const { theme, toggle } = useTheme();
    const isDark = theme === "dark";
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { href: "#home", label: "Home", external: false },
        { href: "#about", label: "About me", external: false },
        { href: "#project", label: "Projects", external: false },
        { href: "#contact", label: "Contact", external: false },
        { href: "https://drive.google.com/drive/u/0/my-drive", label: "Resume", external: true },
    ];

    return (
        <header className="sticky top-0 z-50 border-b border-transparent bg-white/90 backdrop-blur dark:bg-black/90">
        <nav className="relative" aria-label="Primary navigation">
          
            <div className="flex justify-between items-center h-16 px-4 md:px-8">
            
                <a href="#top" className="text-sm md:text-xl font-bold" aria-label="Aditya Girawale home">
                    Aditya{" "}
                    <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                        Girawale
                    </span>
                </a>

             
                <div className="hidden md:flex gap-15 text-sm">
                    {links.map(({ href, label, external }) => (
                        <a
                            key={href}
                            href={href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="inline-flex min-h-11 items-center px-1 hover:underline hover:decoration-purple-500 transition-colors"
                        >
                            {label}{" "}
                        </a>
                    ))}
                </div>

                
                <div className="flex items-center gap-3">
                    
                    <button
                        onClick={toggle}
                        role="switch"
                        aria-checked={isDark}
                        aria-label="Toggle theme"
                        className={`relative w-14 h-11 rounded-full border transition-colors duration-300 cursor-pointer
                            ${isDark ? "bg-zinc-800 border-zinc-600" : "bg-zinc-100 border-zinc-300"}`}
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

                    
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="md:hidden min-h-11 min-w-11 p-2 rounded-md"
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            
            {menuOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 z-50 px-4 pb-4 pt-2
                    bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-700 shadow-md">
                    <div className="flex flex-col gap-3 text-sm">
                        {links.map(({ href, label, external }) => (
                            <a
                                key={href}
                                href={href}
                                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                onClick={() => setMenuOpen(false)}
                                className="inline-flex min-h-11 items-center py-1 hover:underline hover:decoration-purple-500 transition-colors"
                            >
                                {label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
        </header>
    );
};

export default Navbar;