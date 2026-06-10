import { GitHubCalendar } from "react-github-calendar";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import { Contact } from "./pages/Contact";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import Project from "./pages/Project";
import { Footer } from "./components/Footer";

const App = () => {
  return (
      <div className="bg-white text-black dark:bg-black dark:text-white">
          <Navbar />
          <main>
              <section id="home">
                  <Home />
              </section>

              <section id="about">
                  <About />
              </section>

              <section id="project" className="py-20 px-6">
                  <Project />
              </section>

              <section id="experience">
                  <Experience />
              </section>

              <section className="mt-14">
                  <div className="text-center mb-14">
                      <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
                          GitHub Stats
                      </h2>
                      <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-500" />
                  </div>

                  <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
                      <div className="flex flex-wrap justify-center gap-4">
                          <img
                              src="https://github-readme-stats.vercel.app/api?username=Aditya-coder1235&show_icons=true&theme=transparent&hide_border=true&title_color=a855f7&icon_color=a855f7&text_color=71717a"
                              alt="GitHub Stats"
                              className="h-40"
                          />
                          <img
                              src="https://github-readme-stats.vercel.app/api/top-langs/?username=Aditya-coder1235&layout=compact&theme=transparent&hide_border=true&title_color=a855f7&text_color=71717a"
                              alt="Top Languages"
                              className="h-40"
                          />
                      </div>

                      <div className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/60 p-6">
                          <GitHubCalendar
                              username="Aditya-coder1235"
                              colorScheme="light"
                              theme={{
                                  light: [
                                      "#f3e8ff",
                                      "#d8b4fe",
                                      "#a855f7",
                                      "#7c3aed",
                                      "#581c87",
                                  ],
                                  dark: [
                                      "#1e1b2e",
                                      "#3b1f6e",
                                      "#6d28d9",
                                      "#a855f7",
                                      "#d8b4fe",
                                  ],
                              }}
                              blockSize={13}
                              blockMargin={4}
                              fontSize={13}
                          />
                      </div>
                  </div>
              </section>

              <section id="contact">
                  <Contact />
              </section>
          </main>
          <Footer/>
      </div>
  );
};

export default App;