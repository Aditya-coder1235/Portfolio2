import { useEffect, useRef } from "react";
import Typed from "typed.js";

export function TypingEffect() {
    const el = useRef(null);

    useEffect(() => {
        const typed = new Typed(el.current, {
            strings: [
                "Full Stack Developer",
                "MERN Web Developer",
                "Motivated Problem Solver",
                "Disciplined & Detail Oriented",
            ],
            typeSpeed: 80,
            backSpeed: 40,
            backDelay: 1500,
            loop: true,
        });

        return () => typed.destroy(); 
    }, []);

    return (
        <div className="flex items-center gap-1 justify-center mt-8">
            <span className="text-3xl font-medium text-zinc-700 dark:text-zinc-300">
                <span ref={el} />
            </span>
        </div>
    );
}
