import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Footer() {
    return (
        <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 px-6">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Designed & Built by{" "}
                    <span className="font-medium text-purple-600 dark:text-purple-400">
                        Aditya Girawale
                    </span>
                </p>

                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/Aditya-coder1235"
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 transition-colors"
                    >
                        <FaGithub size={18} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/aditya-girawale"
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 transition-colors"
                    >
                        <FaLinkedin size={18} />
                    </a>
                    
                </div>

                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                    © {new Date().getFullYear()} All rights reserved.
                </p>
            </div>
        </footer>
    );
}
