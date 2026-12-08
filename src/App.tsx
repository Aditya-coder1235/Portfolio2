import { lazy, Suspense, useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import Navbar from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ArrowUp } from "lucide-react";

const About = lazy(() => import("./pages/About"));
const Contact = lazy(() =>
  import("./pages/Contact").then((module) => ({ default: module.Contact })),
);
const Experience = lazy(() => import("./pages/Experience"));
const Home = lazy(() => import("./pages/Home"));
const Project = lazy(() => import("./pages/Project"));

const App = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
      <div id="top" className="bg-white text-black dark:bg-black dark:text-white">
          <a
              href="#main-content"
              className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white focus:translate-y-0"
          >
              Skip to main content
          </a>
          <Navbar />
          <Suspense fallback={<div className="min-h-[40vh]" aria-label="Loading content" />}>
          <main id="main-content">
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

              <div>
                  <Contact />
              </div>
          </main>
          </Suspense>
          <Footer/>
          {showScrollTop && (
              <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-purple-600 text-white shadow-lg transition hover:bg-purple-700"
                  aria-label="Scroll to top"
              >
                  <ArrowUp size={20} />
              </button>
          )}
      </div>
  );
};

export default App;