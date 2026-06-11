const experience = [
    {
        period: "2026 — Present",
        title: "Full Stack Developer Intern",
        company: "YaraCircle",
        detail: "Working on YaraCircle — a social media platform — handling both frontend and backend development. Contributing to features like user feeds, profiles, and interactions using the MERN stack.",
    },
    {
        period: "Mar 2026 — Apr 2026",
        title: "MERN Stack Developer Intern",
        company: "Starfii Technology",
        companyUrl: null,
        detail: "Built a full-stack ERP software for property management, including modules for property listings, tenant management, rent tracking, and owner dashboards using the MERN stack.",
    },
];
const Experience = () => {
    return (
        <div className="mt-12">
            <div className="mx-auto max-w-3xl">
                <div className="mb-14 ms-29 md:ms-0">
                    <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-4xl">
                        Experience
                    </h2>
                    <div className="mx- mt-3 h-1 w-30 rounded-full bg-gradient-to-r from-purple-600 to-pink-500" />
                </div>

                <div className="relative">
                    <div className="absolute left-[28px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-400 md:left-[15px]" />
                    <ul className="space-y-12">
                        {experience.map((job) => (
                            <li
                                key={job.title + job.period}
                                className="relative pl-10 md:pl-12"
                            >
                                <span className="absolute left-4 md:left-1 top-1.5 flex h-6 w-6 items-center justify-center md:top-2">
                                    <span className="h-3 w-3 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400 shadow-[0_0_20px_rgba(167,139,250,0.8)] ring-4 ring-violet-500/20" />
                                </span>
                                <div className="glass rounded-2xl p-6 md:p-8">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                                        {job.period}
                                    </p>
                                    <h3 className="mt-2 font-display text-xl font-semibold text-zinc-900 dark:text-white">
                                        {job.title}
                                    </h3>
                                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                        {job.company}
                                    </p>
                                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                                        {job.detail}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Experience;
