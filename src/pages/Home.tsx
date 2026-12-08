import { ArrowRight, Mail } from "lucide-react";
import { TypingEffect } from "../TypingEffect";

const Home = () => {
  return (
      <div className="text-center flex flex-col mt-20 gap-5 mb-18">
              <h1 className="text-5xl font-bold text-zinc-950 dark:text-white md:text-6xl">
                  Hi I'm{" "}
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                      Aditya Girawale
                  </span>{" "}
              </h1>
              <TypingEffect />
              <p className="text-center max-w-xl mx-auto text-sm mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  I'm a Full Stack Developer specializing in the MERN stack,
                  passionate about building fast, scalable, and user-friendly
                  web applications. I write clean, maintainable code and pay
                  close attention to both performance and design.
              </p>
              <div className="flex items-center gap-3 mt-6 justify-center">
                  <a
                      className="flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 rounded-lg 
                     min-h-11 items-center justify-center bg-purple-600 hover:bg-purple-700 active:scale-95
                     text-white text-sm font-medium transition-all duration-200
                     cursor-pointer"
                     href="#project"
                  >
                      View Work
                      <ArrowRight size={16} />
                  </a>

                  <a
                      className="flex items-center gap-2 px-5 py-2.5 rounded-lg
                     border border-purple-600 hover:bg-purple-600/10 active:scale-95
                     min-h-11 items-center justify-center text-purple-600 dark:text-purple-400 dark:border-purple-400
                     text-sm font-medium transition-all duration-200 
                     cursor-pointer"
                     href="#contact"
                  >
                      <Mail size={16} />
                      Contact
                  </a>
          </div>
      </div>
  );
}

export default Home
