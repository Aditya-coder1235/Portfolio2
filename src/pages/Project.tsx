import { ExternalLink, GitBranch } from "lucide-react";

const projects = [
    {
        image: "/devconnect.webp",
        title: "DevConnect",
        description:
            "DevConnect is a full-stack developer collaboration platform where developers can showcase their projects and find teammates. It features real-time chat, live collaborative coding, project exploration, and team joining — built for developers who want to build together.",
        tags: [
            "React",
            "NodeJs",
            "ExpressJs",
            "MongoDB",
            "Socket.io",
            "JavaScript",
            "TailwindCSS",
        ],
        live: "https://devconnect101.vercel.app/",
        code: "https://github.com/Aditya-coder1235/DevConnect",
    },
    {
        image: "/intervai.webp",
        title: "IntervAI",
        description:
            "IntervAI is an AI-powered mock interview platform built on the MERN stack. It leverages the OpenAI API to generate role-specific interview questions, accepts user responses, and provides instant scoring with feedback — helping developers prepare for real interviews with confidence.",
        tags: [
            "React",
            "NodeJs",
            "ExpressJs",
            "MongoDB",
            "OpenAI.API",
            "JavaScript",
            "TailwindCSS",
        ],
        live: "https://interview-iq-puce.vercel.app/",
        code: "https://github.com/Aditya-coder1235/InterviewIQ",
    },
    {
        image: "/messmate.webp",
        title: "MessMate",
        description:
            "MessMate is a MERN stack platform that bridges mess owners and students. Mess owners can publish their daily menu, pricing, and contact details, while students can browse nearby messes and connect directly — making the search for the perfect mess simple and fast.",
        tags: ["React", "Node.js", "MongoDB", "ExpressJs", "TailwindCSS"],
        live: "https://messmate111.vercel.app/",
        code: "https://github.com/Aditya-coder1235/MessMate",
    },
    {
        image: "/learnify.webp",
        title: "Learnify Education Platform",
        description:
            "Learnify is a full-stack education platform where admins can upload and manage courses while students can browse, enroll, and learn at their own pace. Built on the MERN stack with role-based access, it delivers a clean and structured online learning experience.",
        tags: ["React", "Node.js", "MongoDB", "ExpressJs", "TailwindCSS"],
        live: "https://udemy-clone2003.vercel.app/",
        code: "https://github.com/Aditya-coder1235/udemy-clone",
    },
    {
        image: "/project.webp",
        title: "Wonderlust",
        description:
            "A full-stack travel and stay booking web app inspired by Airbnb. Users can explore, create, and manage listings with authentication and reviews.",
        tags: ["Node.js", "Express.js", "MongoDB", "Passport.js"],
        live: "https://delta-project-xdn5.onrender.com/listings",
        code: "https://github.com/Aditya-coder1235/wonderlust-app",
    },

    {
        image: null,
        title: "YouTube Clone",
        description:
            "MERN stack video platform with upload, streaming, likes, comments, and role-based access control with a responsive UI.",
        tags: ["React", "Node.js", "Express.js", "MongoDB", "Multer"],
        live: null,
        code: "https://github.com/Aditya-coder1235/mini-youtube-clone",
    },
];

const Project = () => {
    return (
        <div>
            <div className="text-center mb-14">
                <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
                    Projects
                </h2>
                <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-500" />
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
                {projects.map(
                    ({ image, title, description, tags, live, code }) => (
                        <div
                            key={title}
                            className="group flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-700
                           bg-white dark:bg-zinc-800/60 overflow-hidden
                           
                           hover:shadow-lg hover:shadow-purple-500/10
                           transition-all duration-300"
                        >
                            {image ? (
                                <div className="overflow-hidden h-48 bg-zinc-100 dark:bg-zinc-900">
                                    <img
                                        src={image}
                                        alt={title}
                                        width="640"
                                        height="384"
                                        loading={title === "DevConnect" ? "eager" : "lazy"}
                                        fetchPriority={title === "DevConnect" ? "high" : "auto"}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            ) : (
                                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-zinc-100 to-purple-100 text-lg font-semibold text-zinc-800 dark:from-zinc-900 dark:to-purple-950 dark:text-white">
                                    YouTube Clone
                                </div>
                            )}

                            <div className="flex flex-col flex-1 p-5 gap-3">
                                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                                    {title}
                                </h3>

                                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">
                                    {description}
                                </p>

                                <div className="flex flex-wrap gap-1.5">
                                    {tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs px-2.5 py-1 rounded-full
                                   bg-purple-50 dark:bg-purple-900/20
                                   text-purple-600 dark:text-purple-400
                                   border border-purple-200 dark:border-purple-800"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-3 pt-1">
                                    {live && (
                                        <a
                                            href={live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg
                                   bg-purple-600 hover:bg-purple-700 text-white
                                   transition-colors duration-200"
                                        >
                                            <ExternalLink size={13} />
                                            Live Demo
                                        </a>
                                    )}
                                    {code && (
                                        <a
                                            href={code}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg
                                   border border-zinc-300 dark:border-zinc-600
                                   text-zinc-700 dark:text-zinc-300
                                   hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-400
                                   transition-all duration-200"
                                        >
                                            <GitBranch size={13} />
                                            View Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ),
                )}
            </div>
        </div>
    );
};

export default Project;
