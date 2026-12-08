import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Footer() {
    return (
        <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 px-6">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-col items-center gap-2 sm:items-start">
                    <a href="#top" className="text-sm font-medium text-purple-600 dark:text-purple-400" aria-label="Aditya Girawale home">
                        Aditya Girawale
                    </a>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Designed &amp; Built by Aditya Girawale · Made with{" "}
                        <a href="https://mengo.si" target="_blank" rel="noopener noreferrer" className="underline">
                            Mengo.si
                        </a>
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/Aditya-coder1235"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-zinc-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 transition-colors"
                    >
                        <FaGithub size={18} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/aditya-girawale"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-zinc-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 transition-colors"
                    >
                        <FaLinkedin size={18} />
                    </a>
                    
                </div>

                <div className="flex flex-col items-center gap-2 text-xs text-zinc-400 sm:items-end">
                    <nav className="flex flex-wrap justify-center gap-3" aria-label="Legal">
                        <a href="/privacy.html" className="hover:text-purple-500">Privacy</a>
                        <a href="/terms.html" className="hover:text-purple-500">Terms</a>
                        <a href="/cookies.html" className="hover:text-purple-500">Cookies</a>
                        <a href="/refund.html" className="hover:text-purple-500">Refund</a>
                    </nav>
                    <p>© {new Date().getFullYear()} All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
