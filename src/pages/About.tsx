import {
    SiReact,
    SiNodedotjs,
    SiJavascript,
    SiTypescript,
    SiExpress,
    SiMongodb,
    SiNextdotjs,
    SiGit,
    SiGithub,
    SiTailwindcss,
    SiDocker,
    SiHtml5,
    SiCss,
} from "react-icons/si";
import { Globe } from "lucide-react";

const skills = [
    { label: "React", icon: <SiReact /> },
    { label: "Node.js", icon: <SiNodedotjs /> },
    { label: "JavaScript", icon: <SiJavascript /> },
    { label: "TypeScript", icon: <SiTypescript /> },
    { label: "Express.js", icon: <SiExpress /> },
    { label: "MongoDB", icon: <SiMongodb /> },
    { label: "Next.js", icon: <SiNextdotjs /> },
    { label: "Git", icon: <SiGit /> },
    { label: "GitHub", icon: <SiGithub /> },
    { label: "Tailwind CSS", icon: <SiTailwindcss /> },
    { label: "Docker", icon: <SiDocker /> },
    { label: "HTML", icon: <SiHtml5 /> },
    { label: "CSS", icon: <SiCss /> },
    { label: "REST APIs", icon: <Globe size={14} /> },
];

const About = () => {
    return (
        <div>
                <div className="text-center mb-14">
                    <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
                        About Me
                    </h2>
                    <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-500" />
                </div>

                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-shrink-0 flex flex-col items-center gap-4">
                        <div className="relative">
                            <div
                                className="relative w-56 h-64 rounded-2xl bg-white dark:bg-zinc-800 
                        border border-zinc-200 dark:border-zinc-700 
                        shadow-lg overflow-hidden"
                            >
                                <img
                                    src="/Adi.webp"
                                    alt="Aditya Girawale"
                                    width="224"
                                    height="256"
                                    loading="eager"
                                    className="w-full h-full object-cover object-top"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 ps-5">
                        <h3 className="text-3xl font-semibold text-zinc-900 dark:text-white mb-1">
                            Aditya{" "}
                            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                                Girawale
                            </span>
                        </h3>
                        <p className="text-sm text-purple-500 font-medium mb-4">
                            Full Stack Developer · MERN Stack
                        </p>

                        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
                            Hello! I'm Aditya — a passionate Full Stack
                            Developer from Pune, India. I specialise in building
                            modern, responsive web applications using the MERN
                            stack. I love turning ideas into real, working
                            products with clean code and thoughtful design.
                            Outside of coding, I'm constantly learning new
                            technologies, contributing to projects, and pushing
                            myself to grow both technically and personally.
                        </p>

                        <div>
                            <h4 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-widest mb-4">
                                My Skills
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {skills.map(({ label, icon }) => (
                                    <span
                                        key={label}
                                        className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5
                 rounded-full border border-zinc-200 dark:border-zinc-700
                 bg-zinc-50 dark:bg-zinc-800/60
                 text-zinc-700 dark:text-zinc-300
                 hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-400
                 transition-all duration-200 cursor-default"
                                    >
                                        <span className="text-sm">{icon}</span>
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
        </div>
    );
};

export default About;
