import { useState, type FormEvent } from "react";
import { FaGithub } from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";

const iconMap = {
    github: FaGithub,
} as const;

const socials = [
    {
        label: "GitHub",
        icon: "github" as const,
        href: "https://github.com/Aditya-coder1235",
    },
];

export function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setSent(true);
        setTimeout(() => {
            setSent(false);
            setName("");
            setEmail("");
            setMessage("");
        }, 2800);
    }

    return (
        <section
            id="contact"
            className="relative scroll-mt-24 px-6 pb-32 pt-24 md:px-12 md:pb-40 md:pt-32"
        >
            <div className="mx-auto max-w-5xl">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-4xl">
                        Let&apos;s build something memorable
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
                        Tell me about your project, timeline, and what
                        you&apos;re looking to build.
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
                    <form
                        onSubmit={handleSubmit}
                        action="#contact"
                        className="space-y-5 rounded-3xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/60 p-8 md:p-10"
                    >
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                            >
                                Name <span aria-hidden="true" className="text-purple-600">*</span>
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                maxLength={80}
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-zinc-900 dark:text-white outline-none ring-purple-500/30 transition placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:ring-2 focus:border-purple-400"
                                placeholder="Your name"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                            >
                                Email <span aria-hidden="true" className="text-purple-600">*</span>
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                maxLength={254}
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-zinc-900 dark:text-white outline-none ring-purple-500/30 transition placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:ring-2 focus:border-purple-400"
                                placeholder="you@domain.com"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                            >
                                Message <span aria-hidden="true" className="text-purple-600">*</span>
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                autoComplete="off"
                                maxLength={2000}
                                required
                                rows={5}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full resize-none rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-zinc-900 dark:text-white outline-none ring-purple-500/30 transition placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:ring-2 focus:border-purple-400"
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <div className="hidden" aria-hidden="true">
                            <label htmlFor="website">Website</label>
                            <input
                                id="website"
                                name="website"
                                type="text"
                                maxLength={80}
                                tabIndex={-1}
                                autoComplete="off"
                                data-bot-protection="honeypot"
                            />
                        </div>

                        <button
                            type="submit"
                            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 active:scale-95 py-3.5 text-sm font-semibold text-white transition-all duration-200 cursor-pointer"
                        >
                            <HiPaperAirplane className="text-lg" />
                            Send Message
                        </button>

                        {sent && (
                            <p className="text-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                Thanks — I&apos;ll get back to you shortly.
                            </p>
                        )}
                    </form>

                    <div className="flex flex-col gap-6">
                        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/60 p-8">
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                                Find me on
                            </h3>
                            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                                Let's connect — I'm always open to new
                                opportunities.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                {socials.map((s) => {
                                    const Icon = iconMap[s.icon];
                                    return (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={s.label}
                                            className="flex h-12 w-12 items-center justify-center rounded-2xl 
                                                       border border-zinc-200 dark:border-zinc-700
                                                       bg-zinc-50 dark:bg-zinc-900
                                                       text-zinc-700 dark:text-zinc-300
                                                       hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-400
                                                       transition-all duration-200"
                                        >
                                            <Icon className="text-xl" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-dashed border-purple-400/40 bg-purple-500/5 dark:bg-purple-500/10 p-8">
                            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                                Prefer email? Ping me at{" "}
                                <a
                                    className="inline-flex min-h-11 items-center font-semibold text-purple-600 dark:text-purple-400 underline decoration-purple-400/40 underline-offset-4 transition hover:decoration-purple-500"
                                    href="mailto:adityagirawale@gmail.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    adityagirawale@gmail.com
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}